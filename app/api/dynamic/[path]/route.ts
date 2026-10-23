import { NextRequest } from 'next/server';
import { handleCors, jsonWithCors } from '@/lib/cors';
import { getSupabaseServerClient } from '@/lib/supabase/server';

type DynamicQueryBuilder = {
  eq(column: string, value: string): DynamicQueryBuilder;
  order(column: string, options?: { ascending?: boolean }): DynamicQueryBuilder;
  limit(count: number): DynamicQueryBuilder;
} & PromiseLike<{ data: Record<string, unknown>[] | null; error: { message: string } | null }>;

// Allowlist of tables that can be accessed through the dynamic API route
const ALLOWED_TABLES = new Set([
  'posts', 'comments', 'colleges', 'institutes', 'universities',
  'scholarships', 'student_jobs', 'student_internships', 'admissions',
  'certificate_courses', 'cet_exams', 'exam_results', 'government_schemes',
  'community_events', 'community_drives', 'donation_drives', 'medical_camps',
  'volunteer_opportunities', 'organizations', 'animal_welfare_orgs',
  'animal_rescue_cases', 'health_resources', 'legal_resources',
  'emergency_resources', 'book_resources', 'institution_courses',
  'institution_details', 'institution_facilities', 'institution_fees',
  'institution_management', 'smart_updates', 'home_features', 'frontend_config',
]);

export async function GET(
  req: NextRequest,
  { params }: { params: { path: string } }
) {
  const cors = handleCors(req);
  if (cors) return cors;

  const supabase = getSupabaseServerClient();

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

  // Validate the source table is in the allowlist
  if (!ALLOWED_TABLES.has(routeConfig.source_table)) {
    return jsonWithCors(req, { error: 'Table not allowed through dynamic API' }, 403);
  }

  // Build and execute the query based on query_type
  const columns = routeConfig.columns?.length ? routeConfig.columns.join(', ') : '*';
  const queryType = routeConfig.query_type ?? 'select_all';
  const url = new URL(req.url);
  const idParam = url.searchParams.get('id');

  // Count queries
  if (queryType === 'select_count') {
    const { count, error } = await supabase
      .from(routeConfig.source_table)
      .select('*', { count: 'exact', head: true });
    if (error) return jsonWithCors(req, { error: error.message }, 500);
    return jsonWithCors(req, { route: params.path, count });
  }

  // Distinct queries
  if (queryType === 'select_distinct') {
    const col = routeConfig.columns?.[0] ?? 'id';
    const { data, error } = await supabase
      .from(routeConfig.source_table)
      .select(col)
      .limit(routeConfig.limit_count ?? 100);
    if (error) return jsonWithCors(req, { error: error.message }, 500);
    const rows = (data ?? []) as unknown as Record<string, unknown>[];
    const distinct = Array.from(new Set(rows.map((r) => r[col] as string)));
    return jsonWithCors(req, { route: params.path, count: distinct.length, data: distinct });
  }

  // Select by ID
  if (queryType === 'select_by_id') {
    if (!idParam) return jsonWithCors(req, { error: 'Missing "id" query parameter' }, 400);
    const { data, error } = await supabase
      .from(routeConfig.source_table)
      .select(columns)
      .eq('id', idParam)
      .maybeSingle();
    if (error) return jsonWithCors(req, { error: error.message }, 500);
    return jsonWithCors(req, { route: params.path, data });
  }

  // Select with filters (supports ?column=value query params)
  if (queryType === 'select_filtered') {
    let query = supabase.from(routeConfig.source_table).select(columns) as unknown as DynamicQueryBuilder;
    const filterCols = routeConfig.columns?.length ? routeConfig.columns : [];
    for (const col of filterCols) {
      const val = url.searchParams.get(col);
      if (val) query = query.eq(col, val);
    }
    if (routeConfig.order_column) {
      query = query.order(routeConfig.order_column, { ascending: routeConfig.order_ascending });
    }
    if (routeConfig.limit_count) query = query.limit(routeConfig.limit_count);
    const { data, error } = await query;
    if (error) return jsonWithCors(req, { error: error.message }, 500);
    return jsonWithCors(req, { route: params.path, count: data?.length ?? 0, data });
  }

  // Default: select_all
  let query = supabase.from(routeConfig.source_table).select(columns);
  if (routeConfig.order_column) {
    query = query.order(routeConfig.order_column, { ascending: routeConfig.order_ascending });
  }
  if (routeConfig.limit_count) {
    query = query.limit(routeConfig.limit_count);
  }
  const { data, error } = await query;
  if (error) return jsonWithCors(req, { error: error.message }, 500);
  return jsonWithCors(req, { route: params.path, count: data?.length ?? 0, data });
}

