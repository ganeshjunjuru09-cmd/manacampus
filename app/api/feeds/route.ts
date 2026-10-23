import { NextRequest } from 'next/server';
import { handleCors, jsonWithCors } from '@/lib/cors';
import { getSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  const supabase = getSupabaseServerClient();

  // Fetch feed posts from the database
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    return jsonWithCors(req, { error: 'Failed to fetch posts' }, 500);
  }

  return jsonWithCors(req, { posts: posts ?? [] });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
