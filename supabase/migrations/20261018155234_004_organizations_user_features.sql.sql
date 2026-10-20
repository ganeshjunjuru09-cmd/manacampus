/*
# Organizations, Saved Posts, Likes, Blood Donor Profiles

## What this migration does
1. Creates `organizations` table — normalized hub for NGOs, government departments, colleges, and other entities that author posts, run drives, organize camps, etc.
2. Creates `saved_posts` join table — user bookmarks for feed posts (replaces localStorage).
3. Creates `post_likes` table — like/heart tracking for posts.
4. Creates `blood_donor_profiles` table — per-user blood donation availability and preferences (replaces sessionStorage).

## New tables and columns

### organizations
- id (uuid PK)
- name (text, not null)
- telugu_name (text, nullable — bilingual support)
- type (enum: ngo, government, college, hospital, community, company, other)
- verification_status (enum: unverified, mobile-verified, email-verified, identity-verified, organization-verified, official-organization, official-government)
- description (text)
- logo_url (text)
- website (text)
- contact_phone (text)
- contact_email (text)
- location (text)
- city (text)
- state (text)
- trust_badge (text, default 'verified')
- created_at, updated_at (timestamptz)

### saved_posts
- id (uuid PK)
- user_id (uuid FK → profiles, ON DELETE CASCADE)
- post_id (uuid FK → posts, ON DELETE CASCADE)
- created_at (timestamptz)
- UNIQUE(user_id, post_id) — one save per user per post

### post_likes
- id (uuid PK)
- user_id (uuid FK → profiles, ON DELETE CASCADE)
- post_id (uuid FK → posts, ON DELETE CASCADE)
- created_at (timestamptz)
- UNIQUE(user_id, post_id)

### blood_donor_profiles
- id (uuid PK)
- user_id (uuid FK → profiles, ON DELETE CASCADE, UNIQUE — one donor profile per user)
- available_to_donate (boolean, default true)
- blood_group (text, CHECK: A+, A-, B+, B-, AB+, AB-, O+, O-, unknown)
- last_donation_date (date, nullable)
- city (text)
- preferred_radius_km (integer, default 10)
- contact_preference (text, CHECK: phone, email, both)
- willing_to_receive_requests (boolean, default true)
- profile_updated_at (timestamptz)
- created_at, updated_at

## Security
- organizations: public read (anon + authenticated), authenticated write.
- saved_posts: owner-scoped CRUD (user can only see/manage their own saves).
- post_likes: owner-scoped CRUD.
- blood_donor_profiles: owner-scoped CRUD.
- All owner-scoped tables use DEFAULT auth.uid() on user_id.
*/

-- ============================================================
-- organizations
-- ============================================================
CREATE TABLE IF NOT EXISTS organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  telugu_name text,
  type text NOT NULL DEFAULT 'ngo' CHECK (type IN ('ngo', 'government', 'college', 'hospital', 'community', 'company', 'other')),
  verification_status text NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified', 'mobile-verified', 'email-verified', 'identity-verified', 'organization-verified', 'official-organization', 'official-government')),
  description text NOT NULL DEFAULT '',
  logo_url text,
  website text,
  contact_phone text,
  contact_email text,
  location text NOT NULL DEFAULT '',
  city text,
  state text,
  trust_badge text NOT NULL DEFAULT 'verified',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_organizations" ON organizations;
CREATE POLICY "anon_read_organizations" ON organizations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_organizations" ON organizations;
CREATE POLICY "auth_insert_organizations" ON organizations FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_organizations" ON organizations;
CREATE POLICY "auth_update_organizations" ON organizations FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_organizations" ON organizations;
CREATE POLICY "auth_delete_organizations" ON organizations FOR DELETE
  TO authenticated USING (true);

-- ============================================================
-- saved_posts
-- ============================================================
CREATE TABLE IF NOT EXISTS saved_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  post_id uuid NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, post_id)
);

ALTER TABLE saved_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_saved_posts" ON saved_posts;
CREATE POLICY "select_own_saved_posts" ON saved_posts FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_saved_posts" ON saved_posts;
CREATE POLICY "insert_own_saved_posts" ON saved_posts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_saved_posts" ON saved_posts;
CREATE POLICY "delete_own_saved_posts" ON saved_posts FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- post_likes
-- ============================================================
CREATE TABLE IF NOT EXISTS post_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  post_id uuid NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, post_id)
);

ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_post_likes" ON post_likes;
CREATE POLICY "select_own_post_likes" ON post_likes FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_post_likes" ON post_likes;
CREATE POLICY "insert_own_post_likes" ON post_likes FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_post_likes" ON post_likes;
CREATE POLICY "delete_own_post_likes" ON post_likes FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- blood_donor_profiles
-- ============================================================
CREATE TABLE IF NOT EXISTS blood_donor_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  available_to_donate boolean NOT NULL DEFAULT true,
  blood_group text NOT NULL DEFAULT 'unknown' CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'unknown')),
  last_donation_date date,
  city text NOT NULL DEFAULT '',
  preferred_radius_km integer NOT NULL DEFAULT 10,
  contact_preference text NOT NULL DEFAULT 'phone' CHECK (contact_preference IN ('phone', 'email', 'both')),
  willing_to_receive_requests boolean NOT NULL DEFAULT true,
  profile_updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE blood_donor_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_blood_donor_profile" ON blood_donor_profiles;
CREATE POLICY "select_own_blood_donor_profile" ON blood_donor_profiles FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_blood_donor_profile" ON blood_donor_profiles;
CREATE POLICY "insert_own_blood_donor_profile" ON blood_donor_profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_blood_donor_profile" ON blood_donor_profiles;
CREATE POLICY "update_own_blood_donor_profile" ON blood_donor_profiles FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_blood_donor_profile" ON blood_donor_profiles;
CREATE POLICY "delete_own_blood_donor_profile" ON blood_donor_profiles FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- Update triggers
-- ============================================================
DROP TRIGGER IF EXISTS organizations_updated_at ON organizations;
CREATE TRIGGER organizations_updated_at BEFORE UPDATE ON organizations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS blood_donor_profiles_updated_at ON blood_donor_profiles;
CREATE TRIGGER blood_donor_profiles_updated_at BEFORE UPDATE ON blood_donor_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
