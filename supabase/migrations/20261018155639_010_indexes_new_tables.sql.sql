/*
# Indexes for All New Tables

## What this migration does
Adds performance indexes on all tables created in migrations 004–009.
Uses IF NOT EXISTS — safe to re-run.

## Indexes by domain

### User features (004)
- organizations: name, type, city
- saved_posts: user_id, post_id (unique already covers composite)
- post_likes: user_id, post_id
- blood_donor_profiles: user_id (unique already), blood_group, city

### Education (005)
- universities: name, type, district
- institution_details: college_id, institute_id
- institution_courses: institution_detail_id
- institution_fees: institution_detail_id
- institution_facilities: institution_detail_id
- institution_management: institution_detail_id
- student_reviews: institution_detail_id, user_id, category
- exam_results: exam_name, status
- cet_exams: name, category
- admissions: title, category, deadline
- certificate_courses: title, category, mode
- book_resources: title, category
- government_schemes: title, department, category

### Opportunities (006)
- scholarships: title, category, last_date
- student_internships: title, category, location
- student_jobs: title, category, location, type
- volunteer_opportunities: title, cause, location, organization_id
- donation_drives: title, category, location, organization_id

### Services & Community (007)
- medical_camps: title, city, district, date
- animal_rescue_cases: title, category, status
- animal_welfare_orgs: name, location
- emergency_resources: category
- community_drives: title, type, location, date
- community_events: title, category, location, date
- legal_resources: title, category
- health_resources: title, category

### Community forum (008)
- discussion_posts: user_id, category, created_at
- discussion_replies: post_id, user_id, created_at
- post_reports: reporter_id, target_type, target_id, status

### Notifications & Support (009)
- smart_updates: type, priority, created_at
- user_update_states: user_id, update_id
- support_tickets: user_id, ticket_id, status, category
- ticket_messages: ticket_id, created_at
- event_registrations: user_id, event_type, event_id
*/

