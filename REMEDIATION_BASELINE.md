# Remediation Baseline

**Established:** 2026-10-23  
**Repository:** `/tmp/cc-agent/71272716/project`

## Environment

- Next.js 13.5.1, React 18.2.0, TypeScript 5.2.2
- Supabase project provisioned with credentials in `.env`
- Capacitor 6.1.2 for Android, Expo mobile app under `apps/mobile/`
- No git repository initialized

## Baseline Checks

### Production Build

| Property | Value |
|----------|-------|
| Command | `npm run build` |
| Result | Exit 0 (success) |
| Duration | ~71 seconds |
| Notes | Build succeeds because `next.config.js` sets `eslint.ignoreDuringBuilds: true` and `typescript.ignoreBuildErrors: true` |

### TypeScript Check

| Property | Value |
|----------|-------|
| Command | `npx tsc --noEmit` |
| Result | Exit 2 (5 errors) |
| Errors | 2 in `app/api/dynamic/[path]/route.ts` (type mismatch, deep instantiation), 3 in `apps/mobile/` (broken path aliases) |

### ESLint

| Property | Value |
|----------|-------|
| Command | `npx next lint` |
| Result | Exit 1 (12 errors, 5 warnings) |
| Errors | 3 React Hooks violations in `blood-donation-content.tsx`, 9 unescaped entity errors across 5 files |
| Warnings | Missing dependency, stale ref, 3 `<img>` usage warnings |

### Tests

No test files exist. No test runner configured. No test script in `package.json`.

### Live Database State (verified via Supabase MCP)

**Sensitive tables with anon SELECT:**
- `admin_users` — anon can read password_hash, totp_secret, email, role
- `admin_activity_log` — anon can read all activity logs
- `otps` — anon can read OTP codes and expiry times
- `user_profiles` — anon can read all user PII

**Open write policies (USING true / WITH CHECK true for authenticated):**
35 tables confirmed with unconditional INSERT, UPDATE, DELETE policies.

**Supabase advisor:** 1 warning — `update_updated_at_column` function has mutable `search_path`.

## Key User Journeys to Preserve

1. First-run: splash → welcome → OTP login → profile setup
2. Home: discovery, opportunities, role switching, featured carousel
3. Feeds: browse, filter, like, comment, save, share, report
4. Student: colleges, scholarships, jobs, internships, exams, courses
5. Volunteer: opportunities, donation drives, community events
6. Services: blood donation, medical camps, animal welfare, annadanam
7. Admin: login (with 2FA), manage content, users, API routes, home features
8. Mobile: Expo app with feeds and login

## Unresolved Questions

1. OTP generation source — `sendOtp` in auth-context only stores the mobile number; no actual OTP is generated or sent. Where does the OTP in the `otps` table come from?
2. Whether `admin-portal/` is referenced by any deployment configuration
3. Whether the Expo mobile app is actively maintained or a prototype
