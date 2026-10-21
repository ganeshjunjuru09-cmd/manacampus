CREATE TABLE IF NOT EXISTS frontend_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  config_key text UNIQUE NOT NULL,
  section text NOT NULL DEFAULT 'home',
  label text NOT NULL,
  value text NOT NULL DEFAULT 'true',
  is_enabled boolean NOT NULL DEFAULT true,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE frontend_config ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_frontend_config" ON frontend_config;
CREATE POLICY "anon_select_frontend_config" ON frontend_config FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_frontend_config" ON frontend_config;
CREATE POLICY "auth_update_frontend_config" ON frontend_config FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_insert_frontend_config" ON frontend_config;
CREATE POLICY "auth_insert_frontend_config" ON frontend_config FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_frontend_config" ON frontend_config;
CREATE POLICY "auth_delete_frontend_config" ON frontend_config FOR DELETE
  TO authenticated USING (true);

INSERT INTO frontend_config (config_key, section, label, value, is_enabled, description) VALUES
('show_search_bar', 'home', 'Search Bar', 'true', true, 'Show search bar on home screen'),
('show_notification_ticker', 'home', 'Notification Ticker', 'true', true, 'Scrolling notification ticker on home'),
('show_featured_carousel', 'home', 'Featured Carousel', 'true', true, 'Featured content carousel on home'),
('show_role_switcher', 'home', 'Role Switcher', 'true', true, 'Student/Volunteer role switcher'),
('show_lokacore_chatbot', 'home', 'AI Chatbot', 'true', true, 'Lokacore AI assistant widget'),
('show_community_section', 'home', 'Community Section', 'true', true, 'Community events and drives section'),
('show_nearby_services', 'home', 'Nearby Services', 'true', true, 'Nearby services section'),
('show_organizations', 'home', 'Organizations', 'true', true, 'Organizations section on home'),
('show_opportunities', 'home', 'Opportunities', 'true', true, 'Jobs and scholarships section'),
('feeds_swipe_mode', 'feeds', 'Swipe Mode', 'fullscreen', true, 'fullscreen = one feed at a time, list = scrollable list'),
('feeds_show_discovery', 'feeds', 'Discovery Header', 'true', true, 'Show discovery header in feeds'),
('feeds_show_trending', 'feeds', 'Trending Tab', 'true', true, 'Show trending sort option'),
('feeds_enable_comments', 'feeds', 'Comments', 'true', true, 'Allow comments on feed posts'),
('feeds_enable_share', 'feeds', 'Share Button', 'true', true, 'Show share button on feed posts'),
('feeds_enable_speak', 'feeds', 'Text-to-Speech', 'true', true, 'Read aloud feature on feed posts'),
('nav_show_feeds', 'navigation', 'Feeds Tab', 'true', true, 'Show Feeds in bottom navigation'),
('nav_show_more', 'navigation', 'More Tab', 'true', true, 'Show More in bottom navigation'),
('nav_show_create', 'navigation', 'Create Button', 'true', true, 'Show create button in navigation'),
('app_primary_color', 'theme', 'Primary Color', '#0d4e4a', true, 'Main brand color (hex)'),
('app_show_footer', 'layout', 'Site Footer', 'true', true, 'Show footer with links'),
('app_enable_offline', 'pwa', 'Offline Mode', 'true', true, 'Service worker offline support'),
('app_enable_haptics', 'pwa', 'Haptic Feedback', 'true', true, 'Vibration feedback on mobile')
ON CONFLICT (config_key) DO NOTHING;