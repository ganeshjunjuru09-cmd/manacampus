/*
# Home features table — full DB control of the home screen

## 1. New Table

- `home_features` — every section, card, quick action, CTA, and content block
  on the home screen is a row here. The admin can view, edit, delete, reorder,
  and toggle visibility of any feature without touching code.
  - `id` uuid primary key
  - `feature_key` text unique — stable identifier (e.g. 'whats-happening', 'hero-banner')
  - `section` text — which home area this belongs to ('hero', 'categories', 'quick-actions', 'section', 'cta', 'carousel', 'notification')
  - `title` text — display title
  - `subtitle` text — display subtitle/description
  - `icon` text — lucide icon name (e.g. 'GraduationCap')
  - `color` text — accent color key (blue/green/amber/rose/cyan/violet)
  - `href` text — link destination
  - `action_label` text — button label
  - `image_url` text — optional image
  - `sort_order` int — display order within its section
  - `visible` boolean — toggle on/off from DB
  - `metadata` jsonb — extra flexible fields (badge, trust_level, category, etc.)
  - `created_at` / `updated_at` timestamps

## 2. Security (RLS)

- Public read for anon + authenticated (the home screen must render for everyone).
- Writes (insert/update/delete) restricted to authenticated users — only logged-in
  admins can manage features. In a production app you'd further restrict to an
  admin role; for now authenticated-only is the enforced gate.

## 3. Seed Data

Seeds every home screen area: hero banner, opportunity categories, quick actions,
the five customizable sections, CTAs, and the featured carousel slides. Each row
is editable from the admin UI or directly in the database.

## 4. Important Notes

1. Every field that affects what the user sees on the home screen is a column or
   metadata key here — title, subtitle, icon, color, link, image, order, visibility.
2. The `metadata` jsonb column holds any extra per-feature fields so new content
   needs can be added without schema changes.
3. Idempotent: uses ON CONFLICT (feature_key) DO NOTHING.
*/

CREATE TABLE IF NOT EXISTS home_features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  feature_key text UNIQUE NOT NULL,
  section text NOT NULL DEFAULT 'section',
  title text NOT NULL DEFAULT '',
  subtitle text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'Sparkles',
  color text NOT NULL DEFAULT 'blue',
  href text NOT NULL DEFAULT '',
  action_label text NOT NULL DEFAULT '',
  image_url text,
  sort_order int NOT NULL DEFAULT 0,
  visible boolean NOT NULL DEFAULT true,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE home_features ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_home_features" ON home_features;
CREATE POLICY "anon_select_home_features" ON home_features FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_home_features" ON home_features;
CREATE POLICY "auth_insert_home_features" ON home_features FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_home_features" ON home_features;
CREATE POLICY "auth_update_home_features" ON home_features FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_home_features" ON home_features;
CREATE POLICY "auth_delete_home_features" ON home_features FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_home_features_section ON home_features(section);
CREATE INDEX IF NOT EXISTS idx_home_features_sort_order ON home_features(sort_order);
CREATE INDEX IF NOT EXISTS idx_home_features_visible ON home_features(visible);

