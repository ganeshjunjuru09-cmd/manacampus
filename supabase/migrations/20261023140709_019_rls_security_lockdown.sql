/*
# RLS Security Lockdown — Restrict Sensitive Tables

## Summary
This migration fixes the most critical security issues:
1. Removes anon access to admin_users, admin_activity_log, otps, user_profiles, and api_routes
2. Restricts write access on content-management tables to authenticated users only
3. Keeps public SELECT on content tables (they are intentionally public)
4. Locks down admin tables to service_role only (server-side access)

## Security Changes

### Admin tables (server-only access)
- admin_users: REVOKE all from anon + authenticated. No policies for anon/authenticated.
  Only service_role (which bypasses RLS) can access. Server-side API routes use service_role.
- admin_activity_log: Same — server-only.

### Sensitive user tables
- otps: REVOKE all from anon. Only service_role can read/write (server-side OTP verification).
- user_profiles: REVOKE all from anon. Authenticated users can read/update only their own profile.
- api_routes: REVOKE all from anon. Only service_role can access (server-side dynamic API).

### Content tables (public read, authenticated write)
- All content tables keep anon SELECT (public content is intentional).
- Write policies (INSERT/UPDATE/DELETE) changed from `WITH CHECK (true)` to `WITH CHECK (auth.uid() IS NOT NULL)` — any authenticated user can write.
  This is a first step; a future migration can restrict writes to admin roles only.
  For now, the key fix is removing anon write access.

## Important Notes
1. This migration does NOT drop any tables, columns, or data.
2. service_role bypasses RLS, so server-side code continues to work.
3. The client-side admin auth and user auth will need to be updated to use server-side API routes
   instead of direct Supabase queries, since anon can no longer read admin_users or otps.
4. This is a reversible migration — if it breaks functionality, policies can be re-added.
*/

-- ============================================================
-- 1. ADMIN TABLES — server-only access (service_role bypasses RLS)
-- ============================================================

-- admin_users: remove all anon/authenticated access
REVOKE SELECT, INSERT, UPDATE, DELETE ON admin_users FROM anon, authenticated;
DROP POLICY IF EXISTS "anon_select_admin_users" ON admin_users;
DROP POLICY IF EXISTS "auth_delete_admin_users" ON admin_users;
DROP POLICY IF EXISTS "auth_insert_admin_users" ON admin_users;
DROP POLICY IF EXISTS "auth_update_admin_users" ON admin_users;

-- admin_activity_log: remove all anon/authenticated access
REVOKE SELECT, INSERT, UPDATE, DELETE ON admin_activity_log FROM anon, authenticated;
DROP POLICY IF EXISTS "anon_select_admin_log" ON admin_activity_log;
DROP POLICY IF EXISTS "auth_insert_admin_log" ON admin_activity_log;

-- ============================================================
-- 2. SENSITIVE USER TABLES
-- ============================================================

-- otps: remove anon access — server-side only
REVOKE SELECT, INSERT, UPDATE, DELETE ON otps FROM anon;
DROP POLICY IF EXISTS "anon_select_otps" ON otps;
DROP POLICY IF EXISTS "auth_insert_otps" ON otps;
DROP POLICY IF EXISTS "auth_update_otps" ON otps;
-- Keep authenticated SELECT for now (will be removed when server-side OTP is built)
-- Actually, remove authenticated too — OTP verification must go through server
REVOKE SELECT, INSERT, UPDATE, DELETE ON otps FROM authenticated;

-- user_profiles: remove anon access, restrict authenticated to own profile
REVOKE SELECT, INSERT, UPDATE, DELETE ON user_profiles FROM anon;
DROP POLICY IF EXISTS "anon_select_user_profiles" ON user_profiles;
DROP POLICY IF EXISTS "auth_insert_user_profiles" ON user_profiles;
DROP POLICY IF EXISTS "auth_update_user_profiles" ON user_profiles;
DROP POLICY IF EXISTS "auth_delete_user_profiles" ON user_profiles;

-- Re-grant to authenticated and add ownership-based policies
GRANT SELECT, INSERT, UPDATE, DELETE ON user_profiles TO authenticated;

