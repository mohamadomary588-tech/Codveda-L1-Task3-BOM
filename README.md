# Counter App — Level 1 (Task 3: Basic DOM Manipulation)

A minimalistic counter application built with vanilla HTML, CSS, and JavaScript for the Codveda Technologies Front-End Development Internship (Level 1, Task 3).

## Objectives & Features

- Dynamically updates the DOM with zero external libraries or frameworks.
- Wires click event listeners for **Increment**, **Decrement**, and **Reset** controls.
- Strictly prevents the counter from going below `0` in both JavaScript state and UI control states.
- Uses a restrained, responsive dark editorial design with keyboard and screen-reader support.

## Key Technical Decisions

- **Single source of truth (`js/counter.js`):** Keeps `count` in JavaScript state (`MIN_COUNT = 0`) and pushes every update through one centralized `render()` function instead of parsing the displayed number back from the DOM.
- **Defense-in-depth lower bound:** Disables **Decrement** and **Reset** when `count === 0` while still enforcing `if (count <= MIN_COUNT) return;` inside `decrement()`, so the count cannot go negative even if the `disabled` attribute is removed in DevTools.
- **Fail-fast initialization guard:** Checks that all required DOM elements exist at startup and throws an explicit error if an expected `id` is missing rather than failing silently on click.
- **Deferred classic script (`<script src="./js/counter.js" defer>`):** Executes after HTML parsing completes while working both over Live Server and when opening `index.html` directly via `file://`.
- **Safe DOM updates & accessibility:** Updates the readout with `textContent` (never `innerHTML`), uses `<output aria-live="polite" aria-atomic="true">` for screen-reader announcements, keeps explicit `type="button"` controls inside a `role="group"`, and supports `:focus-visible` and `prefers-reduced-motion`.
- **Layout stability & minimal styling (`style/style.css`):** Uses CSS Logical Properties (`inline-size`, `min-block-size`, `padding-inline`, `border-block`), Flexbox, a `ui-monospace` readout with `user-select: none` on controls to prevent jitter or accidental text selection during rapid clicking, and `opacity: 0` + `visibility: hidden` on `#count-hint` so the layout never shifts when leaving `0`.

## Running Locally

No build step or package installation is required:

1. Open `Basic DOM Manipulation/` in VS Code and click **Go Live** (Live Server) on `index.html`, **or**
2. Open `index.html` directly in any modern browser.

## Development & Verification Status

- [x] Semantic HTML structure (`index.html`)
- [x] Dark minimal responsive styling (`style/style.css`)
- [x] Counter state, lower-bound guard, and DOM rendering (`js/counter.js`)
- [ ] Manual browser check (Increment, Decrement back to `0`, Reset, DevTools `disabled`-removal tamper test, and keyboard navigation)
- [ ] Responsive pass across mobile (`320px`), tablet (`768px`), and desktop (`1280px+`) viewports
- [ ] Final review and merge `dev` into `main`
