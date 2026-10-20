# Complete Module Inventory

_Last verified: 2026-10-15_

Statuses use **implemented**, **partial/unverified**, or **out of current rebrand scope**. This inventory describes existing code, not a proposed redesign.

## 1. Application shell and entry

- **Purpose:** Mount global providers, shell navigation, entry flow, overlays, and service worker behavior.
- **Routes/files:** `app/layout.tsx`, `app/loading.tsx`, `app/page.tsx`.
- **Main files:** `components/entry/entry-flow.tsx`, `components/entry/splash-screen.tsx`, `components/entry/welcome-screen.tsx`, `components/entry/welcome-login-provider.tsx`, `components/layout/mobile-nav.tsx`, `components/layout/main-padding-adjuster.tsx`, `components/layout/pull-to-refresh-wrapper.tsx`, `components/layout/swipe-nav-wrapper.tsx`, `components/layout/sw-register.tsx`.
- **Dependencies:** theme, language, haptics, auth, external-link, toast, command-palette, and location/update behavior.
- **Status:** Implemented. The splash and homepage subset is ManaCampus-branded; the wider shell remains LokaSathi.

## 2. Authentication, profile, and access gates

- **Purpose:** Local client auth state, OTP/profile flow, profile setup, account details, logout, and protected-action prompts.
- **Routes/files:** `/profile`, `/profile/account-details`, `/profile-setup`, `/verification`; `app/profile/page.tsx`, `app/profile/account-details/page.tsx`, `app/profile-setup/page.tsx`, `app/verification/page.tsx`.
- **Main files:** `lib/auth-context.tsx`, `components/auth/auth-gate.tsx`, `lib/auth/index.ts`, `lib/auth/auth-helpers.ts`, `hooks/use-protected-action.ts`.
- **Data:** session storage in the active context; Supabase Auth wrappers and profiles repository also exist.
- **Status:** Partial/unverified architecture. The active UI uses local mock OTP; the Supabase Auth path is disconnected from the root provider tree.
- **Risks:** Any six-digit code is accepted locally, and client-generated IDs are not server identity. Do not treat this as production authentication without explicit verification.

## 3. Homepage and ManaCampus rebrand

- **Purpose:** Student-facing home discovery, opportunity categories, location-aware content, role switching, notifications, and scoped ManaCampus visual presentation.
- **Routes/files:** `/home` → `app/home/page.tsx`; composition in `components/page-contents/home-content.tsx`.
- **Main files:** `components/home/home-contents.tsx`, `home-top-bar.tsx`, `manacampus-home.tsx`, `role-aware-home.tsx`, `role-switcher.tsx`, `featured-carousel.tsx`, `customize-home.tsx`, `volunteer-cta.tsx`, `home-data.ts`, `hooks/use-home-sections.ts`, `hooks/use-location.ts`, `hooks/use-smart-updates.ts`.
- **Features:** ManaCampus hero, private jobs, campus placements, government jobs, internships, colleges/courses, scholarships, skills/learning, career resources, sample latest opportunities, Campus to Career banner, profile notice, existing configurable sections, and bottom navigation labels.
- **Status:** Implemented for the current scoped UI. Sample opportunity cards are not a live vacancy service.
- **Connections:** Smart updates, offline banner, auth/profile state, location state, shared navigation, and global CSS.

## 4. Feeds, discovery, and engagement

- **Purpose:** Browse, filter, display, detail-view, react to, comment on, share, save, report, and externally link feed content.
- **Routes/files:** `/feeds`, `/feeds/[feedId]`, `/discover`, `/updates`, `/live`, `/search`; corresponding `app/*/page.tsx` files.
- **Main files:** `components/feeds/` contains feed cards, routing, detail, actions, comments, sharing, reporting, media, quizzes, video, and discovery headers; `components/page-contents/feeds-content.tsx`, `search-content.tsx`, `live-content.tsx`; `lib/feeds-data.ts`, `lib/feed-share.ts`, `hooks/use-feed-engagement.ts`, `hooks/use-saved-feeds.ts`.
- **Data:** static/mock feed modules plus Supabase posts/comments repositories where used.
- **Status:** Implemented/partially data-backed; exact runtime source per screen was not exhaustively traced.

## 5. Student education and opportunities

- **Purpose:** Education discovery, admissions, exams, colleges, institutes, scholarships, internships, courses, books, jobs, and government schemes.
- **Routes/files:** All `app/student/` routes listed in `PROJECT_MAP.md`, including dynamic `[id]` detail pages where present; `/students`, `/opportunities`, `/government`.
- **Main files:** `components/home/colleges-near-you.tsx`, `components/home/opportunities-section.tsx`, `components/shared/category-listing.tsx`, `detail-card.tsx`, `item-detail.tsx`, `resource-card.tsx`, `section-nav.tsx`, `lib/student-data.ts`, `lib/education-data.ts`, `lib/db/colleges.ts`, `lib/db/types.ts`.
- **Data:** local education/student data plus Supabase colleges/institutes repositories.
- **Permissions:** Public education reads are defined in RLS; current authenticated education writes are overly broad.
- **Status:** Implemented route surface; live data usage and moderation ownership are not fully verified.

