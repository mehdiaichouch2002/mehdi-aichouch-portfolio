# Portfolio audit and enhancement prompts

Audit of mehdiaichouch.com on 13 December 2026, done on the production build at 1440×900 and 390×844, in English and French. Each prompt below can be pasted as-is into a new Claude Code session opened in this repo. Run them one at a time, in the order given: each ends with QA and a merge to main.

## 1. Audit

### What already works (keep it)
- **Craft is real, not templated.** The CSS 3D "stack" hero, the liquid nav line, the split-flap language switch, the halftone covers and the ASCII landscape are details most portfolios don't have. Hydration is clean, nothing overflows at 320–1440 px in either language, and the page is prerendered and fast.
- **Restraint.** One accent colour, one looping animation, Geist at two weights. The calm is what makes it feel premium; every idea below keeps that rule.
- **Proof up front.** "Live stores I've worked on" under the hero, with real domains and a live dot, is the most convincing line on the page.

### What holds it back
1. **The site and LinkedIn tell two different stories.** LinkedIn now says *"Shopify & Magento Developer | Building fast, high-converting online stores"*. The site says *"Full-stack developer. From the database to the checkout."*, the French title says *"Développeur Full-Stack & Magento 2"*, and the word Shopify appears nowhere on the page. A recruiter who clicks through from LinkedIn lands on a different person. This is the most important fix, and it's copy, not design.
2. **The best work doesn't show what you did.** The featured Carhartt card is a grey login screen (the store is behind a partner login), and the halftone screen makes all three client covers look muted. The cards say *what* the store is, not *what changed because of you* (PageSpeed 95+, SSO, DAM API, −45% production bugs). There are no real case studies: no problem → constraint → decision → result.
3. **New work is missing.** Lunéa Home (your first Shopify store), MATÉRIA (Astro + Keystatic) and Mercato TNG are the work that matches the new positioning, and none of them has a card. The freelance timeline entry lists only Mercato.
4. **The same paragraph appears three times.** The hero subline, the About scroll-text and the Experience intro all restate "3 years, Carhartt/Anita/Edwin, PHP/React". The About section should be the one place you say something *personal*: how you work, why e-commerce, what Fès gives you.
5. **Skills and Experience read like the PDF.** A long list of tools with icons and dense bullets is the resume again. The best portfolios connect claims to evidence: hover a skill, see where it was used.
6. **Familiar patterns.** A giant gradient name in the footer and a scroll-lit paragraph have been on many award-site portfolios since 2023. They're well made here, but they're the two parts a design-literate visitor will have seen before.
7. **Mobile hero.** On a 390 px phone the stack sits behind the headline and lowers its contrast, and the hero's signature visual is mostly lost.