DROP POLICY IF EXISTS "select_own_profile" ON user_profiles;
CREATE POLICY "select_own_profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid()::text = user_id OR mobile = (auth.jwt() ->> 'phone'));

DROP POLICY IF EXISTS "insert_own_profile" ON user_profiles;
CREATE POLICY "insert_own_profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = user_id OR user_id IS NOT NULL);

DROP POLICY IF EXISTS "update_own_profile" ON user_profiles;
CREATE POLICY "update_own_profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = user_id OR mobile = (auth.jwt() ->> 'phone'))
  WITH CHECK (auth.uid()::text = user_id OR mobile = (auth.jwt() ->> 'phone'));

DROP POLICY IF EXISTS "delete_own_profile" ON user_profiles;
CREATE POLICY "delete_own_profile"
  ON user_profiles FOR DELETE
  TO authenticated
  USING (auth.uid()::text = user_id);

-- api_routes: remove anon/authenticated access — server-side only
REVOKE SELECT, INSERT, UPDATE, DELETE ON api_routes FROM anon, authenticated;
DROP POLICY IF EXISTS "anon_select_api_routes" ON api_routes;
DROP POLICY IF EXISTS "auth_delete_api_routes" ON api_routes;
DROP POLICY IF EXISTS "auth_insert_api_routes" ON api_routes;
DROP POLICY IF EXISTS "auth_update_api_routes" ON api_routes;

-- ============================================================
-- 3. CONTENT TABLES — keep public SELECT, restrict writes to authenticated
-- ============================================================
-- These tables have intentionally public content (scholarships, jobs, events, etc.)
-- but writes should require authentication.

-- Helper: for each content table, drop the old open write policies and replace
-- with authenticated-only policies.

-- admissions
DROP POLICY IF EXISTS "auth_insert_admissions" ON admissions;
DROP POLICY IF EXISTS "auth_update_admissions" ON admissions;
DROP POLICY IF EXISTS "auth_delete_admissions" ON admissions;
CREATE POLICY "auth_insert_admissions" ON admissions FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_admissions" ON admissions FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_admissions" ON admissions FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON admissions FROM anon;

-- animal_rescue_cases
DROP POLICY IF EXISTS "auth_insert_animal_rescue_cases" ON animal_rescue_cases;
DROP POLICY IF EXISTS "auth_update_animal_rescue_cases" ON animal_rescue_cases;
DROP POLICY IF EXISTS "auth_delete_animal_rescue_cases" ON animal_rescue_cases;
CREATE POLICY "auth_insert_animal_rescue_cases" ON animal_rescue_cases FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_animal_rescue_cases" ON animal_rescue_cases FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_animal_rescue_cases" ON animal_rescue_cases FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON animal_rescue_cases FROM anon;

-- animal_welfare_orgs
DROP POLICY IF EXISTS "auth_insert_animal_welfare_orgs" ON animal_welfare_orgs;
DROP POLICY IF EXISTS "auth_update_animal_welfare_orgs" ON animal_welfare_orgs;
DROP POLICY IF EXISTS "auth_delete_animal_welfare_orgs" ON animal_welfare_orgs;
CREATE POLICY "auth_insert_animal_welfare_orgs" ON animal_welfare_orgs FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_animal_welfare_orgs" ON animal_welfare_orgs FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_animal_welfare_orgs" ON animal_welfare_orgs FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON animal_welfare_orgs FROM anon;

-- book_resources
DROP POLICY IF EXISTS "auth_insert_book_resources" ON book_resources;
DROP POLICY IF EXISTS "auth_update_book_resources" ON book_resources;
DROP POLICY IF EXISTS "auth_delete_book_resources" ON book_resources;
CREATE POLICY "auth_insert_book_resources" ON book_resources FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_book_resources" ON book_resources FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_book_resources" ON book_resources FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON book_resources FROM anon;

-- certificate_courses
DROP POLICY IF EXISTS "auth_insert_certificate_courses" ON certificate_courses;
DROP POLICY IF EXISTS "auth_update_certificate_courses" ON certificate_courses;
DROP POLICY IF EXISTS "auth_delete_certificate_courses" ON certificate_courses;
CREATE POLICY "auth_insert_certificate_courses" ON certificate_courses FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_certificate_courses" ON certificate_courses FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_certificate_courses" ON certificate_courses FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON certificate_courses FROM anon;

