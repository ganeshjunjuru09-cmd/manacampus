/*
# Blood request structured fields on posts (DDL)

1. Modified Tables
- `posts` — adds columns for the homepage conditional blood donation section:
  - `blood_group` text NULL — when set, identifies an actionable blood request
  - `units_needed` integer NULL, CHECK >= 1
  - `urgency` text NULL, CHECK IN ('critical','urgent','moderate')
  - `hospital` text NULL
  - `latitude` double precision NULL
  - `longitude` double precision NULL
  - `expires_at` timestamptz NULL — past value means the request is expired
  - `status` text NOT NULL DEFAULT 'active', CHECK IN ('active','fulfilled','cancelled')
2. Security (RLS)
- No policy changes; RLS untouched. New nullable/defaulted columns are covered by existing table grants.
3. Important Notes
- Active request = status='active' AND (expires_at IS NULL OR expires_at > now()).
- No existing rows are modified or lost.
*/

ALTER TABLE public.posts
  ADD COLUMN IF NOT EXISTS blood_group text,
  ADD COLUMN IF NOT EXISTS units_needed integer CHECK (units_needed >= 1),
  ADD COLUMN IF NOT EXISTS urgency text CHECK (urgency IN ('critical','urgent','moderate')),
  ADD COLUMN IF NOT EXISTS hospital text,
  ADD COLUMN IF NOT EXISTS latitude double precision,
  ADD COLUMN IF NOT EXISTS longitude double precision,
  ADD COLUMN IF NOT EXISTS expires_at timestamptz,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','fulfilled','cancelled'));

CREATE INDEX IF NOT EXISTS idx_posts_blood_active
  ON public.posts (created_at DESC)
  WHERE category = 'blood-request' AND status = 'active';