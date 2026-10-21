/*
# Admin Dashboard — API Route Configuration Table

1. New Tables
- `api_routes` — stores admin-configured dynamic API endpoints.
  - `id` (uuid, PK)
  - `route_path` (text, unique) — e.g. "events", "news" — maps to /api/dynamic/[path]
  - `method` (text) — GET, POST, PUT, DELETE
  - `source_table` (text) — the database table this route queries
  - `query_type` (text) — "select_all", "select_by_id", "insert", "update", "delete"
  - `columns` (text[]) — which columns to return
  - `order_column` (text, nullable) — column to order by
  - `order_ascending` (boolean, default true)
  - `limit_count` (integer, nullable) — max rows to return
  - `is_active` (boolean, default true) — toggle API on/off
  - `requires_auth` (boolean, default false)
  - `description` (text, nullable)
  - `created_at`, `updated_at` (timestamptz)

- `admin_activity_log` — tracks admin actions for audit.
  - `id` (uuid, PK)
  - `action` (text) — e.g. "create_api", "toggle_feature", "delete_user"
  - `entity_type` (text) — e.g. "api_route", "home_feature", "user"
  - `entity_id` (text, nullable)
  - `details` (jsonb, nullable)
  - `created_at` (timestamptz)

2. Security
- Enable RLS on both tables.
- Allow anon + authenticated CRUD (admin dashboard is gated by frontend auth).
*/

CREATE TABLE IF NOT EXISTS api_routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_path text UNIQUE NOT NULL,
  method text NOT NULL DEFAULT 'GET',
  source_table text NOT NULL,
  query_type text NOT NULL DEFAULT 'select_all',
  columns text[] NOT NULL DEFAULT '{}',
  order_column text,
  order_ascending boolean NOT NULL DEFAULT true,
  limit_count integer,
  is_active boolean NOT NULL DEFAULT true,
  requires_auth boolean NOT NULL DEFAULT false,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE api_routes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_api_routes" ON api_routes;
CREATE POLICY "anon_select_api_routes" ON api_routes FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_api_routes" ON api_routes;
CREATE POLICY "auth_insert_api_routes" ON api_routes FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_api_routes" ON api_routes;
CREATE POLICY "auth_update_api_routes" ON api_routes FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_api_routes" ON api_routes;
CREATE POLICY "auth_delete_api_routes" ON api_routes FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_api_routes_path ON api_routes(route_path);
CREATE INDEX IF NOT EXISTS idx_api_routes_active ON api_routes(is_active);

CREATE TABLE IF NOT EXISTS admin_activity_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  details jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_activity_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_admin_log" ON admin_activity_log;
CREATE POLICY "anon_select_admin_log" ON admin_activity_log FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_admin_log" ON admin_activity_log;
CREATE POLICY "auth_insert_admin_log" ON admin_activity_log FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_admin_log_created ON admin_activity_log(created_at DESC);

-- Seed some default API route configurations
INSERT INTO api_routes (route_path, method, source_table, query_type, columns, order_column, order_ascending, limit_count, is_active, requires_auth, description) VALUES
  ('posts', 'GET', 'posts', 'select_all', ARRAY['id','title','description','location','created_at','image_url'], 'created_at', false, 50, true, false, 'Fetch all feed posts'),
  ('opportunities', 'GET', 'opportunities', 'select_all', ARRAY['id','title','description','location','deadline','type'], 'created_at', false, 50, true, false, 'Fetch all opportunities'),
  ('events', 'GET', 'community_events', 'select_all', ARRAY['id','title','description','location','date','organizer'], 'date', true, 50, true, false, 'Fetch community events'),
  ('scholarships', 'GET', 'scholarships', 'select_all', ARRAY['id','title','description','amount','deadline','eligibility'], 'created_at', false, 50, true, false, 'Fetch scholarships'),
  ('jobs', 'GET', 'jobs', 'select_all', ARRAY['id','title','description','organization','salary','last_date'], 'created_at', false, 50, true, false, 'Fetch job listings'),
  ('organizations', 'GET', 'organizations', 'select_all', ARRAY['id','name','description','type','location'], 'name', true, 100, true, false, 'Fetch organizations'),
  ('users', 'GET', 'user_profiles', 'select_all', ARRAY['user_id','mobile','email','full_name','role','city','state','created_at'], 'created_at', false, 100, true, true, 'Fetch user profiles (auth required)')
ON CONFLICT (route_path) DO NOTHING;
