-- ============================================================
-- Lokasathi — 002: Indexes
-- ============================================================
-- Run after 001_initial_schema.sql in the Supabase SQL Editor.
-- Idempotent — uses IF NOT EXISTS.
-- ============================================================

-- Colleges indexes
CREATE INDEX IF NOT EXISTS idx_colleges_inst_code ON colleges(inst_code);
CREATE INDEX IF NOT EXISTS idx_colleges_name ON colleges(name);
CREATE INDEX IF NOT EXISTS idx_colleges_college_type ON colleges(college_type);
CREATE INDEX IF NOT EXISTS idx_colleges_affiliated_to ON colleges(affiliated_to);
CREATE INDEX IF NOT EXISTS idx_colleges_course_type ON colleges(course_type);

-- Institutes indexes
CREATE INDEX IF NOT EXISTS idx_institutes_inst_code ON institutes(inst_code);
CREATE INDEX IF NOT EXISTS idx_institutes_name ON institutes(name);
CREATE INDEX IF NOT EXISTS idx_institutes_category ON institutes(category);
CREATE INDEX IF NOT EXISTS idx_institutes_affiliated_to ON institutes(affiliated_to);
CREATE INDEX IF NOT EXISTS idx_institutes_course_type ON institutes(course_type);

-- Posts indexes
CREATE INDEX IF NOT EXISTS idx_posts_author_id ON posts(author_id);
CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_published_date ON posts(published_date DESC);
CREATE INDEX IF NOT EXISTS idx_posts_is_trending ON posts(is_trending) WHERE is_trending = true;
CREATE INDEX IF NOT EXISTS idx_posts_is_live ON posts(is_live) WHERE is_live = true;

-- Comments indexes
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments(user_id);
CREATE INDEX IF NOT EXISTS idx_comments_created_at ON comments(created_at DESC);

-- Profiles indexes
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username);
