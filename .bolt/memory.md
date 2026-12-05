# Project memory

## Product intent & audience

- Mobile-style Next.js web app: shared page shell wrapper, fixed bottom navigation, splash/onboarding entry flow before content.
- Has student pages, dashboards, forms, lists, settings, and a full-screen feed with scroll-snap — implies a student/community product app.
- Onboarding questionnaire targets signed-in, fully profile-complete users only; no private data sent for unauthenticated users.

## Brand personality & voice

- Not yet established beyond global instructions in `.bolt/prompt`.

## Visual design & UX direction

- Single scroll owner architecture: shell has definite full-viewport height; main content area (`flex-1`, min-height 0) scrolls vertically, horizontal hidden, `overscroll-contain`. No per-page scroll patches.
- Splash/onboarding entry flow locks document scroll only while its full-screen stages are visible and explicitly restores scrolling on handoff — preserve this lifecycle in any refactor (prior root cause of site-wide scroll breakage).
- Modals, alert dialogs, drawers, sheets: bounded height with internal independent scrolling so long forms aren't cut off; closing returns scroll to page.
- Bottom nav fixed to viewport, portaled outside the scroll container.
- Onboarding flow: single-question slides, six topics (purpose, opportunities, work interest, events, community, updates), animated transitions, progress bar, Back preserves answers, Skip, multi-select on updates question.

## Decisions, constraints & rationale

- Scroll fixes centralized in the shared shell wrapper + splash overflow handling, not per-page.
- Removed a conflicting CSS rule forcing min viewport heights on shell children; updates panel fixed to fill container instead of hard viewport height.
- Onboarding reuses existing user profile table: three onboarding fields added via migration (applied and verified; existing rows intact); extended the existing profile-save endpoint with strict validation rather than duplicating a table. Mid-flow progress resumes via localStorage; completion flag on profile prevents repeat.
- Supabase env/config missing locally → production build fails on it; treat as known config blocker, not a code issue. Typecheck + lint are the verification gates (lint has only pre-existing image-tag warnings).

## Open questions & assumptions

- Assumption: splash/onboarding flow is intentional UX, not a bug to remove.
- Unverified visually (no browser access): full-screen feed scroll-snap engagement and fixed floating widgets behavior.
- Unknown: whether any horizontal or nested scroll areas are needed.
- Unknown: why Supabase build config is missing locally (user setup vs. repo omission).
- Pre-existing security findings left out of scope: permissive policies on OTP table; three admin tables with RLS but no policies — candidate future pass.