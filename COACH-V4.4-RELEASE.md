# Urzaa.fit 5.14.4 — final v4 visual refinement

Apply to 5.14.3. No schema, dependencies, credentials or training algorithm changes.

- Diet: calorie target (including Eat-Back where enabled), progress ring and compact macro/food cards.
- Water: smaller hydration ring, larger quick-add controls, compact history.
- Workout player: larger tappable exercise media, collapsible previous performance, compact set controls and rest timer. Existing playback and logging actions retained.
- Dashboard: range controls first, swipeable analytics cards, individual peak-weight comparison bars rather than a line joining unrelated lifts. Domain swipe ignores the analytics deck.
- Intelligence: in-memory unfinished onboarding resumes for the same account when reopened, clears at sign-out/account change, contextual shortcuts and shorter wording. Not a durable chatbot transcript; reload loses unfinished conversation. Existing active-programme editing remains unchanged.
- Shared existing theme tokens, reduced motion for selected UI animations, focus indicators and compact card styling.

Validation: run `for f in tests/coach*check.js; do node "$f" || exit 1; done`. Tests use simulated state, not real browsers. Preview-test Safari/Chrome at 320–430px, horizontal gestures, login and account changes, media playback, set editing, rest notifications, Diet Eat-Back, hydration, and sync. Known legacy test failures and concurrent profile sync limitations are not resolved by this UI release.