export async function POST(
  req: NextRequest,
  { params }: { params: { path: string } }
) {
  const cors = handleCors(req);
  if (cors) return cors;

  const supabase = getSupabaseServerClient();
  const { data: routeConfig, error: configError } = await supabase
    .from('api_routes')
    .select('*')
    .eq('route_path', params.path)
    .eq('method', 'POST')
    .maybeSingle();

  if (configError || !routeConfig) {
    return jsonWithCors(req, { error: `No POST route found for "${params.path}"` }, 404);
  }
  if (!routeConfig.is_active) {
    return jsonWithCors(req, { error: `API route "${params.path}" is disabled` }, 403);
  }
  if (routeConfig.requires_auth) {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) return jsonWithCors(req, { error: 'Authentication required' }, 401);
  }
  if (!ALLOWED_TABLES.has(routeConfig.source_table)) {
    return jsonWithCors(req, { error: 'Table not allowed through dynamic API' }, 403);
  }

  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { return jsonWithCors(req, { error: 'Invalid JSON body' }, 400); }

  if (routeConfig.query_type === 'upsert') {
    const { data, error } = await supabase.from(routeConfig.source_table).upsert(body).select();
    if (error) return jsonWithCors(req, { error: error.message }, 500);
    return jsonWithCors(req, { route: params.path, data });
  }

  const { data, error } = await supabase.from(routeConfig.source_table).insert(body).select();
  if (error) return jsonWithCors(req, { error: error.message }, 500);
  return jsonWithCors(req, { route: params.path, data });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { path: string } }
) {
  const cors = handleCors(req);
  if (cors) return cors;

  const supabase = getSupabaseServerClient();
  const { data: routeConfig, error: configError } = await supabase
    .from('api_routes')
    .select('*')
    .eq('route_path', params.path)
    .eq('method', 'PUT')
    .maybeSingle();

  if (configError || !routeConfig) {
    return jsonWithCors(req, { error: `No PUT route found for "${params.path}"` }, 404);
  }
  if (!routeConfig.is_active) {
    return jsonWithCors(req, { error: `API route "${params.path}" is disabled` }, 403);
  }
  if (!ALLOWED_TABLES.has(routeConfig.source_table)) {
    return jsonWithCors(req, { error: 'Table not allowed through dynamic API' }, 403);
  }

  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { return jsonWithCors(req, { error: 'Invalid JSON body' }, 400); }
  const { id, ...updates } = body;
  if (!id) return jsonWithCors(req, { error: 'Missing "id" in body' }, 400);

  const { data, error } = await supabase.from(routeConfig.source_table).update(updates).eq('id', id as string).select();
  if (error) return jsonWithCors(req, { error: error.message }, 500);
  return jsonWithCors(req, { route: params.path, data });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { path: string } }
) {
  const cors = handleCors(req);
  if (cors) return cors;

  const supabase = getSupabaseServerClient();
  const { data: routeConfig, error: configError } = await supabase
    .from('api_routes')
    .select('*')
    .eq('route_path', params.path)
    .eq('method', 'DELETE')
    .maybeSingle();

  if (configError || !routeConfig) {
    return jsonWithCors(req, { error: `No DELETE route found for "${params.path}"` }, 404);
  }
  if (!routeConfig.is_active) {
    return jsonWithCors(req, { error: `API route "${params.path}" is disabled` }, 403);
  }
  if (!ALLOWED_TABLES.has(routeConfig.source_table)) {
    return jsonWithCors(req, { error: 'Table not allowed through dynamic API' }, 403);
  }

  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  if (!id) return jsonWithCors(req, { error: 'Missing "id" query parameter' }, 400);

  const { error } = await supabase.from(routeConfig.source_table).delete().eq('id', id);
  if (error) return jsonWithCors(req, { error: error.message }, 500);
  return jsonWithCors(req, { route: params.path, deleted: true, id });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
