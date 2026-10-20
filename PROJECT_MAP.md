# Project Map

_Last verified: 2026-10-15. This is the whole-project reference; `MANACAMPUS_PROJECT_MAP.md` remains the older splash/home scope map._

## Identity and purpose

- **Current code identity:** LokaSathi.
- **Rebranding direction:** ManaCampus for the scoped splash and homepage work.
- **Purpose:** Civic-tech and community platform covering public services, government information, health, legal resources, education, jobs, scholarships, volunteering, organizations, feeds, and community activity.
- **Architecture:** Next.js App Router monolith with client React feature modules, direct Supabase data access, and a Capacitor Android wrapper.

## Technology and important configuration

- Next.js `13.5.1`, React `18.2.0`, TypeScript `5.2.2`.
- Tailwind CSS, PostCSS, `app/globals.css`, Radix UI primitives, shadcn-style local UI components, and Lucide icons.
- Supabase JavaScript client `@supabase/supabase-js` for browser/server database access.
- Capacitor `6.1.2` for Android packaging.
- Netlify Next.js plugin for deployment.
- Forms/validation dependencies: React Hook Form, Zod, and Hook Form resolvers.
- Main scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `build:android`, `android:open`, `android:run`, `cap:sync`.
- Configuration: `next.config.js`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`, `.eslintrc.json`, `components.json`, `capacitor.config.ts`, `netlify.toml`, `.env.example`.

## Verified directory map

- `app/` — App Router pages, root layout, loading UI, and global CSS.
- `components/` — feature, page-composition, layout, entry, shared, smart-update, trust, and local UI components.
- `hooks/` — client hooks for location, home sections, saved content, feed engagement, updates, protected actions, and UI behavior.
- `lib/` — contexts, auth wrappers, data modules, database repositories, navigation, utilities, and sharing helpers.
- `public/` — PWA files, service worker, language asset, and supplied ManaCampus PNG assets.
- `supabase/migrations/` — initial schema, indexes, and row-level-security SQL.
- `android/` — Capacitor Android project and native resources.
- `scripts/` — Android build filesystem patch.
- `docs/` — database and migration notes.

## Route inventory

| Route | Page file |
|---|---|
| `/` | `app/page.tsx` — redirects to `/feeds` |
| `/about` | `app/about/page.tsx` |
| `/ai` | `app/ai/page.tsx` |
| `/community` | `app/community/page.tsx` |
| `/community-guidelines` | `app/community-guidelines/page.tsx` |
| `/community/drives` | `app/community/drives/page.tsx` |
| `/community/events` | `app/community/events/page.tsx` |
| `/contact` | `app/contact/page.tsx` |
| `/create` | `app/create/page.tsx` |
| `/discover` | `app/discover/page.tsx` |
| `/events` | `app/events/page.tsx` |
| `/feeds` | `app/feeds/page.tsx` |
| `/feeds/[feedId]` | `app/feeds/[feedId]/page.tsx` |
| `/government` | `app/government/page.tsx` |
| `/health` | `app/health/page.tsx` |
| `/help` | `app/help/page.tsx` |
| `/help/emergency-resources` | `app/help/emergency-resources/page.tsx` |
| `/home` | `app/home/page.tsx` |
| `/legal` | `app/legal/page.tsx` |
| `/live` | `app/live/page.tsx` |
| `/more` | `app/more/page.tsx` |
| `/opportunities` | `app/opportunities/page.tsx` |
| `/organizations` | `app/organizations/page.tsx` |
| `/privacy` | `app/privacy/page.tsx` |
| `/profile` | `app/profile/page.tsx` |
| `/profile/account-details` | `app/profile/account-details/page.tsx` |
| `/profile-setup` | `app/profile-setup/page.tsx` |
| `/resources` | `app/resources/page.tsx` |
| `/saved` | `app/saved/page.tsx` |
| `/search` | `app/search/page.tsx` |
| `/services` | `app/services/page.tsx` |
| `/services/animal-welfare` | `app/services/animal-welfare/page.tsx` |
| `/services/annadanam` | `app/services/annadanam/page.tsx` |
| `/services/blood-donation` | `app/services/blood-donation/page.tsx` |
| `/services/medical-camps` | `app/services/medical-camps/page.tsx` |
| `/settings` | `app/settings/page.tsx` |
| `/students` | `app/students/page.tsx` |
| `/terms` | `app/terms/page.tsx` |
| `/updates` | `app/updates/page.tsx` |
| `/verification` | `app/verification/page.tsx` |
| `/volunteer` | `app/volunteer/page.tsx` |
| `/volunteer/donation-drives` | `app/volunteer/donation-drives/page.tsx` |
| `/volunteer/donation-drives/[id]` | `app/volunteer/donation-drives/[id]/page.tsx` |
| `/volunteer/opportunities` | `app/volunteer/opportunities/page.tsx` |
| `/volunteer/opportunities/[id]` | `app/volunteer/opportunities/[id]/page.tsx` |
| `/student/admissions` and `/student/admissions/[id]` | `app/student/admissions/page.tsx`, `app/student/admissions/[id]/page.tsx` |
| `/student/books` and `/student/books/[id]` | `app/student/books/page.tsx`, `app/student/books/[id]/page.tsx` |
| `/student/certificate-courses` and `/student/certificate-courses/[id]` | `app/student/certificate-courses/page.tsx`, `app/student/certificate-courses/[id]/page.tsx` |
| `/student/cets-admissions` | `app/student/cets-admissions/page.tsx` |
| `/student/colleges` and `/student/colleges/[id]` | `app/student/colleges/page.tsx`, `app/student/colleges/[id]/page.tsx` |
| `/student/counselling` | `app/student/counselling/page.tsx` |
| `/student/exam-results` and `/student/exam-results/[id]` | `app/student/exam-results/page.tsx`, `app/student/exam-results/[id]/page.tsx` |
| `/student/exams-cets` and `/student/exams-cets/[id]` | `app/student/exams-cets/page.tsx`, `app/student/exams-cets/[id]/page.tsx` |
| `/student/exams-results` | `app/student/exams-results/page.tsx` |
| `/student/government-schemes` and `/student/government-schemes/[id]` | `app/student/government-schemes/page.tsx`, `app/student/government-schemes/[id]/page.tsx` |
| `/student/institutes` | `app/student/institutes/page.tsx` |
| `/student/institutions` and `/student/institutions/[id]` | `app/student/institutions/page.tsx`, `app/student/institutions/[id]/page.tsx` |
| `/student/internships` and `/student/internships/[id]` | `app/student/internships/page.tsx`, `app/student/internships/[id]/page.tsx` |
| `/student/jobs` and `/student/jobs/[id]` | `app/student/jobs/page.tsx`, `app/student/jobs/[id]/page.tsx` |
| `/student/jobs-internships` | `app/student/jobs-internships/page.tsx` |
| `/student/online-courses` | `app/student/online-courses/page.tsx` |
| `/student/scholarships` and `/student/scholarships/[id]` | `app/student/scholarships/page.tsx`, `app/student/scholarships/[id]/page.tsx` |
| `/student/scholarships-perks` | `app/student/scholarships-perks/page.tsx` |

## Module index

- Entry/auth shell → `ARCHITECTURE.md`, `MODULES.md` sections 1–2.
- Homepage and ManaCampus scope → `MANACAMPUS_PROJECT_MAP.md`, `MODULES.md` section 3.
- Feeds and engagement → `MODULES.md` section 4.
- Student education/opportunities → `MODULES.md` section 5.
- Volunteer/community/services → `MODULES.md` sections 6–7.
- Shared shell/UI/PWA → `MODULES.md` section 8.
- Database and repositories → `ARCHITECTURE.md`, `DATA_FLOW.md`, `MODULES.md` section 9.

## Key dependencies and warnings

- `app/layout.tsx` composes every route through theme, language, haptics, auth, welcome, entry, external-link, toast, command-palette, and service-worker infrastructure.
- `components/home/home-contents.tsx` and `app/globals.css` are shared homepage/global files with broad regression impact.
- `lib/navigation.ts` and `components/layout/global-bottom-nav.tsx` affect shared navigation variants.
- `lib/auth-context.tsx` is the active UI auth path; `lib/auth/` contains a separate Supabase Auth wrapper that is not wired into the root provider tree.
- `lib/db/*` uses the browser Supabase client directly; `lib/supabase/server.ts` exists but no server caller was verified.
- `components/layout/app-top-bar.tsx` is the universal fixed top bar (optional back, logo, title, notification bell, WhatsApp link, custom actions); `components/home/home-top-bar.tsx` delegates to it.

## Current status

- **Implemented:** Existing LokaSathi route tree, client feature modules, Supabase repository/migrations, complete public-site schema with repeatable demo seed data, PWA service worker, Capacitor Android wrapper, and scoped ManaCampus splash/home UI.
- **Known incomplete or risky:** Two disconnected auth systems; mock OTP accepts any six digits; education-table RLS writes are broadly permitted to authenticated users; no API route layer; no automated tests; no observed App Router error/not-found boundaries; incomplete product-wide rebrand.
- **Not found:** Route handlers, server actions, file-upload/storage implementation, payment integration, automated test runner/tests, analytics SDK, and email/SMS provider. These were not observed in the audited tree; future additions must be documented.
- **Unverified:** Runtime production Supabase state, browser visual behavior, native Android rendering after recent asset changes, and usage of the unused-looking server auth wrappers.
- **Last verified build:** `npm run build` completed successfully on 2026-10-17. No test script exists; no automated tests were run.

## Other documentation

- Technical structure and rendering → `ARCHITECTURE.md`.
- Feature-by-feature inventory → `MODULES.md`.
- Data and integration paths → `DATA_FLOW.md`.
- Whole-project history → `PROJECT_CHANGELOG.md`.
- Legacy scoped records → `MANACAMPUS_PROJECT_MAP.md`, `MANACAMPUS_CHANGELOG.md`.

## Next priorities

1. Keep this documentation synchronized with future routes, modules, integrations, and data changes.
2. Resolve the auth boundary and education-data authorization before expanding backend behavior.
3. Add an explicit error boundary and automated checks when the project scope permits.
4. Treat any full LokaSathi-to-ManaCampus rebrand as a separately authorized scope expansion.
