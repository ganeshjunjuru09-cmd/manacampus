/*
# Services & Community Domain Tables

## What this migration does
Creates 8 tables for health services, animal welfare, emergency resources,
community drives, community events, legal resources, and health resources.

## New tables

### medical_camps
- id, title, specialty, date, time, location, city, district, organizer, organization_id (FK → organizations, nullable), free_checkups[], registration_open, max_participants, participants_registered, description, contact_phone

### animal_rescue_cases
- id, title, animal, category (rescue/adoption/lost-found), status (active/resolved/urgent), location, contact_phone, description, posted_at

### animal_welfare_orgs
- id, name, services[], verified, contact_phone, website, location, description

### emergency_resources
- id, category, label, number, availability, description

### community_drives
- id, title, type (blood-drive/food-drive/clothing-drive/service-drive), date, time, location, organizer, organization_id (FK, nullable), participants_registered, max_participants, items_needed[], description, contact_phone

### community_events
- id, title, telugu_title, date, time, location, organizer, organization_id (FK, nullable), description, image_url, max_participants, participants_registered, category

### legal_resources
- id, title, category, description, official_url, location, telugu_title

### health_resources
- id, title, category, description, official_url, location, telugu_title

## Security
- All tables: public read (anon + authenticated), authenticated write.
*/

-- ============================================================
-- medical_camps
-- ============================================================
CREATE TABLE IF NOT EXISTS medical_camps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  specialty text NOT NULL DEFAULT '',
  date text,
  time text,
  location text NOT NULL DEFAULT '',
  city text,
  district text,
  organizer text NOT NULL DEFAULT '',
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  free_checkups text[] NOT NULL DEFAULT '{}',
  registration_open boolean NOT NULL DEFAULT true,
  max_participants integer,
  participants_registered integer NOT NULL DEFAULT 0,
  description text NOT NULL DEFAULT '',
  contact_phone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE medical_camps ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_medical_camps" ON medical_camps;
CREATE POLICY "anon_read_medical_camps" ON medical_camps FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_medical_camps" ON medical_camps;
CREATE POLICY "auth_insert_medical_camps" ON medical_camps FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_medical_camps" ON medical_camps;
CREATE POLICY "auth_update_medical_camps" ON medical_camps FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_medical_camps" ON medical_camps;
CREATE POLICY "auth_delete_medical_camps" ON medical_camps FOR DELETE TO authenticated USING (true);

-- ============================================================
-- animal_rescue_cases
-- ============================================================
CREATE TABLE IF NOT EXISTS animal_rescue_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  animal text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'rescue' CHECK (category IN ('rescue', 'adoption', 'lost-found')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'resolved', 'urgent')),
  location text NOT NULL DEFAULT '',
  contact_phone text,
  description text NOT NULL DEFAULT '',
  posted_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE animal_rescue_cases ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_animal_rescue_cases" ON animal_rescue_cases;
CREATE POLICY "anon_read_animal_rescue_cases" ON animal_rescue_cases FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_animal_rescue_cases" ON animal_rescue_cases;
CREATE POLICY "auth_insert_animal_rescue_cases" ON animal_rescue_cases FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_animal_rescue_cases" ON animal_rescue_cases;
CREATE POLICY "auth_update_animal_rescue_cases" ON animal_rescue_cases FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_animal_rescue_cases" ON animal_rescue_cases;
CREATE POLICY "auth_delete_animal_rescue_cases" ON animal_rescue_cases FOR DELETE TO authenticated USING (true);

-- ============================================================
-- animal_welfare_orgs
-- ============================================================
CREATE TABLE IF NOT EXISTS animal_welfare_orgs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  services text[] NOT NULL DEFAULT '{}',
  verified boolean NOT NULL DEFAULT false,
  contact_phone text,
  website text,
  location text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE animal_welfare_orgs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_animal_welfare_orgs" ON animal_welfare_orgs;
CREATE POLICY "anon_read_animal_welfare_orgs" ON animal_welfare_orgs FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_animal_welfare_orgs" ON animal_welfare_orgs;
CREATE POLICY "auth_insert_animal_welfare_orgs" ON animal_welfare_orgs FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_animal_welfare_orgs" ON animal_welfare_orgs;
CREATE POLICY "auth_update_animal_welfare_orgs" ON animal_welfare_orgs FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_animal_welfare_orgs" ON animal_welfare_orgs;
CREATE POLICY "auth_delete_animal_welfare_orgs" ON animal_welfare_orgs FOR DELETE TO authenticated USING (true);

