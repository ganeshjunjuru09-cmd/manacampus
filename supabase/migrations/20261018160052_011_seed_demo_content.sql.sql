/*
# Seed complete demo content for the public site

## Purpose
Adds safe, repeatable demonstration records so every public site section has database-backed content instead of relying on empty tables.

## Coverage
Seeds the existing feed and education tables plus every public table created in migrations 004–010.

## Safety
Stable UUIDs and `ON CONFLICT DO NOTHING` make this safe to rerun. No private user-owned rows are seeded, and no existing records are deleted or changed.
*/

INSERT INTO organizations (id, name, type, verification_status, description, location, city, state, trust_badge) VALUES
('11111111-1111-4111-8111-111111111111','ManaCampus Community Trust','community','organization-verified','Community education, volunteering, and public information initiative.','Visakhapatnam','Visakhapatnam','Andhra Pradesh','verified'),
('22222222-2222-4222-8222-222222222222','Andhra Pradesh Student Services','government','official-government','Student-facing public information and service updates.','Amaravati','Amaravati','Andhra Pradesh','official')
ON CONFLICT (id) DO NOTHING;

INSERT INTO colleges (id, inst_code, name, telugu_name, college_type, location, description, courses, website, affiliated_to, course_type, trust_badge) VALUES
('33333333-3333-4333-8333-333333333333','MC-DEMO-001','ManaCampus Demo College','మనాక్యాంపస్ డెమో కళాశాల','degree','Visakhapatnam','Demonstration college record for the education directory',ARRAY['B.Sc Computer Science','B.Com','B.A'],'https://manacampus.org','Andhra University','Undergraduate','verified')
ON CONFLICT (id) DO NOTHING;

INSERT INTO institutes (id, inst_code, name, telugu_name, category, location, description, contact, website, affiliated_to, course_type, trust_badge) VALUES
('44444444-4444-4444-8444-444444444444','MC-INST-001','ManaCampus Skill Institute','మనాక్యాంపస్ స్కిల్ ఇన్స్టిట్యూట్','Skill Development','Visakhapatnam','Demonstration institute for skills and certificate courses','+91 90000 00000','https://manacampus.org','Skill India','Certificate','verified')
ON CONFLICT (id) DO NOTHING;

INSERT INTO posts (id, title, content, full_content, category, category_label, location, source, language, is_trending, published_date, published_time, action_href, action_label) VALUES
('55555555-5555-4555-8555-555555555555','Student scholarship applications are open','Explore current scholarship opportunities and check eligibility before the deadline.','Keep your certificates and income documents ready.','scholarship','Scholarship','Andhra Pradesh','Andhra Pradesh Student Services','en',true,'2026-10-18','09:00','/student/scholarships','View scholarships'),
('66666666-6666-4666-8666-666666666666','Community blood donation camp this weekend','Register for a nearby blood donation camp and help local hospitals maintain emergency supplies.','Community blood donation camp details and registration information.','blood-request','Blood support','Visakhapatnam','ManaCampus Community Trust','en',true,'2026-10-18','10:30','/services/blood-donation','Learn more'),
('77777777-7777-4777-8777-777777777777','New learning resources for students','Find certificate courses, books, entrance exams, and government schemes in one place.','Browse student resources from one trusted directory.','announcement','Announcement','Andhra Pradesh','ManaCampus Community Trust','en',false,'2026-10-18','12:00','/students','Explore resources')
ON CONFLICT (id) DO NOTHING;

INSERT INTO universities (id,name,telugu_name,type,location,district,established,description,website,recognition,trust_badge) VALUES
('88888888-8888-4888-8888-888888888888','Andhra University','ఆంధ్ర విశ్వవిద్యాలయం','state','Visakhapatnam','Visakhapatnam','1926','A public university serving students across Andhra Pradesh.','https://www.andhrauniversity.edu.in',ARRAY['UGC','NAAC'],'verified')
ON CONFLICT (id) DO NOTHING;