## 6. Volunteer and community

- **Purpose:** Volunteer opportunities, donation drives, events, discussions, community posts, and participation flows.
- **Routes/files:** `/volunteer`, `/volunteer/opportunities`, `/volunteer/opportunities/[id]`, `/volunteer/donation-drives`, `/volunteer/donation-drives/[id]`, `/community`, `/community/drives`, `/community/events`, `/events`, `/create`.
- **Main files:** `components/community/discussion-forum.tsx`, `components/home/community-section.tsx`, `community-drives-content.tsx`, `community-events-content.tsx`, `components/feeds/community-event-feed-card.tsx`, `components/home/volunteer-cta.tsx`, `lib/volunteer-data.ts`, `lib/discussion-data.ts`.
- **Data:** local volunteer/discussion modules and posts/comments repositories where connected.
- **Status:** Implemented route surface; exact persistence for every interaction is not fully verified.

## 7. Public services, help, health, legal, and government

- **Purpose:** Public assistance discovery, emergency resources, health/blood support, medical camps, animal welfare, annadanam, legal information, and government schemes/services.
- **Routes/files:** `/services` and four service detail routes, `/help` and emergency resources, `/health`, `/legal`, `/government`, `/resources`.
- **Main files:** `components/home/nearby-services.tsx`, `nearby-section.tsx`, `medical-camps-content.tsx`, `animal-welfare-content.tsx`, `components/feeds/blood-donation-content.tsx`, `blood-donation-form.tsx`, `lib/service-data.ts`, `hooks/use-blood-donation-profile.ts`.
- **Data:** local service modules, feed content, and any connected repository paths.
- **Status:** Implemented route surface; runtime backend ownership and external source freshness are unverified.

## 8. Shared UI, navigation, and interaction infrastructure

- **Purpose:** Reusable visual primitives, layout, dialogs, sheets, forms, calendars, menus, tables, charts, toasts, command palette, bottom navigation, language/theme, and responsive shell behavior.
- **Main files:** `components/ui/`, `components/layout/`, `lib/theme-context.tsx`, `lib/language-context.tsx`, `lib/haptics-settings.tsx`, `lib/haptics.ts`, `lib/navigation.ts`, `hooks/use-sheet-drag.ts`, `hooks/use-toast.ts`, `lib/utils.ts`.
- **Status:** Implemented and high fan-out. Changes require dependant checks.

## 9. Data, database, and repositories

- **Purpose:** Supabase clients, typed repositories, migrations, and data models.
- **Main files:** `lib/supabase/client.ts`, `lib/supabase/server.ts`, `lib/db/index.ts`, `types.ts`, `profiles.ts`, `colleges.ts`, `posts.ts`, `comments.ts`; `supabase/migrations/001_initial_schema.sql`, `002_indexes.sql`, `003_rls.sql`.
- **Entities:** `profiles`, `colleges`, `institutes`, `posts`, `comments`.
- **Status:** Implemented schema/repository layer. Security posture and server-client usage need review before backend expansion.

## 10. Smart updates and notifications

- **Purpose:** Floating urgent alerts, update center, reminders, offline state, and notification dock behavior.
- **Main files:** `components/smart-updates/`, `components/home/smart-center-notification.tsx`, `hooks/use-smart-updates.ts`, `lib/smart-updates-data.ts`, `components/layout/offline-banner.tsx`.
- **Status:** Implemented client experience; scheduled/background delivery was not found.

## 11. LokaCore and AI-facing UI

- **Purpose:** AI assistant and welcome/chat presentation.
- **Routes/files:** `/ai` → `app/ai/page.tsx`.
- **Main files:** `lib/lokacore-chat.ts`, `components/home/lokacore-chatbot.tsx`, `lazy-lokacore-chatbot.tsx`, `lokacore-intro.tsx`, `lokacore-welcome-panel.tsx`, `lazy-lokacore-welcome-panel.tsx`, `lokacore-final-cta.tsx`.
- **Status:** Route and client modules exist. External model/provider integration was not verified.

## 12. PWA and Android delivery

- **Purpose:** Offline shell, install metadata, and Android packaging.
- **Main files:** `public/manifest.json`, `public/sw.js`, `public/offline.html`, `components/layout/sw-register.tsx`, `capacitor.config.ts`, `android/`, `scripts/patch-fs-readdir.js`, `BUILD_ANDROID.md`.
- **Status:** Implemented packaging surface. Native runtime behavior and current app-store configuration are unverified.

## 13. Missing or unverified modules

- No API route module or server-action module was found.
- No file-upload/storage module was found.
- No automated test module or test runner was found.
- No payment, analytics, email, or SMS provider module was found.
- Error boundary and not-found modules were not found.
