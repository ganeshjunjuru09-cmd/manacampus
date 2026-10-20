-- ============================================================
-- Lokasathi — 003: Row Level Security
-- ============================================================
-- Run after 001_initial_schema.sql in the Supabase SQL Editor.
-- Idempotent — drops policies before creating.
--
-- Policy design:
--   profiles: owner-scoped (authenticated users see/edit only their own row)
--   colleges/institutes: public read, admin write (anon can read)
--   posts: public read, authenticated write (owner-scoped)
--   comments: public read, authenticated write (owner-scoped)
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE colleges ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutes ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- profiles: owner-scoped CRUD
-- ============================================================
DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "delete_own_profile" ON profiles;
CREATE POLICY "delete_own_profile" ON profiles FOR DELETE
  TO authenticated USING (auth.uid() = id);

-- ============================================================
-- colleges: public read, authenticated insert/update/delete
-- ============================================================
DROP POLICY IF EXISTS "anon_read_colleges" ON colleges;
CREATE POLICY "anon_read_colleges" ON colleges FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_colleges" ON colleges;
CREATE POLICY "auth_insert_colleges" ON colleges FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_colleges" ON colleges;
CREATE POLICY "auth_update_colleges" ON colleges FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_colleges" ON colleges;
CREATE POLICY "auth_delete_colleges" ON colleges FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- institutes: public read, authenticated insert/update/delete
-- ============================================================
DROP POLICY IF EXISTS "anon_read_institutes" ON institutes;
CREATE POLICY "anon_read_institutes" ON institutes FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_institutes" ON institutes;
CREATE POLICY "auth_insert_institutes" ON institutes FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_institutes" ON institutes;
CREATE POLICY "auth_update_institutes" ON institutes FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_institutes" ON institutes;
CREATE POLICY "auth_delete_institutes" ON institutes FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- posts: public read, authenticated write (owner-scoped)
-- ============================================================
DROP POLICY IF EXISTS "anon_read_posts" ON posts;
CREATE POLICY "anon_read_posts" ON posts FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_posts" ON posts;
CREATE POLICY "auth_insert_posts" ON posts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = author_id);

DROP POLICY IF EXISTS "auth_update_own_posts" ON posts;
CREATE POLICY "auth_update_own_posts" ON posts FOR UPDATE
  TO authenticated USING (auth.uid() = author_id) WITH CHECK (auth.uid() = author_id);

DROP POLICY IF EXISTS "auth_delete_own_posts" ON posts;
CREATE POLICY "auth_delete_own_posts" ON posts FOR DELETE
  TO authenticated USING (auth.uid() = author_id);

-- ============================================================
-- comments: public read, authenticated write (owner-scoped)
-- ============================================================
DROP POLICY IF EXISTS "anon_read_comments" ON comments;
CREATE POLICY "anon_read_comments" ON comments FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_comments" ON comments;
CREATE POLICY "auth_insert_comments" ON comments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "auth_delete_own_comments" ON comments;
CREATE POLICY "auth_delete_own_comments" ON comments FOR DELETE
  TO authenticated USING (auth.uid() = user_id);