-- User features
CREATE INDEX IF NOT EXISTS idx_organizations_name ON organizations(name);
CREATE INDEX IF NOT EXISTS idx_organizations_type ON organizations(type);
CREATE INDEX IF NOT EXISTS idx_organizations_city ON organizations(city);
CREATE INDEX IF NOT EXISTS idx_saved_posts_user_id ON saved_posts(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_posts_post_id ON saved_posts(post_id);
CREATE INDEX IF NOT EXISTS idx_post_likes_user_id ON post_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_post_likes_post_id ON post_likes(post_id);
CREATE INDEX IF NOT EXISTS idx_blood_donor_profiles_blood_group ON blood_donor_profiles(blood_group);
CREATE INDEX IF NOT EXISTS idx_blood_donor_profiles_city ON blood_donor_profiles(city);

-- Education
CREATE INDEX IF NOT EXISTS idx_universities_name ON universities(name);
CREATE INDEX IF NOT EXISTS idx_universities_type ON universities(type);
CREATE INDEX IF NOT EXISTS idx_universities_district ON universities(district);
CREATE INDEX IF NOT EXISTS idx_institution_details_college_id ON institution_details(college_id);
CREATE INDEX IF NOT EXISTS idx_institution_details_institute_id ON institution_details(institute_id);
CREATE INDEX IF NOT EXISTS idx_institution_courses_detail_id ON institution_courses(institution_detail_id);
CREATE INDEX IF NOT EXISTS idx_institution_fees_detail_id ON institution_fees(institution_detail_id);
CREATE INDEX IF NOT EXISTS idx_institution_facilities_detail_id ON institution_facilities(institution_detail_id);
CREATE INDEX IF NOT EXISTS idx_institution_management_detail_id ON institution_management(institution_detail_id);
CREATE INDEX IF NOT EXISTS idx_student_reviews_detail_id ON student_reviews(institution_detail_id);
CREATE INDEX IF NOT EXISTS idx_student_reviews_user_id ON student_reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_student_reviews_category ON student_reviews(category);
CREATE INDEX IF NOT EXISTS idx_exam_results_exam_name ON exam_results(exam_name);
CREATE INDEX IF NOT EXISTS idx_exam_results_status ON exam_results(status);
CREATE INDEX IF NOT EXISTS idx_cet_exams_name ON cet_exams(name);
CREATE INDEX IF NOT EXISTS idx_cet_exams_category ON cet_exams(category);
CREATE INDEX IF NOT EXISTS idx_admissions_title ON admissions(title);
CREATE INDEX IF NOT EXISTS idx_admissions_category ON admissions(category);
CREATE INDEX IF NOT EXISTS idx_certificate_courses_title ON certificate_courses(title);
CREATE INDEX IF NOT EXISTS idx_certificate_courses_category ON certificate_courses(category);
CREATE INDEX IF NOT EXISTS idx_certificate_courses_mode ON certificate_courses(mode);
CREATE INDEX IF NOT EXISTS idx_book_resources_title ON book_resources(title);
CREATE INDEX IF NOT EXISTS idx_book_resources_category ON book_resources(category);
CREATE INDEX IF NOT EXISTS idx_government_schemes_title ON government_schemes(title);
CREATE INDEX IF NOT EXISTS idx_government_schemes_department ON government_schemes(department);
CREATE INDEX IF NOT EXISTS idx_government_schemes_category ON government_schemes(category);

-- Opportunities
CREATE INDEX IF NOT EXISTS idx_scholarships_title ON scholarships(title);
CREATE INDEX IF NOT EXISTS idx_scholarships_category ON scholarships(category);
CREATE INDEX IF NOT EXISTS idx_scholarships_last_date ON scholarships(last_date);
CREATE INDEX IF NOT EXISTS idx_student_internships_title ON student_internships(title);
CREATE INDEX IF NOT EXISTS idx_student_internships_category ON student_internships(category);
CREATE INDEX IF NOT EXISTS idx_student_internships_location ON student_internships(location);
CREATE INDEX IF NOT EXISTS idx_student_jobs_title ON student_jobs(title);
CREATE INDEX IF NOT EXISTS idx_student_jobs_category ON student_jobs(category);
CREATE INDEX IF NOT EXISTS idx_student_jobs_location ON student_jobs(location);
CREATE INDEX IF NOT EXISTS idx_student_jobs_type ON student_jobs(type);
CREATE INDEX IF NOT EXISTS idx_volunteer_opportunities_title ON volunteer_opportunities(title);
CREATE INDEX IF NOT EXISTS idx_volunteer_opportunities_cause ON volunteer_opportunities(cause);
CREATE INDEX IF NOT EXISTS idx_volunteer_opportunities_location ON volunteer_opportunities(location);
CREATE INDEX IF NOT EXISTS idx_volunteer_opportunities_organization_id ON volunteer_opportunities(organization_id);
CREATE INDEX IF NOT EXISTS idx_donation_drives_title ON donation_drives(title);
CREATE INDEX IF NOT EXISTS idx_donation_drives_category ON donation_drives(category);
CREATE INDEX IF NOT EXISTS idx_donation_drives_location ON donation_drives(location);
CREATE INDEX IF NOT EXISTS idx_donation_drives_organization_id ON donation_drives(organization_id);

-- Services & Community
CREATE INDEX IF NOT EXISTS idx_medical_camps_title ON medical_camps(title);
CREATE INDEX IF NOT EXISTS idx_medical_camps_city ON medical_camps(city);
CREATE INDEX IF NOT EXISTS idx_medical_camps_district ON medical_camps(district);
CREATE INDEX IF NOT EXISTS idx_medical_camps_date ON medical_camps(date);
CREATE INDEX IF NOT EXISTS idx_animal_rescue_cases_title ON animal_rescue_cases(title);
CREATE INDEX IF NOT EXISTS idx_animal_rescue_cases_category ON animal_rescue_cases(category);
CREATE INDEX IF NOT EXISTS idx_animal_rescue_cases_status ON animal_rescue_cases(status);
CREATE INDEX IF NOT EXISTS idx_animal_welfare_orgs_name ON animal_welfare_orgs(name);
CREATE INDEX IF NOT EXISTS idx_animal_welfare_orgs_location ON animal_welfare_orgs(location);
CREATE INDEX IF NOT EXISTS idx_emergency_resources_category ON emergency_resources(category);
CREATE INDEX IF NOT EXISTS idx_community_drives_title ON community_drives(title);
CREATE INDEX IF NOT EXISTS idx_community_drives_type ON community_drives(type);
CREATE INDEX IF NOT EXISTS idx_community_drives_location ON community_drives(location);
CREATE INDEX IF NOT EXISTS idx_community_drives_date ON community_drives(date);
CREATE INDEX IF NOT EXISTS idx_community_events_title ON community_events(title);
CREATE INDEX IF NOT EXISTS idx_community_events_category ON community_events(category);
CREATE INDEX IF NOT EXISTS idx_community_events_location ON community_events(location);
CREATE INDEX IF NOT EXISTS idx_community_events_date ON community_events(date);
CREATE INDEX IF NOT EXISTS idx_legal_resources_title ON legal_resources(title);
CREATE INDEX IF NOT EXISTS idx_legal_resources_category ON legal_resources(category);
CREATE INDEX IF NOT EXISTS idx_health_resources_title ON health_resources(title);
CREATE INDEX IF NOT EXISTS idx_health_resources_category ON health_resources(category);

-- Community forum
CREATE INDEX IF NOT EXISTS idx_discussion_posts_user_id ON discussion_posts(user_id);
CREATE INDEX IF NOT EXISTS idx_discussion_posts_category ON discussion_posts(category);
CREATE INDEX IF NOT EXISTS idx_discussion_posts_created_at ON discussion_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_discussion_replies_post_id ON discussion_replies(post_id);
CREATE INDEX IF NOT EXISTS idx_discussion_replies_user_id ON discussion_replies(user_id);
CREATE INDEX IF NOT EXISTS idx_discussion_replies_created_at ON discussion_replies(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_reports_reporter_id ON post_reports(reporter_id);
CREATE INDEX IF NOT EXISTS idx_post_reports_target ON post_reports(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_post_reports_status ON post_reports(status);

-- Notifications & Support
CREATE INDEX IF NOT EXISTS idx_smart_updates_type ON smart_updates(type);
CREATE INDEX IF NOT EXISTS idx_smart_updates_priority ON smart_updates(priority);
CREATE INDEX IF NOT EXISTS idx_smart_updates_created_at ON smart_updates(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_update_states_user_id ON user_update_states(user_id);
CREATE INDEX IF NOT EXISTS idx_user_update_states_update_id ON user_update_states(update_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_ticket_id ON support_tickets(ticket_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_status ON support_tickets(status);
CREATE INDEX IF NOT EXISTS idx_support_tickets_category ON support_tickets(category);
CREATE INDEX IF NOT EXISTS idx_ticket_messages_ticket_id ON ticket_messages(ticket_id);
CREATE INDEX IF NOT EXISTS idx_ticket_messages_created_at ON ticket_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_event_registrations_user_id ON event_registrations(user_id);
CREATE INDEX IF NOT EXISTS idx_event_registrations_event ON event_registrations(event_type, event_id);
