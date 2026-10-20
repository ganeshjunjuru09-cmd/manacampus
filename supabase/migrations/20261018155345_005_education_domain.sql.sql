/*
# Education Domain Tables

## What this migration does
Creates 10 tables covering the education information domain:
universities, institution_details, institution_courses, institution_fees,
institution_facilities, institution_management, student_reviews,
exam_results, cet_exams, admissions, certificate_courses, book_resources, government_schemes.

## New tables

### universities
AP higher education universities — normalized reference data.
- id, name, telugu_name, type (state/central/deemed/private), location, district, established, description, website, logo_url, recognition[] (text array), trust_badge

### institution_details
Extended profile data for colleges/institutes — links to colleges or institutes table via polymorphic ref.
- id, college_id (FK → colleges, nullable), institute_id (FK → institutes, nullable), affiliated_university, ugc_status, aicte_status, naac_accreditation, nirf_rank, aishe_code, oamdc_code, institution_code, address, contact_phone, email, nearby_landmark, distance_km, co_education, seats_available, image_url, source_type, affiliation_source

### institution_courses
Course details per institution.
- id, institution_detail_id (FK → institution_details), name, degree_type, duration, eligibility, intake, admission_method, admission_start, admission_deadline, notes

### institution_fees
Fee structure per institution.
- id, institution_detail_id (FK), category, amount, frequency (annual/semester/one-time), source_type, last_verified

### institution_facilities
Facilities available at an institution.
- id, institution_detail_id (FK), name, description, available (boolean)

### institution_management
Management/admin personnel.
- id, institution_detail_id (FK), name, designation, info

### student_reviews
Student reviews of institutions.
- id, institution_detail_id (FK), user_id (FK → profiles, nullable), author_name, category (academics/campus/experience/transparency), rating (1-5), content, date, course_year, verified_student, helpful_count

### exam_results
Exam result announcements.
- id, exam_name, board, category, result_date, status (announced/expected), url, telugu_name

### cet_exams
Common entrance test information.
- id, name, full_name, conducting_body, category, application_start, application_end, exam_date, results_date, official_url, telugu_name

### admissions
Admission notifications.
- id, title, institution, category, location, deadline, official_url, telugu_title

### certificate_courses
Online/offline certificate courses.
- id, title, provider, category, duration, mode (online/offline/hybrid), certification, official_url

### book_resources
Textbook and study material resources.
- id, title, author, category, format (PDF/eBook/Textbook), download_url

### government_schemes
Government welfare schemes for students.
- id, title, department, category, description, eligibility[] (text array), benefits, official_url, telugu_title

## Security
- All education tables: public read (anon + authenticated), authenticated write.
- student_reviews: public read, authenticated insert/update/delete (owner-scoped via user_id).
*/

-- ============================================================
-- universities
-- ============================================================
CREATE TABLE IF NOT EXISTS universities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  telugu_name text,
  type text NOT NULL DEFAULT 'state' CHECK (type IN ('state', 'central', 'deemed', 'private')),
  location text NOT NULL DEFAULT '',
  district text,
  established text,
  description text NOT NULL DEFAULT '',
  website text,
  logo_url text,
  recognition text[] NOT NULL DEFAULT '{}',
  trust_badge text NOT NULL DEFAULT 'verified',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_universities" ON universities;
CREATE POLICY "anon_read_universities" ON universities FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_universities" ON universities;
CREATE POLICY "auth_insert_universities" ON universities FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_universities" ON universities;
CREATE POLICY "auth_update_universities" ON universities FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_universities" ON universities;
CREATE POLICY "auth_delete_universities" ON universities FOR DELETE TO authenticated USING (true);

-- ============================================================
-- institution_details
-- ============================================================
CREATE TABLE IF NOT EXISTS institution_details (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  college_id uuid REFERENCES colleges(id) ON DELETE CASCADE,
  institute_id uuid REFERENCES institutes(id) ON DELETE CASCADE,
  affiliated_university text,
  ugc_status text,
  aicte_status text,
  naac_accreditation text,
  nirf_rank text,
  aishe_code text,
  oamdc_code text,
  institution_code text,
  address text NOT NULL DEFAULT '',
  contact_phone text,
  email text,
  nearby_landmark text,
  distance_km text,
  co_education text,
  seats_available text,
  image_url text,
  source_type text NOT NULL DEFAULT 'official' CHECK (source_type IN ('official', 'government', 'college-provided', 'student-experience', 'community-report', 'needs-verification')),
  affiliation_source text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (college_id IS NOT NULL OR institute_id IS NOT NULL)
);

ALTER TABLE institution_details ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_institution_details" ON institution_details;
CREATE POLICY "anon_read_institution_details" ON institution_details FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_institution_details" ON institution_details;
CREATE POLICY "auth_insert_institution_details" ON institution_details FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_institution_details" ON institution_details;
CREATE POLICY "auth_update_institution_details" ON institution_details FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_institution_details" ON institution_details;
CREATE POLICY "auth_delete_institution_details" ON institution_details FOR DELETE TO authenticated USING (true);

