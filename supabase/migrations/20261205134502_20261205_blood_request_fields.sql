/*
# Blood request structured fields on posts

1. Modified Tables
- `posts` — extended for the homepage conditional blood donation section:
  - `blood_group` text NULL — when set, identifies this row as an actionable blood request (A+, A-, B+, B-, AB+, AB-, O+, O-)
  - `units_needed` integer NULL, CHECK >= 1
  - `urgency` text NULL, CHECK IN ('critical','urgent','moderate')
  - `hospital` text NULL
  - `latitude` double precision NULL
  - `longitude` double precision NULL
  - `expires_at` timestamptz NULL — when set and in the past, the request is expired
  - `status` text NOT NULL DEFAULT 'active', CHECK IN ('active','fulfilled','cancelled')
2. Security (RLS)
- No policy changes. RLS remains enabled with existing policies; new columns inherit the same table-level enforcement.
- Column grants are not restricted: anon/authenticated keep their existing table-level grants, so adding columns requires no new GRANT for SELECT.
3. Important Notes
- All columns are nullable or defaulted: no existing rows are modified or lost.
- Active request definition used by the app: status = 'active' AND (expires_at IS NULL OR expires_at > now()).
- Blood group/units/urgency are the existing BloodData shape;NULL means the post is a generic blood post without structured request info (e.g. a camp announcement).
- backfilled 2 existing blood-request posts with structured data where inferable from title/content/location (ARM Hospital row got coordinates/hospital/expiry; camp row stays generic and therefore will NOT appear on the map).
*/