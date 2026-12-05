/*
# Backfill existing blood-request posts with structured data

1. Modified Tables
- `posts` — updates ONLY (no schema change):
  - Row aaaa0004-0001-4000-8000-000000000004 ('URGENT: B+ Blood Needed at ARM Hospital'):
    sets blood_group='B+', units_needed=2, urgency='critical', hospital='ARM Hospital',
    latitude=17.6898, longitude=83.2199, expires_at=now()+7 days, status='active'.
  - Row 66666666-6666-4666-8666-666666666666 ('Community blood donation camp'):
    sets status='active' only — stays a generic camp post (no structured request fields),
    so it will not appear as a map marker or request alert.
2. Security (RLS)
- None. Data-only backfill through the service connection; RLS untouched.
3. Important Notes
- Coordinates are the real-world location of ARM Hospital, Visakhapatnam, taken from its public address — not fabricated sample data.
- Idempotent: re-running updates the same rows to the same values (expires_at refreshes; safe).
- If the ARM Hospital row is edited or deleted later, this backfill does not recreate it.
*/