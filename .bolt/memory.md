# Project memory

## Product intent & audience

- ManaCampus: Next.js web app (shared page shell, fixed bottom nav, splash/onboarding) plus an Expo mobile app in `apps/mobile` — a student/community product with a blood-donation dimension.
- Community appears Visakhapatnam-based (geotagged request data).
- Onboarding questionnaire targets signed-in, fully profile-complete users only.
- Auth: Supabase Auth is the sole authority — Google sign-in plus OTP login (durable local cache is display-layer fallback only).
- Mobile app goal: native mirror of the website (design + data), not a webview. User explicitly requires preserving website UI, mobile screens/assets, Expo project ID, package `in.manacampus.app`, and RN 0.76.9 — no redesigns, no unnecessary upgrades.
- Mobile replication now covers ~40 screens: homepage, student listings + detail pages, volunteer, services, community, legal, health, help, government sections.

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Design tokens (website-authoritative, shared across all mobile screens and bottom nav): Deep Royal Emerald `#0d4e4c` primary, Gold `#b8860b` accent, charcoal text, white surfaces, with matching dark-theme set. Blue palette removed.
- Native mobile components rebuilt to match site: top bar (logo, back button, notification bell with gold dot), "Latest Updates" bar, bottom nav (Home / Search / Saved / Profile with emerald active pill).
- Single scroll owner architecture (web): shell has definite full-viewport height; main content (`flex-1`, min-height 0) scrolls with `overscroll-contain`. Shared scroll-lock coordinator for overlays (never direct page-style writes; route changes sweep stale locks). Modals bounded height, internal scrolling.
- Onboarding: single-question slides, six topics, animated transitions, progress bar, Back preserves answers, Skip, multi-select updates question.
- Blood donation homepage section: red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap → details panel); alert row per request (group, units, urgency, hospital, time remaining). Renders only when ≥1 active request exists.
- DB fetch errors show a visible amber notice instead of silently hiding content; no fake demo-content fallbacks on web or mobile.
- Loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in `posts` table. 8 optional columns: `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`. Filter: `category=eq.blood-request`, `status=eq.active`, expiry null-or-future.
- **PostgREST pitfall:** `expires_at.gt.now()` returns HTTP 400 — generate ISO 8601 at runtime via `new Date().toISOString()`. Never report success without visual/browser proof.
- **Mobile data (fixed):** Feeds screen reads directly from Supabase (same table/ordering/limit as web); demo fallback and dead `manacampus.org/api/feeds` call removed.
- Render path (web): `app/page.tsx` → `HomePageContent` (`components/page-contents/home-content.tsx`) → `StudentHomeContent` (`components/home/home-contents.tsx`).
- Session persistence: live Supabase session first; durable cache fallback for OTP; listener syncs sign-outs across tabs. Onboarding reuses profile table; extended profile-save endpoint with strict validation; localStorage resume; completion flag prevents repeat.
- **Mobile dependency repair (recurring):** root-level installs wipe the mobile folder (happened 3×; latest recurrence broke Hermes — hermesc was missing and shell read the binary path as a script). Always `npm install --prefix /home/project/apps/mobile` for standalone installs. After any repair, Hermes compiler restored and `npx expo export --platform android` passes.
- Locked mobile deps: `expo@52.0.49`, `expo-router@4.0.22`, `expo-asset@11.0.5`, `@expo/config-plugins@9.0.17`, `@expo/prebuild-config@8.2.0`, `expo-font@~13.0.4`, `query-string@7.1.1`. SDK 52 / RN 0.76.9 kept — no upgrades.
- Legacy Capacitor `android/` moved to `android-capacitor-legacy/`; prebuild output is validation-only — removed before EAS upload. `main: expo-router/entry` in app.json.
- **EAS config (verified):** owner `ganeshjunjuru`, project ID `52c4b2d2-0f87-48c9-ba77-da0ebe554e92`, package `in.manacampus.app`, preview → APK, production → AAB auto-increment, remote versioning on. Build: `EAS_NO_VCS=1 npx eas-cli build -p android --profile preview --non-interactive` from `apps/mobile`.
- **EAS blocker (unchanged):** terminal has no Expo session (`eas-cli whoami` → not logged in, no EXPO_TOKEN; build errors "An Expo user account is required"). User must run login+build locally — and has instructed not to be asked for manual diagnostic commands or credentials. All local validation passes: install, expo install --check, expo-doctor 18/18, tsc clean, Hermes export (3.68 MB bundle incl. all ~40 new screens), prebuild.
- Typecheck + lint are verification gates only; not sufficient proof of feature completion. Bolt terminal lacks grep/cut/head — use Node.js scripts for inspection.

## Open questions & assumptions

- **Awaiting user:** Expo authentication — local `eas login` + build in `apps/mobile`, or an access token in this workspace; then the single build command yields the APK URL. APK artifact remains unverified.
- Mobile Search and Saved screens are placeholders — website search/saved features not wired to mobile.
- Awaiting user confirmation: homepage blood-request card renders with map marker, alert rows, no amber notice.
- Outstanding browser verification: marker tap panel, View link, free scrolling, Realtime update without refresh, empty-state collapse, refresh/login persistence, feed scroll-snap.
- Only one request has coordinates → one map marker; other posts appear as alert rows only.
- Unknown: why Supabase build config is missing locally (no `.env`; hosting-provided env vars); mobile's Supabase env mechanism not documented here.
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies.
- Device/emulator APK install-launch verification pending (blocked on build).