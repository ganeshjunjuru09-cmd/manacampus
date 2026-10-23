import { NextRequest } from 'next/server';
import { handleCors, jsonWithCors } from '@/lib/cors';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  const { searchParams } = new URL(req.url);
  const mobile = searchParams.get('mobile');

  if (!mobile) {
    return jsonWithCors(req, { error: 'Mobile number required' }, 400);
  }

  const supabase = getSupabaseServerClient();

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
