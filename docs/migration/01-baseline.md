# Phase 1. Baseline and recovery

Recorded December 7, 2026.

## Repository baseline

- The baseline is commit `2eaa8f1680105b4887370b6616f58275c70db56f` (`fix mobile nav icons`). The original local `main` and its local `origin/main` reference both pointed to it. GitHub reports `main` as the default branch.
- The separate `nextjs-portfolio-revamp` folder starts from that committed source on local branch `portfolio-revamp`. The clone's `origin` points to the original local repository.
- The original portfolio folder retains its uncommitted prototype. A backup of the earlier patch is stored locally in the revamp clone at `.git/migration-backups/early-prototype.patch`, outside the tracked files. Git accepted the forward patch check against the clean baseline and the reverse patch check against the original folder. No patch was applied in this phase.
- The baseline uses Next.js 12.1.6, React 18.1.0, the Pages Router and JSX. It has both npm and Yarn lockfiles. No application files or dependencies changed in Phase 1.

## Live comparison

Source is [cardoso.im](https://www.cardoso.im/), observed in the in-app browser. The browser run provides a visual and behavioral reference. The source commit of the deployment remains unverified.

| Check | Observed baseline |
| --- | --- |
| Desktop, 1280 × 720 | Dark hero and rotating 3D scene visible. One canvas and six project headings. Both document and scroll widths were 1267 px after the vertical scrollbar. |
| Mobile, 390 × 844 | After a reload, the hero measured 390 px wide, the canvas measured 386 px, and the document scroll width was 390 px. The screenshot showed the side rail but did not establish that the model had visibly finished loading. |
| Sections and navigation | The document exposes `hero`, `projects`, `contact`, and `about` IDs. The navigation uses anchors with no `href` for the section controls. No button with `aria-expanded` was present at the mobile viewport. |
| Content to compare | Six existing projects, the 3D hero, contact link, About section, résumé link, and social links. Use the same content and assets for the foundation comparison. |

The desktop and mobile checks are single observations. They establish neither a performance benchmark nor accessibility conformance. The committed startup timer can delay mounting the page by up to about four seconds. Measure loading under the same browser and throttling conditions before comparing performance.

## Earlier prototype

The earlier local prototype is available for reference when reviewing individual changes. It used Next.js 16.5.0, React 19.3.1, React DOM 19.3.1, TypeScript 6.0.3, Tailwind 4, ESLint 9 and Node 24. It moved the homepage to App Router and removed the startup timer and static project context. It introduced semantic links, scene lifecycle cleanup, and a partial Tailwind conversion. Prior lint, type checking, build, and browser checks were run on an isolated copy of that prototype. Phase 1 did not rerun those checks.

## Hosting and release status

The live page returned HTTP 200 and Vercel response headers. The committed repository has no Vercel configuration file or GitHub Actions workflow. GitHub's default branch does not establish Vercel's production branch. Before any release, verify the linked Vercel project, production branch, deployed commit, Node version, and build settings from the hosting project. No hosting changes were made.

## Prototype troubleshooting

A local `npm ci` run under Node 18 skipped Tailwind Oxide's optional Apple Silicon binary, `@tailwindcss/oxide-darwin-arm64`. The lockfile contained the correct entry, but the package was absent from `node_modules`. Switching to Node 24 left the earlier installation in place. Restoring the matching binary made a fresh Node 24 process load Tailwind. The running Next.js server still reported the original error on port 3000 at the time of the check.

Carry this into Phase 2 verification. Check the Node version **before** running a clean install, then verify the build on the target architecture with a fresh process. Inspect the first dependency error before treating the CSS file shown in the Next.js overlay as the cause.

## Prototype visual review

The local homepage returned HTTP 200 and the model request returned HTTP 200, 1601988 bytes. In a fresh desktop browser tab, one canvas rendered and the console reported a Largest Contentful Paint warning for the doghouse logo. The persisted Next.js development log retained the earlier Tailwind native-binding errors. A successful development request is a smoke check. Collect a production Performance trace or Lighthouse run for a performance comparison.

At 1280 × 720, the contact portrait (anderface.svg) measured 512 × 504 CSS px live and 100 × 100 CSS px in the prototype. The old Next Image wrapper scaled the image. The prototype sets numeric dimensions and supplies no fluid image sizing. Preserve the live proportions and responsive behavior when migrating Contact.

Hit-testing the middle of the hero returned the canvas in the prototype and the overlaid heroText div on the live site. Both implementations initialize OrbitControls. Removing the overlay exposed the prototype canvas to pointer input. For the approved scene pass, verify the intended decorative behavior directly, including normal wheel and touch scrolling over the hero.

## Prototype portrait and camera fixes

December 7, 2026. Applied to the local prototype in the original portfolio folder. The revamp branch still serves as the separate clean baseline.

- **Contact portrait.** Use Next Image's fill layout inside the existing positioned wrapper and preserve the SVG proportions with object-contain. The layout already sets the wrapper's responsive dimensions. An image sized only from its intrinsic ratio made it too tall in the tablet column, so the wrapper now owns both bounds. [Next.js Image sizing](https://nextjs.org/docs/app/api-reference/components/image#fill)
- **Decorative camera.** Remove OrbitControls and aim the fixed camera at the origin directly. Mark the canvas wrapper as non-interactive so gestures can reach the document. The model's animation loop and reduced-motion handling still control its motion. [Three.js OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)
- **Verification.** At 1280 × 720 the portrait rendered at 507 × 504 CSS px, compared with 512 × 504 on production. At 820 × 900 it matched production at 820 × 370, and at 390 px the existing mobile rule hid it. The canvas received no pointer hits, and a wheel gesture over the hero scrolled the page. Lint, type checking, and the production build passed on a fresh copy of the prototype.
