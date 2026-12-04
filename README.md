# ui-primitives

**Accessible, zero-dependency UI components built on Semantic HTML, Modern Vanilla CSS, and minimal progressive-enhancement JavaScript.**

[Live Demo](https://trudymessingham.co.uk/portfolio/ui-concept-lab/ui-primitives/)

`ui-primitives` is a lightweight component suite exploring how far modern web standards can replace heavy UI frameworks and positioning libraries. By leaning on native Top-Layer APIs, CSS Anchor Positioning, Cascade Layers, and WAI-ARIA authoring practices, half of the library runs with **zero JavaScript**, while interactive composite widgets require under 100 lines of modular ES code each.

---

## Component Suite

### Tier 1 - Zero-JavaScript Primitives

Declarative HTML and Modern CSS patterns requiring **0 bytes of JavaScript**:

| Component                     | Native APIs & CSS Features                                                               | Accessibility & Behaviour                                                                                                         |
| :---------------------------- | :--------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| **Modal Dialog**              | `<dialog>`, `commandfor` / `command`, `closedby="any"`, `@starting-style`                | Native focus trapping, `Escape` dismissal, backdrop blur, and automatic focus restoration on close.                               |
| **Popover Action Menu**       | `popover="auto"`, `popovertarget`, `position-area`, `position-try-fallbacks`             | Top-Layer promotion (immune to `z-index` clipping), light-dismiss, and automatic viewport collision flipping.                     |
| **Exclusive Accordion**       | `<details name="...">`, `<summary>`, `interpolate-size: allow-keywords`                  | Native mutual exclusion across sibling disclosures with smooth intrinsic height transitions (`0` to `auto`).                      |
| **Rich Custom Select**        | `<select>`, `<selectedcontent>`, `appearance: base-select`, `::picker(select)`           | Full native form participation, type-ahead search, and mobile OS pickers with rich HTML option layouts.                           |
| **Carousel & Scroll Gallery** | `scroll-snap-type`, `::scroll-button()`, `::scroll-marker`, `animation-timeline: view()` | Native prev/next buttons, active pagination dots, container-responsive cards, and 60fps scroll-driven slide transitions.          |
| **Smart Form Controls Suite** | `field-sizing: content`, `:user-invalid`, `:has()`, `role="switch"`                      | Auto-growing textareas, polite post-interaction validation errors, automatic required markers, and RTL-ready accessible switches. |

### Tier 2 - Progressive-Enhancement Widgets

Semantic HTML paired with modular, tree-shakeable Vanilla JavaScript (~40-90 lines per module):

| Component                    | Native APIs & CSS Features                                              | Accessibility & Behaviour                                                                                                  |
| :--------------------------- | :---------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- |
| **Accessible Tabs**          | `role="tablist"`, `aria-selected`, `anchor-scope`, `anchor()`           | WAI-ARIA roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` navigation, and a zero-math gliding indicator.           |
| **Toast Notification Stack** | `popover="manual"`, `role="status"`, `aria-live="polite"`, `<template>` | Renders above open `<dialog>` modals in the Top Layer, announces updates politely, and pauses timers on hover/focus.       |
| **Filterable Combobox**      | `role="combobox"`, `aria-activedescendant`, `anchor-size(width)`        | Retains DOM focus inside `<input>` during `ArrowUp`/`ArrowDown` traversal while announcing live match counts.              |
| **Responsive Data Table**    | `@container`, `tr:has(:checked)`, `aria-sort`, `Intl.Collator`          | Zero-class row selection highlights, container-driven column density, tri-state bulk checkboxes, and locale-aware sorting. |

---

## Architectural Decisions

### 1. Explicit Specificity Control with `@layer`

All library styles are governed by an explicit cascade declaration in `src/index.css`:

```css
@layer reset, tokens, base, components, utilities;
```

- **Zero `!important` overrides:** Utility classes (`.visually-hidden`) reliably override complex component selectors without specificity escalation.
- **Consumer-friendly:** Because unlayered styles always take precedence over layered styles, any downstream stylesheet can customise component rules effortlessly.

### 2. Perceptual Tokens with OKLCH & `light-dark()`

Design tokens (`src/styles/tokens.css`) are split into **primitive** and **semantic** tiers using the **OKLCH** colour space for uniform perceived lightness across hues. Theme switching is handled via CSS `light-dark()`, eliminating duplicate `@media (prefers-color-scheme: dark)` blocks while supporting manual `System / Light / Dark` overrides via `color-scheme`.

### 3. Progressive Enhancement Over Polyfills

Cutting-edge features-such as `appearance: base-select`, `interpolate-size`, and CSS Anchor Positioning-are encapsulated inside `@supports` feature queries. In browsers without support, components degrade cleanly to standard native controls or fixed fallback positioning without broken layouts or console errors.

### 4. Strict Library / Docs Separation

Core library assets live exclusively inside `src/` and have zero awareness of the documentation showcase (`index.html` and `docs/`). Consumers can copy `src/` directly into any project with no bundler configuration required.

---

## Folder Structure

```text
ui-primitives/
├── index.html                  # Interactive showcase & documentation
├── README.md
├── src/
│   ├── index.css               # Master stylesheet (@layer orchestration)
│   ├── index.js                # Modular ES entry point
│   ├── styles/
│   │   ├── reset.css           # Minimal modern CSS reset
│   │   ├── tokens.css          # Primitive & semantic design tokens (OKLCH)
│   │   ├── base.css            # Base typography, :focus-visible, reduced-motion
│   │   └── utilities.css       # .visually-hidden & base button primitives
│   └── components/
│       ├── accordion/          # accordion.css
│       ├── carousel/           # carousel.css
│       ├── combobox/           # combobox.css, combobox.js
│       ├── dialog/             # dialog.css
│       ├── forms/              # forms.css
│       ├── popover/            # popover.css
│       ├── select/             # select.css
│       ├── table/              # table.css, table.js
│       ├── tabs/               # tabs.css, tabs.js
│       └── toast/              # toast.css, toast.js
└── docs/
    ├── docs.css                # Showcase layout styles
    └── docs.js                 # Theme switcher & demo triggers
```

---

## Quick Start

Because the library uses native ES modules (`<script type="module">`) and CSS `@import`, serve the repository over HTTP locally:

```bash
# Clone the repository
git clone https://github.com/<your-username>/ui-primitives.git
cd ui-primitives

# Start any zero-config static server
npx serve .
```

### Using in Your Own Project

Import the master stylesheet and initialise only the interactive modules you need:

```html
<link rel="stylesheet" href="./src/index.css" />

<script type="module">
  import { initTabs, createToaster } from "./src/index.js";

  initTabs();
  const toaster = createToaster();
  toaster.notify({
    title: "Ready",
    message: "Components initialised.",
    variant: "success",
  });
</script>
```

---

## Browser Support & Graceful Degradation

| Feature                                                  | Baseline Support          | Fallback Strategy                                                                                                                               |
| :------------------------------------------------------- | :------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| **`<dialog>` & Popover API**                             | Baseline Widely Available | Native browser support across Chrome, Edge, Firefox, and Safari.                                                                                |
| **CSS Cascade Layers & `light-dark()`**                  | Baseline Widely Available | Native browser support across all modern engines.                                                                                               |
| **CSS Anchor Positioning**                               | Chromium 125+, Safari 26+ | Wrapped in `@supports`; falls back to fixed positioning or per-tab underline indicators.                                                        |
| **`interpolate-size: allow-keywords`**                   | Chromium 129+             | Wrapped in `@supports`; `<details>` opens/closes immediately without height transition.                                                         |
| **`appearance: base-select`**                            | Chromium 135+             | Wrapped in `@supports`; renders standard accessible OS `<select>` dropdown.                                                                     |
| **CSS Carousel (`::scroll-button` / `::scroll-marker`)** | Chromium 135+             | Wrapped in `@supports selector(...)`; degrades to a keyboard-focusable (`tabindex="0"`) smooth scroll-snap gallery with visible thin scrollbar. |
| **Scroll-Driven Animations (`view()`)**                  | Chromium 115+, Safari 26+ | Wrapped in `@supports` & `prefers-reduced-motion: no-preference`; cards remain crisp at full opacity without animation.                         |
| **`field-sizing: content`**                              | Chromium 123+             | Wrapped in `@supports`; falls back to a standard `resize: vertical` textarea with sensible `min-block-size`.                                    |
| **`:user-invalid` & `:has()`**                           | Baseline Widely Available | Native browser support across Chrome, Edge, Firefox, and Safari.                                                                                |

---

## Accessibility & Testing Checklist

Every component is built against the **WAI-ARIA Authoring Practices Guide (APG)** and verified using the following checks:

- [x] **Keyboard-Only Navigation:** Full operation via `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, `Arrow` keys, `Home`, and `End` with zero keyboard traps.
- [x] **Focus Visibility & Management:** High-contrast `:focus-visible` outlines across all interactive controls, programmatic focus return on modal dismissal, and `aria-activedescendant` virtual focus in comboboxes.
- [x] **Screen Reader Announcements:** Verified semantic roles, labels, and live regions (`role="status"`, `aria-live="polite"`, `aria-sort`) using **VoiceOver (macOS)** and **NVDA (Windows)**.
- [x] **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` rule neutralises transitions and animations for motion-sensitive users.
- [x] **Automated Audits:** 100/100 Accessibility and Best Practices scores via Chrome Lighthouse and WAVE.

---

## License

MIT
