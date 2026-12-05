# Project memory

## Product intent & audience

- ManaCampus: Next.js web app (shared page shell, fixed bottom nav, splash/onboarding) plus an Expo mobile app in `apps/mobile` — a student/community product with a blood-donation dimension.
- Community appears Visakhapatnam-based (geotagged request data).
- Onboarding questionnaire targets signed-in, fully profile-complete users only.
- Auth: Supabase Auth is the sole authority — Google sign-in plus OTP login (durable local cache is display-layer fallback only).
- Mobile app goal: native mirror of the website (design + data), not a webview.

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Design tokens (website-authoritative, now shared across all mobile screens and bottom nav): Deep Royal Emerald `#0d4e4c` primary, Gold `#b8860b` accent, charcoal text, white surfaces, with matching dark-theme set. Blue palette was wrong and has been removed.
- Native mobile components rebuilt to match site: top bar (logo, back button, notification bell with gold dot), "Latest Updates" bar, bottom nav (Home / Search / Saved / Profile with emerald active pill).
- Mobile routes: `_layout`, `index`, `feeds`, `blood`, `profile`, `login`, plus `search` and `saved` placeholders.
- Single scroll owner architecture (web): shell has definite full-viewport height; main content (`flex-1`, min-height 0) scrolls vertically with `overscroll-contain`. No per-page scroll patches.
- All scroll locking via a shared coordinator: overlays register locks (never direct page-style writes); route changes sweep stale locks. Preserve in refactors — competing locks caused "scroll blocked after modal closes."
- Modals/dialogs/drawers/sheets: bounded height with internal scrolling; closing returns scroll to page.
- Onboarding: single-question slides, six topics, animated transitions, progress bar, Back preserves answers, Skip, multi-select updates question.
- Blood donation homepage section: red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap marker → details panel with title, hospital, "View full request" link); alert row per request (blood group, units, urgency, hospital, time remaining). Renders only when ≥1 active request exists — empty-state removes card entirely.
- DB fetch errors show a visible amber notice ("Blood requests could not be loaded: …") instead of silently hiding the card; mobile errors also surface honestly — no fake demo-content fallbacks.
- Loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in the existing `posts` table. 8 optional columns: `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`. Filter: `category=eq.blood-request`, `status=eq.active`, expiry null-or-future. ARM Hospital B+ request (2 units, critical), Visakhapatnam coords (17.6898 / 83.2199).
- **PostgREST pitfall (fixed):** `expires_at.gt.now()` returns HTTP 400. Generate ISO 8601 at runtime via `new Date().toISOString()`. Never report success without visual/browser proof.
- **Mobile data (fixed):** Feeds screen previously called `manacampus.org/api/feeds` (fails from phone) with demo-post fallback. Now reads feed posts directly from Supabase — same table, ordering, limit as web. Demo fallback removed.
- Render path (web): `app/page.tsx` → `HomePageContent` (`components/page-contents/home-content.tsx`) → `StudentHomeContent` (`components/home/home-contents.tsx`).
- Session persistence: live Supabase session first (auto token refresh); durable cache fallback for OTP logins; live listener syncs sign-outs across tabs.
- Onboarding reuses profile table; extended profile-save endpoint with strict validation; localStorage resume mid-flow; completion flag prevents repeat.
- Typecheck + lint are verification gates only (3 pre-existing image-tag warnings); not sufficient proof of feature completion.
- **Mobile dependency repair:** always `npm install --prefix /home/project/apps/mobile` for standalone mobile installs. Root-level installs can wipe the mobile folder (happened twice — reinstalled). `eas-cli` is not a local dep — use `npx eas-cli`.
- Locked mobile deps: `expo@52.0.49`, `expo-router@4.0.22`, `expo-asset@11.0.5`, `@expo/config-plugins@9.0.17`, `@expo/prebuild-config@8.2.0`, `expo-font@~13.0.4`, `query-string@7.1.1` (v8+ is ESM-only, breaks Metro). SDK 52 kept — no upgrade.
- Legacy Capacitor `android/` moved to `android-capacitor-legacy/`; local prebuild output is validation-only — removed before EAS upload. `main: expo-router/entry` in app.json; do not add dummy `App.js`.
- **EAS config (verified):** owner `ganeshjunjuru`, project ID `52c4b2d2-0f87-48c9-ba77-da0ebe554e92` (user-supplied; never invent a UUID), package `in.manacampus.app`, preview → APK, production → AAB with auto-increment, remote versioning on. Build: `EAS_NO_VCS=1 npx eas-cli build -p android --profile preview --non-interactive` from `apps/mobile`.
- **EAS blocker (unchanged):** terminal has no Expo session (`eas-cli whoami` → not logged in, no EXPO_TOKEN). Needs user to run login+build locally in `apps/mobile` or provide an access token. All local validation complete.
- Verification battery (all passing from `apps/mobile`): standalone install, `npx expo install --check`, `npx expo-doctor` (18/18), `npx tsc --noEmit`, `npx expo export --platform android` (~3.55 MB Hermes), `npx expo prebuild --platform android`.
- Bolt's terminal lacks grep/cut/head — use Node.js scripts for inspection.

## Open questions & assumptions

- **Awaiting user:** Expo authentication — local `eas login` + build in `apps/mobile`, or an access token in this workspace; then the single build command yields the APK URL (task closed as cancelled, not completed).
- Mobile Search and Saved screens are placeholders — the website's search/saved-post features aren't wired to mobile yet.
- Awaiting user confirmation: homepage blood-request card renders with map marker, alert rows, no amber notice.
- Outstanding browser verification: marker tap panel, View link, free scrolling, Realtime update without refresh, empty-state collapse, refresh/login persistence, feed scroll-snap.
- Only one request has coordinates → one map marker; other posts appear as alert rows only. Future requests need location + structured details for map.
- Unknown: why Supabase build config is missing locally (no `.env`; hosting-provided env vars). Mobile's Supabase access mechanism/env vars not yet documented here.
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies — candidate future pass.
- APK install/launch verification on device/emulator still pending (blocked on build).