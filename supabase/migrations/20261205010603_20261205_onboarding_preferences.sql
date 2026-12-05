/*
# Add first-time onboarding persistence to existing user profiles

1. Purpose
- Store the questionnaire answers and progress for the existing OTP-based ManaCampus user flow.
- Keep onboarding attached to `user_profiles`; no duplicate account or preference table is created.

2. Modified table
- `public.user_profiles`
- `onboarding_answers` stores the user's selected interests as JSON.
- `onboarding_step` stores the last saved question index so an interrupted flow can resume.
- `onboarding_completed` records whether the user has finished onboarding and prevents repeated display.

3. Security and data handling
- No new table or public API surface is created.
- Existing server-side profile-save flow remains the only write path used by the browser.
- Existing row-level security configuration is preserved.

4. Compatibility
- All new fields have safe defaults, so existing profiles continue to work without onboarding data.
*/

ALTER TABLE public.user_profiles
  ADD COLUMN IF NOT EXISTS onboarding_answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS onboarding_step integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS onboarding_completed boolean NOT NULL DEFAULT false;
