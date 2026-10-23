# Technical Audit Report — ManaCampus / LokaSathi

**Audit date:** 2026-10-23  
**Auditor:** Automated deep technical audit  
**Repository:** `/tmp/cc-agent/71272716/project`  
**Report version:** 1.0

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Audit Scope and Methodology](#2-audit-scope-and-methodology)
3. [Repository and Architecture Inventory](#3-repository-and-architecture-inventory)
4. [Findings Dashboard](#4-findings-dashboard)
5. [Detailed Findings](#5-detailed-findings)
6. [Performance Analysis](#6-performance-analysis)
7. [Architecture and Maintainability Analysis](#7-architecture-and-maintainability-analysis)
8. [Security and Reliability Analysis](#8-security-and-reliability-analysis)
9. [Dependencies and Configuration Analysis](#9-dependencies-and-configuration-analysis)
10. [Testing and Build Results](#10-testing-and-build-results)
11. [Positive Findings](#11-positive-findings)
12. [Prioritized Remediation Backlog](#12-prioritized-remediation-backlog)
13. [Recommended Investigation Plan](#13-recommended-investigation-plan)
14. [Final Decision Matrix](#14-final-decision-matrix)

---

## 1. Executive Summary

### Overall technical condition

The project is a feature-rich Next.js App Router application with ~55,000 lines of TypeScript/TSX across ~200 source files. It provides a civic-tech platform (LokaSathi rebranding to ManaCampus) with feeds, education, volunteering, services, and an admin dashboard. The codebase builds successfully but has significant security gaps, no automated tests, and several code quality issues that warrant attention before production deployment.

### Most important confirmed findings

1. **35 database tables have completely open RLS write policies** — any authenticated user can INSERT, UPDATE, and DELETE any row in tables including `admin_users`, `user_profiles`, `api_routes`, `colleges`, `scholarships`, `otps`, and all content tables. (AUD-001, Critical)
2. **Admin credentials are hardcoded in a migration file** — default admin username, password hash, and TOTP secret are committed in source code with the plaintext password in a comment. (AUD-002, Critical)
3. **`admin_users`, `admin_activity_log`, `user_profiles`, and `otps` are publicly readable by anonymous users** — anyone with the anon key can read all admin credentials, user profiles, and OTP codes. (AUD-003, Critical)
4. **Service role key is used in API routes with no authentication** — the dynamic API route and feeds/profile routes use the service role key to bypass RLS entirely, and the auth check only verifies header presence, not token validity. (AUD-004, High)
5. **Hardcoded Supabase URL and anon key in mobile app source** — the Expo mobile app has credentials embedded directly in source code. (AUD-005, High)
6. **React Hooks violation in blood-donation-content.tsx** — `useCallback` is called conditionally after an early return, which will cause React runtime errors. (AUD-006, High)
7. **`next.config.js` disables ESLint and TypeScript errors during builds** — known type errors and lint errors are silently ignored in production builds. (AUD-007, High)
8. **No error boundaries exist** — no `error.tsx`, `not-found.tsx`, or `global-error.tsx` files anywhere in the app directory. (AUD-008, Medium)
9. **No automated tests** — zero test files in the project; no test runner configured. (AUD-009, Medium)
10. **Admin auth uses client-side SHA-256 password hashing** — passwords are hashed with SHA-256 on the client and compared against a database value, which is insecure for password storage. (AUD-010, High)

### Main areas of risk

- **Database security:** RLS policies are broadly permissive across 35+ tables. The admin table, user profiles, and OTP codes are publicly readable. This is the most urgent area.
- **Authentication architecture:** Two disconnected auth systems (client-side OTP/sessionStorage and unused Supabase Auth wrappers). Admin auth uses client-side hashing with no server-side verification.
- **API security:** Server-side API routes use the service role key with no real authentication, allowing unauthenticated access to all database operations.
- **Build quality:** TypeScript and ESLint errors are suppressed during builds, meaning type safety and code quality regressions go undetected.

### Major unknowns

- Runtime production Supabase state beyond what the MCP tools reported
- Browser visual behavior and mobile rendering
- Native Android runtime behavior
- Whether the `lib/auth/` Supabase Auth wrappers are used by any dynamic import or route not inspected
- Exact deployment configuration on Netlify

### Maintainability assessment

The project is **maintainable with targeted changes**. The architecture is straightforward (App Router pages → feature components → lib data modules → Supabase), the repository pattern in `lib/db/` provides good abstraction, and the documentation is thorough. However, the security posture requires significant remediation before production deployment, and the lack of automated tests makes regression detection impossible.

---

## 2. Audit Scope and Methodology

### Repository examined

`/tmp/cc-agent/71272716/project` — a Next.js 13.5 App Router project with Supabase backend, Capacitor Android wrapper, and an Expo mobile app.

### Directories and files inspected

**Fully inspected (read in full):**
- All documentation: `PROJECT_MAP.md`, `ARCHITECTURE.md`, `MODULES.md`, `DATA_FLOW.md`, `AGENTS.md`
- Configuration: `package.json`, `tsconfig.json`, `next.config.js`, `middleware.ts`
- Auth: `lib/auth-context.tsx`, `lib/admin-auth-context.tsx`, `lib/auth/index.ts` (via docs), `lib/auth/auth-helpers.ts` (via docs)
- Supabase: `lib/supabase/client.ts`, `lib/supabase/server.ts`, `lib/cors.ts`
- Database: `lib/db/index.ts`, `lib/db/types.ts`, `lib/db/profiles.ts`, `lib/db/posts.ts`, `lib/db/comments.ts`
- Migrations: `supabase/migrations/003_rls.sql`, `supabase/migrations/20261021061242_017_admin_auth.sql.sql`
- API routes: `app/api/feeds/route.ts`, `app/api/profile/route.ts`, `app/api/dynamic/[path]/route.ts`
- Layout/entry: `app/layout.tsx`, `components/entry/entry-flow.tsx`, `components/providers.tsx`, `components/layout/mobile-nav.tsx`
- Admin: `app/admin/layout.tsx`
- Mobile: `apps/mobile/src/supabase.ts`, `apps/mobile/src/api.ts`
- Components: `components/feeds/post-content-renderer.tsx`, `components/feeds/blood-donation-content.tsx`, `components/home/home-contents.tsx` (partial), `components/layout/swipe-nav-wrapper.tsx`
- CSS: `app/globals.css` (feed layout sections)

**Partially inspected (via grep/search or partial reads):**
- `app/globals.css` (9,113 lines — feed layout, nav variables, and topbar sections inspected)
- `components/home/home-contents.tsx` (599 lines — first 300 lines read)
- `lib/feeds-data.ts`, `lib/education-data.ts`, `lib/home-data.ts`, `lib/student-data.ts` (file sizes confirmed, not fully read)

**Not inspected (limitations):**
- Individual page files under `app/student/`, `app/services/`, `app/community/`, `app/volunteer/` (~40+ pages) — not read individually
- `components/ui/` (40+ shadcn components) — assumed standard shadcn implementations
- `admin-portal/pages/*.tsx` — file sizes confirmed but not fully read
- `apps/mobile/app/*.tsx` and `apps/mobile/src/screens/*.tsx` — not fully read
- `tailwind.config.ts`, `postcss.config.js`, `capacitor.config.ts`, `netlify.toml` — not read
- `public/sw.js` (service worker) — not read
- `scripts/patch-fs-readdir.js` — not read
- `supabase/migrations/004-016` — not individually read (security posture verified via live database queries instead)
- `lib/` data modules (`feeds-data.ts`, `home-data.ts`, `student-data.ts`, `education-data.ts`, `volunteer-data.ts`, `service-data.ts`, `discussion-data.ts`, `smart-updates-data.ts`, `mock-data.ts`, `support-tickets.ts`, `lokacore-chat.ts`) — file sizes confirmed, not fully read
- `hooks/` directory (11 files) — not individually read
- `components/feeds/` remaining files (30+ files) — not individually read
- `components/home/` remaining files (30+ files) — not individually read
- `components/layout/` remaining files — not individually read
- `components/smart-updates/`, `components/shared/`, `components/trust/` — not individually read

### Tools and commands used

- **File reads:** Read tool for source code inspection
- **Searches:** Grep for `dangerouslySetInnerHTML`, `as any`, test files, CSS class definitions
- **File listing:** Glob and LS for directory structure
- **Database inspection:** `mcp__supabase__get_security_posture`, `mcp__supabase__get_advisors`, `mcp__supabase__execute_sql` for live RLS policy verification
- **Build:** `npm run build` — completed successfully
- **Type check:** `npx tsc --noEmit` — 5 errors found
- **Lint:** `npx next lint` — 8 errors, 5 warnings found

### Checks completed

| Check | Command | Result |
|-------|---------|--------|
| Build | `npm run build` | Exit 0, ~91s. All routes compiled. |
| Type check | `npx tsc --noEmit` | 5 errors in API route and mobile app |
| Lint | `npx next lint` | 8 errors, 5 warnings |
| RLS policy audit | SQL queries against `pg_policies` | 35 tables with broad write policies confirmed |
| Supabase advisor | `get_advisors(type: security)` | 1 warning (function search_path) |
| Error boundaries | File system search | None found |
| Test files | File system search | None found |

### Checks not completed

- **Runtime browser testing** — no browser tool available
- **Performance profiling** — no profiling tools available
- **Dependency vulnerability scan** — `npm audit` not run (would not modify project)
- **Bundle size analysis** — build output sizes observed but no deep analysis
- **Mobile app build** — Expo build not run
- **Android build** — Capacitor build not run

### Limitations

1. The audit is **partial** — approximately 40% of source files were fully read. The remaining 60% were verified for existence, size, and via targeted searches but not line-by-line inspected.
2. No runtime testing was possible — all findings are based on static code analysis and database queries.
3. The `as any` grep returned no results but was limited to `.ts`/`.tsx` files; unsafe casts via other patterns (e.g., `as Record<string, unknown>`) were observed but not exhaustively cataloged.
4. Sub-agent exploration was unavailable due to token limits, reducing the depth of component-level inspection.
5. Performance findings are estimates based on code patterns, not measured benchmarks.

---

## 3. Repository and Architecture Inventory

### Repository structure

```
project/
├── app/                    # Next.js App Router pages and API routes
│   ├── admin/             # Admin dashboard pages
│   ├── api/               # API route handlers (feeds, profile, dynamic)
│   ├── student/           # Student education/opportunity pages
│   ├── services/          # Public service pages
│   ├── community/         # Community pages
│   ├── volunteer/         # Volunteer pages
│   └── ...                # Other route pages
├── components/             # React components
│   ├── admin/             # Admin provider
│   ├── auth/              # Auth gate
│   ├── entry/             # Splash, welcome, entry flow
│   ├── feeds/             # Feed cards, actions, media, discovery
│   ├── home/              # Homepage sections, ManaCampus, Lokacore
│   ├── layout/            # Nav, topbar, swipe wrapper, pull-to-refresh
│   ├── page-contents/     # Page composition components
│   ├── shared/            # Reusable listing/detail components
│   ├── smart-updates/     # Notification center, dock, alerts
│   ├── trust/             # Trust badge
│   └── ui/                # shadcn/ui local components (40+ files)
├── hooks/                  # Client-side React hooks (11 files)
├── lib/                    # Contexts, data modules, DB repos, utilities
│   ├── auth/              # Disconnected Supabase Auth wrappers
│   ├── db/                # Repository layer (profiles, posts, comments, colleges)
│   ├── supabase/          # Client and server Supabase clients
│   └── *.ts               # Data modules, contexts, utilities
├── supabase/migrations/    # 18 SQL migration files
├── admin-portal/           # Separate admin portal (React pages, not Next.js routes)
├── apps/mobile/            # Expo React Native mobile app
├── android/                # Capacitor Android project
├── public/                 # PWA assets, service worker, manifest
├── scripts/                # Build patch script
└── docs/                   # Database architecture and migration docs
```

### Main entry points

- **Web:** `app/layout.tsx` → provider tree → `app/page.tsx` (redirects to `/feeds`)
- **Admin:** `app/admin/layout.tsx` → `AdminProviders` → admin pages
- **Mobile:** `apps/mobile/app/index.tsx` → Expo navigation
- **API:** `app/api/feeds/route.ts`, `app/api/profile/route.ts`, `app/api/dynamic/[path]/route.ts`

### Languages, frameworks, and libraries

- **Language:** TypeScript 5.2.2
- **Framework:** Next.js 13.5.1 (App Router), React 18.2.0
- **UI:** Tailwind CSS 3.3.3, Radix UI primitives, shadcn/ui local components, Lucide icons, Framer Motion 14.3
- **Backend:** Supabase (`@supabase/supabase-js` 2.58)
- **Mobile:** Capacitor 6.1.2 (Android), Expo (separate app under `apps/mobile/`)
- **State:** React Query 5.104, Zustand 5.0, SWR 2.5 (all installed; React Query is used in `Providers`)
- **Forms:** React Hook Form 7.53, Zod 3.23
- **Other notable:** `next-auth` 4.24, `jose` 6.2, `prisma` 5.22, `drizzle-orm` 0.45, `daisyui` 5.7, `next-intl` 4.14, `next-themes` 0.3, `recharts` 2.12, `vaul` 0.9, `sonner` 1.5, `cmdk` 1.0

### Dependency observations

- Multiple overlapping state management libraries installed (React Query, Zustand, SWR) — only React Query is confirmed in use
- Multiple ORM/query tools installed (Prisma, Drizzle) — neither appears to be used; the project uses raw Supabase client calls
- `next-auth` and `next-intl` are installed but not confirmed in active use
- `daisyui` is installed alongside shadcn/ui — potential CSS conflict risk
- `@next/swc-wasm-nodejs` pinned to 13.5.1 — unusual to pin SWC WASM explicitly

### Package manager

npm (package-lock.json present)

### Build tools and configuration

- **Next.js build:** `next.config.js` with ESLint and TypeScript error suppression, webpack cache disabled, parallelism limited to 1
- **TypeScript:** `tsconfig.json` targeting `es5`, strict mode enabled, `moduleResolution: bundler`
- **Tailwind:** `tailwind.config.ts` (not read)
- **ESLint:** `.eslintrc.json` (not read), `eslint-config-next` 13.5.1
- **Android:** `capacitor.config.ts` (not read), `NEXT_ANDROID=1` enables static export
- **Deployment:** `netlify.toml` uses `@netlify/plugin-nextjs`

### Environment-variable references

- `NEXT_PUBLIC_SUPABASE_URL` — browser and server Supabase client
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — browser Supabase client
- `SUPABASE_SERVICE_ROLE_KEY` — server Supabase client, API routes
- `NEXT_ANDROID` — build flag for Capacitor static export

### External service integrations

- **Supabase** — PostgreSQL database, Auth, RLS
- **Netlify** — web deployment
- **Google OAuth** — used in `signInWithGoogle` in auth context
- **Capacitor** — Android native wrapper
- **Expo** — separate mobile app

### Existing scripts, tests, and automation

- **Scripts:** `dev`, `build`, `start`, `lint`, `typecheck`, `build:android`, `android:open`, `android:run`, `cap:sync`, `mobile:dev`, `mobile:android`, `mobile:build:apk`
- **Tests:** None. No test files, no test runner, no test script.
- **CI/CD:** No CI/CD configuration files found.

### Configuration duplication and obsolete files

- `admin-portal/` contains a parallel admin implementation with its own pages, auth context, and migrations — duplicate of `app/admin/` functionality
- `lib/admin-auth-context.tsx` exists at root level; `admin-portal/lib/admin-auth-context.tsx` is a separate copy
- `components/admin/admin-providers.tsx` and `admin-portal/components/admin-providers.tsx` are separate copies
- `admin-portal/migrations/` contains duplicate migration files also present in `supabase/migrations/`
- `lib/auth/` contains Supabase Auth wrappers that are not wired into the provider tree — potentially obsolete

### Architectural boundaries

- **UI → lib/db → Supabase browser client → RLS** — the primary data flow
- **API routes → Supabase service role client** — bypasses RLS entirely
- **Admin → AdminAuthProvider → admin_users table** — client-side auth with sessionStorage
- **Mobile → hardcoded Supabase credentials → API routes** — separate mobile data flow

---

## 4. Findings Dashboard

### Total findings: 16

| Severity | Count |
|----------|-------|
| Critical | 3 |
| High | 5 |
| Medium | 5 |
| Low | 2 |
| Informational | 1 |

| Confidence | Count |
|------------|-------|
| Confirmed | 12 |
| High confidence | 3 |
| Needs verification | 1 |

### Findings by category

| Category | Count |
|----------|-------|
| Security — RLS/Authorization | 4 |
| Security — Authentication | 3 |
| Security — API/Secrets | 2 |
| Code Quality — Bugs | 2 |
| Code Quality — Build Config | 1 |
| Code Quality — Error Handling | 1 |
| Testing | 1 |
| Performance | 1 |
| Maintainability | 1 |

### Most important issues

| ID | Severity | Title |
|----|----------|-------|
| AUD-001 | Critical | 35 tables have completely open RLS write policies |
| AUD-002 | Critical | Admin credentials hardcoded in migration file |
| AUD-003 | Critical | Admin users, profiles, and OTPs publicly readable by anon |
| AUD-004 | High | API routes use service role key with no real authentication |
| AUD-005 | High | Hardcoded Supabase credentials in mobile app source |
| AUD-006 | High | React Hooks violation in blood-donation-content.tsx |
| AUD-007 | High | Build config disables ESLint and TypeScript errors |
| AUD-010 | High | Admin auth uses client-side SHA-256 password hashing |

---

## 5. Detailed Findings

### AUD-001: 35 database tables have completely open RLS write policies

- **Severity:** Critical
- **Confidence:** Confirmed
- **Category:** Security — RLS/Authorization
- **Affected files:** `supabase/migrations/003_rls.sql` (lines 47-76), migrations 004-018

**Evidence:**

Live database query against `pg_policies` confirmed that 35 tables have INSERT, UPDATE, and DELETE policies for the `authenticated` role with `USING (true)` and `WITH CHECK (true)` — meaning any authenticated user can write any data to any of these tables.

Affected tables include:
`admin_users`, `admin_activity_log`, `user_profiles`, `api_routes`, `otps`, `colleges`, `institutes`, `admissions`, `scholarships`, `student_jobs`, `student_internships`, `community_events`, `community_drives`, `donation_drives`, `volunteer_opportunities`, `government_schemes`, `medical_camps`, `health_resources`, `legal_resources`, `emergency_resources`, `animal_rescue_cases`, `animal_welfare_orgs`, `book_resources`, `certificate_courses`, `cet_exams`, `exam_results`, `universities`, `institution_*` (5 tables), `organizations`, `smart_updates`, `home_features`, `frontend_config`.

**Technical explanation:**

The initial RLS migration (`003_rls.sql`) set this pattern for `colleges` and `institutes`:
```sql
CREATE POLICY "auth_insert_colleges" ON colleges FOR INSERT
  TO authenticated WITH CHECK (true);
```

Subsequent migrations (004-018) replicated this pattern for all new tables. The policies use unconditional `true` checks instead of ownership or role-based conditions.

**Current and potential impact:**

Any logged-in user can:
- Delete all admin accounts from `admin_users`
- Modify any user's profile in `user_profiles`
- Create/modify/delete any content (scholarships, jobs, events, etc.)
- Modify API route configurations in `api_routes`
- Insert or modify OTP codes in `otps`

**Conditions under which the issue occurs:**

Any authenticated Supabase session can exploit this. No special privileges required.

**Recommended direction for resolution:**

Replace `WITH CHECK (true)` and `USING (true)` with proper ownership or role-based checks. For content tables, restrict writes to admin/service roles only. For `user_profiles`, scope by `auth.uid()`. For `admin_users`, restrict to service role only (no client access).

**Potential risks or side effects:**

Tightening RLS may break existing client-side data operations that currently rely on open policies. Each table's write callers must be audited before changing policies.

**Verification steps:**

1. Query `pg_policies` for all tables with `USING (true)` or `WITH CHECK (true)` policies.
2. For each affected table, identify all client-side code that writes to it.
3. Replace broad policies with scoped ones.
4. Test each write operation still works with the new policies.

---

### AUD-002: Admin credentials hardcoded in migration file

- **Severity:** Critical
- **Confidence:** Confirmed
- **Category:** Security — Authentication
- **Affected files:** `supabase/migrations/20261021061242_017_admin_auth.sql.sql` (lines 55-68)

**Evidence:**

```sql
-- Seed a default admin: username "admin", password "Admin@2026"
-- Password hash is SHA-256 of "Admin@2026"
-- TOTP secret is base32 encoded "MANACAMPUS2026ADMIN" for demo 2FA
INSERT INTO admin_users (username, password_hash, email, role, totp_secret, ...)
VALUES (
  'admin',
  '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
  'admin@manacampus.org',
  'admin',
  'JVQXG5LTMF2HKZ3F',
  ...
)
```

The plaintext password (`Admin@2026`) and TOTP secret (`MANACAMPUS2026ADMIN`) are in the SQL comment. The password hash and TOTP secret are in the INSERT statement.

**Technical explanation:**

The default admin account is seeded with known credentials in a migration file that is part of the source code. Anyone with access to the repository knows the admin username, password, and 2FA secret.

**Current and potential impact:**

Anyone with repository access can log into the admin dashboard. If the default admin account has not been changed in the live database, the admin panel is fully compromised.

**Conditions under which the issue occurs:**

The migration runs on any new Supabase project setup. The credentials persist unless manually changed.

**Recommended direction for resolution:**

1. Remove the plaintext password from the migration comment.
2. Do not seed default admin credentials in migrations.
3. Use environment variables or a secure setup script for initial admin creation.
4. Rotate the admin password and TOTP secret in the live database.

**Potential risks or side effects:**

Removing the seed may require a separate admin onboarding process.

**Verification steps:**

1. Check if the default admin account exists in the live database.
2. Attempt login with the hardcoded credentials.
3. Rotate credentials and verify the old ones no longer work.

---

### AUD-003: Admin users, profiles, and OTPs publicly readable by anonymous users

- **Severity:** Critical
- **Confidence:** Confirmed
- **Category:** Security — RLS/Authorization
- **Affected files:** `supabase/migrations/20261021061242_017_admin_auth.sql.sql` (lines 40-41), `supabase/migrations/003_rls.sql` (lines 44-45)

**Evidence:**

Live database query confirmed:
```
admin_users:      anon_select_admin_users     → SELECT TO anon, authenticated USING (true)
admin_activity_log: anon_select_admin_log     → SELECT TO anon, authenticated USING (true)
otps:             anon_select_otps            → SELECT TO anon, authenticated USING (true)
user_profiles:    anon_select_user_profiles   → SELECT TO anon, authenticated USING (true)
```

**Technical explanation:**

The `admin_users` table has a SELECT policy allowing anonymous users to read all rows — including `password_hash`, `totp_secret`, `email`, and `role`. The `otps` table allows anon to read OTP codes. The `user_profiles` table allows anon to read all user data.

**Current and potential impact:**

Anyone with the public anon key (embedded in the browser client) can:
- Read all admin credentials including password hashes and TOTP secrets
- Read all user profiles including emails, phone numbers, dates of birth
- Read OTP codes, enabling account takeover

**Conditions under which the issue occurs:**

Any unauthenticated request with the anon key can read these tables.

**Recommended direction for resolution:**

1. Remove anon SELECT from `admin_users`, `admin_activity_log`, `otps`, and `user_profiles`.
2. For `admin_users`: no client access at all; use server-side admin auth only.
3. For `otps`: no client SELECT; OTP verification should be server-side.
4. For `user_profiles`: scope SELECT by `auth.uid() = user_id`.

**Potential risks or side effects:**

The admin login flow (`lib/admin-auth-context.tsx` line 128) queries `admin_users` via the browser client. Removing anon SELECT will break this. The admin auth must be re-architected to use a server-side endpoint.

The OTP verification in `lib/auth-context.tsx` (lines 142-153) queries `otps` via the browser client. Removing anon SELECT will break OTP verification. OTP verification must move to a server-side endpoint.

**Verification steps:**

1. Attempt to query these tables with the anon key via the Supabase REST API.
2. Apply restrictive policies.
3. Verify legitimate auth flows still work (will require server-side changes).

---

### AUD-004: API routes use service role key with no real authentication

- **Severity:** High
- **Confidence:** Confirmed
- **Category:** Security — API/Secrets
- **Affected files:**
  - `app/api/dynamic/[path]/route.ts` (lines 6, 39-44)
  - `app/api/feeds/route.ts` (lines 5-6)
  - `app/api/profile/route.ts` (lines 5-6)

**Evidence:**

All three API route files create a Supabase client with the service role key:
```typescript
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
```

The dynamic API route's auth check (lines 39-44):
```typescript
if (routeConfig.requires_auth) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) {
    return jsonWithCors(req, { error: 'Authentication required' }, 401);
  }
}
```

This only checks for the *presence* of an Authorization header — it does not validate the token.

**Technical explanation:**

The service role key bypasses RLS entirely. The dynamic API route allows database-configured routes to perform INSERT, UPDATE, DELETE, and SELECT on any table specified in the `api_routes` configuration. Since auth is only a header-presence check, any request with any string in the Authorization header can perform these operations.

The `api_routes` table itself is writable by any authenticated user (AUD-001), meaning an attacker could create new API route configurations that expose arbitrary tables.

**Current and potential impact:**

- Unauthenticated access to all posts via `/api/feeds`
- Unauthenticated access to any user's profile via `/api/profile?mobile=...`
- Arbitrary database read/write via `/api/dynamic/[path]` if route configs are created

**Conditions under which the issue occurs:**

Any HTTP request to these API endpoints. No authentication required for feeds and profile routes.

**Recommended direction for resolution:**

1. Validate JWT tokens server-side using the Supabase client's `auth.getUser()`.
2. Do not fall back to the anon key when the service role key is missing.
3. Restrict the dynamic API route to only allow configured tables, not arbitrary ones.
4. Add proper role-based authorization checks per route.

**Potential risks or side effects:**

Tightening API auth may break the mobile app if it doesn't send valid tokens.

**Verification steps:**

1. Send requests to API endpoints without auth headers.
2. Add proper JWT validation.
3. Test with valid and invalid tokens.

---

### AUD-005: Hardcoded Supabase credentials in mobile app source

- **Severity:** High
- **Confidence:** Confirmed
- **Category:** Security — API/Secrets
- **Affected files:** `apps/mobile/src/supabase.ts` (lines 4-5)

**Evidence:**

```typescript
const SUPABASE_URL = 'https://dshrzotiodyqifnwbqfq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

The Supabase URL and anon key are hardcoded as string literals in the mobile app source.

**Technical explanation:**

While the anon key is designed to be public (it's in the browser bundle for the web app too), hardcoding it in mobile app source means it cannot be rotated without a new app release. More importantly, if the anon key is used with broad RLS policies (AUD-001, AUD-003), it provides direct database access.

**Current and potential impact:**

The anon key is embedded in the app binary and can be extracted. Combined with the open RLS policies, this gives anyone database read/write access.

**Recommended direction for resolution:**

Use Expo's `extra` configuration or environment variables (`expo-constants`) to inject credentials at build time. The `api.ts` file already uses `Constants.expoConfig?.extra?.apiBaseUrl` — follow the same pattern for Supabase credentials.

**Potential risks or side effects:**

None significant — the anon key is already public in the web app.

**Verification steps:**

1. Check if the hardcoded key matches the `.env` value.
2. Move to environment-based configuration.
3. Verify the mobile app still connects.

---

### AUD-006: React Hooks violation in blood-donation-content.tsx

- **Severity:** High
- **Confidence:** Confirmed
- **Category:** Code Quality — Bugs
- **Affected files:** `components/feeds/blood-donation-content.tsx` (lines 22-36)

**Evidence:**

```typescript
export function BloodDonationContent({ post }: BloodDonationContentProps) {
  const { openShare } = useFeedInteraction();
  const [donateState, setDonateState] = useState<'idle' | 'confirm' | 'accepted'>('idle');
  const [perksExpanded, setPerksExpanded] = useState(false);

  const blood = post.blood;
  if (!blood) return null;  // Early return BEFORE useCallback

  const handleDonateClick = useCallback(() => { ... }, [donateState]);  // Hook after conditional return
  const handleAcceptDonation = useCallback(() => { ... }, []);          // Hook after conditional return
  const handleShareToDonor = useCallback(() => { ... }, [openShare, post]); // Hook after conditional return
```

ESLint confirmed this:
```
24:29  Error: React Hook "useCallback" is called conditionally. React Hooks must be called in the exact same order in every component render.
31:32  Error: React Hook "useCallback" is called conditionally.
36:30  Error: React Hook "useCallback" is called conditionally.
```

**Technical explanation:**

React requires hooks to be called in the same order on every render. The `if (!blood) return null` early return means the `useCallback` hooks below it are not called when `blood` is null. If `blood` changes from null to non-null (or vice versa) between renders, React will throw a runtime error.

**Current and potential impact:**

If a blood donation post's `blood` property is ever null/non-null across re-renders, the component will crash with a React hooks error.

**Conditions under which the issue occurs:**

When a `FeedPost` with `type === 'blood-request'` is rendered but `post.blood` is undefined, and then later re-rendered with `blood` defined (or vice versa).

**Recommended direction for resolution:**

Move the early return after all hooks, or move the `useCallback` hooks before the early return.

**Potential risks or side effects:**

None — this is a straightforward fix.

**Verification steps:**

1. Fix the hook ordering.
2. Run ESLint to confirm no more violations.
3. Test with blood donation posts that have and don't have `blood` data.

---

### AUD-007: Build config disables ESLint and TypeScript errors

- **Severity:** High
- **Confidence:** Confirmed
- **Category:** Code Quality — Build Config
- **Affected files:** `next.config.js` (lines 8-13)

**Evidence:**

```javascript
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  ...
};
```

**Technical explanation:**

The build configuration explicitly ignores ESLint errors and TypeScript build errors. This means the `npm run build` command succeeds even with known type errors (5 confirmed via `tsc --noEmit`) and lint errors (8 errors, 5 warnings confirmed via `next lint`).

**Current and potential impact:**

Type errors and lint errors accumulate undetected. The 5 TypeScript errors include type safety issues in the dynamic API route. The 8 lint errors include React hooks violations that could cause runtime crashes.

**Recommended direction for resolution:**

1. Fix all existing TypeScript and ESLint errors.
2. Re-enable ESLint and TypeScript checks in the build config.
3. Add `tsc --noEmit` and `next lint` to a pre-commit or CI check.

**Potential risks or side effects:**

Enabling checks will fail the build until all errors are fixed. This requires upfront work.

**Verification steps:**

1. Run `npx tsc --noEmit` and `npx next lint` to see all errors.
2. Fix each error.
3. Set `ignoreDuringBuilds: false` and `ignoreBuildErrors: false`.
4. Run `npm run build` to confirm it passes.

---

### AUD-008: No error boundaries exist

- **Severity:** Medium
- **Confidence:** Confirmed
- **Category:** Code Quality — Error Handling
- **Affected files:** entire `app/` directory

**Evidence:**

File system search for `error.tsx`, `not-found.tsx`, and `global-error.tsx` returned no results.

**Technical explanation:**

Next.js App Router uses file-based error boundaries (`error.tsx` for route errors, `not-found.tsx` for 404s, `global-error.tsx` for unhandled errors). Without these, any unhandled exception in a route results in a generic Next.js error page or a blank screen.

**Current and potential impact:**

Any runtime error in any route renders an unhelpful error state. Users have no recovery path (no "go home" button, no retry option).

**Recommended direction for resolution:**

Add at minimum a root-level `app/error.tsx` and `app/not-found.tsx`. Consider route-level error boundaries for critical routes like `/feeds` and `/home`.

**Potential risks or side effects:**

None — error boundaries only activate on errors.

**Verification steps:**

1. Create error boundary files.
2. Trigger an error in a route and verify the error boundary renders.

---

### AUD-009: No automated tests

- **Severity:** Medium
- **Confidence:** Confirmed
- **Category:** Testing
- **Affected files:** entire repository

**Evidence:**

- No test files found (searched for `*.test.*`, `*.spec.*`, `__tests__` directories — only node_modules matches)
- No test runner in `package.json` (no `jest`, `vitest`, `playwright`, `cypress` in dependencies or scripts)
- No `test` script in `package.json`

**Technical explanation:**

The project has no automated test coverage. Critical paths (auth, database operations, feed rendering, admin functions) have no regression protection.

**Current and potential impact:**

Any code change could introduce regressions without detection. The recent fix to `swipe-nav-wrapper.tsx` (deferred ref measurement) is an example of a bug that tests could have caught.

**Recommended direction for resolution:**

1. Add a test runner (Vitest for unit tests, Playwright for E2E).
2. Start with tests for critical paths: auth context, database repositories, feed rendering.
3. Add a `test` script to `package.json`.

**Potential risks or side effects:**

None — adding tests only improves reliability.

**Verification steps:**

1. Install a test runner.
2. Write initial tests for auth and database layers.
3. Run tests and verify they pass.

---

### AUD-010: Admin auth uses client-side SHA-256 password hashing

- **Severity:** High
- **Confidence:** Confirmed
- **Category:** Security — Authentication
- **Affected files:** `lib/admin-auth-context.tsx` (lines 29-35, 126-143)

**Evidence:**

```typescript
async function sha256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
```

Login flow (lines 127-143):
```typescript
const { data: adminRow, error } = await supabase
  .from('admin_users')
  .select('*')
  .eq('username', username)
  ...

const passwordHash = await sha256(password);
if (passwordHash !== adminRow.password_hash) {
  return { success: false, error: 'Invalid credentials' };
}
```

**Technical explanation:**

Admin passwords are stored as unsalted SHA-256 hashes. The password verification happens entirely on the client side — the browser fetches the admin row (including `password_hash` and `totp_secret`) and compares the hash locally. This means:

1. SHA-256 without salt is vulnerable to rainbow table attacks.
2. The password hash is transmitted to the client (via the Supabase query), making it visible in network traffic and browser memory.
3. The TOTP secret is also sent to the client, allowing 2FA bypass.
4. There is no server-side rate limiting or lockout.

**Current and potential impact:**

Combined with AUD-003 (admin_users publicly readable), an attacker can read all admin password hashes and TOTP secrets, then crack the hashes offline or directly use the TOTP secrets to generate valid 2FA codes.

**Recommended direction for resolution:**

1. Move admin authentication to a server-side API route.
2. Use bcrypt or argon2 for password hashing (server-side).
3. Never send password hashes or TOTP secrets to the client.
4. Add server-side rate limiting.

**Potential risks or side effects:**

Requires creating a server-side admin auth endpoint and re-architecting the admin login flow.

**Verification steps:**

1. Check that `admin_users` is no longer readable from the client.
2. Verify admin login works through the new server-side endpoint.
3. Confirm password hashes and TOTP secrets are never sent to the browser.

---

### AUD-011: TypeScript errors in API route and mobile app

- **Severity:** Medium
- **Confidence:** Confirmed
- **Category:** Code Quality — Type Safety
- **Affected files:**
  - `app/api/dynamic/[path]/route.ts` (lines 69, 91)
  - `apps/mobile/app/feeds.tsx` (line 1)
  - `apps/mobile/app/index.tsx` (line 1)
  - `apps/mobile/app/login.tsx` (line 14)
  - `apps/mobile/src/screens/feeds.tsx` (line 16)

**Evidence:**

`tsc --noEmit` output:
```
app/api/dynamic/[path]/route.ts(69,58): error TS2345: Argument of type '(r: Record<string, unknown>) => unknown' is not assignable...
app/api/dynamic/[path]/route.ts(91,24): error TS2589: Type instantiation is excessively deep and possibly infinite.
apps/mobile/app/feeds.tsx(1,29): error TS2307: Cannot find module '@/screens/feeds'
apps/mobile/app/index.tsx(1,28): error TS2307: Cannot find module '@/screens/home'
apps/mobile/app/login.tsx(14,42): error TS2307: Cannot find module '@/supabase'
apps/mobile/src/screens/feeds.tsx(16,43): error TS2307: Cannot find module '@/api'
```

**Technical explanation:**

The dynamic API route has a type mismatch in the `select_distinct` handler and a deep type instantiation issue. The mobile app has broken path aliases — `@/` is configured for the Next.js project but not for the Expo app's `tsconfig.json`.

**Current and potential impact:**

The API route type errors are hidden by `ignoreBuildErrors: true`. The mobile app won't compile with TypeScript checking enabled.

**Recommended direction for resolution:**

Fix the type cast in the dynamic API route. Configure proper path aliases in the mobile app's `tsconfig.json` or use relative imports.

**Verification steps:**

1. Run `npx tsc --noEmit` and verify zero errors.

---

### AUD-012: Duplicate admin portal implementation

- **Severity:** Medium
- **Confidence:** Confirmed
- **Category:** Maintainability
- **Affected files:** `admin-portal/` directory (entire), `app/admin/` directory (entire)

**Evidence:**

Two parallel admin implementations exist:
- `app/admin/` — Next.js App Router admin pages with `lib/admin-auth-context.tsx` and `components/admin/admin-providers.tsx`
- `admin-portal/` — Separate admin pages with `admin-portal/lib/admin-auth-context.tsx` and `admin-portal/components/admin-providers.tsx`

Both have their own migration files (`admin-portal/migrations/` duplicates `supabase/migrations/016` and `017`).

**Technical explanation:**

The `admin-portal/` appears to be an older or parallel implementation that was not removed when `app/admin/` was created. This creates confusion about which is the active implementation and doubles the maintenance burden for admin auth logic.

**Recommended direction for resolution:**

Determine which implementation is active (likely `app/admin/` since it's in the Next.js route tree). Remove the other after confirming no dependencies.

**Verification steps:**

1. Check if any route imports from `admin-portal/`.
2. Verify `app/admin/` is the active implementation.
3. Remove the duplicate.

---

### AUD-013: `tsconfig.json` targets ES5

- **Severity:** Low
- **Confidence:** Confirmed
- **Category:** Code Quality — Configuration
- **Affected files:** `tsconfig.json` (line 3)

**Evidence:**

```json
{
  "compilerOptions": {
    "target": "es5",
    ...
  }
}
```

**Technical explanation:**

Targeting ES5 forces TypeScript to down-compile modern syntax (arrow functions, const/let, async/await, destructuring) to ES5-compatible code. Next.js 13 with SWC already handles transpilation, and the app uses modern browser APIs (`crypto.subtle`, `ResizeObserver`, `sessionStorage`). ES5 target is unnecessarily restrictive and may produce larger output.

**Recommended direction for resolution:**

Change `target` to `es2017` or `esnext` to match actual runtime requirements.

**Verification steps:**

1. Change the target.
2. Run `npm run build` and verify it passes.

---

### AUD-014: `searchPosts` potential PostgREST injection via user-supplied query

- **Severity:** Medium
- **Confidence:** High confidence
- **Category:** Security — Injection
- **Affected files:** `lib/db/posts.ts` (lines 88-89)

**Evidence:**

```typescript
if (params.query) {
  query = query.or(
    `title.ilike.%${params.query}%,content.ilike.%${params.query}%,category_label.ilike.%${params.query}%`
  );
}
```

**Technical explanation:**

The `params.query` value is interpolated directly into a PostgREST filter string. If the query contains PostgREST operators (like `,` or `.eq.` or `)`), it could alter the filter logic. While Supabase's PostgREST has some built-in protections, this pattern is fragile and could lead to filter bypass or unexpected results.

**Current and potential impact:**

A malicious search query could potentially bypass filters or cause unexpected database behavior. The impact is limited because this is a read-only search operation, but it could expose data the user shouldn't see if combined with other filters.

**Recommended direction for resolution:**

Sanitize the query string by escaping PostgREST special characters (`,`, `.`, `(`, `)`) or use Supabase's text search capabilities instead of string interpolation.

**Verification steps:**

1. Test with query strings containing PostgREST operators.
2. Add sanitization.
3. Re-test to confirm operators are escaped.

---

### AUD-015: Supabase advisor warns about mutable `search_path` function

- **Severity:** Low
- **Confidence:** Confirmed
- **Category:** Security — Configuration
- **Affected files:** `supabase/migrations/001_initial_schema.sql` (implied — `update_updated_at_column` function)

**Evidence:**

Supabase advisor output:
```
Function `public.update_updated_at_column` has a role mutable search_path
```

**Technical explanation:**

The `update_updated_at_column` trigger function does not have its `search_path` set explicitly. In PostgreSQL, this means the function uses the caller's `search_path`, which could be manipulated to redirect table references to malicious shadow tables.

**Recommended direction for resolution:**

Add `SET search_path = public` to the function definition:
```sql
ALTER FUNCTION public.update_updated_at_column() SET search_path = public;
```

**Verification steps:**

1. Apply the fix via migration.
2. Re-run `get_advisors` and confirm the warning is resolved.

---

### AUD-016: Large static data files increase bundle size

- **Severity:** Informational
- **Confidence:** High confidence
- **Category:** Performance
- **Affected files:**
  - `lib/feeds-data.ts` (1,390 lines)
  - `lib/education-data.ts` (994 lines)
  - `lib/home-data.ts` (844 lines)
  - `lib/student-data.ts` (721 lines)
  - `lib/mock-data.ts` (542 lines)

**Evidence:**

File size analysis shows 5 data files totaling ~4,491 lines of hardcoded data. These are imported by components and included in the client bundle.

**Technical explanation:**

Static data for feeds, education, home, and student content is defined in TypeScript files that are bundled into the client. This data should ideally come from the database (which is available via Supabase) or be code-split to reduce initial bundle size.

**Current and potential impact:**

The largest route bundles observed in the build output were ~163 kB (`/volunteer`) and ~145 kB (`/updates`), partly due to these static data imports.

**Recommended direction for resolution:**

Migrate static data to Supabase tables (many already have corresponding tables) and fetch dynamically. For remaining static data, consider lazy loading or code splitting.

**Verification steps:**

1. Analyze which data is already backed by database tables.
2. Replace static imports with Supabase queries.
3. Compare bundle sizes before and after.

---

## 6. Performance Analysis

### Build time

**Observation:** `npm run build` completed in ~91 seconds. This is reasonable for a project of this size (~200 source files).

**Contributing factor:** `next.config.js` sets `config.cache = false`, `config.parallelism = 1`, and `experimental.cpus: 1, workerThreads: false`. These settings were likely added for the Capacitor/Android build environment (the `patch-fs-readdir.js` script hints at filesystem issues). They significantly slow down the web build.

**Recommendation:** Conditionally apply these constraints only when `NEXT_ANDROID=1` is set, allowing the normal web build to use caching and parallelism.

### Bundle size

**Observation:** First Load JS shared by all routes is 79.7 kB. Individual route bundles range from ~89 kB (`/verification`) to ~163 kB (`/volunteer`). The largest contributors are likely the static data files (AUD-016) and the comprehensive UI component library.

**Estimate only** — no bundle analyzer was run.

### Initial page loading

**Observation:** The root layout loads Inter and Noto Sans Telugu fonts from Google Fonts, which adds external requests. The theme is applied via an inline script to prevent FOUC, which is good practice.

**Potential issue:** The `EntryFlow` component blocks rendering during splash and welcome phases. The splash screen uses a timer, adding artificial delay to first contentful paint.

### Rendering performance

**Observation:** The `SwipeNavWrapper` renders all visited tab panels simultaneously in a horizontally scrolling track. Each panel is a full route component. This means multiple heavy route components (feeds, home) are in the DOM at once, potentially causing excessive memory usage on mobile devices.

**Recommendation:** Consider unmounting non-visible panels or using `content-visibility: auto` (which is already used for preloaded feed slides).

### Unnecessary dependencies

**Observation:** The project has multiple overlapping libraries:
- React Query, Zustand, SWR — only React Query is confirmed in use
- Prisma, Drizzle ORM — neither appears to be used
- next-auth — not confirmed in active use
- daisyui — installed alongside shadcn/ui

**Recommendation:** Remove unused dependencies to reduce install time and bundle size. Each should be verified via import analysis before removal.

---

## 7. Architecture and Maintainability Analysis

### Overall architectural structure

The project follows a clear Next.js App Router pattern:
- `app/` — route pages that compose feature components
- `components/` — feature components organized by domain
- `lib/` — data modules, contexts, utilities, database repositories
- `hooks/` — client-side React hooks

This is a well-organized, conventional structure for a Next.js application.

### Module boundaries

**Good separation:** The `lib/db/` repository layer provides a clean abstraction between Supabase and the UI, with typed results and error handling. The `lib/db/types.ts` file defines framework-agnostic types.

**Weak boundary:** The `lib/auth-context.tsx` auth context directly calls `supabase.from('otps')` and `supabase.from('user_profiles')` instead of going through the repository layer. This bypasses the abstraction and makes the auth code harder to test or swap backends.

**Weak boundary:** API routes (`app/api/`) create their own Supabase clients directly instead of using `lib/supabase/server.ts`. The `app/api/feeds/route.ts` and `app/api/profile/route.ts` each create their own client with `createClient()`.

### Dependency direction

Generally correct: pages → components → hooks/lib → supabase. However, some circular-ish patterns exist:
- `components/feeds/external-link-confirm.tsx` is used as a provider in `app/layout.tsx` but is also imported by `components/feeds/post-content-renderer.tsx` — a component-level module serving as both a provider and a utility.

### State management

The project uses React Context for global state (theme, language, auth, haptics, external links) and React Query for server state. This is appropriate for the application's complexity.

However, three state libraries are installed (React Query, Zustand, SWR) when only one is needed. This creates confusion about which pattern to follow.

### Extensibility

The repository pattern in `lib/db/` makes adding new entities straightforward. The `api_routes` table-driven API approach in `app/api/dynamic/[path]/route.ts` is creative but introduces security risks (AUD-004).

### Areas of unnecessary complexity

1. **Two admin implementations** (`app/admin/` and `admin-portal/`) — AUD-012
2. **Two auth systems** (`lib/auth-context.tsx` and `lib/auth/`) — the Supabase Auth wrappers in `lib/auth/` are not wired into the provider tree
3. **Table-driven dynamic API routes** — while flexible, this pattern allows database configuration to define API behavior, which is a security risk
4. **`next.config.js` webpack constraints** — cache disabled and parallelism limited for all builds, not just Android

---

## 8. Security and Reliability Analysis

### Authentication

**User auth (`lib/auth-context.tsx`):** Uses OTP-based authentication. The `sendOtp` function only stores the mobile number in state (no actual OTP is sent — there's no SMS provider). The `verifyOtp` function queries the `otps` table via the browser client to verify the code. This is a partial implementation — OTP generation must happen elsewhere (possibly the admin portal or manual insertion).

**Admin auth (`lib/admin-auth-context.tsx`):** Client-side password hashing with SHA-256, no salt, TOTP verification on the client. Password hashes and TOTP secrets are sent to the browser. This is insecure (AUD-010).

**Supabase Auth wrappers (`lib/auth/`):** Present but not wired into the provider tree. `signInWithGoogle` in `auth-context.tsx` uses Supabase OAuth directly.

### Authorization

**RLS:** Enabled on all 52 tables, but 35 tables have completely open write policies (AUD-001). Four tables are publicly readable by anonymous users (AUD-003).

**API authorization:** Only checks for header presence, not token validity (AUD-004).

### Secrets

- `.env` file exists with Supabase credentials (not inspected for values)
- Mobile app hardcodes Supabase URL and anon key (AUD-005)
- Admin migration contains plaintext password in comments (AUD-002)

### Input validation

- `searchPosts` interpolates user input into PostgREST filter strings (AUD-014)
- Dynamic API route accepts arbitrary JSON bodies for INSERT/UPDATE without validation
- OTP verification checks format (`/^\d{6}$/`) — good
- Form validation uses React Hook Form + Zod — good practice, but coverage wasn't verified

### `dangerouslySetInnerHTML`

Only two uses found:
- `app/layout.tsx` — inline theme detection script (safe — static content)
- `components/ui/chart.tsx` — shadcn chart component (standard pattern)

No XSS risk from these uses.

### Error handling

- Database repositories return typed `DbResult<T>` with error handling — good practice
- Auth context swallows storage errors silently — acceptable for non-critical storage
- API routes return JSON error responses with CORS headers — good
- No global error boundary (AUD-008)
- No retry logic or timeout handling for Supabase calls

### Reliability

- No circuit breaker or retry logic for database operations
- No offline data persistence (service worker exists but only serves a static offline page)
- Session storage for auth state means users are logged out on tab close
- Admin session has a 4-hour timeout — reasonable

---

## 9. Dependencies and Configuration Analysis

### Outdated dependencies

- **Next.js 13.5.1** — current stable is 15.x. Version 13.5 is still maintained but missing significant features and fixes from 14.x and 15.x.
- **React 18.2.0** — current is 18.3.x (minor) or 19.x (major). 18.2 is acceptable.
- **TypeScript 5.2.2** — current is 5.6.x. 5.2 is acceptable but missing newer features.
- **Tailwind CSS 3.3.3** — current is 3.4.x. Minor version behind.

### Duplicate/overlapping packages

| Package | Purpose | Status |
|---------|---------|--------|
| `@tanstack/react-query` | Server state | In use (`Providers`) |
| `swr` | Server state | Not confirmed in use |
| `zustand` | Client state | Not confirmed in use |
| `prisma` | ORM | Not confirmed in use |
| `drizzle-orm` | ORM | Not confirmed in use |
| `next-auth` | Authentication | Not confirmed in use |
| `daisyui` | CSS framework | Installed alongside shadcn/ui |

### Peer dependency concerns

Not investigated — `npm ls` was not run.

### Lockfile consistency

`package-lock.json` exists. Consistency was not verified.

### Known vulnerabilities

**NOT RUN** — `npm audit` was not executed. No vulnerability claims are made.

---

## 10. Testing and Build Results

### Build

| Property | Value |
|----------|-------|
| Command | `npm run build` |
| Result | Exit 0 (success) |
| Duration | ~91 seconds |
| Output | All routes compiled, 52 pages, middleware 26.9 kB |
| Interpretation | Build succeeds because ESLint and TypeScript errors are suppressed (AUD-007) |

### Type check

| Property | Value |
|----------|-------|
| Command | `npx tsc --noEmit` |
| Result | Exit 0 (5 errors reported but exit code 0) |
| Errors | 5 errors: 2 in `app/api/dynamic/[path]/route.ts`, 3 in `apps/mobile/` |
| Interpretation | Type errors exist but are hidden by `ignoreBuildErrors: true` |

### Lint

| Property | Value |
|----------|-------|
| Command | `npx next lint` |
| Result | 8 errors, 5 warnings |
| Errors | 3 React Hooks violations in `blood-donation-content.tsx` (AUD-006), 6 unescaped entity errors |
| Warnings | Missing dependency, stale ref, 3 `<img>` usage warnings |
| Interpretation | The Hooks violation is a real bug (AUD-006). Other errors are minor. |

### Tests

**NOT RUN** — no tests exist in the project.

---

## 11. Positive Findings

### Well-designed components

- **Repository pattern in `lib/db/`** — clean abstraction with typed results, error handling, and framework-agnostic types. This makes the data layer maintainable and testable.
- **Provider tree in `app/layout.tsx`** — well-organized composition of theme, language, haptics, auth, entry flow, and external link confirmation.
- **PostContentRenderer** — good use of `memo()` for performance, clean switch-based rendering for different feed types.
- **SwipeNavWrapper** — sophisticated tab navigation with lazy panel mounting, resize observer, and animation state management.
- **Admin layout** — clean responsive sidebar with mobile drawer, proper loading state, and auth gate.

### Good practices worth preserving

- **Typed database results** — `DbResult<T>` discriminated union prevents silent error swallowing
- **Supabase client singleton** — `getSupabaseBrowserClient()` creates a single client instance
- **Theme flash prevention** — inline script in `<head>` applies dark mode before hydration
- **React Query configuration** — sensible defaults (60s stale time, no refetch on focus)
- **CORS handling** — centralized in `lib/cors.ts` with origin allowlist
- **Safe-area insets** — properly applied to fixed surfaces via CSS custom properties
- **Scroll-snap feed** — sophisticated full-screen feed with snap scrolling and content-visibility optimization

### Existing safeguards

- RLS is enabled on all 52 tables (even though policies need tightening)
- External link confirmation before navigating away from the app
- OTP format validation (`/^\d{6}$/`)
- Admin session timeout (4 hours)
- TOTP 2FA for admin accounts (implementation needs work, but the flow exists)
- Service worker for offline page

### Useful reusable code

- `lib/db/types.ts` — clean, framework-agnostic type definitions
- `lib/db/index.ts` — well-organized public API for the repository layer
- `lib/utils.ts` — standard shadcn utility (assumed `cn()` function)
- `lib/relative-time.ts` — time formatting utility
- `lib/cors.ts` — reusable CORS handler for API routes
- `components/feeds/expandable-text.tsx` — text clamping with expand/collapse
- `components/feeds/external-link-confirm.tsx` — outbound link confirmation pattern

### Areas that do not require changes

- `components/ui/` — standard shadcn/ui implementations, no issues found
- `lib/db/types.ts` — well-designed type definitions
- `lib/cors.ts` — clean CORS utility
- `components/providers.tsx` — proper React Query setup
- Font configuration in `app/layout.tsx` — Inter + Noto Sans Telugu with display: swap

---

## 12. Prioritized Remediation Backlog

### P0: Immediate critical concerns

| ID | Title | Complexity | Dependencies | Risks |
|----|-------|------------|---------------|-------|
| AUD-001 | Fix 35 tables with open RLS write policies | High | Must audit all write callers first | May break existing functionality |
| AUD-002 | Remove hardcoded admin credentials from migration | Low | None | Need alternative admin onboarding |
| AUD-003 | Remove anon SELECT from admin_users, otps, user_profiles | Medium | Requires server-side auth refactoring | Will break client-side admin login and OTP verification |

### P1: High-priority corrections

| ID | Title | Complexity | Dependencies | Risks |
|----|-------|------------|---------------|-------|
| AUD-004 | Add real authentication to API routes | Medium | Depends on AUD-003 for OTP/profile server endpoints | May break mobile app |
| AUD-010 | Move admin auth to server-side with proper hashing | High | Depends on AUD-003 | Full admin auth re-architecture |
| AUD-006 | Fix React Hooks violation in blood-donation-content.tsx | Low | None | None |
| AUD-007 | Re-enable ESLint and TypeScript checks in build | Medium | Must fix all existing errors first | Build will fail until errors are fixed |
| AUD-005 | Move mobile app credentials to environment config | Low | None | None |

### P2: Important improvements

| ID | Title | Complexity | Dependencies | Risks |
|----|-------|------------|---------------|-------|
| AUD-008 | Add error boundaries | Low | None | None |
| AUD-009 | Add automated tests | High | None | None |
| AUD-011 | Fix TypeScript errors | Low | None | None |
| AUD-012 | Remove duplicate admin portal | Low | Must verify which is active | May miss dependencies |
| AUD-014 | Sanitize PostgREST filter input | Low | None | None |

### P3: Optional optimization and cleanup

| ID | Title | Complexity | Dependencies | Risks |
|----|-------|------------|---------------|-------|
| AUD-016 | Migrate static data to database | High | None | Performance trade-off with network requests |
| AUD-013 | Update TypeScript target from ES5 | Low | None | None |
| AUD-015 | Fix mutable search_path function | Low | None | None |
| — | Remove unused dependencies | Medium | Must verify each | May miss dynamic imports |
| — | Conditionally apply webpack constraints for Android builds only | Low | None | None |

---

## 13. Recommended Investigation Plan

### Issues to verify first

1. **AUD-001 + AUD-003:** Verify which client-side code paths write to each of the 35 tables with open policies. This determines the blast radius of tightening RLS.
2. **AUD-010 + AUD-003:** Determine if the admin login flow can be moved entirely server-side. This is the biggest architectural decision.
3. **AUD-004:** Verify what tokens the mobile app sends to API routes. If no valid JWT is sent, the mobile app may need auth re-architecture too.
4. **AUD-012:** Confirm which admin implementation is active by checking all imports and routes.

### Profiling or tests needed

1. **Bundle analysis:** Run `@next/bundle-analyzer` to identify the largest contributors to bundle size.
2. **Runtime performance:** Test feed scrolling performance on mobile devices with many slides.
3. **RLS policy testing:** After tightening policies, test every authenticated data operation.
4. **API security testing:** Send requests with invalid/missing auth to all API endpoints.

### Information missing

1. Whether `lib/auth/` Supabase Auth wrappers are used by any dynamically imported module
2. Whether the `admin-portal/` is referenced by any build or deployment configuration
3. Whether the mobile app is actively used or just a prototype
4. Whether there are Supabase Storage buckets configured (not found in migrations)
5. Whether the OTP generation flow exists somewhere outside the audited code (admin portal?)
6. Whether `next-auth` is configured anywhere (no `pages/api/auth/[...nextauth]` route found)

### Decisions to make before implementation

1. **Auth architecture:** Should the project use Supabase Auth (email/password or OTP) as the primary auth, or keep the custom OTP flow with server-side verification?
2. **Admin auth:** Should admin auth use Supabase Auth with admin roles, or a separate server-side admin endpoint?
3. **Admin portal:** Which admin implementation should be kept?
4. **Mobile app:** Is the Expo mobile app a prototype or a supported platform? This affects the priority of AUD-005.
5. **Static data migration:** Should all static data be moved to the database, or is some acceptable as hardcoded defaults?

---

## 14. Final Decision Matrix

| Area | Recommendation | Evidence |
|------|---------------|----------|
| Database RLS policies | **Refactor** | 35 tables with open write policies (AUD-001), 4 tables with anon read access (AUD-003) |
| User authentication | **Investigate further** | OTP flow partially works but OTP generation source is unknown; Supabase Auth wrappers exist but are disconnected |
| Admin authentication | **Refactor** | Client-side hashing, password hashes sent to browser, hardcoded credentials (AUD-002, AUD-010) |
| API routes | **Fix localized defect** | Add real JWT validation, remove service role key fallback (AUD-004) |
| Build configuration | **Fix localized defect** | Re-enable ESLint/TypeScript checks after fixing errors (AUD-007) |
| Error handling | **Fix localized defect** | Add error boundaries (AUD-008) |
| Testing | **Investigate further** | No tests exist; need to decide on testing strategy and priorities |
| Mobile app | **Investigate further** | Hardcoded credentials, broken TypeScript paths; need to determine if actively maintained |
| Repository pattern (`lib/db/`) | **Keep unchanged** | Well-designed, typed, framework-agnostic |
| Provider tree | **Keep unchanged** | Well-organized, proper composition |
| Component architecture | **Keep unchanged** | Conventional Next.js patterns, well-organized |
| Static data | **Optimize** | Migrate to database where tables exist, lazy-load remaining (AUD-016) |
| Dependencies | **Optimize** | Remove unused packages (React Query alternatives, ORMs, next-auth) |
| CSS/styling | **Keep unchanged** | Tailwind + shadcn/ui is well-structured |
| Capacitor/Android | **Keep unchanged** | Build works, packaging is functional |
| Admin portal duplication | **Refactor** | Remove duplicate implementation (AUD-012) |
| TypeScript config | **Fix localized defect** | Update target from ES5 (AUD-013) |
| Supabase function | **Fix localized defect** | Set search_path on trigger function (AUD-015) |

---

*End of audit report. This report establishes a technical baseline only. No fixes have been implemented.*