-- ============================================================
-- institution_courses
-- ============================================================
CREATE TABLE IF NOT EXISTS institution_courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_detail_id uuid NOT NULL REFERENCES institution_details(id) ON DELETE CASCADE,
  name text NOT NULL,
  degree_type text,
  duration text,
  eligibility text,
  intake text,
  admission_method text,
  admission_start text,
  admission_deadline text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE institution_courses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_institution_courses" ON institution_courses;
CREATE POLICY "anon_read_institution_courses" ON institution_courses FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_institution_courses" ON institution_courses;
CREATE POLICY "auth_insert_institution_courses" ON institution_courses FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_institution_courses" ON institution_courses;
CREATE POLICY "auth_update_institution_courses" ON institution_courses FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_institution_courses" ON institution_courses;
CREATE POLICY "auth_delete_institution_courses" ON institution_courses FOR DELETE TO authenticated USING (true);

-- ============================================================
-- institution_fees
-- ============================================================
CREATE TABLE IF NOT EXISTS institution_fees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_detail_id uuid NOT NULL REFERENCES institution_details(id) ON DELETE CASCADE,
  category text NOT NULL,
  amount text NOT NULL DEFAULT '',
  frequency text CHECK (frequency IN ('annual', 'semester', 'one-time')),
  source_type text NOT NULL DEFAULT 'official',
  last_verified text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE institution_fees ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_institution_fees" ON institution_fees;
CREATE POLICY "anon_read_institution_fees" ON institution_fees FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_institution_fees" ON institution_fees;
CREATE POLICY "auth_insert_institution_fees" ON institution_fees FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_institution_fees" ON institution_fees;
CREATE POLICY "auth_update_institution_fees" ON institution_fees FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_institution_fees" ON institution_fees;
CREATE POLICY "auth_delete_institution_fees" ON institution_fees FOR DELETE TO authenticated USING (true);

