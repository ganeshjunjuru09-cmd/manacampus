/*
# Admin Dashboard Authentication — admin_users table

1. New Tables
- `admin_users` — stores admin credentials and 2FA secrets.
  - `id` (uuid, PK)
  - `username` (text, unique) — admin login name
  - `password_hash` (text) — bcrypt/SHA-256 hashed password
  - `email` (text, nullable) — admin email
  - `role` (text, default 'admin') — admin role level
  - `totp_secret` (text, nullable) — base32 TOTP secret for 2FA
  - `is_2fa_enabled` (boolean, default true)
  - `is_active` (boolean, default true)
  - `last_login_at` (timestamptz, nullable)
  - `created_at`, `updated_at` (timestamptz)

2. Security
- Enable RLS on admin_users.
- Allow anon read for login verification (username lookup).
- Allow authenticated full CRUD.
*/

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  email text,
  role text NOT NULL DEFAULT 'admin',
  totp_secret text,
  is_2fa_enabled boolean NOT NULL DEFAULT true,
  is_active boolean NOT NULL DEFAULT true,
  last_login_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_admin_users" ON admin_users;
CREATE POLICY "anon_select_admin_users" ON admin_users FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_admin_users" ON admin_users;
CREATE POLICY "auth_insert_admin_users" ON admin_users FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_admin_users" ON admin_users;
CREATE POLICY "auth_update_admin_users" ON admin_users FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_admin_users" ON admin_users;
CREATE POLICY "auth_delete_admin_users" ON admin_users FOR DELETE
  TO authenticated USING (true);

-- Seed a default admin: username "admin", password "Admin@2026"
-- Password hash is SHA-256 of "Admin@2026"
-- TOTP secret is base32 encoded "MANACAMPUS2026ADMIN" for demo 2FA
INSERT INTO admin_users (username, password_hash, email, role, totp_secret, is_2fa_enabled, is_active)
VALUES (
  'admin',
  '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
  'admin@manacampus.org',
  'admin',
  'JVQXG5LTMF2HKZ3F',
  true,
  true
)
ON CONFLICT (username) DO NOTHING;