-- ============================================================
-- emergency_resources
-- ============================================================
CREATE TABLE IF NOT EXISTS emergency_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  label text NOT NULL,
  number text NOT NULL,
  availability text NOT NULL DEFAULT '24/7',
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE emergency_resources ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_emergency_resources" ON emergency_resources;
CREATE POLICY "anon_read_emergency_resources" ON emergency_resources FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_emergency_resources" ON emergency_resources;
CREATE POLICY "auth_insert_emergency_resources" ON emergency_resources FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_emergency_resources" ON emergency_resources;
CREATE POLICY "auth_update_emergency_resources" ON emergency_resources FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_emergency_resources" ON emergency_resources;
CREATE POLICY "auth_delete_emergency_resources" ON emergency_resources FOR DELETE TO authenticated USING (true);

-- ============================================================
-- community_drives
-- ============================================================
CREATE TABLE IF NOT EXISTS community_drives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL DEFAULT 'blood-drive' CHECK (type IN ('blood-drive', 'food-drive', 'clothing-drive', 'service-drive')),
  date text,
  time text,
  location text NOT NULL DEFAULT '',
  organizer text NOT NULL DEFAULT '',
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  participants_registered integer NOT NULL DEFAULT 0,
  max_participants integer,
  items_needed text[] NOT NULL DEFAULT '{}',
  description text NOT NULL DEFAULT '',
  contact_phone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE community_drives ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_community_drives" ON community_drives;
CREATE POLICY "anon_read_community_drives" ON community_drives FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_community_drives" ON community_drives;
CREATE POLICY "auth_insert_community_drives" ON community_drives FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_community_drives" ON community_drives;
CREATE POLICY "auth_update_community_drives" ON community_drives FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_community_drives" ON community_drives;
CREATE POLICY "auth_delete_community_drives" ON community_drives FOR DELETE TO authenticated USING (true);

-- ============================================================
-- community_events
-- ============================================================
CREATE TABLE IF NOT EXISTS community_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  date text,
  time text,
  location text NOT NULL DEFAULT '',
  organizer text NOT NULL DEFAULT '',
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  description text NOT NULL DEFAULT '',
  image_url text,
  max_participants integer,
  participants_registered integer NOT NULL DEFAULT 0,
  category text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE community_events ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_community_events" ON community_events;
CREATE POLICY "anon_read_community_events" ON community_events FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_community_events" ON community_events;
CREATE POLICY "auth_insert_community_events" ON community_events FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_community_events" ON community_events;
CREATE POLICY "auth_update_community_events" ON community_events FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_community_events" ON community_events;
CREATE POLICY "auth_delete_community_events" ON community_events FOR DELETE TO authenticated USING (true);

-- ============================================================
-- legal_resources
-- ============================================================
CREATE TABLE IF NOT EXISTS legal_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  category text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  official_url text,
  location text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE legal_resources ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_legal_resources" ON legal_resources;
CREATE POLICY "anon_read_legal_resources" ON legal_resources FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_legal_resources" ON legal_resources;
CREATE POLICY "auth_insert_legal_resources" ON legal_resources FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_legal_resources" ON legal_resources;
CREATE POLICY "auth_update_legal_resources" ON legal_resources FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_legal_resources" ON legal_resources;
CREATE POLICY "auth_delete_legal_resources" ON legal_resources FOR DELETE TO authenticated USING (true);

-- ============================================================
-- health_resources
-- ============================================================
CREATE TABLE IF NOT EXISTS health_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  category text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  official_url text,
  location text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE health_resources ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_health_resources" ON health_resources;
CREATE POLICY "anon_read_health_resources" ON health_resources FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_health_resources" ON health_resources;
CREATE POLICY "auth_insert_health_resources" ON health_resources FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_health_resources" ON health_resources;
CREATE POLICY "auth_update_health_resources" ON health_resources FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_health_resources" ON health_resources;
CREATE POLICY "auth_delete_health_resources" ON health_resources FOR DELETE TO authenticated USING (true);

-- ============================================================
-- Update triggers
-- ============================================================
DROP TRIGGER IF EXISTS medical_camps_updated_at ON medical_camps;
CREATE TRIGGER medical_camps_updated_at BEFORE UPDATE ON medical_camps
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS animal_rescue_cases_updated_at ON animal_rescue_cases;
CREATE TRIGGER animal_rescue_cases_updated_at BEFORE UPDATE ON animal_rescue_cases
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS animal_welfare_orgs_updated_at ON animal_welfare_orgs;
CREATE TRIGGER animal_welfare_orgs_updated_at BEFORE UPDATE ON animal_welfare_orgs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS community_drives_updated_at ON community_drives;
CREATE TRIGGER community_drives_updated_at BEFORE UPDATE ON community_drives
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS community_events_updated_at ON community_events;
CREATE TRIGGER community_events_updated_at BEFORE UPDATE ON community_events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS legal_resources_updated_at ON legal_resources;
CREATE TRIGGER legal_resources_updated_at BEFORE UPDATE ON legal_resources
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS health_resources_updated_at ON health_resources;
CREATE TRIGGER health_resources_updated_at BEFORE UPDATE ON health_resources
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