-- ============================================================
-- institution_facilities
-- ============================================================
CREATE TABLE IF NOT EXISTS institution_facilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_detail_id uuid NOT NULL REFERENCES institution_details(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  available boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE institution_facilities ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_institution_facilities" ON institution_facilities;
CREATE POLICY "anon_read_institution_facilities" ON institution_facilities FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_institution_facilities" ON institution_facilities;
CREATE POLICY "auth_insert_institution_facilities" ON institution_facilities FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_institution_facilities" ON institution_facilities;
CREATE POLICY "auth_update_institution_facilities" ON institution_facilities FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_institution_facilities" ON institution_facilities;
CREATE POLICY "auth_delete_institution_facilities" ON institution_facilities FOR DELETE TO authenticated USING (true);

-- ============================================================
-- institution_management
-- ============================================================
CREATE TABLE IF NOT EXISTS institution_management (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_detail_id uuid NOT NULL REFERENCES institution_details(id) ON DELETE CASCADE,
  name text NOT NULL,
  designation text,
  info text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE institution_management ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_institution_management" ON institution_management;
CREATE POLICY "anon_read_institution_management" ON institution_management FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_institution_management" ON institution_management;
CREATE POLICY "auth_insert_institution_management" ON institution_management FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_institution_management" ON institution_management;
CREATE POLICY "auth_update_institution_management" ON institution_management FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_institution_management" ON institution_management;
CREATE POLICY "auth_delete_institution_management" ON institution_management FOR DELETE TO authenticated USING (true);

-- ============================================================
-- student_reviews
-- ============================================================
CREATE TABLE IF NOT EXISTS student_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_detail_id uuid NOT NULL REFERENCES institution_details(id) ON DELETE CASCADE,
  user_id uuid DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'academics' CHECK (category IN ('academics', 'campus', 'experience', 'transparency')),
  rating integer NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  content text NOT NULL,
  review_date text NOT NULL DEFAULT '',
  course_year text,
  verified_student boolean NOT NULL DEFAULT false,
  helpful_count integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE student_reviews ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_student_reviews" ON student_reviews;
CREATE POLICY "anon_read_student_reviews" ON student_reviews FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_student_reviews" ON student_reviews;
CREATE POLICY "auth_insert_student_reviews" ON student_reviews FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "auth_update_own_student_reviews" ON student_reviews;
CREATE POLICY "auth_update_own_student_reviews" ON student_reviews FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "auth_delete_own_student_reviews" ON student_reviews;
CREATE POLICY "auth_delete_own_student_reviews" ON student_reviews FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- exam_results
-- ============================================================
CREATE TABLE IF NOT EXISTS exam_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_name text NOT NULL,
  telugu_name text,
  board text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  result_date text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'expected' CHECK (status IN ('announced', 'expected')),
  url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE exam_results ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_exam_results" ON exam_results;
CREATE POLICY "anon_read_exam_results" ON exam_results FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_exam_results" ON exam_results;
CREATE POLICY "auth_insert_exam_results" ON exam_results FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_exam_results" ON exam_results;
CREATE POLICY "auth_update_exam_results" ON exam_results FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_exam_results" ON exam_results;
CREATE POLICY "auth_delete_exam_results" ON exam_results FOR DELETE TO authenticated USING (true);

-- ============================================================
-- cet_exams
-- ============================================================
CREATE TABLE IF NOT EXISTS cet_exams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  full_name text NOT NULL DEFAULT '',
  telugu_name text,
  conducting_body text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  application_start text,
  application_end text,
  exam_date text,
  results_date text,
  official_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE cet_exams ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_cet_exams" ON cet_exams;
CREATE POLICY "anon_read_cet_exams" ON cet_exams FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_cet_exams" ON cet_exams;
CREATE POLICY "auth_insert_cet_exams" ON cet_exams FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_cet_exams" ON cet_exams;
CREATE POLICY "auth_update_cet_exams" ON cet_exams FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_cet_exams" ON cet_exams;
CREATE POLICY "auth_delete_cet_exams" ON cet_exams FOR DELETE TO authenticated USING (true);

-- ============================================================
-- admissions
-- ============================================================
CREATE TABLE IF NOT EXISTS admissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  institution text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  deadline text,
  official_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admissions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_admissions" ON admissions;
CREATE POLICY "anon_read_admissions" ON admissions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_admissions" ON admissions;
CREATE POLICY "auth_insert_admissions" ON admissions FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_admissions" ON admissions;
CREATE POLICY "auth_update_admissions" ON admissions FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_admissions" ON admissions;
CREATE POLICY "auth_delete_admissions" ON admissions FOR DELETE TO authenticated USING (true);

-- ============================================================
-- certificate_courses
-- ============================================================
CREATE TABLE IF NOT EXISTS certificate_courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  provider text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  duration text,
  mode text CHECK (mode IN ('online', 'offline', 'hybrid')),
  certification text,
  official_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE certificate_courses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_certificate_courses" ON certificate_courses;
CREATE POLICY "anon_read_certificate_courses" ON certificate_courses FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_certificate_courses" ON certificate_courses;
CREATE POLICY "auth_insert_certificate_courses" ON certificate_courses FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_certificate_courses" ON certificate_courses;
CREATE POLICY "auth_update_certificate_courses" ON certificate_courses FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_certificate_courses" ON certificate_courses;
CREATE POLICY "auth_delete_certificate_courses" ON certificate_courses FOR DELETE TO authenticated USING (true);

-- ============================================================
-- book_resources
-- ============================================================
CREATE TABLE IF NOT EXISTS book_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  format text CHECK (format IN ('PDF', 'eBook', 'Textbook')),
  download_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE book_resources ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_book_resources" ON book_resources;
CREATE POLICY "anon_read_book_resources" ON book_resources FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_book_resources" ON book_resources;
CREATE POLICY "auth_insert_book_resources" ON book_resources FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_book_resources" ON book_resources;
CREATE POLICY "auth_update_book_resources" ON book_resources FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_book_resources" ON book_resources;
CREATE POLICY "auth_delete_book_resources" ON book_resources FOR DELETE TO authenticated USING (true);

-- ============================================================
-- government_schemes
-- ============================================================
CREATE TABLE IF NOT EXISTS government_schemes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  telugu_title text,
  department text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  eligibility text[] NOT NULL DEFAULT '{}',
  benefits text NOT NULL DEFAULT '',
  official_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE government_schemes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_government_schemes" ON government_schemes;
CREATE POLICY "anon_read_government_schemes" ON government_schemes FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_government_schemes" ON government_schemes;
CREATE POLICY "auth_insert_government_schemes" ON government_schemes FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_government_schemes" ON government_schemes;
CREATE POLICY "auth_update_government_schemes" ON government_schemes FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_government_schemes" ON government_schemes;
CREATE POLICY "auth_delete_government_schemes" ON government_schemes FOR DELETE TO authenticated USING (true);

-- ============================================================
-- Update triggers for new tables with updated_at
-- ============================================================
DROP TRIGGER IF EXISTS universities_updated_at ON universities;
CREATE TRIGGER universities_updated_at BEFORE UPDATE ON universities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS institution_details_updated_at ON institution_details;
CREATE TRIGGER institution_details_updated_at BEFORE UPDATE ON institution_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS student_reviews_updated_at ON student_reviews;
CREATE TRIGGER student_reviews_updated_at BEFORE UPDATE ON student_reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS exam_results_updated_at ON exam_results;
CREATE TRIGGER exam_results_updated_at BEFORE UPDATE ON exam_results
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS cet_exams_updated_at ON cet_exams;
CREATE TRIGGER cet_exams_updated_at BEFORE UPDATE ON cet_exams
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS admissions_updated_at ON admissions;
CREATE TRIGGER admissions_updated_at BEFORE UPDATE ON admissions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS certificate_courses_updated_at ON certificate_courses;
CREATE TRIGGER certificate_courses_updated_at BEFORE UPDATE ON certificate_courses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS government_schemes_updated_at ON government_schemes;
CREATE TRIGGER government_schemes_updated_at BEFORE UPDATE ON government_schemes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
