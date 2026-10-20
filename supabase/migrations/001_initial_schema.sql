-- ============================================================
-- Lokasathi — 001: Initial Schema
-- ============================================================
-- Run this in the Supabase SQL Editor (Dashboard > SQL > New Query).
-- All statements are idempotent — safe to re-run.
-- ============================================================

-- Profiles table — linked to Supabase Auth
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  avatar_url text,
  location text,
  city text,
  state text,
  bio text,
  preferred_language text NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'te', 'hi')),
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'volunteer', 'both')),
  education text,
  college text,
  course text,
  skills text[],
  volunteer_interests text[],
  availability text,
  date_of_birth text,
  gender text,
  username text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Colleges table — AP education dataset
CREATE TABLE IF NOT EXISTS colleges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inst_code text UNIQUE,
  name text NOT NULL,
  telugu_name text,
  college_type text NOT NULL DEFAULT 'degree' CHECK (college_type IN ('university', 'engineering', 'degree', 'medical', 'law', 'pharmacy')),
  location text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  courses text[] NOT NULL DEFAULT '{}',
  website text,
  affiliated_to text,
  course_type text,
  trust_badge text NOT NULL DEFAULT 'verified',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Institutes table — AP education dataset
CREATE TABLE IF NOT EXISTS institutes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inst_code text UNIQUE,
  name text NOT NULL,
  telugu_name text,
  category text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  contact text,
  website text,
  affiliated_to text,
  course_type text,
  trust_badge text NOT NULL DEFAULT 'verified',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Posts table — feed/news content
CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  title text NOT NULL,
  content text NOT NULL,
  full_content text,
  image_url text,
  thumbnail_url text,
  category text NOT NULL DEFAULT 'announcement' CHECK (category IN (
    'government-update', 'scholarship', 'job', 'internship', 'college-update',
    'blood-request', 'medical-camp', 'community-event', 'animal-welfare',
    'annadanam', 'announcement', 'health-resource'
  )),
  category_label text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  source text NOT NULL DEFAULT '',
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'te', 'hi')),
  is_trending boolean NOT NULL DEFAULT false,
  is_live boolean NOT NULL DEFAULT false,
  published_date text NOT NULL DEFAULT '',
  published_time text NOT NULL DEFAULT '',
  action_href text,
  action_label text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Comments table
CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT '',
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Auto-update trigger for updated_at on all tables
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS profiles_updated_at ON profiles;
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS colleges_updated_at ON colleges;
CREATE TRIGGER colleges_updated_at BEFORE UPDATE ON colleges
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS institutes_updated_at ON institutes;
CREATE TRIGGER institutes_updated_at BEFORE UPDATE ON institutes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS posts_updated_at ON posts;
CREATE TRIGGER posts_updated_at BEFORE UPDATE ON posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS comments_updated_at ON comments;
CREATE TRIGGER comments_updated_at BEFORE UPDATE ON comments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
