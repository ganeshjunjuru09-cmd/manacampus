import { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { handleCors, jsonWithCors } from '@/lib/cors';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';

const loginAttempts = new Map<string, { count: number; lastAttempt: number }>();
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

function base32Decode(base32: string): Uint8Array {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = base32.replace(/=+$/, '').toUpperCase();
  const bytes: number[] = [];
  let buffer = 0;
  let bitsLeft = 0;
  for (const char of clean) {
    const value = alphabet.indexOf(char);
    if (value === -1) continue;
    buffer = (buffer << 5) | value;
    bitsLeft += 5;
    if (bitsLeft >= 8) {
      bytes.push((buffer >> (bitsLeft - 8)) & 0xff);
      bitsLeft -= 8;
    }
  }
  return new Uint8Array(bytes);
}

async function verifyTOTP(token: string, secret: string): Promise<boolean> {
  try {
    const key = base32Decode(secret);
    const epoch = Math.floor(Date.now() / 1000);
    const counter = Math.floor(epoch / 30);
    const buffer = new ArrayBuffer(8);
    const view = new DataView(buffer);
    view.setUint32(0, Math.floor(counter / 0x100000000));
    view.setUint32(4, counter & 0xffffffff);
    const cryptoKey = await crypto.subtle.importKey(
      'raw', key, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']
    );
    const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, buffer));
    const offset = hmac[hmac.length - 1] & 0x0f;
    const binary =
      ((hmac[offset] & 0x7f) << 24) |
      ((hmac[offset + 1] & 0xff) << 16) |
      ((hmac[offset + 2] & 0xff) << 8) |
      (hmac[offset + 3] & 0xff);
    const otp = binary % 1000000;
    const expected = otp.toString().padStart(6, '0');
    if (token === expected) return true;
    const prevCounter = counter - 1;
    const prevBuffer = new ArrayBuffer(8);
    const prevView = new DataView(prevBuffer);
    prevView.setUint32(0, Math.floor(prevCounter / 0x100000000));
    prevView.setUint32(4, prevCounter & 0xffffffff);
    const prevHmac = new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, prevBuffer));
    const prevOffset = prevHmac[prevHmac.length - 1] & 0x0f;
    const prevBinary =
      ((prevHmac[prevOffset] & 0x7f) << 24) |
      ((prevHmac[prevOffset + 1] & 0xff) << 16) |
      ((prevHmac[prevOffset + 2] & 0xff) << 8) |
      (prevHmac[prevOffset + 3] & 0xff);
    const prevOtp = (prevBinary % 1000000).toString().padStart(6, '0');
    return token === prevOtp;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  if (!supabaseUrl || !supabaseServiceKey) {
    return jsonWithCors(req, { error: 'Server configuration error' }, 500);
  }

  let body: { username?: string; password?: string; totpCode?: string };
  try {
    body = await req.json();
  } catch {
    return jsonWithCors(req, { error: 'Invalid request body' }, 400);
  }

  const username = (body.username ?? '').trim();
  const password = body.password ?? '';
  const totpCode = (body.totpCode ?? '').trim();

  if (!username || !password) {
    return jsonWithCors(req, { error: 'Username and password are required' }, 400);
  }

  const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const rateKey = `${clientIp}:${username}`;
  const now = Date.now();
  const attempts = loginAttempts.get(rateKey);
  if (attempts && now - attempts.lastAttempt < LOCKOUT_MS && attempts.count >= MAX_ATTEMPTS) {
    return jsonWithCors(req, { error: 'Too many failed attempts. Please try again later.' }, 429);
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });

  const { data: adminRow, error } = await supabase
    .from('admin_users')
    .select('id, username, email, role, password_hash, is_2fa_enabled, totp_secret, is_active')
    .eq('username', username)
    .eq('is_active', true)
    .maybeSingle();

  if (error || !adminRow) {
    const current = loginAttempts.get(rateKey);
    loginAttempts.set(rateKey, { count: (current?.count ?? 0) + 1, lastAttempt: now });
    return jsonWithCors(req, { error: 'Invalid credentials' }, 401);
  }

  const encoder = new TextEncoder();
  const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(password));
  const passwordHash = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  if (passwordHash !== adminRow.password_hash) {
    const current = loginAttempts.get(rateKey);
    loginAttempts.set(rateKey, { count: (current?.count ?? 0) + 1, lastAttempt: now });
    return jsonWithCors(req, { error: 'Invalid credentials' }, 401);
  }

  if (adminRow.is_2fa_enabled) {
    if (!totpCode || totpCode.length !== 6) {
      return jsonWithCors(req, { error: 'Enter the 6-digit code from your authenticator app' }, 400);
    }
    if (!adminRow.totp_secret) {
      return jsonWithCors(req, { error: '2FA is enabled but no secret is configured. Contact system administrator.' }, 500);
    }
    const valid = await verifyTOTP(totpCode, adminRow.totp_secret);
    if (!valid) {
      const current = loginAttempts.get(rateKey);
      loginAttempts.set(rateKey, { count: (current?.count ?? 0) + 1, lastAttempt: now });
      return jsonWithCors(req, { error: 'Invalid 2FA code. Please try again.' }, 401);
    }
  }

  loginAttempts.delete(rateKey);

  await supabase.from('admin_activity_log').insert({
    action: 'login',
    entity_type: 'admin',
    entity_id: adminRow.id,
    details: { username: adminRow.username, ip: clientIp },
  });

  const sessionToken = crypto.randomUUID();
  const expiresAt = Date.now() + 4 * 60 * 60 * 1000;

  return jsonWithCors(req, {
    success: true,
    session: {
      token: sessionToken,
      expiresAt,
      user: {
        id: adminRow.id,
        username: adminRow.username,
        email: adminRow.email,
        role: adminRow.role,
      },
    },
  });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
