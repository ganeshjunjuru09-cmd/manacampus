import { NextRequest } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { handleCors, jsonWithCors } from '@/lib/cors';

function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  let body: { identifier?: string };
  try {
    body = await req.json();
  } catch {
    return jsonWithCors(req, { error: 'Invalid request body' }, 400);
  }

  const identifier = (body.identifier ?? '').trim();

  if (!identifier) {
    return jsonWithCors(req, { error: 'Mobile number is required' }, 400);
  }

  const supabase = getSupabaseServerClient();

  const code = generateOtp();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

  const { error } = await supabase
    .from('otps')
    .insert({
      identifier,
      code,
      expires_at: expiresAt,
      used: false,
      attempts: 0,
    });

  if (error) {
    return jsonWithCors(req, { error: 'Failed to generate OTP' }, 500);
  }

  // In production, an SMS/email provider would send the code here.
  // For now, the code is stored server-side only and never returned to the client.
  // The actual delivery mechanism must be configured separately.

  return jsonWithCors(req, { success: true, message: 'OTP sent successfully' });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
