/*
# Community Forum & Moderation Tables

## What this migration does
Creates 3 tables for the community discussion forum: discussion posts, replies, and post reports (moderation).

## New tables

### discussion_posts
- id, user_id (FK → profiles, nullable), author_name, title, category (10-enum: student, education, admissions, community-issues, volunteer, blood-donation, government-schemes, jobs, events, general), content, likes, helpful_count, trust_badge, created_at, updated_at

### discussion_replies
- id, post_id (FK → discussion_posts, CASCADE), user_id (FK → profiles, nullable), author_name, content, likes, created_at, updated_at

### post_reports
- id, reporter_id (FK → profiles, nullable), target_type (post/comment/reply), target_id (uuid), reason (7-enum: abuse, harassment, spam, fraud-scam, misleading, personal-info, inappropriate), description, status (pending/reviewed/actioned/dismissed), created_at

## Security
- discussion_posts: public read, authenticated write (owner-scoped).
- discussion_replies: public read, authenticated write (owner-scoped).
- post_reports: authenticated insert (owner-scoped), owner can see their own reports.
*/

-- ============================================================
-- discussion_posts
-- ============================================================
CREATE TABLE IF NOT EXISTS discussion_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT '',
  title text NOT NULL,
  category text NOT NULL DEFAULT 'general' CHECK (category IN ('student', 'education', 'admissions', 'community-issues', 'volunteer', 'blood-donation', 'government-schemes', 'jobs', 'events', 'general')),
  content text NOT NULL,
  likes integer NOT NULL DEFAULT 0,
  helpful_count integer NOT NULL DEFAULT 0,
  trust_badge text NOT NULL DEFAULT 'community',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE discussion_posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_discussion_posts" ON discussion_posts;
CREATE POLICY "anon_read_discussion_posts" ON discussion_posts FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_discussion_posts" ON discussion_posts;
CREATE POLICY "auth_insert_discussion_posts" ON discussion_posts FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "auth_update_own_discussion_posts" ON discussion_posts;
CREATE POLICY "auth_update_own_discussion_posts" ON discussion_posts FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "auth_delete_own_discussion_posts" ON discussion_posts;
CREATE POLICY "auth_delete_own_discussion_posts" ON discussion_posts FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- discussion_replies
-- ============================================================
CREATE TABLE IF NOT EXISTS discussion_replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES discussion_posts(id) ON DELETE CASCADE,
  user_id uuid DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT '',
  content text NOT NULL,
  likes integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE discussion_replies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_discussion_replies" ON discussion_replies;
CREATE POLICY "anon_read_discussion_replies" ON discussion_replies FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_discussion_replies" ON discussion_replies;
CREATE POLICY "auth_insert_discussion_replies" ON discussion_replies FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "auth_update_own_discussion_replies" ON discussion_replies;
CREATE POLICY "auth_update_own_discussion_replies" ON discussion_replies FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "auth_delete_own_discussion_replies" ON discussion_replies;
CREATE POLICY "auth_delete_own_discussion_replies" ON discussion_replies FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- post_reports
-- ============================================================
CREATE TABLE IF NOT EXISTS post_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id uuid DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE SET NULL,
  target_type text NOT NULL CHECK (target_type IN ('post', 'comment', 'reply')),
  target_id uuid NOT NULL,
  reason text NOT NULL CHECK (reason IN ('abuse', 'harassment', 'spam', 'fraud-scam', 'misleading', 'personal-info', 'inappropriate')),
  description text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'actioned', 'dismissed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE post_reports ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_post_reports" ON post_reports;
CREATE POLICY "select_own_post_reports" ON post_reports FOR SELECT TO authenticated USING (auth.uid() = reporter_id);
DROP POLICY IF EXISTS "insert_own_post_reports" ON post_reports;
CREATE POLICY "insert_own_post_reports" ON post_reports FOR INSERT TO authenticated WITH CHECK (auth.uid() = reporter_id);

-- ============================================================
-- Update triggers
-- ============================================================
DROP TRIGGER IF EXISTS discussion_posts_updated_at ON discussion_posts;
CREATE TRIGGER discussion_posts_updated_at BEFORE UPDATE ON discussion_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS discussion_replies_updated_at ON discussion_replies;
CREATE TRIGGER discussion_replies_updated_at BEFORE UPDATE ON discussion_replies
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
