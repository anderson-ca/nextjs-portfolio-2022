# Portfolio migration journal

Start with the [baseline](01-baseline.md), then read [Phase 2](02-runtime-and-routing.md), [Phase 3](03-components-and-browser-behavior.md), and [Phase 4](04-tailwind-styling.md) in order. The [decision notes](decisions.md) outline the tradeoffs that informed the migration.

## Scope and checkpoints

| Phase | Scope | Evidence required |
| --- | --- | --- |
| 1. Baseline | Isolate the committed source, preserve the earlier edits, record the live site's behavior and establish the hosting facts we can verify. | Original and revamp repos checked against the same baseline commit. Browser observations recorded. Hosting unknowns identified. |
| 2. Runtime and route | Align Next.js, React and Node, use one npm lockfile, enable strict TypeScript, and migrate the homepage to App Router with the existing content and assets. | Clean `npm ci`, lint, type checking and production build. Inspect initial HTML for the homepage content. Browser check at both baseline sizes. |
| 3. Component boundaries and browser behavior | Clarify ownership for navigation, project data and the scene. Handle keyboard interaction, scene teardown and fallback, and reduced motion. | Check anchors, focus, Escape, repeated scene mount and unmount, asset failure and reduced motion. Record behavior changes alongside the relevant code. |
| 4. Styling | Define Tailwind tokens, then migrate the project grid, navigation, and remaining sections in reviewable changes. | Compare each section at both baseline sizes and around its breakpoints. Check focus states and horizontal overflow. Identify custom CSS retained for specific effects. |

Review each phase before starting the next. Compare the result with the baseline before making claims about improvements. Keep hosting and production deployment decisions outside the local migration review.

## Record to add for each change

- **Problem and evidence** — file, behavior or dependency that prompted the change.
- **Decision and alternatives** — what changed, why it fits this site, and what the alternatives would cost.
- **Verification** — commands, test conditions and observed results. Mark untested behavior explicitly.
- **Interview explanation** — one answer in your own words about why you chose the approach and how you checked it.

When studying a decision, try explaining the original problem and the rejected alternative before opening the notes. Use the code and verification record to check your answer.
