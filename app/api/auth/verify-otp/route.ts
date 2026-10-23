import { NextRequest } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { handleCors, jsonWithCors } from '@/lib/cors';

export async function POST(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  let body: { identifier?: string; code?: string };
  try {
    body = await req.json();
  } catch {
    return jsonWithCors(req, { error: 'Invalid request body' }, 400);
  }

  const identifier = (body.identifier ?? '').trim();
  const code = (body.code ?? '').trim();

  if (!identifier || !code) {
    return jsonWithCors(req, { error: 'Identifier and code are required' }, 400);
  }

  if (!/^\d{6}$/.test(code)) {
    return jsonWithCors(req, { error: 'Code must be 6 digits' }, 400);
  }

  const supabase = getSupabaseServerClient();

  const { data: otpRecord, error: otpError } = await supabase
    .from('otps')
    .select('id, code, expires_at, used, attempts')
    .eq('identifier', identifier)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (otpError || !otpRecord) {
    return jsonWithCors(req, { error: 'No OTP found. Please request a new code.' }, 400);
  }

  if (otpRecord.used) {
    return jsonWithCors(req, { error: 'This code has already been used.' }, 400);
  }

  if (otpRecord.attempts >= 5) {
    return jsonWithCors(req, { error: 'Too many attempts. Please request a new code.' }, 429);
  }

  if (new Date(otpRecord.expires_at) < new Date()) {
    return jsonWithCors(req, { error: 'This code has expired. Please request a new code.' }, 400);
  }

  if (otpRecord.code !== code) {
    await supabase
      .from('otps')
      .update({ attempts: (otpRecord.attempts ?? 0) + 1 })
      .eq('id', otpRecord.id);
    return jsonWithCors(req, { error: 'Invalid verification code.' }, 401);
  }

  await supabase
    .from('otps')
    .update({ used: true })
    .eq('id', otpRecord.id);

  const { data: existingProfile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('mobile', identifier)
    .maybeSingle();

  return jsonWithCors(req, {
    success: true,
    profile: existingProfile ?? null,
  });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
