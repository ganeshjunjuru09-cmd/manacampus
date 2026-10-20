-- User profiles table for storing registered users and their roles.
-- Supports both OTP (mobile) login and Google OAuth login.
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text UNIQUE NOT NULL,
  mobile text,
  email text,
  full_name text,
  photo_url text,
  role text NOT NULL DEFAULT 'student',
  provider text NOT NULL DEFAULT 'otp',
  education text,
  college text,
  course text,
  skills text[],
  volunteer_interests text[],
  availability text,
  date_of_birth text,
  gender text,
  preferred_language text NOT NULL DEFAULT 'en',
  city text,
  state text,
  bio text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_user_profiles" ON user_profiles;
CREATE POLICY "anon_select_user_profiles" ON user_profiles FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_user_profiles" ON user_profiles;
CREATE POLICY "auth_insert_user_profiles" ON user_profiles FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_user_profiles" ON user_profiles;
CREATE POLICY "auth_update_user_profiles" ON user_profiles FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_user_profiles" ON user_profiles;
CREATE POLICY "auth_delete_user_profiles" ON user_profiles FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_mobile ON user_profiles(mobile);
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON user_profiles(email);

DROP TRIGGER IF EXISTS user_profiles_updated_at ON user_profiles;
CREATE TRIGGER user_profiles_updated_at BEFORE UPDATE ON user_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Seed demo user profiles matching the demo OTP accounts
INSERT INTO user_profiles (user_id, mobile, full_name, role, provider, city, state, preferred_language) VALUES
  ('LS000001', '9999999999', 'Demo Student', 'student', 'otp', 'Visakhapatnam', 'Andhra Pradesh', 'en'),
  ('LS000002', '9999999998', 'Demo Volunteer', 'volunteer', 'otp', 'Vijayawada', 'Andhra Pradesh', 'en'),
  ('LS000003', '9999999997', 'Demo Both', 'both', 'otp', 'Tirupati', 'Andhra Pradesh', 'te')
ON CONFLICT (user_id) DO NOTHING;
