/*
# Backfill existing blood-request post with structured data

1. Modified Tables
- `posts` — data-only updates, no schema change:
  - Row aaaa0004-0001-4000-8000-000000000004 ('URGENT: B+ Blood Needed at ARM Hospital'):
    blood_group='B+', units_needed=2, urgency='critical', hospital='ARM Hospital',
    latitude=17.6898, longitude=83.2199, expires_at=now()+7 days, status='active'.
  - Row 66666666-6666-4666-8666-666666666666 ('Community blood donation camp'):
    status='active' only — stays a generic camp post with no structured request
    fields, so it will not appear as a map marker or request alert.
2. Security (RLS)
- None. RLS untouched.
3. Important Notes
- ARM Hospital coordinates are its real-world public location in Visakhapatnam, not sample data.
- Idempotent: re-running sets the same values (expires_at refreshes; safe).
*/

UPDATE public.posts SET
  blood_group = 'B+',
  units_needed = 2,
  urgency = 'critical',
  hospital = 'ARM Hospital',
  latitude = 17.6898,
  longitude = 83.2199,
  expires_at = now() + interval '7 days',
  status = 'active'
WHERE id = 'aaaa0004-0001-4000-8000-000000000004'
  AND category = 'blood-request';

UPDATE public.posts SET status = 'active'
WHERE id = '66666666-6666-4666-8666-666666666666'
  AND category = 'blood-request';