import { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { handleCors, jsonWithCors } from '@/lib/cors';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

export async function GET(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  const { searchParams } = new URL(req.url);
  const mobile = searchParams.get('mobile');

  if (!mobile) {
    return jsonWithCors(req, { error: 'Mobile number required' }, 400);
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });

  const { data: profile, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('mobile', mobile)
    .maybeSingle();

  if (error) {
    return jsonWithCors(req, { error: 'Failed to fetch profile' }, 500);
  }

  return jsonWithCors(req, { profile });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