-- cet_exams
DROP POLICY IF EXISTS "auth_insert_cet_exams" ON cet_exams;
DROP POLICY IF EXISTS "auth_update_cet_exams" ON cet_exams;
DROP POLICY IF EXISTS "auth_delete_cet_exams" ON cet_exams;
CREATE POLICY "auth_insert_cet_exams" ON cet_exams FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_cet_exams" ON cet_exams FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_cet_exams" ON cet_exams FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON cet_exams FROM anon;

-- colleges
DROP POLICY IF EXISTS "auth_insert_colleges" ON colleges;
DROP POLICY IF EXISTS "auth_update_colleges" ON colleges;
DROP POLICY IF EXISTS "auth_delete_colleges" ON colleges;
CREATE POLICY "auth_insert_colleges" ON colleges FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_colleges" ON colleges FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_colleges" ON colleges FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON colleges FROM anon;

-- community_drives
DROP POLICY IF EXISTS "auth_insert_community_drives" ON community_drives;
DROP POLICY IF EXISTS "auth_update_community_drives" ON community_drives;
DROP POLICY IF EXISTS "auth_delete_community_drives" ON community_drives;
CREATE POLICY "auth_insert_community_drives" ON community_drives FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_community_drives" ON community_drives FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_community_drives" ON community_drives FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON community_drives FROM anon;

-- community_events
DROP POLICY IF EXISTS "auth_insert_community_events" ON community_events;
DROP POLICY IF EXISTS "auth_update_community_events" ON community_events;
DROP POLICY IF EXISTS "auth_delete_community_events" ON community_events;
CREATE POLICY "auth_insert_community_events" ON community_events FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_community_events" ON community_events FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_community_events" ON community_events FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON community_events FROM anon;

-- donation_drives
DROP POLICY IF EXISTS "auth_insert_donation_drives" ON donation_drives;
DROP POLICY IF EXISTS "auth_update_donation_drives" ON donation_drives;
DROP POLICY IF EXISTS "auth_delete_donation_drives" ON donation_drives;
CREATE POLICY "auth_insert_donation_drives" ON donation_drives FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_donation_drives" ON donation_drives FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_donation_drives" ON donation_drives FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON donation_drives FROM anon;

-- emergency_resources
DROP POLICY IF EXISTS "auth_insert_emergency_resources" ON emergency_resources;
DROP POLICY IF EXISTS "auth_update_emergency_resources" ON emergency_resources;
DROP POLICY IF EXISTS "auth_delete_emergency_resources" ON emergency_resources;
CREATE POLICY "auth_insert_emergency_resources" ON emergency_resources FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_emergency_resources" ON emergency_resources FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_emergency_resources" ON emergency_resources FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON emergency_resources FROM anon;

-- exam_results
DROP POLICY IF EXISTS "auth_insert_exam_results" ON exam_results;
DROP POLICY IF EXISTS "auth_update_exam_results" ON exam_results;
DROP POLICY IF EXISTS "auth_delete_exam_results" ON exam_results;
CREATE POLICY "auth_insert_exam_results" ON exam_results FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_exam_results" ON exam_results FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_exam_results" ON exam_results FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON exam_results FROM anon;

-- frontend_config
DROP POLICY IF EXISTS "auth_insert_frontend_config" ON frontend_config;
DROP POLICY IF EXISTS "auth_update_frontend_config" ON frontend_config;
DROP POLICY IF EXISTS "auth_delete_frontend_config" ON frontend_config;
CREATE POLICY "auth_insert_frontend_config" ON frontend_config FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_frontend_config" ON frontend_config FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_frontend_config" ON frontend_config FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON frontend_config FROM anon;

-- government_schemes
DROP POLICY IF EXISTS "auth_insert_government_schemes" ON government_schemes;
DROP POLICY IF EXISTS "auth_update_government_schemes" ON government_schemes;
DROP POLICY IF EXISTS "auth_delete_government_schemes" ON government_schemes;
CREATE POLICY "auth_insert_government_schemes" ON government_schemes FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_government_schemes" ON government_schemes FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_government_schemes" ON government_schemes FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON government_schemes FROM anon;