INSERT INTO institution_details (id,college_id,affiliated_university,ugc_status,aicte_status,naac_accreditation,institution_code,address,contact_phone,email,nearby_landmark,distance_km,co_education,seats_available,source_type,affiliation_source) VALUES
('99999999-9999-4999-8999-999999999999','33333333-3333-4333-8333-333333333333','Andhra University','Recognized','Applicable','A+','MC-DEMO-001','Demo campus, Visakhapatnam, Andhra Pradesh','+91 90000 00000','info@manacampus.org','Central bus station','4 km','Yes','240','official','University directory')
ON CONFLICT (id) DO NOTHING;
INSERT INTO institution_courses (id,institution_detail_id,name,degree_type,duration,eligibility,intake,admission_method,admission_start,admission_deadline,notes) VALUES
('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','99999999-9999-4999-8999-999999999999','B.Sc Computer Science','Undergraduate','3 years','Intermediate or equivalent','60 seats','Merit admission','2026-06-01','2026-07-31','Demo course record') ON CONFLICT (id) DO NOTHING;
INSERT INTO institution_fees (id,institution_detail_id,category,amount,frequency,source_type,last_verified) VALUES
('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb','99999999-9999-4999-8999-999999999999','Tuition fee','₹28,000','annual','official','2026-10-01') ON CONFLICT (id) DO NOTHING;
INSERT INTO institution_facilities (id,institution_detail_id,name,description,available) VALUES
('cccccccc-cccc-4ccc-8ccc-cccccccccccc','99999999-9999-4999-8999-999999999999','Digital library','Online journals and student study spaces.',true) ON CONFLICT (id) DO NOTHING;
INSERT INTO institution_management (id,institution_detail_id,name,designation,info) VALUES
('dddddddd-dddd-4ddd-8ddd-dddddddddddd','99999999-9999-4999-8999-999999999999','Dr. Kavya Rao','Principal','Academic administration and student support.') ON CONFLICT (id) DO NOTHING;
INSERT INTO student_reviews (id,institution_detail_id,author_name,category,rating,content,review_date,course_year,verified_student) VALUES
('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee','99999999-9999-4999-8999-999999999999','Demo student','campus',5,'Helpful faculty and accessible student services.','2026-10-10','Second year',false) ON CONFLICT (id) DO NOTHING;

INSERT INTO exam_results (id,exam_name,telugu_name,board,category,result_date,status,url) VALUES
('f1111111-1111-4111-8111-111111111111','AP Intermediate Results','ఏపీ ఇంటర్మీడియట్ ఫలితాలు','BIEAP','Intermediate','2026-05-20','announced','https://results.ap.gov.in') ON CONFLICT (id) DO NOTHING;
INSERT INTO cet_exams (id,name,full_name,telugu_name,conducting_body,category,application_start,application_end,exam_date,results_date,official_url) VALUES
('f2222222-2222-4222-8222-222222222222','AP EAMCET','Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test','ఏపీ ఈఏఎంసెట్','APSCHE','Engineering and Agriculture','2027-03-01','2027-04-10','2027-05-10','2027-06-15','https://cets.apsche.ap.gov.in') ON CONFLICT (id) DO NOTHING;
INSERT INTO admissions (id,title,telugu_title,institution,category,location,deadline,official_url) VALUES
('f3333333-3333-4333-8333-333333333333','Degree admissions 2026','డిగ్రీ అడ్మిషన్లు 2026','ManaCampus Demo College','Undergraduate','Visakhapatnam','2026-07-31','https://manacampus.org') ON CONFLICT (id) DO NOTHING;
INSERT INTO certificate_courses (id,title,provider,category,duration,mode,certification,official_url) VALUES
('f4444444-4444-4444-8444-444444444444','Digital Skills Foundation','ManaCampus Skill Institute','Technology','8 weeks','hybrid','Certificate of completion','https://manacampus.org') ON CONFLICT (id) DO NOTHING;
INSERT INTO book_resources (id,title,author,category,format,download_url) VALUES
('f5555555-5555-4555-8555-555555555555','Student Career Planning Guide','ManaCampus Editorial Team','Career','PDF','https://manacampus.org/resources') ON CONFLICT (id) DO NOTHING;
INSERT INTO government_schemes (id,title,telugu_title,department,category,description,eligibility,benefits,official_url) VALUES
('f6666666-6666-4666-8666-666666666666','Post-Matric Scholarship','పోస్ట్ మ్యాట్రిక్ స్కాలర్‌షిప్','Social Welfare Department','Education','Financial assistance for eligible students continuing higher education.',ARRAY['Resident student','Meets income criteria','Enrolled in a recognized institution'],'Tuition support and maintenance assistance','https://ap.gov.in') ON CONFLICT (id) DO NOTHING;

