# Engineering decision notes

The decisions below describe the proposed technical direction. Record actual versions, diffs and test results when the relevant phase lands.

## Runtime and dependency management

**Decision.** Use stable Next.js 16 and a compatible React 19 release, Node.js 24 LTS, one npm lockfile, and the newest TypeScript and ESLint releases that the chosen tooling supports together.

**Why.** The baseline framework is outside Next.js support. The site gains a supported runtime and deterministic dependency installation. Verify the package versions, peer ranges, and hosting runtime together. A new version in `package.json` alone provides little assurance about what installs. Compare the lockfile and resolved tree, and prove the result with a clean `npm ci`. [Next.js support policy](https://nextjs.org/support-policy) · [Node.js release schedule](https://nodejs.org/en/about/previous-releases) · [npm clean install](https://docs.npmjs.com/cli/commands/npm-ci/)

**Alternative.** Upgrade Next.js and keep Pages Router temporarily. This makes sense if the router and runtime changes are difficult to verify together. The portfolio has one real page, so do the route move in a small diff that can be reviewed independently from styling and content. [Next.js migration guide](https://nextjs.org/docs/app/guides/migrating/app-router-migration)

**Study question.** If the manifest names the intended version, how do you prove that a clean CI install will actually use it?

## Rendering and component boundaries

**Decision.** Keep the homepage eligible for static rendering with App Router. Put browser-specific behavior behind small client boundaries. Keep project records as typed data alongside their feature, with rendering and icons in the view. Use component state for interactions such as the mobile navigation.

**Why.** The text, project list, and links can be delivered before WebGL or navigation code starts. The old app-wide timer gated all content. Static project records have no state to synchronize. Use a component extraction when it clarifies ownership or reuse. [Next.js server and client components](https://nextjs.org/docs/app/getting-started/server-and-client-components) · [React's effect guidance](https://react.dev/learn/synchronizing-with-effects)

**Check.** Inspect the production route output and initial HTML. Confirm the homepage remains useful without client JavaScript and that interactive components still work after hydration.

**Study question.** Explain how a route can be statically rendered while still containing an interactive mobile menu and a browser-only canvas.

## Navigation and motion

**Decision.** Use native links for section destinations and a button for the mobile disclosure. Isolate scene setup and teardown. Provide a static fallback when WebGL or the model cannot load, and honor reduced motion.

**Why.** Browser-native links preserve anchor behavior. A button gives the control the expected keyboard semantics and exposes its expanded state. React effects synchronize the scene with the component lifetime, and Three.js exposes explicit disposal APIs for resources owned by the scene. [WAI disclosure navigation pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) · [React effect lifecycle](https://react.dev/reference/react/useEffect) · [Three.js disposal guide](https://threejs.org/manual/pages/how-to-dispose-of-objects.html)

**Check.** Try loading a direct section URL. Test Tab, Enter, and Escape with focus visible. Check normal motion, reduced motion, and the fallback path. Verify that setup and cleanup can repeat without leaving extra canvases or animation work behind.

**Study question.** What does the scene allocate that React cannot dispose for you when its component unmounts?

## Tailwind adoption

**Decision.** Use Tailwind utilities and shared tokens for layout, spacing, type, and responsive behavior. Migrate sections in small changes. Retain custom CSS for keyframes and other effects that are clearer as CSS. Keep Preflight disabled during the first pass.

**Why.** Tailwind is a project convention. The existing cascade and custom base styles are part of the current visual baseline, so enabling a new reset alongside the section migration would make regressions harder to attribute. The official setup supports omitting Preflight. [Tailwind with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) · [Tailwind Preflight](https://tailwindcss.com/docs/preflight) · [Tailwind theme variables](https://tailwindcss.com/docs/theme)

**Check.** Review before-and-after screenshots at 1280 × 720 and 390 × 844, plus widths around modified breakpoints. Record deliberate differences separately from regressions.

**Study question.** Why adopt Tailwind section by section, and what would make you reconsider disabling Preflight after the migration?
