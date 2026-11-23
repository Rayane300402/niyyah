# Niyyah — Development Roadmap

**Purpose:** The single checklist for implementation and verification. Keep the `README.md` focused on setup and the `NIYYAH_PLAN.md` focused on product decisions and open questions.

**Status key:** `[x]` = reported as set up or completed in the project conversation (verify in the repository where noted); `[ ]` = not implemented or not confirmed. An architectural idea discussed in the plan is **not** a completed implementation.

## Phase 1 — Foundation and developer setup

### Reported as set up

- [x] Initialize Angular 19 with TypeScript and Tauri 2.
- [x] Install Rust/Cargo and establish the Windows Tauri development environment.
- [x] Configure Tauri to start the Angular dev server on `http://localhost:4200`.
- [x] Run the desktop application and verify frontend hot reload.
- [x] Configure desktop window dimensions (default 1180 × 760; minimum 900 × 620; maximum 1320 × 860), centered, resizable, not fullscreen.
- [x] Install Bootstrap 5 and Bootstrap Icons.
- [x] Set up global SCSS, custom Bootstrap Sass theme, and palette: background `#0D1410`, primary `#1A251C`, secondary `#303C2F`, tertiary `#556B50`, primary text `#E8EBE9`, secondary text `#798263`.
- [x] Configure Outfit as primary font; defer typography sizing until UI development.
- [x] Install the Tauri SQL plugin and configure its SQLite driver.
- [x] Organize the PNG logo and SVG illustrations in app assets.

### Verify or finish before relying on it

- [ ] Verify SQLite plugin permissions and a successful local open/query on desktop; installing the driver alone is not database initialization.
- [x] Verify the final native icon was generated successfully from a square source and is configured in Tauri.
- [x] Confirm Angular's build includes `src/assets/` and test image/SVG paths in the packaged app.
- [x] Test a Windows production build/installer.
- [x] Confirm Outfit is bundled locally so the offline-first app does not depend on Google Fonts at runtime.
- [x] Confirm actual `tauri.conf.json` sizing matches the documented target values.

## Phase 2 — Product and architecture decisions (discussion first)

- [x] Identify the five screens: Intro, Home, Calendar, Create, Profile/Settings.
- [x] Establish that Home, Calendar, and Create operate on the same fasting records.
- [x] Distinguish user-selected fasting intention from calendar occasion (including Monday/Thursday and White Days).
- [x] Agree to record make-up intention without asking why a day was missed.
- [x] Agree on calculated Hijri dates with a user correction control in Profile/Settings as the design direction.
- [x] Identify the global floating `+` menu and pencil Create action; no bottom navigation bar.
- [x] Finalize the responsibilities and exact contents of `core/`, `features/`, and `layout/`.
- [x] Decide where fasting/calendar domain logic, repository interfaces, API clients, and state belong.
- [x] Finalize Intro initialization and automatic Intro → Home routing; floating menu hidden on Intro.
- [x] Finalize Create entry-point behavior: blank Create from global pencil/Home, selected-date prefill from Calendar, and existing-data prefill for edit/reschedule.
- [x] Decide which calendar actions save immediately vs open Create for confirmation.
- [x] Define the fasting status lifecycle (planned, in-progress, completed, not-completed, cancelled).
- [x] Define missed-day balance accounting, adjustments, and whether original missed dates are needed.
- [x] Define recurring-plan semantics vs individual planned/completed fasting records.
- [x] Decide when Ramadan mode appears, whether activation needs confirmation, and how Ramadan records are handled.
- [x] Agree on the calculated Hijri method, month-specific correction UI, and month-boundary rules.
- [x] Finalize Signals store boundaries and application hydration/error-handling strategy.
- [x] Set up GSAP

## Phase 3 — Folder structure and routing

- [x] Create the **agreed** folder structure only after Phase 2 discussion.
- [x] Keep reusable visual components shared and page-exclusive widgets with their respective pages.
- [x] Build the Intro visual shell, local asset loading, responsive layout, and initial GSAP animation.
- [ ] Connect Intro completion to AppStore readiness and automatic Home navigation.
- [x] Configure routes for Home, Calendar, Create, and Profile/Settings.
- [ ] Implement Create navigation context and date/intention prefill, including direct navigation and back behavior.
- [x] Add fallback handling for unknown routes.
- [ ] Handle navigation failures/errors gracefully.

## Phase 4 — State, SQLite, and core domain behavior

- [ ] Create SQLite initialization and versioned migrations.
- [ ] Define fasting records, intentions, statuses, and date/timestamp representation.
- [ ] Define the make-up-day ledger/balance and rules for decrementing it after completed make-up fasts.
- [ ] Define recurring plans separately from actual fast records.
- [ ] Define calendar-method preferences and per-Hijri-month corrections without shifting stored Gregorian fasting dates.
- [ ] Implement repository/data-source boundaries and Angular DI bindings as agreed.
- [ ] Implement shared reactive fasting state so Home and Calendar update when Create saves.
- [ ] Implement state initialization/hydration from SQLite and recovery from load/save failures.
- [ ] Keep modal, menu, form, and animation state temporary rather than persisting it indiscriminately.
- [ ] Verify state and records survive app restart and do not duplicate on navigation.
- [ ] Decide and implement local data clearing/export/backup behavior, with confirmation for destructive actions.

