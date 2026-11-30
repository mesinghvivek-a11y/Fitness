# Urzaa.fit v4.6 (5.14.6)

Apply to v4.5 / 5.14.5. UI changes only plus introductory diet planning and an extended session-duration range. No new SQL migrations, API keys or runtime dependencies.

## Changes
- Workout Timeline: the central + is the add-exercise action. A compact empty hint appears only on a date with no plan, no exercises and no completed workout. Templates moved into the smart picker (body model) and retain a back action.
- Smart picker: numbered Body parts and Equipment rows, horizontally scrollable selections, fixed right-hand Auto and All controls. Equipment is visible but disabled until a muscle is selected. Existing equipment choices remain reusable.
- Workout Intelligence: left-hand coach messages, right-hand answers/reply pills within scrollable history. A disabled composer is visible when a typed answer is not accepted. Duration accepts 30–120 whole minutes, presets 30/45/60/75/90/105/120, and user-entered values. Invalid input does not advance the chat. The existing anatomical model and gScan effect are reused as a plan-generation transition (not an actual body scan). Reduced-motion preferences and closing/account changes are respected. Existing exercise selection, training day contract, safety and equipment rules remain.
- Dashboard: vertical analysis cards for all domains. A horizontal gesture on non-interactive Timeline content moves one day; on Dashboard it moves one day, week or month according to the selected range. Buttons and native horizontal strips, charts with their own scrolling and modals are not hijacked. Domain tabs remain clickable; swiping no longer changes domain.
- Startup: first-time state opens Workout Timeline; returning users retain saved domain, page and dashboard range on their browser. Launch still opens today's date; returning from another app preserves the selected date.
- Diet Intelligence: one-day meal ideas using vegetarian/vegan/non-vegetarian, balanced/protein-focused and meal-count preferences. Food-allergy or medical-restriction responses stop generation because the basic engine cannot account for them. Explicit save stores a separate plan in profile JSON; no food is logged, no calorie or macro targets are altered. This is not a medically personalised or quantitatively optimised diet plan. Diet conversation is in memory until reload or account switch.
- Service worker caches the new module and changes shell version.

## Testing
- 11 existing Coach scripts pass, including v4.5's 14,400 cases (14,016 valid programmes and 384 explicit equipment constraints). The v4.4 test's former horizontal-deck assertion is updated to check the new vertical layout/range navigation contract; other assertions retained.
- One new Coach script tests 1,365 custom-duration / frequency / experience cases (full gym, muscle-gain), invalid duration, chat/composer, scan cancellation, diet styles and save boundaries, actual timeline renderer and range logic. Tests use mocked state for integration.
- JS syntax, catalogue checks and workout-engine tests are required in the deployment workflow. The three legacy test suites are reported separately, not suppressed.
- A local offline Chromium DOM harness was attempted and timed out. Real mobile viewport, touch gestures, keyboard interactions, OAuth, service worker refresh, notifications and live Supabase persistence still need Vercel preview checks. Whole-profile multi-device conflict resolution remains a known limitation.

## Preview checklist
1. New account: Workout Timeline opens; navigate Diet Dashboard / Monthly, reload and verify page/range persistence.
2. Empty day: plus opens picker; on planned, completed or loaded day no redundant empty-state box. Templates opens from picker, back returns to picker.
3. On narrow phone: Auto and All stay on right when chips scroll; select body parts then equipment; generate manual workout and add it.
4. Workout chat: choose beginner, six days, full gym, enter 83 minutes. Confirm no accessory question, scan transition, six training days; close mid-scan and verify it does not reopen. Test invalid custom values and reduced motion.
5. Swipe horizontally on Timeline/Dashboard content and verify date shifts; scroll vertically through analytics; check date strip, exercise media, programme cards and forms still handle their own gestures.
6. Diet chat: save a vegan meal preview, reopen, revise choices, verify no food logs or targets change. Test restriction response, sign-out, other account and sync.
