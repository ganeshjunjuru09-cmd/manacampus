# Project memory

## Product intent & audience

- ManaCampus: Next.js web app (shared page shell, fixed bottom nav, splash/onboarding) plus an Expo mobile app in `apps/mobile`.
- Student/community product with a blood-donation dimension: homepage surfaces live blood requests from feed posts; student pages, dashboards, forms, lists, settings, full-screen feed with scroll-snap.
- Community appears Visakhapatnam-based (geotagged request data).
- Onboarding questionnaire targets signed-in, fully profile-complete users only.
- Auth: Supabase Auth is the sole authority — Google sign-in plus OTP login (durable local cache is display-layer fallback only).

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Single scroll owner architecture: shell has definite full-viewport height; main content area (`flex-1`, min-height 0) scrolls vertically, horizontal hidden, `overscroll-contain`. No per-page scroll patches.
- All scroll locking via a shared coordinator: overlays register locks (never direct page-style writes); every route change sweeps stale locks. Preserve in refactors — competing locks caused "scroll blocked after modal closes."
- Modals/dialogs/drawers/sheets: bounded height with internal scrolling; closing returns scroll to page.
- Bottom nav fixed to viewport, portaled outside the scroll container.
- Onboarding: single-question slides, six topics, animated transitions, progress bar, Back preserves answers, Skip, multi-select updates question.
- Blood donation homepage section: red-headed card below top updates bar; map ~40% of card height with markers per geotagged request (tap marker → details panel with title, hospital, "View full request" link); alert row per request (blood group, units, urgency, hospital, time remaining). Renders only when ≥1 active request exists — empty-state removes card entirely.
- DB fetch errors show a visible amber notice ("Blood requests could not be loaded: …") instead of silently hiding the card.
- Loading state during session restore so signed-in users never see the login screen flash.

## Decisions, constraints & rationale

- Blood requests are posts in the existing `posts` table. 8 optional columns: `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`. Filter: `category=eq.blood-request`, `status=eq.active`, expiry null-or-future. ARM Hospital B+ request (2 units, critical), Visakhapatnam coords (17.6898 / 83.2199).
- **PostgREST pitfall (fixed):** `expires_at.gt.now()` returns HTTP 400. Generate ISO 8601 at runtime via `new Date().toISOString()`. Never report success without visual/browser proof.
- Error handling policy: DB errors logged to console and surfaced in UI during development, never swallowed.
- Render path: `app/page.tsx` → `HomePageContent` (`components/page-contents/home-content.tsx`) → `StudentHomeContent` (`components/home/home-contents.tsx`).
- Session persistence: live Supabase session first (auto token refresh); durable cache fallback for OTP logins; live listener syncs sign-outs across tabs.
- Onboarding reuses profile table; extended profile-save endpoint with strict validation; localStorage resume mid-flow; completion flag prevents repeat.
- Typecheck + lint are verification gates only (3 pre-existing image-tag warnings); not sufficient proof of feature completion.
- **Mobile dependency repair (completed):** workspace hoisting poisoned installs — always `npm install --prefix /home/project/apps/mobile` for standalone mobile installs. Fixed: removed bad `expo-asset@^58.0.21` (typo, doesn't exist for SDK 52) and `eas-cli` dep entries; deleted stale repo-root `expo-asset@58.0.21` shadow copy; added `expo-font@~13.0.4` (required by `@expo/vector-icons`) and `query-string@7.1.1` (last CJS major — v8+ is ESM-only and breaks Metro).
- Final mobile state: `expo-asset@11.0.5`, `@expo/config-plugins@9.0.17`, `@expo/prebuild-config@8.2.0`, `expo@52.0.49`, `expo-router@4.0.22` (SDK 52 kept, no upgrade); `eas-cli` removed — use `npx eas-cli`.
- Verification battery all passing (from `apps/mobile`): `npm install --prefix` (925 pkgs), `npx expo install --check`, `npx expo-doctor` (18/18), `npx expo export --platform android` (1,543+ modules → Hermes 3.54 MB), `npx tsc --noEmit`.
- Legacy Capacitor `android/` folder moved to `android-capacitor-legacy/` (nothing deleted) — it confused Expo tooling; test `dist/` cleaned up.
- **EAS blocker (unchanged, server-side):** Expo's servers hold a malformed project record for slug `manacampus` (invalid-UUID ID), causing "Project already linked" before local config is read. Fix requires user: delete the broken project at expo.dev or contact Expo support. Then `eas-cli login` + `eas init --non-interactive --account ganeshjunjuru` locally, or provide an access token. Build: `EAS_NO_VCS=1 npx eas-cli build -p android --profile preview --non-interactive`. Never invent a UUID or reuse the slug.
- Bolt's terminal lacks grep/cut/head — use Node.js scripts for inspection.

## Open questions & assumptions

- **Awaiting user confirmation:** homepage shows the blood-request card with map marker, alert rows, and no amber notice.
- Awaiting user: EAS cloud build deferred until checks passed (now done); still needs deletion of the stale `manacampus` project on Expo's servers, then local `eas init` or an access token.
- Outstanding browser verification: marker tap panel, View link, free scrolling, Realtime update without refresh, empty-state collapse, refresh/login persistence, feed scroll-snap.
- Only one request has coordinates → one map marker; other posts appear as alert rows only. Future requests need location + structured details for map.
- Unknown: why Supabase build config is missing locally (no `.env`; hosting-provided env vars).
- Email-verification flag lives only in client cache for OTP users; real email flow is future work.
- Pre-existing security findings out of scope: permissive OTP-table policies; three admin tables with RLS but no policies — candidate future pass.