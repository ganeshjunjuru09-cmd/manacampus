# Project memory

## Product intent & audience

- ManaCampus: Next.js 13.5 web app (App Router, master reference) + Expo mobile app in `apps/mobile` (RN 0.76.9, SDK 52) — student/community product with blood-donation dimension, Visakhapatnam-based.
- Workflow: one mobile screen at a time, wait for user approval; website must never be modified.
- Mobile is a native mirror of the website (design + data, no webview); preserve website UI, assets, Expo project ID, package `in.manacampus.app`.
- **Web-to-Expo UI replication is COMPLETE.** All audit-identified missing screens now exist and are verified (clean tsc + Android 3.98 MB and web bundle exports). Full coverage of every user-facing website screen except the admin panel (out of scope).
- Built across phases: counselling predictor, 4 student hubs (online courses, jobs & internships, scholarships & perks, CETs & admissions), 7 info pages, Terms/Privacy, onboarding wizard (`/profile-setup` equivalent: name, city, state, bio, language, student/volunteer details), Settings (theme tiles, language chips, toggles, sign-out confirm), Account Details (masked mobile, edit + DB save), Notification Center (Latest/Archived tabs, date grouping, archive), Create composer (6 category cards routing to destinations), Contact & Support (tickets).
- Auth: Supabase sole authority. Web: OTP login, role select → `/profile-setup` wizard. Google sign-in present but disabled ("Soon"). Mobile has OTP login + session restore + onboarding flow.

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Design tokens (website-authoritative): primary Deep Royal Emerald `#0d4e4a` (mobile `src/colors.ts` has `#0d4e4c` — should be aligned), accent gold `#b8860b`, charcoal text; matching dark theme (lightened emerald `173 65% 28%`, near-black surfaces). Radius 0.625rem base. Tailwind 4px spacing.
- **Fonts:** Inter (body) + Noto Sans Telugu (`.font-telugu`) on web; mobile uses system fonts — no font loaded (gap to align).
- Web layout model: `100dvh` shell, inner scroller `#main-content`, fixed top bar, bottom nav on 4 main tabs only with safe-area injection, pull-to-refresh, swipe pager, drag-to-dismiss sheets.
- Mobile Home: fixed top bar (profile + notifications), search bar, rotating updates ticker, emerald gradient hero, live-data sections: Campus & College Discovery (`colleges`), Trending Feeds, Upcoming Campus Events (`community_events`), Jobs & Internships (`student_jobs`/`student_internships`), Community Highlights, Service Shortcuts. Real Supabase data only; pull-to-refresh; amber error notice; empty tables auto-hide sections; full light/dark support.
- Mobile bottom nav: Home, Feeds, raised emerald Create (+) center (bottom sheet + "More" grid), Search, Community.
- Blood screen: fixed-height map (never resized/reloaded), draggable details overlay; root cause of old bug was map+list stacked vertically.
- Gradient support via Expo official gradient package; blue gradients remain in web hero/banners (`#0B2F6B→#0879E8`). Press-scale on tappable cards; dismissals persist.

## Decisions, constraints & rationale

- Blood requests are `posts` rows: optional `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`; filter `category=eq.blood-request`, `status=eq.active`.
- **PostgREST pitfall:** `expires_at.gt.now()` returns HTTP 400 — generate ISO 8601 at runtime. Never report success without visual/browser proof.
- Platform-split pattern for RN-web-only libs (see `BloodMap.native.tsx` / `.web.tsx` + TS shim); `react-native-maps` is Android-only dep.
- Mobile data: live Supabase (same tables/ordering as web), including `home_features` for admin-controlled section order; `manacampus.org/api/feeds` call removed.
- **Dependency repair rule:** root-level installs wipe `apps/mobile` (3×) — always `npm install --prefix /home/project/apps/mobile`.
- Locked deps: `expo@52.0.49`, `expo-router@4.0.22`, `expo-asset@11.0.5`, `@expo/config-plugins@9.0.17`, `@expo/prebuild-config@8.0.0`/`8.2.0`, `expo-font@~13.0.4`, `query-string@7.1.1`. SDK 52 / RN 0.76.9 — no upgrades.
- **EAS:** owner `ganeshjunjuru`, project ID `52c4b2d2-0f87-48c9-ba77-da0ebe554e92`, preview→APK, production→AAB. Blocker: terminal has no Expo session; user runs login+build locally and instructed not to be asked for manual diagnostics/credentials. Local validation: expo-doctor, tsc, Hermes export from `apps/mobile` (shell resets between calls).
- Bolt terminal lacks grep/cut/head — use Node.js scripts. Run Android and web bundle checks independently when touching shared mobile files.
- **Documented mobile deviations from web:** profile-setup photo upload not wired; auto-scrolling notification animation replaced by standard scroll; settings toggles apply on-device (don't change app-wide appearance yet); support tickets stored on-device (matches web's current client-side behavior).
- Security findings (report-only, flagged for `/mc-control` admin work, not mobile): OTP codes in API responses, client-trusted session cache JSON, allow-all insert RLS on `user_profiles`, config tables writable by any signed-in user; RLS migration 019 exists but config tables unverified.
- Web render path: `app/page.tsx` → `components/page-contents/home-content.tsx` → `components/home/home-contents.tsx`. DB fetch errors show amber notice; no fake fallbacks anywhere.

## Open questions & assumptions

- **Next phase: visual polish pass.** User asked to review new screens (especially onboarding form, settings toggles) on device/emulator and flag card/color/spacing mismatches vs website — awaiting feedback.
- Remaining functional gaps: profile photo upload on mobile; settings toggles not yet affecting global app appearance; support tickets on-device only.
- Mobile Search and Saved screens remain placeholders; "Customize Home" opens website's customization page (native sheet deferred).
- Home blood-request card is rows-only; whether to embed a map is undecided (only one post has coordinates).
- Unverified on real device: Blood map drag gestures; Home rebuild visuals.
- Font alignment (Inter + Noto Sans Telugu) and color token sync (`#0d4e4a` vs `#0d4e4c`) not yet applied to mobile.