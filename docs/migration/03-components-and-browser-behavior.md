# Phase 3 — Component boundaries and browser behavior

Verified on December 7, 2026, against the Phase 2 source in a local checkout.

## Navigation and focus

Phase 2 stored the last clicked section in React. Loading a deep link or navigating browser history could leave that state out of sync with the URL. It also closed the mobile navigation on Escape without returning focus to the control.

The nav now reads the browser hash with `useSyncExternalStore` and marks the matching link with `aria-current="location"`. This indicates the current fragment. Scrolling through sections by hand leaves the fragment alone. React owns the open state of the mobile rail. A native button expands the labels while the icon links remain available. Native fragment links handle scrolling and history, and focusable section targets receive focus without adding extra stops to the Tab order. Escape closes the rail and returns focus to its toggle. The rail also closes when focus leaves the nav so it no longer covers the newly focused content. A visible outline identifies keyboard focus. [React browser API subscriptions](https://react.dev/reference/react/useSyncExternalStore#subscribing-to-a-browser-api) · [W3C disclosure navigation keyboard guidance](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/#kbd_label)

**Study prompt** — Explain what the URL owns, what React owns, and why a fragment target uses `tabIndex={-1}`. Follow a keyboard activation from the toggle through the section link to the destination.

## Project data

`src/data/project-data.ts` stored references to React icon components. It now contains typed technology names and plain project data. The server-rendered `Projects` component owns the mapping from technology to icon and supplies accessible names for the icons. TypeScript checks that the mapping covers every supported technology. This lets a future project detail page or another renderer use the same records without importing the card’s icon library.

**Study prompt** — Explain why a second renderer can use these records directly and what the compiler reports when you add a new technology without mapping its icon.

## 3D scene, fallback, and motion

The scene’s render loop previously ran while the model was loading and after the visitor scrolled past the hero. A load error left an empty canvas. The React component now owns the fallback and its display state. It uses the existing doghouse artwork during loading and if the model or WebGL is unavailable. The browser-only Three.js module owns the renderer, observers, and model resources. It releases them on unmount or failure and disposes any model that finishes loading after teardown. The loader can still finish its in-flight request. A lost graphics context falls back to the illustration for that visit. [Three.js resource disposal](https://threejs.org/manual/pages/how-to-dispose-of-objects.html)

The scene draws a still frame once the model loads and redraws on resize. Continuous rotation requires a loaded model, an intersecting hero, a visible document, and permission for ordinary motion. `IntersectionObserver` tracks the hero and the Page Visibility API tracks the tab. Rotation uses elapsed frame time so high-refresh displays do not speed it up. The same motion preference also turns off contact parallax and the navigation and contact effects changed in this phase. [MDN Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [MDN Page Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) · [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)

**Study prompt** — Trace what happens when the component unmounts during a model request. Explain why the code stops the renderer’s animation loop and separately disposes geometries, materials, and textures.

## Verification

| Check | Observed result |
| --- | --- |
| `npm run lint`, `npm run typecheck`, `npm run build` | All passed on Node 24. The homepage still prerenders and the existing Pages API route still builds. |
| Chromium production preview at 1280 × 720 and 390 × 844 | Six project cards, one ready canvas, and no measured horizontal overflow at either viewport. Technology icons had accessible names. |
| Keyboard navigation and URL history | Tab and Enter reached the intended sections. Escape returned focus to the mobile toggle. Tabbing out of the nav closed it and kept focus on the next link. A direct About link and Back and Forward updated the current-link indicator. |
| Scene visibility and reduced motion | Instrumented WebGL draw calls stopped offscreen and while reduced motion was enabled, then resumed. Changing the preference while the page was open disabled the contact portrait transform. A simulated document visibility change paused and resumed drawing. |
| Failure and cleanup | A delayed model request showed the loading illustration. A model request returning 404, unavailable WebGL, and simulated context loss each showed the fallback. An isolated development probe repeated three scene unmount and remount cycles. Draw calls stopped after unmount, and each remount created one canvas. |

The browser checks used headless Chromium with software WebGL. Hardware-specific rendering and screen-reader output still need manual verification before release.
