# Phase 2. Runtime, TypeScript, and routing

Implemented December 7, 2026 on the local `portfolio-revamp` branch. Base commit `2eaa8f1680105b4887370b6616f58275c70db56f`. See [Phase 1](01-baseline.md) for the live reference and [decision notes](decisions.md) for the broader design.

## Decisions

| Problem | Decision and rationale |
| --- | --- |
| Next.js 12 is outside upstream support. The app still used React 18 and had no consistent local Node version. | Use Next.js 16.5.1, React and React DOM 19.3.1, and Node 24 LTS. The verified Node version was 24.23.0 with npm 11.21.3. The Node major is recorded in `.nvmrc` and in the manifest's engines constraint. [Next.js support policy](https://nextjs.org/support-policy) · [Node releases](https://nodejs.org/en/about/previous-releases) |
| The old npm and Yarn lockfiles could produce different dependency graphs. The old npm lockfile also retained references to the React 18 tree during the upgrade. | Keep npm and generate one lockfile from the new manifest, then exercise it using a separate clean install. Remove the unused dependency tree that supported the old startup spinner, animated scrolling, and tooltips. The prototype's accidental dependency named `24` was never added here. [npm clean install](https://docs.npmjs.com/cli/v11/commands/npm-ci/) |
| Untyped data and props crossed the UI and Three.js boundaries. The old lint script used `next lint`. | Use strict TypeScript and flat ESLint configuration. TypeScript 6.0.3 fits `eslint-config-next`'s declared range. ESLint 9.39.5 satisfies the React, import, and accessibility plugins' declared peer ranges. ESLint 9 is end of life. This is a compatibility exception until those dependencies can move to a supported lint stack. [Next.js ESLint guide](https://nextjs.org/docs/app/api-reference/config/eslint) · [ESLint version support](https://eslint.org/version-support/) |
| The original app-wide timer kept all homepage content behind a client-side loading screen. Projects and About also constructed browser observers during render. | The new homepage and layout use App Router and can prerender. Projects and About render as ordinary content, and static project records are imported directly. Browser boundaries are local to the navigation, contact parallax, and 3D scene. The old project and About scroll-reveal effects are deferred until they can be added as a client enhancement. [Next.js migration guide](https://nextjs.org/docs/app/guides/migrating/app-router-migration) · [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) |
| The project has one real page and an existing placeholder API that accepted more than GET. | Migrate the homepage while retaining the typed Pages API route at `/api/hello`. Keeping this endpoint during the route migration avoids narrowing its supported methods without evidence that it is safe to remove. |
| The prototype review found a shrunken contact portrait and a decorative canvas intercepting scroll. | Carry over both verified fixes using the existing CSS Modules. Keep the content, artwork, and current styling model for this phase. Phase 4 covers Tailwind adoption. |

## Verification

- With Node 24.23.0 and npm 11.21.3, a fresh `npm ci --include=optional` succeeded. npm reported zero known vulnerabilities in the resolved tree at install time. The Apple Silicon Next.js compiler was installed from the lockfile.
- `npm run lint`, `npm run typecheck`, and `npm run build` passed. Next.js classified `/` as prerendered static content.
- A raw HTTP request to the production build returned all six project titles, the About heading, section anchors, and the contact link in initial HTML outside script and style elements. `GET` and `POST` on `/api/hello` both returned the expected JSON. The model asset returned HTTP 200.
- Browser preview at 1280 × 720 showed one decorative canvas, six project cards, and a responsive contact portrait. The cards fit within the available page width. At 390 × 844, document width and scroll width were both 390 px. Opening the mobile menu via Enter and activating Projects closed the menu and set the URL to `#projects`. The smoke session logged no browser errors.
- There was no deployment and no production performance measurement. Phase 3 is the checkpoint for deeper focus, reduced-motion, scene fallback, and lifecycle tests.

## Explain it in an interview

A framework upgrade moved the app onto a supported release. The route migration addressed a separate problem: the old startup timer blocked all content. I made the homepage prerenderable and kept browser work at the components that need it. I verified the change by inspecting the raw response before JavaScript ran, then checked that navigation and the canvas still worked in a production browser build.

Practice explaining why a Client Component can appear in prerendered HTML, and why a green build alone would miss both the missing initial content and the intrusive canvas input.
