# Phase 4 — Tailwind styling

Implemented December 7, 2026 in the local `portfolio-revamp` checkout. The Phase 3 build is the visual reference for this pass.

## Build and design tokens

Tailwind CSS and its PostCSS plugin are pinned to 4.3.5. PostCSS is pinned to 8.5.34. The lockfile records the native Tailwind packages for Apple Silicon and Linux x64, among the other supported platforms. A clean install and build exercised the Apple Silicon package under Node 24. [Tailwind PostCSS setup](https://tailwindcss.com/docs/installation/using-postcss)

`src/styles/globals.css` defines the palette, typefaces, and existing 689 px and 993 px breakpoints with `@theme`. The theme and utility layers load without Preflight, so the existing site reset is still the baseline for browser defaults. The local reset lives in the base layer, where a Tailwind utility can override it. The utilities import scans `src` so the generated CSS follows classes in the actual application. [Tailwind theme variables](https://tailwindcss.com/docs/theme) · [Tailwind Preflight integration](https://tailwindcss.com/docs/preflight#disabling-preflight)

**Study prompt** — Explain why introducing a global reset could change spacing, heading defaults, and icon placement during a migration. Demonstrate how the base layer lets a utility override the fallback link color.

## Layout and interactive styles

The project list now declares one, two, and three columns with CSS Grid. The first comparison showed that percentage card padding was smaller after the switch because Grid resolved it against each card’s grid area. The list is now an inline-size container, and the cards use `cqi` to preserve their padding relative to the list. The two old overlapping media-query widths now follow the same rules as navigation and Contact. At 689 px the project list switches to two columns. At 992 px it retains its two-column tablet layout until the 993 px desktop breakpoint. [MDN container-relative units](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries#container_query_length_units)

The mobile rail styles read the disclosure’s data attribute and the active link’s `aria-current`. React still handles the disclosure and focus behavior from Phase 3. Project links have an explicit focus outline and show their existing labels on keyboard focus. The card hover movement now respects reduced motion. [Tailwind state variants](https://tailwindcss.com/docs/hover-focus-and-other-states)

Tailwind utilities also handle the Contact and About layouts, footer, dividers, and canvas sizing. The original section modules were removed. `src/styles/effects.css` keeps the shared clipped gradients and glitch keyframes, the initial fade, and the reduced-motion override for the parallax library’s inline transform. The decorative SVG paths stay in the divider components and use shared color tokens.

**Study prompt** — Explain which element determines a card’s padding before and after the Grid migration. Compare the maintainability of encoding the glitch effect as utility variants versus keeping the keyframes and pseudo-elements together.

## Verification

| Check | Observed result |
| --- | --- |
| Clean `npm ci`, lint, type checking, production build | Passed under Node 24 on Apple Silicon. The homepage still prerenders. |
| Phase 3 and Phase 4 Chromium comparison | Captured 390 × 844 and 1280 × 720 screenshots and compared layout metrics at both sizes. The hero, project grid, Contact, About, and footer retained their measured positions and sizes at those viewports. |
| Breakpoints | Checked 688, 689, 690, 991, 992, 993, and 994 px. Six project cards and their links remained present. No measured horizontal overflow at the tested widths. |
| Keyboard and scene regression | Verified keyboard focus outlines, the project link label on focus, mobile expansion and Escape, fragment navigation and history, offscreen pause and reduced motion, and fallback after a missing model or unavailable WebGL. |

Comparisons used headless Chromium, software WebGL, and deterministic fallback fonts. The manual visual pass can check the live web fonts, touch behavior, and rendering across browsers.
