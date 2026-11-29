# Urzaa.fit v4.2 (5.14.2)
Apply over v4.1 (5.14.1).

- Brand updated, larger day labels, shorter prompts, catalogue thumbnails and existing exercise demonstration viewer. Unlicensed/missing images retain the existing fallback.
- Import seven dated sessions including rest days into Workout Timeline, starting on a selected date. Existing dated plans and workouts are skipped. Plans are stored in profile.coachCalendar, separate from daily logs.
- Edit any unoccupied date through Intelligence or the timeline; compatible substitutions and set counts are supported. Weekly plan edits do not rewrite dated snapshots. Once loaded, use the existing timeline exercise editor; these workout-specific edits do not rewrite the scheduled snapshot. Previous-programme snapshots are inactive and can be removed. Load of a dated session uses conservative no-auto-increase progression.
- All seven Coach suites passed locally, including 960 configuration scenarios. Browser and Supabase not tested. Existing legacy failures and whole-profile multi-device conflict risk remain. No migration required assuming existing JSON profile storage.
