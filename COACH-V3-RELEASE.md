# Urzaa Coach 5.13.0 — preview
Apply on top of Coach v2 (5.12.0). Existing profile, logs and catalogue are retained. No database migration or external AI is required. Existing active plans get a default six-week review interval calculated from activation until a revision is saved; new plans default to six weeks. Four-, six- and eight-week blocks are review intervals, not automatic periodised loading prescriptions.

- Weekly workload shows primary and secondary muscle sets separately using existing catalogue metadata. This is a heuristic, not a physiological measurement. Generic Legs remains unspecified.
- Recovery review uses recent completed sessions and hard-effort flags; comparable sessions require same loads, full planned sets and separate dates. Stable reps do not establish a plateau. Recent direct muscle overlap triggers a warning before loading. It is not a readiness assessment.
- Optional +1-set preview is limited to muscle-gain plans for experienced adults with sufficient recent logged sessions, low direct workload, confirmed technique and RIR, and room within session time. No automatic volume changes.
- Easier week keeps the normal schedule as a baseline; the user must approve both the easier week and later restoration. No forced change after seven days. Restoring a normal plan does not erase history.
- Editor supports set changes and substitutions within reviewed movement slots, respecting the original equipment, hidden exercises and session time. It is not an unrestricted custom schedule builder. Exercise metadata still needs a full audit; assisted exercise loads must be entered manually.
- Nutrition context shows logged-day calorie/protein averages; incomplete logs can underestimate intake. Profile weight is shown, not inferred or tracked as a historical trend. No diet targets are changed.
- Profile and programme updates continue using existing JSON synchronisation. Multi-device conflict resolution and browser/live Supabase testing remain pending. Preview first with a separate testing account.

Run `node tests/coach-check.js`, `node tests/coach-flow-check.js`, `node tests/coach-v2-check.js`, `node tests/coach-v3-check.js` from the repository root. Older known legacy failures are not included in the release gate. No live deployment has been performed.