### References worth studying, and what to take from each
| Site | What to take (not copy) |
|---|---|
| [rauno.me](https://rauno.me) | Interaction details that reward curiosity; each one small and polished |
| [emilkowal.ski](https://emilkowal.ski) | Motion that explains (springs, origin-aware popovers), "Sonner/Vaul" level polish |
| [brittanychiang.com](https://brittanychiang.com) | Experience written as outcomes, with the stack under each role, scannable in 10 s |
| [lynnandtonic.com](https://lynnandtonic.com) | A portfolio that has one memorable *idea*, not just a style |
| [bruno-simon.com](https://bruno-simon.com) | The site itself demonstrates the skill being sold |
| [lusion.co](https://lusion.co), [jeznach.com](https://jeznach.com) | Scroll-driven 3D storytelling; one hero object carried through the page |
| [linear.app](https://linear.app), [raycast.com](https://raycast.com), [vercel.com](https://vercel.com) | Command palette, keyboard-first UI, typographic calm, product screenshots treated as hero art |
| [paco.me](https://paco.me) | How much a portfolio can say in very little space |

### The one idea that ties it together
You build **checkouts**. Use commerce itself as the page's language, done with restraint: work as **receipts** (what was delivered, line by line), case studies as **exploded views** of a store, contact as a short **checkout**. This is yours. A generic developer portfolio can't borrow it, and it fits the existing "from the database to the checkout" stack.

### Rules every prompt below repeats (from CLAUDE.md)
- Tokens only (`--bg`, `--surface`, `--accent` #4CC9FF…), Geist 400/600 + Geist Mono 400, no new fonts, no logo mark, no heritage or zellige motifs.
- Motion: `m.*` from `motion/react` (LazyMotion strict), transform/opacity only, the 150/400/800 ms tokens, `prefers-reduced-motion` respected. The hero request loop stays the **only** looping animation.
- Anything in the first render must be identical in Node and the browser (prerender + hydration; no `window`/clock/random during render).
- Every user-facing string in both `en` and `fr` in `src/i18n/translations.js`.
- Heavy or below-the-fold code is lazy; no WebGL in the main bundle.
- When content changes, update `SYSTEM_PROMPT` in `src/services/chatService.js` too.
- Finish with tests, the `verify` skill (hydration EN/FR with and without reduced motion, overflow at 320/390/768/1024/1440, Lighthouse mobile), then commit, push, merge to main and check the live site.

---

## 2. Prompts

### Prompt 1: Repositioning: Shopify & Magento, one story everywhere (do first)

```
You are a senior conversion copywriter and front-end engineer working on my portfolio (read CLAUDE.md first).

Problem: my LinkedIn headline is now "Shopify & Magento Developer | Building fast, high-converting online stores | E-commerce for Carhartt WIP, Edwin Europe & Anita | Laravel · React", but the site still says "Full-stack developer. From the database to the checkout." and never mentions Shopify. Recruiters coming from LinkedIn must land on the same person.

Do this:
1. Propose 3 hero headline + subline pairs in EN and FR that lead with e-commerce (Shopify and Magento 2) while keeping "from the database to the checkout" as the proof of depth. Constraints: the h1 must still contain my name through the eyebrow (the prerender check enforces it), the French headline must wrap inside the column at 320 px, and the subline keeps its four hoverable layer phrases (home.subline: strings and { layer, text }) so the stack still lights up. Show me the 3 options as a short table and wait for my pick.
2. After I pick: update home.*, seo.title/description (EN/FR), the og/JSON-LD jobTitle, the Work intro ("Three Magento stores…"), and the Skills groups to add an "E-commerce" row (Shopify: Liquid, Horizon theme, sections and blocks, Theme Check, Translate & Adapt, Search & Discovery; Magento 2 / Adobe Commerce; Hyvä; Bagisto; Adyen, Apple Pay, PayPal; multilingual and RTL stores). Add brand icons through skillIcons.js and HAS_ICON as the docs describe.
3. Remove the repetition: the hero subline, the About paragraph and the Experience intro currently say the same thing. Keep the facts in the hero and Experience; rewrite About (EN/FR, 60–90 words) in first person about how I work: talking to the merchant before writing code, measuring before optimising, shipping in RTL and four languages. No clichés ("passionate", "pixel-perfect", "cutting-edge").
4. Don't edit the resume PDFs in public/; list what should change in them so I can update them myself.
5. Sync SYSTEM_PROMPT in chatService.js with any new wording.

Acceptance: the word Shopify appears in the hero, the title, Skills and the chatbot; EN and FR say the same things; prerender checks pass; no layout shift in the hero at 320/390/1440.
Then run tests and the verify skill, commit, push, merge to main and check the live site.
```

### Prompt 2: Client cards that show the work: receipts and outcome metrics

```
You are a senior product designer and React engineer. Read CLAUDE.md, src/data/projects.js, src/components/work/*.

Goal: the client store cards (Carhartt WIP B2B, Anita, Edwin) currently say what the store is, not what I delivered. The featured Carhartt card shows a grey login page. Make each client project read as proof in under 3 seconds, using an e-commerce metaphor that is mine: a receipt.

Design ("delivery receipt"):
- Each client card gets a receipt that slides up out of the bottom edge of the cover on hover/focus (desktop) and is always visible as a compact strip on touch. Thermal-paper look built only from tokens: --surface-2 paper, Geist Mono 400 at 12–13px, a dashed tear line, a perforated top edge (CSS mask, no image), no new colours except the accent on the TOTAL line.
- Line items are real deliverables with a quantity or result, from the resume only, e.g. for Carhartt: "REST API layer, DAM / Amplience ×1", "Entra ID SSO, JWKS validation ×1", "B2B: tiered pricing, catalogue permissions"; for all three "PageSpeed (Hyvä) 95+"; TOTAL line: "50,000+ monthly users". Store items in projects.js as receiptKey → portfolio.receipts.<key> in EN and FR. Never invent numbers; if a number is not in the PDFs, ask me.
- Motion: the receipt "prints": translateY from 100% to 0 with a slight stepped feel (Motion keyframes with 3–4 discrete steps over 400ms), the paper casts a token shadow. Reduced motion: it simply appears. Only transform/opacity.
- Carhartt cover: keep the real sign-in screenshot (the store is behind a partner login) but bring the integrations forward: in front of it, a CSS 3D exploded stack of 3 thin glass layers labelled Amplience CDN, Entra ID, REST API, reusing the .hs-* slab styling from the hero so the page has one visual language. Static by default; tilts with the existing usePointerCard.
- Halftone: keep it on open-source covers; for the 3 client covers, lighten the screen so the brand photography reads (or full colour), and say which you chose and why.

Accessibility: the receipt is real text in the DOM (not aria-hidden), reachable by keyboard focus on the card, and read once by screen readers.
Acceptance: hydration clean EN/FR (receipts are in the prerendered HTML); no overflow 320–1440; card parallax still crops safely (content inside 100–1100px of the cover); Lighthouse mobile performance not lower than before.
Then tests, verify skill, commit, push, merge to main, check live.
```

### Prompt 3: Real case studies: an exploded view of each store

```
You are a senior UX writer + interaction designer. Read CLAUDE.md and src/components/work/ProjectDetail.jsx.

Goal: replace the short project dialog with real case studies for the client stores and the best freelance/personal work (Carhartt WIP B2B, Edwin Europe, Mercato TNG, Lunéa Home, CAFEA Espresso). Recruiters skim; give them a 20-second version and a 2-minute version.

Structure (each section short, EN + FR in translations):
1. One-line result at the top (from the resume only).
2. Context: client, my role, team, dates, stack.
3. The constraint that made it hard (e.g. Carhartt: partner systems need customer/credential/image endpoints with service contracts; Lunéa: no online payment in Morocco → selection sent to an advisor on WhatsApp, Arabic RTL).
4. Decisions: 2–4 numbered decisions, each with "why".
5. Result: numbers that exist in the PDFs; otherwise qualitative and honest.
6. "What I'd do next": one line, shows judgment.

Signature interaction: an exploded view. At the top of each case study, the cover splits into its layers (page → theme/modules → integrations → data) as the visitor scrolls the dialog: CSS 3D translateZ driven by the dialog's own scroll progress (useScroll with container, written in frame.render), max 4 layers, reusing the .hs-* slab look. Reduced motion: layers shown already apart, static. The dialog keeps its shared layoutId transition with the card.

Routing for SEO: give each case study its own URL (/work/<slug> and /fr/work/<slug>) prerendered by scripts/seo/prerender.js with its own title, description, canonical, hreflang and a CreativeWork/Article JSON-LD only for non-client work (client work stays out of JSON-LD, as today). Opening a card pushes the URL; closing goes back; a direct visit opens the page with the dialog open over the home page. Update sitemap.xml and vercel.json routes so these URLs return 200 and unknown ones still 404.

Lunéa Home and MATÉRIA are client sites not yet public: use generated covers in the existing scripts/covers style and ask me before publishing any client name or screenshot.
Acceptance: each URL prerenders with one h1; Back/Forward work; Escape closes and restores focus; hydration clean; Lighthouse SEO 100 on a case-study URL.
Then tests, verify skill, commit, push, merge to main, check live.
```

### Prompt 4: Skills as evidence, not a list

```
You are a senior interaction designer. Read CLAUDE.md, src/components/Skills.jsx, Experience.jsx and the project data.

Goal: Skills currently repeats the resume as a list. Turn it into evidence: every tool points to where it was used.

- Keep the typeset ruled rows (they're good) but give each tool a count of where it was used, in Geist Mono, muted: e.g. "Magento 2 ·3 stores" without the middle dot (CLAUDE.md bans dot separators: use a thin space or a superscript number).
- Hover or focus a tool: the projects and experience bullets that use it are highlighted elsewhere on the page and everything else dims slightly, the way the hero subline lights a layer: a CSS :has() rule on <main> plus data attributes (data-uses="magento shopify …" on project rows and bullets), no JS state, so it costs nothing and hydrates cleanly. A small inline "Used in: Carhartt WIP, Anita, Edwin →" line appears under the row with real links that scroll to the work.
- Build the mapping once in src/data/skillUses.js (tool → project ids and experience bullet ids), derived from projects.tech and the resume. Write a unit test that fails if a tool in SKILL_GROUPS has no evidence or points to a missing id.
- Touch: tapping a tool toggles the same state (one tiny client-only handler, after hydration).
Reduced motion: no dimming transition, instant state.
Acceptance: keyboard reachable, aria-describedby links each tool to its "Used in" line, no layout shift when the line appears (reserve the space), hydration clean, EN/FR.
Then tests, verify skill, commit, push, merge to main, check live.
```

### Prompt 5: Experience as a changelog with outcomes

```
You are a senior content designer. Read CLAUDE.md and src/components/Experience.jsx.

Goal: the timeline is dense resume bullets. Make it scannable in 10 seconds while keeping every fact.

- Each role becomes a "release": a version tag in Geist Mono (v0.1 internship 2023, v0.2 Laravel internship, v1.0 Magento developer 2024–2026, v2.0 freelance 2026–), the role, the org, the dates (diplomas stay without dates as today).
- Under each role: 2–3 outcome lines first, written as results ("Cut production bugs by 45% by refactoring 50,000+ lines and stabilising Docker and CI/CD"), then a "Show all changes" disclosure (native <details>, styled, animated with Motion only when opened, closed in the prerendered HTML) for the full bullets.
- Add the freelance work: Mercato TNG (J2HB), Lunéa Home (Shopify), MATÉRIA (Astro + Keystatic), Bismilah and TM Drive, one line each, from the chatbot's SYSTEM_PROMPT facts.
- A small "diff" line per role in mono, muted: "+ Shopify, Horizon, Liquid", "+ Entra ID SSO, Amplience", the skills that role added. Keep the progress line and the dots that light up.
Acceptance: all current facts still on the page (write a test that checks every resume bullet's key numbers still render), EN/FR, hydration clean, the <details> work without JS.
Then tests, verify skill, commit, push, merge to main, check live.
```

### Prompt 6: Command palette: ⌘K that searches, then asks the AI

```
You are a senior front-end engineer with Raycast/Linear taste. Read CLAUDE.md and src/components/chat/*.

Goal: make the AI assistant feel native instead of a floating widget. Add a command palette (⌘K / Ctrl+K, and the "Ask AI" button opens it).

- Instant local results first (no network): sections, projects, case studies, skills, "Download resume EN/FR", "Copy email", "Switch to Français". Fuzzy match on titles and tech, keyboard navigation (↑↓ Enter Esc), grouped results, mono shortcut hints. Built from data already in the bundle.
- If nothing matches, or on Tab, the query goes to the existing assistant (useChat, same streaming, same free models and strict SYSTEM_PROMPT) and the answer streams inside the palette, with the sources it used as clickable result rows when the answer names a project.
- Lazy chunk, loaded on first ⌘K / hover of the button (like ChatPanel today); the palette is a role="dialog" with aria-activedescendant on the listbox; Lenis paused while open (body.overflow-hidden), focus returned on close.
- Motion: scale 0.98→1 + opacity in 150 ms from the button's origin (Emil Kowalski-style origin-aware), results reorder with layout animations; reduced motion: no scale.
- Keep the chat panel as the mobile experience (a bottom sheet), the palette is for fine pointers.
Acceptance: ⌘K works on Windows (Ctrl+K) and macOS, doesn't steal typing in the contact form, no requests to OpenRouter until the visitor actually asks the AI (protect the 50/day free quota), tests for keyboard navigation.
Then tests, verify skill, commit, push, merge to main, check live.
```

### Prompt 7: Contact as a three-step checkout

```
You are a senior UX designer for e-commerce. Read CLAUDE.md, src/components/Contact.jsx and src/hooks/useContactForm.js.

Goal: make the contact form the last step of the "database to checkout" story, without slowing anyone down.

- Three steps on one card, like a checkout: 1 "What do you need" (chips: Shopify store, Magento work, Laravel/React app, Full-time role, Other), 2 "Timeline & budget" (optional, can be skipped), 3 "Your details" (name, email, message). A right-hand "order summary" mirrors the choices live in Geist Mono. Step indicator like a checkout progress bar using the accent.
- The plain email row with its copy button stays visible next to the form at all times: nobody is forced through steps.
- The chosen chips are prepended to the EmailJS message so I receive them; validation stays custom and bilingual (noValidate).
- Success state: an "order confirmed" receipt (reuse the receipt component from Prompt 2 if it exists) with "Reply within 24 hours" only if I confirm that promise; otherwise "I'll reply myself".
- Motion: steps slide horizontally with Motion (transform only), height animates with layout; reduced motion: instant.
Acceptance: works without completing optional step 2, keyboard and screen-reader friendly (fieldset/legend per step, focus moves to the step heading), all existing contact tests updated and passing, EN/FR.
Then tests, verify skill, commit, push, merge to main, check live.
```

### Prompt 8: Signature moments: hero on mobile, footer, 404

```
You are a senior creative developer. Read CLAUDE.md (hero stack, footer curtain, 404).

1. Mobile hero: on phones the stack sits behind the headline and lowers its contrast. Below 768px move the stack under the CTAs as a compact, readable 4-layer object (smaller cqw sizes, labels visible), scrolling it gently apart with the existing --s. Check text contrast ≥ 4.5:1 everywhere in the hero.
2. "Place a test order": a small mono button under the stack ("Trace a request") that sends one packet down the four layers with real-looking timings from my work (Varnish hit, Elasticsearch query, MySQL) printed beside each layer, one shot per click, not a loop. Keep the existing request loop the only autoplaying animation.
3. Footer: the giant gradient name is a pattern many portfolios share. Propose 2 alternatives that keep the iris spectrum and the curtain reveal but are mine (for example the wordmark set as a receipt total line, or the ASCII landscape continuing into the footer with Fès's real time of day changing its light), show me both as screenshots and wait for my choice.
4. public/404.html: an e-commerce "product not found" empty state in the site's style: search-like input that suggests the real sections, and links home in EN/FR.
Acceptance: Lighthouse mobile LCP not worse than today (the subline is the LCP element: don't delay it), hydration clean, reduced motion respected.
Then tests, verify skill, commit, push, merge to main, check live.
```

### Prompt 9: Final QA as a senior QA engineer

```
You are a senior QA engineer and accessibility auditor. Read CLAUDE.md and .claude/skills/verify/SKILL.md. Test the production build, then the live site https://www.mehdiaichouch.com, and report PASS/FAIL with evidence (screenshots, console output, numbers).

Cover: hydration (#418/#423/#425) EN/FR with and without reduced motion; overflow 320/390/768/1024/1440 in both languages; nav anchors land at the nav height; language switch URL/title/lang and Back; every case study URL (200, own title, canonical, hreflang) and an unknown URL (404 status); contact form validation in both languages (do not submit for real); keyboard-only pass through the whole page; screen-reader names for every button and link; colour contrast; Lighthouse mobile ×3 (median) for performance, accessibility, best practices, SEO; the chat with at most 4 real questions (the free OpenRouter account allows only 50 requests a day for all visitors): one EN, one FR, one off-topic, one Darija, checking speed (first text under 2 s), facts against the resume, and refusals.
Fix only clear bugs; list design opinions separately. Then commit, push, merge to main and confirm on the live site.
```

---

## 3. Keeping the chatbot free and fast

- Speed is fixed: requests turn reasoning off (`reasoning: { effort: "none" }`), so the first words arrive in about 0.3–0.9 s instead of 5 s or more.
- **The real limit is volume:** a free OpenRouter account allows **50 free-model requests a day for the whole site** (reset 00:00 UTC). After that, visitors see a polite message pointing to email and the contact form. Ways to raise it:
  - **Free:** create a free [Groq](https://console.groq.com) API key (no card) and ask Claude to add Groq as the first route in `chatService.js`, verifying the current model IDs and the daily limit on the console's Limits page before writing code. Third-party sources quote around 1,000 requests a day per model on the free tier, unverified.
  - **One-time cost:** buying $10 of OpenRouter credit raises the free-model limit to 1,000 requests a day (free models stay free to call; the credit is only spent on paid models). That costs money, so it's your call.
- Keep live chat tests to a handful: each test question uses one of the 50 daily answers.