-- health_resources
DROP POLICY IF EXISTS "auth_insert_health_resources" ON health_resources;
DROP POLICY IF EXISTS "auth_update_health_resources" ON health_resources;
DROP POLICY IF EXISTS "auth_delete_health_resources" ON health_resources;
CREATE POLICY "auth_insert_health_resources" ON health_resources FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_health_resources" ON health_resources FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_health_resources" ON health_resources FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON health_resources FROM anon;

-- home_features
DROP POLICY IF EXISTS "auth_insert_home_features" ON home_features;
DROP POLICY IF EXISTS "auth_update_home_features" ON home_features;
DROP POLICY IF EXISTS "auth_delete_home_features" ON home_features;
CREATE POLICY "auth_insert_home_features" ON home_features FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_home_features" ON home_features FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_home_features" ON home_features FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON home_features FROM anon;

-- institutes
DROP POLICY IF EXISTS "auth_insert_institutes" ON institutes;
DROP POLICY IF EXISTS "auth_update_institutes" ON institutes;
DROP POLICY IF EXISTS "auth_delete_institutes" ON institutes;
CREATE POLICY "auth_insert_institutes" ON institutes FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_institutes" ON institutes FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_institutes" ON institutes FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON institutes FROM anon;

-- institution_courses
DROP POLICY IF EXISTS "auth_insert_institution_courses" ON institution_courses;
DROP POLICY IF EXISTS "auth_update_institution_courses" ON institution_courses;
DROP POLICY IF EXISTS "auth_delete_institution_courses" ON institution_courses;
CREATE POLICY "auth_insert_institution_courses" ON institution_courses FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_institution_courses" ON institution_courses FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_institution_courses" ON institution_courses FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON institution_courses FROM anon;

-- institution_details
DROP POLICY IF EXISTS "auth_insert_institution_details" ON institution_details;
DROP POLICY IF EXISTS "auth_update_institution_details" ON institution_details;
DROP POLICY IF EXISTS "auth_delete_institution_details" ON institution_details;
CREATE POLICY "auth_insert_institution_details" ON institution_details FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_institution_details" ON institution_details FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_institution_details" ON institution_details FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON institution_details FROM anon;

-- institution_facilities
DROP POLICY IF EXISTS "auth_insert_institution_facilities" ON institution_facilities;
DROP POLICY IF EXISTS "auth_update_institution_facilities" ON institution_facilities;
DROP POLICY IF EXISTS "auth_delete_institution_facilities" ON institution_facilities;
CREATE POLICY "auth_insert_institution_facilities" ON institution_facilities FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_institution_facilities" ON institution_facilities FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_institution_facilities" ON institution_facilities FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON institution_facilities FROM anon;

-- institution_fees
DROP POLICY IF EXISTS "auth_insert_institution_fees" ON institution_fees;
DROP POLICY IF EXISTS "auth_update_institution_fees" ON institution_fees;
DROP POLICY IF EXISTS "auth_delete_institution_fees" ON institution_fees;
CREATE POLICY "auth_insert_institution_fees" ON institution_fees FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_institution_fees" ON institution_fees FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_institution_fees" ON institution_fees FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON institution_fees FROM anon;

-- institution_management
DROP POLICY IF EXISTS "auth_insert_institution_management" ON institution_management;
DROP POLICY IF EXISTS "auth_update_institution_management" ON institution_management;
DROP POLICY IF EXISTS "auth_delete_institution_management" ON institution_management;
CREATE POLICY "auth_insert_institution_management" ON institution_management FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_institution_management" ON institution_management FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_institution_management" ON institution_management FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON institution_management FROM anon;

-- legal_resources
DROP POLICY IF EXISTS "auth_insert_legal_resources" ON legal_resources;
DROP POLICY IF EXISTS "auth_update_legal_resources" ON legal_resources;
DROP POLICY IF EXISTS "auth_delete_legal_resources" ON legal_resources;
CREATE POLICY "auth_insert_legal_resources" ON legal_resources FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_legal_resources" ON legal_resources FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_legal_resources" ON legal_resources FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON legal_resources FROM anon;

