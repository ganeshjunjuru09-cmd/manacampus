# Project memory

## Product intent & audience

- ManaCampus: Next.js web app (shared page shell, fixed bottom nav, splash/onboarding) plus an Expo mobile app in `apps/mobile` — a student/community product with a blood-donation dimension, Visakhapatnam-based.
- Onboarding questionnaire targets signed-in, fully profile-complete users only.
- Auth: Supabase Auth is the sole authority — Google sign-in plus OTP login (durable local cache is display-layer fallback only).
- Mobile app goal: native mirror of the website (design + data), not a webview. User requires preserving website UI, mobile assets, Expo project ID, package `in.manacampus.app`, RN 0.76.9 — no redesigns, no unnecessary upgrades.
- **Workflow directive:** one screen at a time, wait for user approval before the next screen; website must never be modified.
- Mobile replication covers ~40 screens; Home screen rebuild complete. Blood Donation screen map-split fix applied and awaiting user review.

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Design tokens (website-authoritative, shared across mobile): Deep Royal Emerald `#0d4e4c` primary, Gold `#b8860b` accent, charcoal text, white surfaces, matching dark-theme set. Blue palette removed from tokens but website hero/banner gradients use blues.
- Home screen mobile rebuild mirrors web section order: top bar (logo, WhatsApp button, bell with gold dot) → rotating Latest Updates ticker (5 announcements, 4s cycle, dismissible) → live blood-request card (red header, blood-group chip, urgency, hospital, blue "View" button, amber error notice, hidden when none) → emerald gradient hero (`#0d4e4a→#0f5e58→#137a6f`, decorative circles, "Explore Opportunities" button) → quick links (Health/Legal/Volunteer/Community) → Explore Your Path (10 categories, blue/navy/amber scheme) → Latest Opportunities cards → blue gradient Campus to Career banner (`#0B2F6B→#0879E8`) → amber profile-completion notice (dismissible, persisted) → home_features-driven sections (What's Happening / Nearby You / For You / Opportunities Near You / Volunteer CTA) → Customize Home button.
- Native top bar/bottom nav (Home/Search/Saved/Profile, emerald active pill) match site.
- Interactions: press-scale feedback on tappable cards; dismissals persist across restarts; blood requests update live.
- Gradient support via Expo's official gradient package.
- Single scroll owner architecture (web): shell full-viewport height; content scrolls with `overscroll-contain`; shared scroll-lock coordinator for overlays; bounded modals.
- DB fetch errors show a visible amber notice; no fake demo-content fallbacks on web or mobile.
- Session restore shows loading state so signed-in users never see login flash.

## Decisions, constraints & rationale

- Blood requests are posts in `posts` table: optional `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`; filter `category=eq.blood-request`, `status=eq.active`, expiry null-or-future.
- **PostgREST pitfall:** `expires_at.gt.now()` returns HTTP 400 — generate ISO 8601 at runtime via `new Date().toISOString()`. Never report success without visual/browser proof.
- **Platform-split pattern (Blood screen, replicate for future RN-web-only libs):** native map moved to `BloodMap.native.tsx` (OpenStreetMap tiles, geotagged markers, coordinates, urgency colors, titles/descriptions — byte-identical behavior); `BloodMap.web.tsx` renders a same-height (220px slot) fallback explaining the map needs the mobile app and pointing to the request list; `blood.tsx` imports one `BloodMap` component resolved by Expo/Metro; TS type shim declaration file added since Metro handles platform resolution itself. `react-native-maps` remains an Android dependency.
- Web render path: `app/page.tsx` → `HomePageContent` (`components/page-contents/home-content.tsx`) → `StudentHomeContent` (`components/home/home-contents.tsx`).
- Mobile Home reads live Supabase data (same tables/ordering as web), including `home_features` table for admin-controlled section order/visibility. Mobile Feeds reads Supabase directly; demo fallback and dead `manacampus.org/api/feeds` call removed.
- Session persistence: live Supabase session first; durable cache fallback for OTP; cross-tab sign-out sync. Onboarding reuses profile table; extended profile-save endpoint with strict validation; completion flag prevents repeat.
- **Mobile dependency repair (recurring):** root-level installs wipe the mobile folder (3×, once broke Hermes/hermesc). Always `npm install --prefix /home/project/apps/mobile` for standalone installs.
- Locked mobile deps: `expo@52.0.49`, `expo-router@4.0.22`, `expo-asset@11.0.5`, `@expo/config-plugins@9.0.17`, `@expo/prebuild-config@8.2.0`, `expo-font@~13.0.4`, `query-string@7.1.1`. SDK 52 / RN 0.76.9 — no upgrades.
- Legacy Capacitor `android/` moved to `android-capacitor-legacy/`; prebuild output is validation-only. `main: expo-router/entry` in app.json.
- **EAS config (verified):** owner `ganeshjunjuru`, project ID `52c4b2d2-0f87-48c9-ba77-da0ebe554e92`, package `in.manacampus.app`, preview → APK, production → AAB auto-increment, remote versioning. Build: `EAS_NO_VCS=1 npx eas-cli build -p android --profile preview --non-interactive` from `apps/mobile`.
- **EAS blocker (unchanged):** terminal has no Expo session; user must run login+build locally and has instructed not to be asked for manual diagnostics or credentials. Local validation passes: expo-doctor 18/18, tsc clean, Hermes export.
- Bolt terminal lacks grep/cut/head — use Node.js scripts for inspection. Run Android and Web bundle checks independently when touching shared mobile files.
- **Bottom navigation (latest):** five positions — Home, Feeds, raised emerald Create (+) center button, Search, Community. Create opens a bottom sheet: quick actions (Blood Request, Community Event, Volunteer, Announcement) + "More" grid of ten real destinations (Students, Opportunities, Services, Discover, Health, Legal, Government, Help, Saved, Profile) — no placeholder links.
- **Blood screen rebuilt:** map keeps fixed height, never resized/reloaded; details panel is a draggable overlay over the map (handle drag up to expand to just below the red header, independently scrollable; pull down to peek). Markers/center/zoom preserved since map stays mounted. Root cause of old bug: map+list stacked vertically instead of overlay.
- **Homepage redesign (latest):** fixed clean top bar (profile + notifications), prominent search bar, updates ticker, emerald hero, plus live-data sections: Campus & College Discovery (`colleges`), Trending Feeds (`posts`), Upcoming Campus Events (`community_events`), Jobs & Internships (`student_jobs`/`student_internships`), Community Highlights, Service Shortcuts. All real Supabase data (hardcoded demo cards removed); pull-to-refresh; amber error notice; empty tables auto-hide their section. Full light/dark theme support including top bar.
- All three latest mobile updates verified: tsc clean, Android bundle exports with Hermes bytecode, web bundle builds — from `apps/mobile` (shell resets between calls; run exports from that directory).

## Open questions & assumptions

- **Awaiting user review:** Blood Donation map drag-gesture behavior on a real touchscreen (builds verified, physical gestures not testable); Home rebuild pending visual device review; approval gates further screen work.
- New home sections depend on rows existing in `colleges`, `community_events`, `student_jobs`, `student_internships` — sections auto-hide when a table is empty.
- Home blood-request card: map portion simplified to rows only (no embedded map); user to decide if map should be added. Only one post has coordinates → one marker would show.
- "Customize Home" button opens the website's customization page; native sheet deferred (one-screen rule).
- Mobile Search and Saved screens remain placeholders.
- Outstanding verification items…