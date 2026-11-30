# Urzaa.fit v4.5 stability audit (5.14.5)

## Scope and release decision
Reconstructed v4.4 from Fitness-main.zip and the supplied v1–v4.4 patches. Reviewed the Coach questionnaire, deterministic programme engine, date-specific calendar, progression, weight validation, sync, offline cache and existing automated suites. This is a **preview candidate**, not a production certification. No live GitHub, Vercel or Supabase changes were made.

## Corrected defects
- Full gym skips the additional accessory question and assumes bench, rack and pull-up bar availability. Limited equipment still asks relevant accessory questions. Changing equipment resets stale accessory selections.
- Beginner frequency is no longer silently capped at three days. The selected frequency is honored whenever compatible exercises can be scheduled. Beginner prescriptions remain conservative. Explicit equipment limitations are shown when a schedule cannot be generated.
- Date-specific calendar edits are used by daily adjustment and direct loading. Day labels no longer imply a fixed weekday for movable programmes. Completed records take precedence over planned status. Calendar loads no longer suppress progression solely because they came from the calendar.
- A hard prior session prevents automatic load increase. Age must be an integer and weight ranges are aligned with profile settings.
- Sync preserves edits made during an upload and guards against continuing on a changed account. Mock tests exercise these cases; real cloud and simultaneous-device behavior require verification.
- Offline fetch failure no longer substitutes HTML for failed asset requests. Service worker cache version bumped.

## Results
- 11/11 Coach scripts passed, including the new stability and sync tests.
- Original 960-case matrix passed. Expanded matrix: 14,400 configurations; 14,016 valid schedules with exact frequency, 384 explicit equipment limitations for 5/6-day bodyweight configurations without sufficient pulling equipment. These are expected rejections, not successful schedules.
- Original workout engine: 24/24 checks passed.
- Food catalogue and catalogue audit passed: 1,174 foods and 1,443 exercises; schema/ID checks passed. All 1,324 licensed-media records had both local media paths present (2,648 paths checked). This is file presence, not license verification.
- Three pre-existing legacy scripts still fail: picker-refresh-check.mjs (exercise filter implementation assertion), recovery-engine-check.mjs (audited JSON precache assertion), timely-fit-ui-check.mjs (old Timely Fit title assertion). They were not removed or made to pass by weakening assertions. They require separate reconciliation against intended current functionality.
- verify-food-import.py could not run: data_sources/final_master_foods.csv is absent from supplied source.
- Browser automation navigation was blocked by the local execution environment. No real mobile rendering, Safari, PWA install, OAuth, live cloud or push delivery certification is claimed.

## Deployment
Use a new branch `urzaa-coach-v4.5` from the successfully deployed v4.4 (5.14.4). Install the supplied workflow on the default branch, upload the exact ZIP to the target branch root, and run the workflow with target_branch set to the new branch. It validates version and archive, runs all Coach tests plus catalogue and original workout-engine checks, then commits only the patch files. The known legacy failures are explicitly reported but not a gate. No SQL migration or new keys required by this patch.

## Manual release gates
1. New/existing account: verify profile details, age reuse, full gym and limited equipment prompts, six training days, one recovery day. Test changing an equipment answer backwards.
2. Regenerate previously saved programmes that were capped at three days. Existing saved plans are not silently rewritten. Import a replacement only with consent.
3. Import, edit, move, load, complete and reload a scheduled date. Verify edited exercises and completed indicators. Check historical records are unchanged.
4. Test first-time login and sign-out/sign-in with two isolated accounts; confirm sync from two devices, including editing during sync. Server-side simultaneous conflict resolution and RLS still require independent checks.
5. Test Diet, Water, Dashboard, exercise images, rest timer and PWA offline refresh on iOS Safari and Android Chrome in portrait. Verify existing OAuth preview redirects and push notification behavior.

Do not merge to production until these checks pass. Remaining known limitations: existing whole-profile/day-log conflict resolution across devices, the three legacy suite failures, missing original nutrition CSV, and live-device/cloud testing.
