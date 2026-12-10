# Frontend Mentor - Color palette generator solution

![Vue](https://img.shields.io/badge/Vue-%234FC08D.svg?style=for-the-badge&logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-%23FFD859.svg?style=for-the-badge&logo=pinia&logoColor=black)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [Color palette generator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/color-palette-generator). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Generate a new palette, lock colors they like, and keep the locked ones
- Pick a palette type: Random, Monochrome, Analogous, Complementary, or Triadic
- Undo and redo palettes, with buttons and keyboard shortcuts
- Copy a single hex code, or the whole palette as CSS variables, hex codes, or a link
- Keep the palette type and colors in the URL so a refresh or shared link restores them
- Switch between the Palette and Preview tabs, including a dark sample page
- Read every label and hex code clearly, whatever color sits behind it
- Use the whole app with a keyboard and get screen-reader announcements

### Screenshots

> Add your captures to a `screenshots/` folder to render these.

| Device           | Viewport | Screenshot                                                |
| ---------------- | -------- | --------------------------------------------------------- |
| Mobile           | 375px    | ![Mobile screenshot](./screenshots/mobile.png)            |
| Tablet           | 768px    | ![Tablet screenshot](./screenshots/tablet.png)            |
| Desktop          | 1440px   | ![Desktop screenshot](./screenshots/desktop.png)          |
| Mobile landscape | 667px    | ![Desktop screenshot](./screenshots/mobile-landscape.png) |

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties via Tailwind CSS 4 `@theme` and `@utility`
- Flexbox and CSS Grid
- Mobile-first workflow
- [Vue 3](https://vuejs.org/) - Composition API (`<script setup>`, `ref`, `computed`, `watch`, `nextTick`)
- [TypeScript](https://www.typescriptlang.org/) - type safety (`vue-tsc` in the build)
- [Vite 8](https://vite.dev/) - build tool
- [Tailwind CSS 4](https://tailwindcss.com/) - styling, dark mode, and typographic presets
- [Pinia](https://pinia.vuejs.org/) - palette, history, and toast state
- [VueUse](https://vueuse.org/) - `useMediaQuery`, `useUrlSearchParams`
- [tailwind-variants](https://tailwind-variants.org/) - component style variants
- [vite-svg-loader](https://github.com/jpkleemans/vite-svg-loader) - SVGs as Vue components (`?component`)
- [accessible-colors](https://www.npmjs.com/package/accessible-colors) - WCAG contrast checks
- [color-convert](https://www.npmjs.com/package/color-convert) - color space conversions

### What I learned

#### 1. The native Popover API plus CSS anchor positioning is enough

No dialog library was needed. `popovertarget`, `popovertargetaction="hide"`, and:

```css
[anchor-name:--menu-trigger]
[position-anchor:--menu-trigger]
bottom-[calc(anchor(top)+0.5rem)]
```

give a menu that sits above a footer trigger and dismisses on Escape without any positioning JavaScript.

#### 2. Screen readers need a popover focus choreography

Native light-dismiss only responds to **trusted** pointer events, so a screen reader (TalkBack) that synthesizes `ACTION_CLICK` cannot tap outside to close. The fix was the [APG menu-button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/): focus the selected option when the menu opens, so hiding the popover returns focus to the trigger with a real focus event.

```vue
<div popover aria-label="Palette type">
  <PaletteButton
    v-for="mode in PALETTE_MODES"
    :key="mode.id"
    :mode-id="mode.id"
    :selected="mode.id === selected"
    :autofocus="mode.id === selected"
  />
</div>
```

Naming the popover matters too: Chrome exposes `<div popover>` as an unnamed `group`, which is announced as "unlabelled" unless you give it an `aria-label`.

#### 3. One luminance function powers ink and the Preview jobs

WCAG relative luminance decides both which ink is readable on a swatch and which color gets which job on the sample page. Brightness picks page (lightest) and text (darkest); "colorfulness" is `max(R,G,B) − min(R,G,B)`, and the most colorful middle color becomes the buttons. When neither page nor text ink reaches 4.5:1, the fallback is pure black or white.

```ts
const lin = (c: number) =>
  c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
export const luminance = (hex: string) =>
  0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
```

#### 4. Tailwind 4's `@theme` replaced a config file

Colors, fonts, spacing, shadows, and web-only color functions live in CSS:

```css
@theme {
  --color-focus: var(--color-violet-600);
  --color-on-swatch-edge: alpha(from var(--color-neutral-900) / 14%);
}
```

Dark mode is a `prefers-color-scheme` block that reassigns the same custom properties, so components never branch on theme.

#### 5. Focus after a render needs `nextTick`

Focusing the menu trigger inside the popover `toggle` handler only works once Vue has flushed the state change:

```ts
const handleTypeToggle = async (e: ToggleEvent) => {
  isTypeMenuOpen.value = e.newState === "open";
  await nextTick();
  if (!isTypeMenuOpen.value) paletteButtonRef.value?.focus();
};
```

#### 6. Decorative SVGs must be hidden twice

Icon buttons pass their label through text, but screen readers still hit-test the raw `<svg>` inside and announce "image". Every decorative icon needs `aria-hidden="true"` at the SVG _and_ the illustration slots, not just on the parent button.

### Continued development

- **GitHub Pages deploy** — a `base` path in Vite plus a GitHub Actions workflow is the remaining step
- **Automated accessibility checks** — run `axe` in CI so ARIA and contrast regressions are caught without a manual TalkBack pass
- **Persist preferences** — store theme, palette type, and the last palette in `localStorage`
- **Richer Preview** — add a dashboard section (sidebar, stat cards, table) to test palettes in denser UI
- **Tint and shade scales** — expand each color to a 50–950 scale and export it as custom properties or a Tailwind `@theme` block

### Useful resources

- [Vue 3 docs: Composition API](https://vuejs.org/guide/extras/composition-api-faq.html) - Why `<script setup>` is the default.
- [Pinia](https://pinia.vuejs.org/) - Store setup and composition-style stores.
- [VueUse](https://vueuse.org/) - `useMediaQuery` and `useUrlSearchParams` removed a lot of boilerplate.
- [Tailwind CSS 4: `@theme`](https://tailwindcss.com/docs/theme) - Custom tokens without a config file.
- [MDN: Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API) - `popover`, `popovertarget`, and light dismiss.
- [MDN: CSS anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning) - `anchor-name` and `position-anchor`.
- [WAI-ARIA APG: Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) - Focus-in-on-open, focus-return-on-close.
- [W3C: Contrast ratio and relative luminance](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) - The math behind the ink choice.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility/introduction) - A structured starting point beyond this project.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (DeepSeek V4 Flash Free) as a paired mentor.

**How I used it:**

- **Concept coaching** — native popover vs. a dialog library, when Focus follows a `toggle` event, and how WCAG luminance maps to readable ink.
- **Debugging loops** — "TalkBack lands on the Generate button after picking a palette" → traced to a missing focus transfer and an unnamed popover `group`, fixed with the menu-button pattern.
- **Audits** — a full pass for bugs, accessibility, and file structure, including screen-reader focus restoration and decorative-icon labelling.
- **Verification** — each checkpoint re-ran the dev server and inspected the accessibility tree with the Chrome DevTools Protocol before moving on.

**What worked:**

- **Hypothesis, then reproduce.** Inspecting the AX tree and input focus after each action beat guessing at ARIA fixes.
- **One instruction → one checkpoint.** Every change was small enough to verify before the next.
- **Learner does the typing.** Hints first, code written by me — the code I wrote is the code I can explain.

**What didn't:**

- Chasing screen-reader behavior by guessing — TalkBack announces accessibility focus, not DOM focus, and only a real device pass settled it.
- Assuming native light-dismiss works everywhere — it needs trusted pointer events, which assistive tech can't always produce.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. TypeScript, a production build, the accessibility tree, and a real device are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)
