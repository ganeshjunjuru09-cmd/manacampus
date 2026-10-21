import { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { handleCors, jsonWithCors } from '@/lib/cors';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

function getServerClient() {
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });
}

export async function GET(
  req: NextRequest,
  { params }: { params: { path: string } }
) {
  const cors = handleCors(req);
  if (cors) return cors;

  const supabase = getServerClient();

  // Look up the route configuration
  const { data: routeConfig, error: configError } = await supabase
    .from('api_routes')
    .select('*')
    .eq('route_path', params.path)
    .eq('method', 'GET')
    .maybeSingle();

  if (configError || !routeConfig) {
    return jsonWithCors(req, { error: `No API route found for "${params.path}"` }, 404);
  }

  if (!routeConfig.is_active) {
    return jsonWithCors(req, { error: `API route "${params.path}" is disabled` }, 403);
  }

  if (routeConfig.requires_auth) {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return jsonWithCors(req, { error: 'Authentication required' }, 401);
    }
  }

  // Build and execute the query
  const columns = routeConfig.columns?.length ? routeConfig.columns.join(', ') : '*';
  let query = supabase.from(routeConfig.source_table).select(columns);

  if (routeConfig.order_column) {
    query = query.order(routeConfig.order_column, {
      ascending: routeConfig.order_ascending,
    });
  }

  if (routeConfig.limit_count) {
    query = query.limit(routeConfig.limit_count);
  }

  const { data, error } = await query;

  if (error) {
    return jsonWithCors(req, { error: error.message }, 500);
  }

  return jsonWithCors(req, {
    route: params.path,
    count: data?.length ?? 0,
    data,
  });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