## Phase 5 — Shared shell and UI foundations

- [x] Implement the shared desktop app shell for the four main screens.
- [ ] Verify responsive/mobile shell behavior and vertical scrolling for long pages.
- [x] Build the global floating `+` menu with Home, Calendar, pencil/Create, Profile, and close actions.
- [ ] Verify floating menu scroll behavior, close-on-navigation behavior, touch, and keyboard accessibility.
- [x] Build a shared page header supporting title, subtitle, and optional secondary subtitle.
- [x] Build the shared UI button with primary, outline, danger, full-width, hover, and touch interaction states.
- [x] Build a reusable confirmation modal with confirm/cancel actions and outside-click dismissal.
- [x] Build shared `ui-card` foundation for reusable bordered card containers.
- [ ] Build additional shared navigation controls or reusable UI foundations only when repeated patterns are proven.
- [ ] Establish consistent page loading, empty, and error states.
- [ ] Finish typography sizing progressively as UI screens are implemented.

## Phase 6 — Screens and fasting workflows

- [x] Home: build current-time display and Start/End fasting action UI with reusable confirmation modal.
- [x] Home: build temporary shared fasting-status UI state between Start/End action and status label.
- [x] Home: complete Fajr-to-Maghrib countdown and animated progress ring using real prayer times.
- [x] Home: build static fasting progress summary.
- [x] Home: build live Hadith/Dua content card using UmmahAPI and local 60-second rotation.
- [ ] Home: build static Tasbih card.
- [ ] Home: build Actions card and route "Plan a voluntary fast" → `/create` and "View fasting calendar" → `/calendar`.
- [ ] Calendar: complete static calendar UI without selected-day action modal.
- [ ] Create: complete static Create UI.
- [ ] Profile/Settings: complete remaining static Profile UI.
- [ ] Connect Start/End actions and Home status to real fasting state and persistence.
- [ ] Connect screen data to shared domain state after static UI is approved.
- [ ] Verify a fast created or changed from any entry point appears correctly on Home and Calendar.

## Phase 7 — Hijri calendar, occasions, and Ramadan

- [ ] Choose and document a calculation method and clearly label calculated/unconfirmed month boundaries.
- [ ] Implement Gregorian ↔ Hijri display while anchoring personal records to Gregorian civil dates.
- [ ] Build month-specific Hijri correction, preview, local save, reset, and adjacent-month validity checks.
- [ ] Ensure date corrections update occasion labels without moving or duplicating fasting history.
- [ ] Identify Monday/Thursday, White Days (13th–15th Hijri), and other explicitly defined fasting occasions as informational context.
- [ ] Keep generic three-days-per-month fasting distinct from the specific White Days.
- [ ] Implement agreed Ramadan approach, including local start-date correction and user-confirmed records.
- [ ] Validate date boundaries, time zones, month transitions, and offline behavior.

## Phase 8 — Optional online content, notification decisions, and polish

- [x] Choose UmmahAPI as the initial Hadith/Dua source.
- [x] Implement Hadith/Dua API client and normalize results into the shared `IslamicContent` model.
- [x] Filter Hadith results to `Sahih` entries and rotate loaded content locally every 60 seconds.
- [ ] Implement local caching/offline fallback for Hadith/Dua content.
- [x] Select AlAdhan as the initial external source for Fajr and Maghrib timings.
- [ ] Complete location/calculation-method/offline fallback decisions for prayer times.
- [ ] Implement Fajr/Maghrib retrieval and local fallback/caching for the Home countdown.
- [ ] Implement notification preferences and test platform permissions.
- [ ] Add restrained GSAP animations to remaining screens after the core UI; prefer CSS for simple transitions.
- [ ] Respect reduced-motion preferences and test keyboard/touch/screen-reader interaction.
- [ ] Review Arabic/English typography, directionality, contrast, and small-device layouts.

## Phase 9 — Mobile, testing, and release

- [ ] Set up Android SDK/NDK and test the Android Tauri build on a device/emulator.
- [ ] Plan and test the iOS build on macOS/Xcode when that environment is available.
- [ ] Verify native SQL access, stored-data locations, and upgrade/migration behavior on each target platform.
- [ ] Test fasting records, balance calculations, recurrence, Hijri corrections, and Ramadan boundary cases.
- [ ] Test app start, long-scroll screens, navigation menu, form prefill, and persistence after restart.
- [ ] Test offline launch and unavailable external APIs.
- [ ] Generate native assets, package desktop/mobile builds, and review release metadata.
- [ ] Update README to describe only verified setup, supported platforms, and build commands.

---

**Planning reference:** See [`NIYYAH_PLAN.md`](NIYYAH_PLAN.md). Do not mark a roadmap item complete merely because its behavior was agreed in discussion.
