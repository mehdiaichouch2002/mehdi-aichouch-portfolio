---
name: verify
description: Build, serve and visually verify this portfolio (responsiveness + form flows)
---

# Verifying the portfolio

CRA app, no router — single page with scroll sections (`#home`, `#about`, `#work`, `#skills`, `#experience`, `#contact`; the old `#portfolio` and `#home` still work and are rewritten on load), English at `/` and French at `/fr`. The production build is prerendered (`scripts/seo/prerender.js`) and hydrated, so all sections are in the HTML; they still fade in on scroll (`whileInView`), so scroll through the page before full-page screenshots or measuring them.

## Build & serve

```bash
CI=false npm run build          # CRA production build + prerender (fails if the SEO checks fail)
cd build && python3 -m http.server 5232 --bind 127.0.0.1 &
```

(`npx serve` also works but is slow to boot; check the port isn't already bound before assuming failure.)

## Unit tests

```bash
CI=true npx react-scripts test --watchAll=false
```

Gotchas already handled in the repo:
- `react-markdown`/`remark-gfm` are ESM-only → mocked via `jest.moduleNameMapper` in package.json → `src/__mocks__/`.
- `src/setupTests.js` mocks `matchMedia`, `IntersectionObserver`, `scrollIntoView`, loads motion features synchronously and skips animations (jsdom has no layout), and clears `localStorage` after each test (language choice persists there and leaks between tests otherwise).

## Responsiveness / visual checks

Drive with `puppeteer-core` + system Chrome (`/usr/bin/google-chrome`,
args `--no-sandbox --disable-gpu --hide-scrollbars`). Do NOT use bare
`google-chrome --headless --screenshot` — its window-size handling
renders a bogus layout at small widths.

Key checks:
- `document.documentElement.scrollWidth <= viewport` at 320/390/768/1024/1440. Note `html,body { overflow-x: clip }` masks overflow from scrollWidth — also scan `getBoundingClientRect()` of all elements for rects past the viewport edges. Expected false positives: the mobile menu parked off-screen at `translate-x-full` (`data-offscreen-ok`) and the decorative hero visual (`aria-hidden`), which deliberately bleeds past the right edge inside an `overflow-hidden` hero.
- Hydration: load `/` and `/fr/` (python's server needs the trailing slash; Vercel serves `/fr`) and check the console has no React errors (#418/#423/#425 mean the first render differs from the prerendered HTML), also with `prefers-reduced-motion: reduce`. Clicking FR must change the URL to `/fr`, the title and `<html lang>`; Back must return to English.
- Hero headline: the French headline is the longest — open `/fr/` and check the h1 wraps inside the text column at 320px and 390px without overflowing. The hero CTAs ("See my work", "Get in touch", "Download resume") should be above the fold at 1440×720 in both languages. The desktop nav appears at ≥1024px; below that it's the hamburger (French labels overflow at 768px otherwise).
- Contact form: fill `#contact-name`/`#contact-email`/`#contact-message`, submit, assert `[role="alert"]` messages. Form is `noValidate` — validation is custom and bilingual.
- Smooth scrolling is on (`scroll-behavior: smooth`), so jump with `window.scrollTo({top, behavior: "instant"})` before screenshots, or you'll capture mid-scroll.
- AI chat: click the launcher, `button[aria-label="Ask AI"]` (the label follows the language and the open state); window must fit a 320×600 viewport.
- Hero deck: four `.deck-card`s, the front one `[data-front]` with its phone; from 1280px the deck is beside the copy (no overlap with the headline), below it under the CTAs; nothing past the viewport. Autoplay brings the next store forward after ~5.5s and stops while the mouse is over the deck (`data-open` on `.deck`), after the pause button, and with `prefers-reduced-motion: reduce` (no `.deck-progress.is-on`). Hovering a live store link under the hero brings that store forward; clicking the front card opens its case study (`/work/<slug>`). Over project cards the native cursor stays visible and the "Case study" pill sits beside it.
- Premium motion (desktop 1440): `html` gets the `lenis` class a moment after load; a wheel scroll is smooth (scrollY still moving ~80ms after the wheel event); clicking a nav anchor lands the section at ~64px from the top (the nav height); the nav stays at `top: 0` while scrolling down, with the progress line at its top edge; with `nav[data-liquid]` set, hovering a section link dips the line under it (about 14px at the bounce, 13px at rest) and the section being read rests at 6px; hovering a project card shows the accent "Case study" pill; opening the case-study dialog adds `lenis-stopped` to `html`. On mobile emulation (isMobile + hasTouch) there must be no `lenis` class, no pill and no `data-liquid` (plain border), the nav stays visible, and the menu links slide in.
- Walkthrough (`#order`, between About and Work): its chunk only loads once the section is within one viewport, so scroll near it before checking hydration. With motion allowed and a screen at least 640px tall it pins (`.story-track` exists) and the stops change with the scroll (caption `[data-step][data-on]`, counter `1/4`…`4/4`, then "Order confirmed"); with `prefers-reduced-motion: reduce`, at 320×568, or when the page loads below it, it stays a static column of five panels.
- Case study: clicking a card's "Case study"/"Details" button opens a `role="dialog"`; Escape must remove it from the DOM, clear `body.overflow-hidden`, and return focus to the button.
- Lighthouse mobile: `npx lighthouse <url> --form-factor=mobile --chrome-flags="--headless=new"`. Total Blocking Time varies between runs by ±100ms, so run it 2–3 times.
