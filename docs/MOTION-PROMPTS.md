# Motion and 3D prompts: the next version of mehdiaichouch.com

Written 22 December 2026, after the repositioning (Shopify & Magento), the hero deck, receipts, case studies, skills as evidence, the changelog timeline, ⌘K and the quiet footer shipped. This set goes one level up: motion that *explains his work*, 3D made of *his real stores*, and a performance gate so none of it slows the site.

How to use it: open a new Claude Code session in this repo, paste **section 0 once**, then paste one prompt at a time, in order. Prompt 1 builds the performance gate the others must pass, so run it first.

## The idea behind every prompt

He builds the path from a database row to a paid order. The page already says it ("From the database to the checkout."). The next version should *show* it, with his real stores as the material:
- **No abstract 3D.** No glass slabs, blobs, particles or shader noise. 3D is only allowed when its surfaces are his work (screenshots, templates, code, data).
- **Motion that carries information.** Each animation answers a question a recruiter or client has ("what did he build?", "where is it used?", "how deep does he go?"). If it answers nothing, it goes.
- **One signature, not ten effects.** The scroll story in prompt 2 is the moment people remember; everything else supports it quietly.

## References, and the one thing to take from each

| Site | Take this, not the look |
|---|---|
| [stripe.com](https://stripe.com) | Product diagrams that animate the real flow of money, typeset like documentation |
| [linear.app](https://linear.app) | Real UI as hero art; motion that is fast, short and never decorative |
| [rauno.me](https://rauno.me), [emilkowal.ski](https://emilkowal.ski) | Micro-interactions at the 100–200 ms scale, origin-aware, interruptible |
| [apple.com](https://www.apple.com) product pages | Pinned scroll stories where each scroll step reveals one fact |
| [lusion.co](https://lusion.co), [bruno-simon.com](https://bruno-simon.com) | 3D that *is* the portfolio, loaded only when it can run well |
| [github.com/home](https://github.com/home) | A git graph as a storytelling device |
| [vercel.com](https://vercel.com) | Request paths drawn as lines between real infrastructure |

---

## 0. House rules (paste once at the start of the session)

```
You are working on my portfolio. Read CLAUDE.md fully before anything else; it is the source of truth for architecture, rules and what was tried and dropped.

Non-negotiable rules for every task in this session:
- Content: facts only from the resume PDFs, CLAUDE.md and the existing translations. Never invent numbers, clients or results. Every user-facing string in both en and fr (src/i18n/translations.js). Never name the unlaunched surfaces client in Meknès.
- Visual: tokens only (--bg, --surface, --surface-2, --text, --muted, --border, --accent #4CC9FF, --live), Geist 400/600 and Geist Mono 400, no new fonts, no logo mark, no abstract 3D (slabs, blobs, particles, noise). 3D surfaces must be his real work.
- Motion: m.* from motion/react (LazyMotion strict), the 150/400/800 ms tokens and --ease from src/lib/motion.js, transform and opacity only (never animate width, height, top, left, filter, box-shadow or clip-path per frame). Scroll-linked work reads in frame.read and writes in frame.render, or uses CSS scroll-driven animations (animation-timeline) behind @supports with a Motion fallback. Never write per-frame CSS custom properties on an element with a large subtree. The hero deck autoplay stays the only looping animation.
- Reduced motion: every effect has a designed static state (not just "off"), via MotionConfig reducedMotion="user" and the CSS reduced-motion block.
- Rendering: the first render is identical in Node and the browser (no window, matchMedia, localStorage, Date or Math.random during render). Prerendered HTML contains the final state of every text and number.
- Weight: no new dependency in the main bundle. New code below the fold or on demand is a lazy chunk. WebGL only in a lazy chunk behind capability gates. Images: WebP/AVIF, sized, lazy below the fold.
- Performance gate (from prompt 1): `npm run perf:motion` must pass, and Lighthouse mobile performance must stay >= 95 (median of 3), CLS < 0.02, TBT within +50 ms of the baseline.
- Process: after each task, run the unit tests, the verify skill (hydration EN/FR with and without reduced motion; overflow at 320/390/768/1024/1440; screenshots of the new work at desktop and phone, which you look at yourself and fix before shipping), update CLAUDE.md, then commit on the working branch, push, merge into main and check the live site. Don't ask me to choose; pick the better option, say why in the report.
```

---

## 1. The performance gate: measure motion before adding any

```
Goal: a repeatable measurement of animation smoothness and loading cost, so every later prompt can prove it didn't make the site slower.

1. Create scripts/perf/motion-budget.js (puppeteer-core with system Chrome, like the verify skill) and an npm script "perf:motion". It serves build/, then for desktop 1440x900 and a phone profile (390x844, 4x CPU throttle):
   - scrolls the whole page with wheel events, hovers each Work card and three Skills tools, opens and scrolls one case study, opens ⌘K;
   - records frame times (requestAnimationFrame deltas) and Long Animation Frames (PerformanceObserver type "long-animation-frame") per interaction;
   - records style-recalc and layout time from a DevTools trace (Tracing.start) per interaction;
   - fails if any interaction has p95 frame time > 17 ms on desktop or > 34 ms on the throttled phone, any LoAF > 100 ms, or the main JS bundle grows by more than 3 kB gzip against a stored baseline (scripts/perf/baseline.json).
2. Run it now to write the baseline. Record the current Lighthouse mobile numbers (median of 3) in the same file.
3. Fix what it finds today, in this order: anything that animates non-composited properties, scroll handlers outside Motion's frame loop, images decoded on the main thread during scroll (add decoding="async"), and layers that never stop being promoted (will-change left on after the effect).
4. Where a scroll-linked effect is a pure function of scroll position (the scroll progress line, the Experience progress line), move it to CSS scroll-driven animations (animation-timeline: scroll() / view()) inside @supports (animation-timeline: view()), keeping the Motion version as the fallback. These run off the main thread in Chromium and Safari.

Report: a before/after table per interaction (p95 frame, LoAF count, style ms), and what you changed.
```

## 2. The signature: "One order, from the database to the checkout"

```
Goal: make the headline literal. One pinned scroll story, placed between the hero and Work, follows a single real order through every layer he builds. This is the moment people remember and share; it replaces nothing that exists, and it must be honest about what he did at each layer.

Story (4 stops, scroll-driven, pinned with position: sticky inside a tall section, about 300vh on desktop, 220vh on phones):
1. Storefront. A real product card cropped from a live store he worked on (luneahome.ma or anita.com; capture it with scripts/covers/capture.js), the cursor-free "Add to cart" state, then the cart line appears. Caption: what he builds at this layer (React and Liquid storefronts, Hyvä, the 95+ PageSpeed from the resume).
2. Template and theme. The same card's markup, typeset in Geist Mono as a short, real-looking Liquid / phtml excerpt (written by you, generic, no client code), with the line that renders the price highlighted in the accent. Caption: themes, sections and blocks, multilingual and RTL.
3. Application and APIs. The order as a request: method, path and a short JSON body, then the response; side notes for the integrations from the resume (REST API layer, Entra ID SSO, Adyen / Apple Pay), each as a small ruled row. Caption: Magento 2 modules, Laravel APIs, service contracts.
4. Data. The order as rows in two small tables (orders, order_items) with the new row sliding in, plus one line for the caches from the resume (Redis, Varnish, Elasticsearch). Caption: MySQL, query and index tuning.
Then the return trip in one beat: the response climbs back and the storefront shows "Order confirmed" as a small receipt (reuse work/Receipt.jsx styling).

Motion: each stop is a card that slides up and settles while the previous one recedes in depth (translateZ and scale on a parent with perspective, transform and opacity only). A thin accent line, the "request", draws from stop to stop (an SVG path with stroke-dashoffset on a CSS scroll timeline; fallback Motion useScroll written in frame.render). A small mono counter in the corner shows the layer (1/4 ... 4/4). Scrolling back reverses everything exactly; nothing auto-plays.
Layout: desktop, the stage on the right (7 columns) and the caption on the left (5 columns) changing per stop with a 150 ms crossfade; phones, the stage on top, caption under it, the same four stops.
Reduced motion: no pinning; four static panels in a column, each with its caption.
Accessibility: the captions are real text in order, read once; the stage is aria-hidden; a skip link "Skip the walkthrough" before it.
Performance: all DOM and SVG, no canvas. The product crop is one WebP under 60 kB, lazy. The section's JS is a lazy chunk mounted when it comes within one viewport.
Acceptance: perf:motion passes (add this section's scroll to it), the four stops read correctly in EN and FR at 320, 390, 1024 and 1440, and nothing in the story claims something the resume doesn't.
```

## 3. Hero deck: windows you can scroll

```
Goal: the hero deck shows real screenshots; make them feel live without loading the live sites.

- Capture tall full-page screenshots of the four live stores (desktop 1280 wide and phone 390 wide) with scripts/covers/capture.js (fullPage: true), and build 1040px-wide WebP strips (max 5 screens tall, under 140 kB each) in src/assets/hero/<name>-tall-*.webp.
- On a fine pointer, hovering the front window scrolls its page inside the window: the strip translates on Y with a slow, eased transition (duration proportional to the height, about 6 s, ease-in-out), and the phone in front scrolls in sync at its own scale. Leaving the window eases it back to the top in 800 ms. The strip loads on the first pointerenter on the deck (and is preloaded on idle once the hero LCP has painted), so the first load stays unchanged.
- While a window scrolls, pause the deck autoplay (the existing pause logic), and show a small mono line in the caption: "Scrolling the live store" / "Défilement de la boutique en ligne".
- Add a light glare on the front window: a gradient overlay moved by transform from the existing pointer values, opacity under 0.08.
- Touch: no hover scroll; the caption's "Open the case study" link stays the action.
- Reduced motion: no scrolling, no glare.
Acceptance: LCP element and timing unchanged (verify with Lighthouse), perf:motion passes on the hero hover, no layout shift.
```

## 4. Work: the x-ray lens on client stores

```
Goal: a client cover shows the finished store; let the visitor look *under* it and see what he built.

- For each client store (store: true), generate a blueprint version of its cover in render.js: the same composition, drawn as a wireframe in the site palette (thin --border-strong lines on --surface, Geist Mono labels), from the real element boxes of the live page. capture.js already opens the store: also dump the bounding boxes of the header, navigation, product grid or hero, cart and footer, and draw the blueprint from those boxes, so it matches the screenshot. Label only what the resume or the receipts say he built (for Carhartt: partner sign-in with Entra ID, Amplience imagery, B2B prices; for Lunéa: sections and blocks, FR/AR/EN with RTL, WhatsApp order flow).
- On a fine pointer, moving over a client cover shows a 220px circular lens that reveals the blueprint under the cursor. Build it with transforms only: the lens is an overflow-hidden circle moved by translate3d, the blueprint image inside it is moved by the opposite translation, so nothing repaints per move (no clip-path or mask animation). It fades in over 150 ms, follows the cursor directly (no spring, the cursor pill already rides beside the cursor; keep them from overlapping by placing the pill outside the lens).
- The receipt currently feeds down from the cover's top edge on hover. Decide which is cleaner with screenshots: lens and receipt together, or the receipt moved into the card body on lens cards. Pick one and explain why.
- Touch: an "X-ray" toggle chip on the cover swaps the full blueprint in with a 400 ms crossfade.
- Reduced motion: the toggle only, no lens.
Acceptance: perf:motion hover p95 unchanged, blueprints under 70 kB each and lazy, hydration clean, screen readers meet the labels once (as a list in the card, visually hidden).
```

## 5. Case studies you can chain, like product pages

```
Goal: a visitor who finishes one case study should flow into the next, the way a store says "You may also like".

- At the end of each case study, add a "Next case study" card: the next store's cover, title and one-line result, in a fixed order (Carhartt WIP B2B → Lunéa Home → Anita → Edwin Europe → CAFEA → Carhartt).
- Clicking it swaps the dialog content with a shared-element transition: the next cover grows from the card into the pinned top cover (layoutId), the old content fades out in 150 ms and the new one in at 400 ms; the dialog scrolls to the top without a jump (scroll the dialog, not the page). The URL is replaced (/work/<next>) so Back closes the dialog to the page instead of walking back through every case study; the document title and canonical-relevant metadata follow.
- In the case study, give each numbered decision a small marker of the cover layer it concerns (from the existing layers): hovering or focusing a decision brightens that layer in the pinned cover. Transform and opacity only.
- Keyboard: the next card is a real link; Escape still closes and focuses the card the visitor came from originally.
Acceptance: direct visits to every /work/<slug> still prerender with the right title and open with the dialog; Back/Forward behave as described; hydration clean; perf:motion passes on the swap.
```

## 6. Experience as a git graph

```
Goal: the timeline is already a changelog with versions (v0.1 → v2.0). Draw it as what it is: a branch history.

- Replace the straight progress rail with an SVG git graph in the left gutter: a main line through the jobs, a branch that forks for the freelance work and runs in parallel where the dates overlap, and the education entries as a separate line that merges into main where his first job starts. Each release is a commit dot with its version tag in Geist Mono beside it. Use only the dates already in the translations; diplomas keep no dates, so their line has no time scale.
- As the section scrolls, the graph draws itself (stroke-dashoffset on a CSS view() timeline, fallback Motion in frame.render), and each dot lights in the accent when the line reaches it, like the dots do today.
- Hovering or focusing an entry thickens its branch and dims the others to 40% (opacity only).
- Phones: the graph narrows to two lanes in a 28px gutter, labels stay in the entry.
- Reduced motion: the full graph drawn, all dots lit.
Acceptance: the graph is aria-hidden and the entries keep their current semantics; the test that checks every key figure still passes; perf:motion passes on the section scroll.
```

## 7. Figures on split-flap tiles

```
Goal: the language switch is a split-flap display; let the site's key figures use the same mechanism, so the page has one visual language for "something changes".

- Key figures (50,000+ monthly users, 95+ PageSpeed, 45% fewer production bugs, and the others the figures test lists) are shown in Geist Mono with tabular numbers. The prerendered HTML holds the final value as real text.
- When a figure first enters the viewport, its digits flip from 0 to their value on the same flap leaves as the language switch (extract the flap into a shared component), one digit after another, 60 ms apart, each flip 400 ms. Once, never again.
- The real text stays in the DOM for screen readers and crawlers (aria-label on the tile group, the flaps aria-hidden).
- Reduced motion: the final value, no flips.
Acceptance: no layout shift (each tile has a fixed width from tabular-nums), hydration clean (the flip starts after mount), perf:motion passes when several figures enter at once.
```

## 8. The shop window: the only WebGL, and only where it can run well

```
Goal: one optional 3D moment, made of his real work: after the client stores in Work, a curved shop window of every project cover that the visitor can drag through.

- Build it with OGL (much smaller than three.js), in a lazy chunk loaded only when all of these hold: fine pointer, no reduced motion, no Save-Data, WebGL2 available, navigator.deviceMemory >= 4 when present, and the visitor clicks "Walk the shop window" / "Parcourir la vitrine" (an explicit button, so nobody pays for it by accident). Otherwise the existing project index is the experience.
- Scene: the covers (the existing WebP files as textures) on a gently curved cylinder; drag or wheel moves along it with inertia; the nearest cover straightens and its title and kind show as real DOM text below the canvas; click opens its case study or link through the existing project:open event. Lighting: none; it's a flat, slightly curved gallery, with a soft vignette done in the shader. No particles, no bloom.
- Performance: devicePixelRatio capped at 1.5, render only while interacting or settling (stop the loop at rest and when off screen or the tab is hidden), textures uploaded progressively, chunk under 40 kB gzip plus textures. Dispose everything on close.
- Accessibility: Escape closes; the DOM list of projects stays the accessible version; the canvas is aria-hidden.
Acceptance: Lighthouse unaffected (nothing loads before the click), perf:motion passes with the shop window open at 1440, memory released after closing (check with a heap snapshot).
```

## 9. Micro-interaction pass

```
Goal: the details that make a site feel made by hand (Rauno Freiberg and Emil Kowalski level), all under 200 ms, all interruptible.

Do each of these, then show me a short screen recording of each:
1. Buttons and chips: scale to 0.97 on :active, back in 150 ms; never on touch scroll.
2. Copy email in Contact: the label morphs into "Copied" with the check icon drawing in (layout animation on the width, the text crossfades), back after 1.6 s.
3. Outside links (↗): the arrow nudges 2px up-right on hover, nothing else moves.
4. Tooltips and the palette: open from the element that triggered them (transform-origin from the trigger's position), close faster than they open (150 vs 200 ms).
5. The chat answer: streamed text appears in chunks that fade in over 150 ms instead of popping; the caret is a static block, not blinking.
6. Dialog close: if the visitor scrolls the case study up past the top on a trackpad, it follows the gesture slightly and closes past a threshold (rubber band), fine pointer only.
7. Focus rings: they grow in over 150 ms from the element's edge instead of appearing.
8. The nav's active section label: when the section changes, the old label slides up and the new one in (a 150 ms roll, like RollText), only in the phone header where the current section is shown.
Acceptance: none of these run with reduced motion; perf:motion passes; no new dependency.
```

## 10. Final QA and performance sign-off

```
You are a senior QA engineer and performance auditor. Read CLAUDE.md and the verify skill. Test the production build, then https://www.mehdiaichouch.com.

Report PASS/FAIL with evidence for: perf:motion on desktop and throttled phone (table against the baseline); Lighthouse mobile x3 median (performance >= 95, accessibility, best practices and SEO 100); CLS < 0.02 on the home page and two case studies; hydration (#418/#423/#425) in EN/FR with and without reduced motion; overflow at 320/390/768/1024/1440; the scroll story, x-ray lens, chained case studies, git graph, flap figures and shop window each checked with and without reduced motion and on touch; keyboard-only pass; screen reader names; a 3G Fast load where the page is usable before any lazy chunk arrives.
Fix clear bugs; list design opinions separately. Then commit, push, merge to main and confirm on the live site.
```
