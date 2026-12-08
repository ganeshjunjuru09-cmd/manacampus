# Project memory

## Product intent & audience

- ManaCampus: Next.js 13.5 web app (App Router, master reference) + Expo mobile app in `apps/mobile` (RN 0.76.9, SDK 52) — student/community product with blood-donation dimension, Visakhapatnam-based.
- Workflow: one mobile screen at a time, wait for user approval; website must never be modified.
- Mobile is a native mirror of the website (design + data, no webview); preserve website UI, assets, Expo project ID, package `in.manacampus.app`.
- Full web-to-Expo UI replication complete; every user-facing website screen mirrored except admin panel (out of scope).
- Feature set: counselling predictor, 4 student hubs (courses, jobs & internships, scholarships & perks, CETs & admissions), Colleges & Universities directory, 7 info pages, Terms/Privacy, onboarding wizard, Settings, Account Details, Notification Center, Create composer, Contact & Support.
- Auth: Supabase sole authority; OTP login + session restore + onboarding on mobile. Google sign-in disabled ("Soon").

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Design tokens (website-authoritative): primary Deep Royal Emerald `#0d4e4a` (mobile `src/colors.ts` has `#0d4e4c` — should be aligned), accent gold `#b8860b`, charcoal text; matching dark theme. Radius 0.625rem; Tailwind 4px spacing.
- Fonts: Inter + Noto Sans Telugu (`.font-telugu`) on web; mobile uses system fonts (alignment gap).
- Web layout: `100dvh` shell, inner scroller `#main-content`, fixed top bar, bottom nav on 4 main tabs, safe-area injection, pull-to-refresh, drag-to-dismiss sheets.
- Mobile Home: fixed top bar, search bar, updates ticker, emerald gradient hero, live-data sections (colleges, trending feeds, community_events, student_jobs/internships, community highlights, service shortcuts). Real Supabase data only; empty tables auto-hide sections; amber error notices.
- Mobile bottom nav: Home, Feeds, raised emerald Create (+) center (bottom sheet + "More" grid), Search, Community.
- Blood screen: fixed-height map (never resized/reloaded), draggable details overlay; map+list stacked vertically was the old bug's root cause.
- Gradient support via Expo official gradient package; blue gradients in web hero/banners (`#0B2F6B→#0879E8`). Press-scale on tappable cards; dismissals persist.
- Shadow conventions: RN 0.76 deprecates `shadow*` props — use `boxShadow` with Android `elevation` preserved. Migration complete app-wide; zero `shadowColor` occurrences remain.

## Decisions, constraints & rationale

- Blood requests are `posts` rows: optional `blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, status`; filter `category=eq.blood-request`, `status=eq.active`.
- **PostgREST pitfall:** `expires_at.gt.now()` returns HTTP 400 — generate ISO 8601 at runtime. Never report success without visual/browser proof.
- Platform-split pattern for RN-web-only libs (`*.native.tsx` / `.web.tsx` + TS shim); `react-native-maps` is Android-only dep.
- Mobile data: live Supabase, same tables/ordering as web, incl. `home_features` for admin-controlled section order; `manacampus.org/api/feeds` removed.
- **Dependency repair rule:** root-level installs wipe `apps/mobile` (recurs) — always `npm install --prefix /home/project/apps/mobile`.
- Locked deps: `expo@52.0.49`, `expo-router@4.0.22`, `expo-asset@11.0.5`, `@expo/config-plugins@9.0.17`, `@expo/prebuild-config@8.0.0`/`8.2.0`, `expo-font@~13.0.4`, `query-string@7.1.1`. No upgrades.
- **EAS:** owner `ganeshjunjuru`, project ID `52c4b2d2-0f87-48c9-ba77-da0ebe554e92`, preview→APK, production→AAB. Terminal has no Expo session; user runs login+build locally and instructed not to be asked for manual diagnostics/credentials.
- Bolt terminal lacks grep/cut/head — use Node.js scripts. Run Android and web bundle checks independently when touching shared mobile files.
- **Runtime harness technique:** execute the exported web bundle in a simulated browser (jsdom-based) to capture real exceptions/stack traces; verify fixes against rebuilt bundles. jsdom has no font engine or visual rendering — its font rejections are expected noise. Cross-realm injected mocks can produce false-positive stack traces inside minified React internals — treat app-frame-less stacks as harness artifacts; trust the real bundle.
- **expo-font web loader:** "6000ms timeout exceeded" originates from expo-font's `FontFace.load` observer (not Supabase); fonts ship correctly in the export. Benign unhandled rejections on slow networks only.
- **Home reliability fixes (verified on rebuilt bundles):** 15s abort guards on all home queries (timeout → amber error notice, real errors surface verbatim); pull-to-refresh awaits the actual reload; `useHomeSections` in `src/home-data.ts` now try/catches its Supabase query so transport-level throws no longer escape (falls back to built-in section order, mirroring web; Supabase query errors still surfaced via existing `error` check). TrendingCard → Link → Pressable → `<a>` chain verified clean via click simulation; `FeedPost` fields nullable-safe.
- Documented mobile deviations from web (intentional, preserved): profile photo upload not wired; settings toggles on-device only; support tickets stored on-device.
- Security findings (report-only, for `/mc-control` admin work): OTP codes in API responses, client-trusted session cache JSON, allow-all insert RLS on `user_profiles`, config tables writable by any signed-in user; RLS migration 019 exists but config tables unverified.
- Website has pre-existing duplicate routes (`exam-results` vs `exams-results`, `institutes` vs `institutions`) — noted only; website untouched.
- Ionicons names must be verified against the set (use help-buoy, construct, warning, keypad — not guessed names like `lifebuoy`, `build`, `hash`).

## Open questions & assumptions

- Full error audit closed: 0 TS errors, Android ~4 MB and web ~2.09 MB exports pass, website build passes, runtime smoke test clean (homepage renders, 8 nav anchors valid, no exceptions). Only remaining unverifiable items are environmental (device gestures, live OTP/data flows, iOS). If user reports browser errors, await exact console message.
- Colleges & Universities screen built and verified (builds clean, reachable from Home/quick links); on-device feel of its courses bottom sheet unverified.
- Live-data smoke tests need credentials: OTP login, feeds, blood-map coordinates not runtime-tested in terminal.
- Manual device checks outstanding: blood map drag gestures, colleges screen, pull-to-refresh spinner behavior on real slow networks.
- Font alignment (Inter + Noto Sans Telugu) and color token sync (`#0d4e4a` vs `#0d4e4c`) not yet applied to mobile.
- Mobile Search and Saved screens remain placeholders; "Customize Home" opens website's customization page (native sheet deferred).
- Home blood-request card is rows-only; embedding a map undecided (only one post has coordinates).
- Whether expo-font web timeout rejections should be explicitly caught/suppressed on web — root cause known, benign; user hasn't requested a fix.
- No ESLint config exists for the mobile app (documented, not a defect).