INSERT INTO scholarships (id,title,telugu_title,organization,eligibility,amount,last_date,category,official_url,description) VALUES
('f7777777-7777-4777-8777-777777777777','ManaCampus Student Support Scholarship','మనాక్యాంపస్ విద్యార్థి సహాయ స్కాలర్‌షిప్','ManaCampus Community Trust',ARRAY['Undergraduate student','Academic merit or financial need'],'₹25,000','2026-12-15','Merit and need','https://manacampus.org','Demo scholarship listing for the student opportunity directory.') ON CONFLICT (id) DO NOTHING;
INSERT INTO student_internships (id,title,company,category,location,duration,stipend,skills_required,official_url,description) VALUES
('f8888888-8888-4888-8888-888888888888','Community Technology Intern','ManaCampus Community Trust','Technology','Visakhapatnam','3 months','₹8,000/month',ARRAY['Communication','Basic web skills'],'https://manacampus.org','Support digital content and community information projects.') ON CONFLICT (id) DO NOTHING;
INSERT INTO student_jobs (id,title,organization,category,location,salary_range,type,skills_required,official_url,description) VALUES
('f9999999-9999-4999-8999-999999999999','Student Support Coordinator','ManaCampus Community Trust','Community services','Visakhapatnam','₹18,000–₹25,000/month','full-time',ARRAY['Communication','Coordination'],'https://manacampus.org','Help students find verified services and opportunities.') ON CONFLICT (id) DO NOTHING;
INSERT INTO volunteer_opportunities (id,title,telugu_title,organization,organization_id,cause,location,commitment,skills_needed,contact_phone,description) VALUES
('faaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','Student information volunteer','విద్యార్థి సమాచారం వాలంటీర్','ManaCampus Community Trust','11111111-1111-4111-8111-111111111111','Education access','Visakhapatnam','weekly',ARRAY['Listening','Local outreach'],'+91 90000 00000','Help students discover scholarships and public services.') ON CONFLICT (id) DO NOTHING;
INSERT INTO donation_drives (id,title,telugu_title,organization,organization_id,category,location,date,items_needed,contact_phone,description) VALUES
('fbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb','Community study materials drive','కమ్యూనిటీ స్టడీ మెటీరియల్స్ డ్రైవ్','ManaCampus Community Trust','11111111-1111-4111-8111-111111111111','Books and stationery','Visakhapatnam','2026-11-08',ARRAY['Textbooks','Notebooks','Pens'],'+91 90000 00000','Donate learning materials to students who need them.') ON CONFLICT (id) DO NOTHING;

