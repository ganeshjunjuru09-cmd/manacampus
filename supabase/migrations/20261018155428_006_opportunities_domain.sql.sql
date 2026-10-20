/*
# Opportunities Domain Tables

## What this migration does
Creates 5 tables for scholarships, student internships, student jobs,
volunteer opportunities, and donation drives.

## New tables

### scholarships
- id, title, telugu_title, organization, eligibility[], amount, last_date, category, official_url, description, trust_badge

### student_internships
- id, title, company, category, location, duration, stipend, skills_required[], official_url, description

### student_jobs
- id, title, organization, category, location, salary_range, type (full-time/part-time/contract/internship), skills_required[], official_url, description

### volunteer_opportunities
- id, title, organization, organization_id (FK → organizations, nullable), cause, location, commitment (one-time/weekly/monthly/flexible), skills_needed[], contact_phone, description, telugu_title

### donation_drives
- id, title, organization, organization_id (FK → organizations, nullable), category, location, date, items_needed[], contact_phone, description, telugu_title

## Security
- All tables: public read (anon + authenticated), authenticated write.
*/

-- ============================================================
-- scholarships
-- ============================================================
CREATE TABLE IF NOT EXISTS scholarships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  organization text NOT NULL DEFAULT '',
  eligibility text[] NOT NULL DEFAULT '{}',
  amount text NOT NULL DEFAULT '',
  last_date text,
  category text NOT NULL DEFAULT '',
  official_url text,
  description text NOT NULL DEFAULT '',
  trust_badge text NOT NULL DEFAULT 'verified',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE scholarships ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_scholarships" ON scholarships;
CREATE POLICY "anon_read_scholarships" ON scholarships FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_scholarships" ON scholarships;
CREATE POLICY "auth_insert_scholarships" ON scholarships FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_scholarships" ON scholarships;
CREATE POLICY "auth_update_scholarships" ON scholarships FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_scholarships" ON scholarships;
CREATE POLICY "auth_delete_scholarships" ON scholarships FOR DELETE TO authenticated USING (true);

-- ============================================================
-- student_internships
-- ============================================================
CREATE TABLE IF NOT EXISTS student_internships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  company text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  duration text,
  stipend text,
  skills_required text[] NOT NULL DEFAULT '{}',
  official_url text,
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE student_internships ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_student_internships" ON student_internships;
CREATE POLICY "anon_read_student_internships" ON student_internships FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_student_internships" ON student_internships;
CREATE POLICY "auth_insert_student_internships" ON student_internships FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_student_internships" ON student_internships;
CREATE POLICY "auth_update_student_internships" ON student_internships FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_student_internships" ON student_internships;
CREATE POLICY "auth_delete_student_internships" ON student_internships FOR DELETE TO authenticated USING (true);

-- ============================================================
-- student_jobs
-- ============================================================
CREATE TABLE IF NOT EXISTS student_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  organization text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  salary_range text,
  type text CHECK (type IN ('full-time', 'part-time', 'contract', 'internship')),
  skills_required text[] NOT NULL DEFAULT '{}',
  official_url text,
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE student_jobs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_student_jobs" ON student_jobs;
CREATE POLICY "anon_read_student_jobs" ON student_jobs FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_student_jobs" ON student_jobs;
CREATE POLICY "auth_insert_student_jobs" ON student_jobs FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_student_jobs" ON student_jobs;
CREATE POLICY "auth_update_student_jobs" ON student_jobs FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_student_jobs" ON student_jobs;
CREATE POLICY "auth_delete_student_jobs" ON student_jobs FOR DELETE TO authenticated USING (true);

-- ============================================================
-- volunteer_opportunities
-- ============================================================
CREATE TABLE IF NOT EXISTS volunteer_opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  organization text NOT NULL DEFAULT '',
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  cause text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  commitment text NOT NULL DEFAULT 'flexible' CHECK (commitment IN ('one-time', 'weekly', 'monthly', 'flexible')),
  skills_needed text[] NOT NULL DEFAULT '{}',
  contact_phone text,
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE volunteer_opportunities ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_volunteer_opportunities" ON volunteer_opportunities;
CREATE POLICY "anon_read_volunteer_opportunities" ON volunteer_opportunities FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_volunteer_opportunities" ON volunteer_opportunities;
CREATE POLICY "auth_insert_volunteer_opportunities" ON volunteer_opportunities FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_volunteer_opportunities" ON volunteer_opportunities;
CREATE POLICY "auth_update_volunteer_opportunities" ON volunteer_opportunities FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_volunteer_opportunities" ON volunteer_opportunities;
CREATE POLICY "auth_delete_volunteer_opportunities" ON volunteer_opportunities FOR DELETE TO authenticated USING (true);

-- ============================================================
-- donation_drives
-- ============================================================
CREATE TABLE IF NOT EXISTS donation_drives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  organization text NOT NULL DEFAULT '',
  organization_id uuid REFERENCES organizations(id) ON DELETE SET NULL,
  category text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  date text,
  items_needed text[] NOT NULL DEFAULT '{}',
  contact_phone text,
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE donation_drives ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_donation_drives" ON donation_drives;
CREATE POLICY "anon_read_donation_drives" ON donation_drives FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_donation_drives" ON donation_drives;
CREATE POLICY "auth_insert_donation_drives" ON donation_drives FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_donation_drives" ON donation_drives;
CREATE POLICY "auth_update_donation_drives" ON donation_drives FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_donation_drives" ON donation_drives;
CREATE POLICY "auth_delete_donation_drives" ON donation_drives FOR DELETE TO authenticated USING (true);

-- ============================================================
-- Update triggers
-- ============================================================
DROP TRIGGER IF EXISTS scholarships_updated_at ON scholarships;
CREATE TRIGGER scholarships_updated_at BEFORE UPDATE ON scholarships
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS student_internships_updated_at ON student_internships;
CREATE TRIGGER student_internships_updated_at BEFORE UPDATE ON student_internships
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS student_jobs_updated_at ON student_jobs;
CREATE TRIGGER student_jobs_updated_at BEFORE UPDATE ON student_jobs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS volunteer_opportunities_updated_at ON volunteer_opportunities;
CREATE TRIGGER volunteer_opportunities_updated_at BEFORE UPDATE ON volunteer_opportunities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS donation_drives_updated_at ON donation_drives;
CREATE TRIGGER donation_drives_updated_at BEFORE UPDATE ON donation_drives
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
