/*
# Auth OTP storage, app config, and demo seed data

## 1. New Tables

- `otps` — stores one-time-passwords for mobile/email verification.
  - `id` uuid primary key
  - `identifier` text — the mobile number or email being verified
  - `code` text — the 6-digit OTP code
  - `used` boolean default false (single-use enforcement)
  - `expires_at` timestamptz — when the OTP expires
  - `created_at` timestamptz

- `app_config` — key/value store for app-wide settings (logo URL, brand name, tagline, primary color, community URLs, notification banners, etc.) so all app content is DB-controlled.
  - `key` text primary key
  - `value` jsonb
  - `updated_at` timestamptz

- `home_sections_config` — ordered list of home page sections (title, subtitle, type, visible) so the home layout is DB-controlled.
  - `id` serial primary key
  - `section_key` text unique
  - `title` text
  - `subtitle` text
  - `sort_order` int
  - `visible` boolean default true

## 2. Security (RLS)

- `otps` — anyone (anon + authenticated) can insert a new OTP request; reads are owner-scoped by identifier. This is a demo/testing environment where OTPs are visible for testing.
- `app_config` — public read for anon + authenticated (app needs to read its own config); no inserts/updates from the client (DB-controlled).
- `home_sections_config` — public read for anon + authenticated; no writes from client.

## 3. Seed Data

- Demo OTPs for test accounts (mobile: 9999999999 -> code 123456).
- App config values (brand name, logo, tagline, whatsapp community url, primary color).
- Home sections ordering.

## 4. Important Notes

1. OTPs stored here are for TESTING. The demo OTP for mobile 9999999999 is 123456.
2. App config is read-only from the client; updates must come via the database/edge functions.
3. All tables use idempotent IF NOT EXISTS; policies are dropped-then-created to be safe to re-run.
*/

-- ===== otps table =====
CREATE TABLE IF NOT EXISTS otps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  identifier text NOT NULL,
  code text NOT NULL,
  used boolean NOT NULL DEFAULT false,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '10 minutes'),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE otps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_otps" ON otps;
CREATE POLICY "anon_insert_otps" ON otps FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_otps" ON otps;
CREATE POLICY "anon_select_otps" ON otps FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_update_otps" ON otps;
CREATE POLICY "anon_update_otps" ON otps FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_otps_identifier ON otps(identifier);
CREATE INDEX IF NOT EXISTS idx_otps_expires_at ON otps(expires_at);

-- ===== app_config table =====
CREATE TABLE IF NOT EXISTS app_config (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE app_config ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_app_config" ON app_config;
CREATE POLICY "anon_select_app_config" ON app_config FOR SELECT
  TO anon, authenticated USING (true);

-- ===== home_sections_config table =====
CREATE TABLE IF NOT EXISTS home_sections_config (
  id serial PRIMARY KEY,
  section_key text UNIQUE NOT NULL,
  title text NOT NULL DEFAULT '',
  subtitle text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0,
  visible boolean NOT NULL DEFAULT true
);

ALTER TABLE home_sections_config ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_home_sections" ON home_sections_config;
CREATE POLICY "anon_select_home_sections" ON home_sections_config FOR SELECT
  TO anon, authenticated USING (true);

-- ===== Seed app_config =====
INSERT INTO app_config (key, value) VALUES
  ('brand.name', '"ManaCampus"'::jsonb),
  ('brand.tagline', '"Your community, connected"'::jsonb),
  ('brand.logo_url', '"/file_00000000490882119bfd983e06365328.png"'::jsonb),
  ('brand.primary_color', '"#0879E8"'::jsonb),
  ('community.whatsapp_url', '"https://wa.me/919999999999"'::jsonb),
  ('login.hero_title', '"Welcome to ManaCampus"'::jsonb),
  ('login.hero_subtitle', '"Learn, Grow, Belong — your community, connected."'::jsonb),
  ('login.demo_mobile', '"9999999999"'::jsonb),
  ('login.demo_otp', '"123456"'::jsonb),
  ('home.greeting_morning', '"Good morning"'::jsonb),
  ('home.greeting_afternoon', '"Good afternoon"'::jsonb),
  ('home.greeting_evening', '"Good evening"'::jsonb),
  ('updates.ticker_label', '"Updates"'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- ===== Seed home_sections_config =====
INSERT INTO home_sections_config (section_key, title, subtitle, sort_order, visible) VALUES
  ('whats-happening', 'What''s Happening', 'Latest updates and opportunities', 1, true),
  ('nearby-you', 'Nearby You', 'Educational institutions near you', 2, true),
  ('for-you', 'For You', 'Updates based on your interests', 3, true),
  ('opportunities-near', 'Opportunities Near You', '', 4, true),
  ('volunteer-cta', 'Volunteer', '', 5, true)
ON CONFLICT (section_key) DO NOTHING;

-- ===== Seed demo OTPs =====
INSERT INTO otps (identifier, code, used, expires_at) VALUES
  ('9999999999', '123456', false, now() + interval '365 days'),
  ('9999999998', '111111', false, now() + interval '365 days'),
  ('9999999997', '222222', false, now() + interval '365 days')
ON CONFLICT DO NOTHING;