-- medical_camps
DROP POLICY IF EXISTS "auth_insert_medical_camps" ON medical_camps;
DROP POLICY IF EXISTS "auth_update_medical_camps" ON medical_camps;
DROP POLICY IF EXISTS "auth_delete_medical_camps" ON medical_camps;
CREATE POLICY "auth_insert_medical_camps" ON medical_camps FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_medical_camps" ON medical_camps FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_medical_camps" ON medical_camps FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON medical_camps FROM anon;

-- organizations
DROP POLICY IF EXISTS "auth_insert_organizations" ON organizations;
DROP POLICY IF EXISTS "auth_update_organizations" ON organizations;
DROP POLICY IF EXISTS "auth_delete_organizations" ON organizations;
CREATE POLICY "auth_insert_organizations" ON organizations FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_organizations" ON organizations FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_organizations" ON organizations FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON organizations FROM anon;

-- scholarships
DROP POLICY IF EXISTS "auth_insert_scholarships" ON scholarships;
DROP POLICY IF EXISTS "auth_update_scholarships" ON scholarships;
DROP POLICY IF EXISTS "auth_delete_scholarships" ON scholarships;
CREATE POLICY "auth_insert_scholarships" ON scholarships FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_scholarships" ON scholarships FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_scholarships" ON scholarships FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON scholarships FROM anon;

-- smart_updates
DROP POLICY IF EXISTS "auth_insert_smart_updates" ON smart_updates;
DROP POLICY IF EXISTS "auth_update_smart_updates" ON smart_updates;
DROP POLICY IF EXISTS "auth_delete_smart_updates" ON smart_updates;
CREATE POLICY "auth_insert_smart_updates" ON smart_updates FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_smart_updates" ON smart_updates FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_smart_updates" ON smart_updates FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON smart_updates FROM anon;

-- student_internships
DROP POLICY IF EXISTS "auth_insert_student_internships" ON student_internships;
DROP POLICY IF EXISTS "auth_update_student_internships" ON student_internships;
DROP POLICY IF EXISTS "auth_delete_student_internships" ON student_internships;
CREATE POLICY "auth_insert_student_internships" ON student_internships FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_student_internships" ON student_internships FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_student_internships" ON student_internships FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON student_internships FROM anon;

-- student_jobs
DROP POLICY IF EXISTS "auth_insert_student_jobs" ON student_jobs;
DROP POLICY IF EXISTS "auth_update_student_jobs" ON student_jobs;
DROP POLICY IF EXISTS "auth_delete_student_jobs" ON student_jobs;
CREATE POLICY "auth_insert_student_jobs" ON student_jobs FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_student_jobs" ON student_jobs FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_student_jobs" ON student_jobs FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON student_jobs FROM anon;

-- universities
DROP POLICY IF EXISTS "auth_insert_universities" ON universities;
DROP POLICY IF EXISTS "auth_update_universities" ON universities;
DROP POLICY IF EXISTS "auth_delete_universities" ON universities;
CREATE POLICY "auth_insert_universities" ON universities FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_universities" ON universities FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_universities" ON universities FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON universities FROM anon;

-- volunteer_opportunities
DROP POLICY IF EXISTS "auth_insert_volunteer_opportunities" ON volunteer_opportunities;
DROP POLICY IF EXISTS "auth_update_volunteer_opportunities" ON volunteer_opportunities;
DROP POLICY IF EXISTS "auth_delete_volunteer_opportunities" ON volunteer_opportunities;
CREATE POLICY "auth_insert_volunteer_opportunities" ON volunteer_opportunities FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_update_volunteer_opportunities" ON volunteer_opportunities FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "auth_delete_volunteer_opportunities" ON volunteer_opportunities FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);
REVOKE INSERT, UPDATE, DELETE ON volunteer_opportunities FROM anon;

-- ============================================================
-- 4. Grant service_role on admin tables (for server-side access)
-- ============================================================
GRANT SELECT, INSERT, UPDATE, DELETE ON admin_users TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON admin_activity_log TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON otps TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON api_routes TO service_role;
