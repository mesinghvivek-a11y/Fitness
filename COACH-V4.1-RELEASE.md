# Urzaa Intelligence 5.14.1
UI refinement for Coach v4 (5.14.0). Apply only to a branch with the v4 patch already installed. No SQL migration or AI service.

- Workout timeline starts with a prominent Intelligence entry. The Coach home combines conversational quick actions, programme cards and collapsible insights.
- Seven snap-scroll day cards, with exercise prescriptions and active-plan load actions. Preview must be activated before loading. Rest days have no workout to load.
- Chat transcript with horizontal reply pills, backtracking, saved age reuse, and grouped equipment accessory selection. Known adults answer eight prompts; unknown age requires confirmation. Known minors retain access to manual logging but cannot generate/activate Coach programmes.
- Manual load increments default for new plans; optional increment selection is available in preview notes. Existing saved preferences are retained when rebuilding but can be reviewed.
- Optional weight prompt on opening active Coach, at most once every seven days after dismissal or recording; recent initial profile setup also suppresses it. Saving today's weight updates current profile weight and measurement history. Deleting a historical measurement does not roll profile weight back. No automatic nutrition target change.
- Programme editing uses horizontal cards, compact set controls and collapsible substitution choices. Daily readiness remains a compact form, accessible from the unified Coach home.
- Existing v1–v4 logic and UI mock tests plus new UI logic tests pass. Browser test could not complete in the local Chromium environment. Verify light/dark themes, iOS/Android swipes, touch targets, long exercise names, activation, loading and Supabase persistence in preview. Legacy failing suites and concurrent profile sync are not resolved here.
- Cache name bumped to deliver updated shell assets. Existing account and history identifiers unchanged.