INSERT INTO medical_camps (id,title,specialty,date,time,location,city,district,organizer,organization_id,free_checkups,registration_open,max_participants,description,contact_phone) VALUES
('fccccccc-cccc-4ccc-8ccc-cccccccccccc','Community health screening camp','General health','2026-11-15','09:00–13:00','Community Hall, MVP Colony','Visakhapatnam','Visakhapatnam','ManaCampus Community Trust','11111111-1111-4111-8111-111111111111',ARRAY['Blood pressure','Blood sugar','General consultation'],true,100,'Free basic health screening for residents.','+91 90000 00000') ON CONFLICT (id) DO NOTHING;
INSERT INTO animal_rescue_cases (id,title,animal,category,status,location,contact_phone,description) VALUES
('fddddddd-dddd-4ddd-8ddd-dddddddddddd','Friendly dog needs a foster home','Dog','adoption','active','Maddilapalem, Visakhapatnam','+91 90000 00000','Vaccinated young dog looking for a safe foster or permanent home.') ON CONFLICT (id) DO NOTHING;
INSERT INTO animal_welfare_orgs (id,name,services,verified,contact_phone,website,location,description) VALUES
('feeeeeee-eeee-4eee-8eee-eeeeeeeeeeee','Coastal Animal Care Network',ARRAY['Rescue','Vaccination','Adoption'],true,'+91 90000 00000','https://manacampus.org','Visakhapatnam','Community animal welfare support.') ON CONFLICT (id) DO NOTHING;
INSERT INTO emergency_resources (id,category,label,number,availability,description) VALUES
('faaaaaab-aaaa-4aaa-8aaa-aaaaaaaaaaaa','Emergency','Unified emergency number','112','24/7','Police, fire, and medical emergency assistance.') ON CONFLICT (id) DO NOTHING;
INSERT INTO community_drives (id,title,type,date,time,location,organizer,organization_id,participants_registered,max_participants,items_needed,description,contact_phone) VALUES
('fbbbbbbc-bbbb-4bbb-8bbb-bbbbbbbbbbbb','Winter essentials drive','clothing-drive','2026-11-22','10:00–16:00','Community Hall, MVP Colony','ManaCampus Community Trust','11111111-1111-4111-8111-111111111111',18,100,ARRAY['Blankets','Warm clothes'],'Collect clean winter essentials for families in need.','+91 90000 00000') ON CONFLICT (id) DO NOTHING;
INSERT INTO community_events (id,title,telugu_title,date,time,location,organizer,organization_id,description,max_participants,participants_registered,category) VALUES
('fccccccd-cccc-4ccc-8ccc-cccccccccccc','Student community meet-up','విద్యార్థి కమ్యూనిటీ మీట్-అప్','2026-12-05','15:00–17:00','ManaCampus Community Hall','ManaCampus Community Trust','11111111-1111-4111-8111-111111111111','A welcoming session to meet local students and learn about opportunities.',80,24,'Student community') ON CONFLICT (id) DO NOTHING;
INSERT INTO legal_resources (id,title,telugu_title,category,description,official_url,location) VALUES
('fddddddf-dddd-4ddd-8ddd-dddddddddddd','Free legal aid services','ఉచిత న్యాయ సహాయ సేవలు','Legal aid','Find public legal aid and citizen support information.','https://nalsa.gov.in','Andhra Pradesh') ON CONFLICT (id) DO NOTHING;
INSERT INTO health_resources (id,title,telugu_title,category,description,official_url,location) VALUES
('feeeeeef-eeee-4eee-8eee-eeeeeeeeeeee','Preventive health resources','నివారణ ఆరోగ్య వనరులు','Prevention','Trusted information for screenings, prevention, and healthy living.','https://nhm.gov.in','India') ON CONFLICT (id) DO NOTHING;

INSERT INTO discussion_posts (id,user_id,author_name,title,category,content,trust_badge) VALUES
('faaaaaac-aaaa-4aaa-8aaa-aaaaaaaaaaaa',NULL,'ManaCampus Community','Where can I find current scholarships?','education','Share verified scholarship resources and application tips with other students.','community') ON CONFLICT (id) DO NOTHING;
INSERT INTO discussion_replies (id,post_id,user_id,author_name,content) VALUES
('fbbbbbbd-bbbb-4bbb-8bbb-bbbbbbbbbbbb','faaaaaac-aaaa-4aaa-8aaa-aaaaaaaaaaaa',NULL,'ManaCampus Community','Start with the scholarship directory and check the official deadline before applying.') ON CONFLICT (id) DO NOTHING;
INSERT INTO smart_updates (id,type,priority,title,message,timestamp,location,expiry_time,action_url,action_label,roles) VALUES
('fcccccc1-cccc-4ccc-8ccc-cccccccccccc','scholarship','important','New scholarship listing available','A new student support scholarship has been added to the directory.','2026-10-18T09:00:00Z','Andhra Pradesh','2026-12-15T23:59:00Z','/student/scholarships','View scholarship',ARRAY['student','both']) ON CONFLICT (id) DO NOTHING;
INSERT INTO support_tickets (id,ticket_id,user_id,subject,category,status,priority,name,email,description,related_page) VALUES
('fdddddd1-dddd-4ddd-8ddd-dddddddddddd','LS-SUP-DEMO-0001',NULL,'How to use the opportunity directory?','general','Open','Normal','Demo visitor','support@manacampus.org','Demo support request for the help center.','/opportunities') ON CONFLICT (id) DO NOTHING;