-- updated_at trigger
DROP TRIGGER IF EXISTS home_features_updated_at ON home_features;
CREATE TRIGGER home_features_updated_at BEFORE UPDATE ON home_features
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ===== Seed: Hero banner =====
INSERT INTO home_features (feature_key, section, title, subtitle, icon, color, href, action_label, image_url, sort_order, visible, metadata) VALUES
  ('hero-banner', 'hero', 'Your community, connected', 'Learn, Grow, Belong — scholarships, jobs, volunteer drives, and trusted local services.', 'Sparkles', 'blue', '/discover', 'Explore', 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=400&w=800', 0, true, '{"badge": "Welcome to ManaCampus"}'::jsonb)
ON CONFLICT (feature_key) DO NOTHING;

-- ===== Seed: Opportunity Categories =====
INSERT INTO home_features (feature_key, section, title, subtitle, icon, color, href, action_label, sort_order, visible, metadata) VALUES
  ('cat-scholarships', 'categories', 'Scholarships', 'Funding for your education', 'Award', 'blue', '/student/scholarships', 'Browse', 1, true, '{}'::jsonb),
  ('cat-jobs', 'categories', 'Jobs & Internships', 'Work opportunities near you', 'Briefcase', 'green', '/student/jobs', 'Browse', 2, true, '{}'::jsonb),
  ('cat-government', 'categories', 'Government Schemes', 'Welfare & support programs', 'Landmark', 'amber', '/government', 'Browse', 3, true, '{}'::jsonb),
  ('cat-exams', 'categories', 'Exams & CETs', 'Test schedules and results', 'FileCheck', 'rose', '/student/exams-cets', 'Browse', 4, true, '{}'::jsonb),
  ('cat-colleges', 'categories', 'Colleges & Institutes', 'Find institutions near you', 'Building2', 'cyan', '/student/colleges', 'Browse', 5, true, '{}'::jsonb),
  ('cat-blood', 'categories', 'Blood Donation', 'Save lives in your community', 'Droplet', 'rose', '/services/blood-donation', 'Browse', 6, true, '{}'::jsonb),
  ('cat-medical', 'categories', 'Medical Camps', 'Free health check-ups', 'Stethoscope', 'green', '/services/medical-camps', 'Browse', 7, true, '{}'::jsonb),
  ('cat-volunteer', 'categories', 'Volunteer', 'Give back to your community', 'HandHeart', 'amber', '/volunteer', 'Browse', 8, true, '{}'::jsonb)
ON CONFLICT (feature_key) DO NOTHING;

-- ===== Seed: Quick Actions =====
INSERT INTO home_features (feature_key, section, title, subtitle, icon, color, href, action_label, sort_order, visible, metadata) VALUES
  ('qa-scholarships', 'quick-actions', 'Scholarships', '', 'Award', 'blue', '/student/scholarships', '', 1, true, '{}'::jsonb),
  ('qa-jobs', 'quick-actions', 'Jobs', '', 'Briefcase', 'green', '/student/jobs', '', 2, true, '{}'::jsonb),
  ('qa-exams', 'quick-actions', 'Exams', '', 'FileCheck', 'rose', '/student/exams-cets', '', 3, true, '{}'::jsonb),
  ('qa-colleges', 'quick-actions', 'Colleges', '', 'Building2', 'cyan', '/student/colleges', '', 4, true, '{}'::jsonb),
  ('qa-government', 'quick-actions', 'Schemes', '', 'Landmark', 'amber', '/government', '', 5, true, '{}'::jsonb),
  ('qa-blood', 'quick-actions', 'Blood', '', 'Droplet', 'rose', '/services/blood-donation', '', 6, true, '{}'::jsonb),
  ('qa-volunteer', 'quick-actions', 'Volunteer', '', 'HandHeart', 'amber', '/volunteer', '', 7, true, '{}'::jsonb)
ON CONFLICT (feature_key) DO NOTHING;

-- ===== Seed: Customizable Sections =====
INSERT INTO home_features (feature_key, section, title, subtitle, icon, color, href, action_label, sort_order, visible, metadata) VALUES
  ('whats-happening', 'section', 'What''s Happening', 'Latest updates and opportunities', 'Sparkles', 'blue', '', '', 1, true, '{"limit": 6}'::jsonb),
  ('nearby-you', 'section', 'Nearby You', 'Educational institutions near you', 'Building2', 'cyan', '', '', 2, true, '{"limit": 4}'::jsonb),
  ('for-you', 'section', 'For You', 'Updates based on your interests', 'HeartPulse', 'rose', '', '', 3, true, '{"limit": 6}'::jsonb),
  ('opportunities-near', 'section', 'Opportunities Near You', '', 'Briefcase', 'green', '', '', 4, true, '{"limit": 4}'::jsonb),
  ('volunteer-cta', 'section', 'Volunteer', '', 'HandHeart', 'amber', '/volunteer', 'Get Involved', 5, true, '{}'::jsonb)
ON CONFLICT (feature_key) DO NOTHING;

-- ===== Seed: CTA Banners =====
INSERT INTO home_features (feature_key, section, title, subtitle, icon, color, href, action_label, image_url, sort_order, visible, metadata) VALUES
  ('cta-campus-career', 'cta', 'Campus to Career', 'From classrooms to your dream career — explore internships, jobs, and mentorship.', 'Briefcase', 'blue', '/student/jobs', 'Start Now', 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=300&w=800', 1, true, '{}'::jsonb),
  ('cta-volunteer-drive', 'cta', 'Join a Volunteer Drive', 'Make a difference in your community. Find drives near you.', 'HandHeart', 'green', '/volunteer', 'Join Now', 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&h=300&w=800', 2, true, '{}'::jsonb)
ON CONFLICT (feature_key) DO NOTHING;

-- ===== Seed: Featured Carousel =====
INSERT INTO home_features (feature_key, section, title, subtitle, icon, color, href, action_label, image_url, sort_order, visible, metadata) VALUES
  ('carousel-scholarship', 'carousel', 'Scholarship Alert', 'AP Social Welfare Scholarship — up to ₹20,000/year', 'Award', 'blue', '/student/scholarships', 'Apply Now', 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&h=400&w=800', 1, true, '{"badge": "Trending"}'::jsonb),
  ('carousel-blood', 'carousel', 'Urgent: B+ Blood Needed', 'ARM Hospital, Visakhapatnam — emergency surgery', 'Droplet', 'rose', '/services/blood-donation', 'Donate Now', 'https://images.pexels.com/photos/3881113/pexels-photo-3881113.jpeg?auto=compress&cs=tinysrgb&h=400&w=800', 2, true, '{"badge": "Live"}'::jsonb),
  ('carousel-cleanup', 'carousel', 'Beach Cleanup Drive', 'Join 280+ volunteers at Rushikonda Beach', 'CalendarDays', 'green', '/community/events', 'Register', 'https://images.pexels.com/photos/36713500/pexels-photo-36713500.jpeg?auto=compress&cs=tinysrgb&h=400&w=800', 3, true, '{"badge": "Event"}'::jsonb)
ON CONFLICT (feature_key) DO NOTHING;

-- ===== Seed: Notification / Ticker =====
INSERT INTO home_features (feature_key, section, title, subtitle, icon, color, href, action_label, sort_order, visible, metadata) VALUES
  ('notif-ticker', 'notification', 'Updates', 'AP EAPCET counselling schedule released · Scholarship deadline Oct 31 · Beach cleanup this weekend', 'Sparkles', 'blue', '/updates', 'View All', 1, true, '{"ticker_label": "Updates"}'::jsonb)
ON CONFLICT (feature_key) DO NOTHING;
