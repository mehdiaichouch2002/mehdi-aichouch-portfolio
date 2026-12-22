import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { frame, m, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { FiCheck } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import SectionHeader from "../common/SectionHeader";
import { supportsScrollTimeline } from "../../lib/scrollTimeline";
import nashville from "../../assets/story/edwin-nashville.webp";

// "One order, end to end": one order followed through every layer he builds
// (storefront, template, application, data) and back. The headline, made literal.
//
// Two layouts. The prerendered HTML, reduced motion, and a visitor who arrives
// below the section get the static one: five panels in a column, each with its
// caption. With motion allowed, once the chunk has loaded and while the section is
// still ahead, it becomes a pinned scroll story: a tall track with a sticky stage;
// each stop slides up and settles while the previous one recedes in depth, a thin
// accent line (the request) runs from stop to stop and climbs back. Everything is
// a function of the scroll position (nothing autoplays), so scrolling back reverses
// it exactly. Transforms and opacity only; the line is a CSS scroll timeline where
// the browser has one (a scaled line rather than an SVG stroke-dashoffset, which
// would repaint every frame).
//
// The stage is aria-hidden; the captions are real text, in order, read once.

const STOPS = 5; // four layers and the return trip
// Scroll progress through the track → story position (0 = storefront … 4 = confirmed).
// Each stop holds for a while before the next one comes up.
const PROGRESS = [0, 0.1, 0.22, 0.32, 0.44, 0.54, 0.66, 0.76, 0.9, 1];
const POSITION = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];

const Tag = ({ children, className = "" }) => (
  <span className={`font-mono text-[0.72rem] text-muted ${className}`}>{children}</span>
);

// ── The five stage panels. `live` motion values only exist in the pinned mode;
// the static mode shows each panel in its final state. ─────────────────────────

const Storefront = ({ s, cart }) => (
  <div className="grid h-full grid-cols-[minmax(0,1fr)] content-center gap-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:items-end">
    {/* A real product card, captured from the live store (name and price included) */}
    <figure className="mx-auto w-full max-w-[13rem] overflow-hidden rounded-md border border-line bg-[#fafafa] sm:max-w-none">
      <img src={nashville} alt={s.productAlt} width="480" height="714" loading="lazy" decoding="async" className="h-auto w-full" />
    </figure>
    <div className="space-y-3">
      <Tag>{s.storeNote}</Tag>
      <div className="relative h-11 overflow-hidden rounded-sm">
        {/* Static layout: already added */}
        <m.span style={{ opacity: cart ? cart.button : 0 }} className="story-btn absolute inset-0">
          {s.add}
        </m.span>
        <m.span style={cart ? { opacity: cart.added } : undefined} className="story-btn story-btn-done absolute inset-0">
          <FiCheck aria-hidden="true" /> {s.added}
        </m.span>
      </div>
      <m.p
        style={cart ? { opacity: cart.added, y: cart.lineY } : undefined}
        className="flex items-baseline justify-between gap-3 border-t border-dashed border-line-strong pt-3 font-mono text-[0.78rem] text-fg/80"
      >
        <span>
          {s.bag}: {s.product}
        </span>
        <span>×1</span>
      </m.p>
    </div>
  </div>
);

// A generic Hyvä-style product card template, written for this page (no client code).
// The line that renders the price is the highlighted one.
const TEMPLATE = [
  ["c", "<?php /** @var \\Magento\\Catalog\\Model\\Product $product */ ?>"],
  ["", '<article class="product-card" x-data="initProductCard()">'],
  ["", '  <img src="<?= $escaper->escapeUrl($imageUrl) ?>" loading="lazy">'],
  ["", "  <h3><?= $escaper->escapeHtml($product->getName()) ?></h3>"],
  ["hl", "  <?= $block->getProductPriceHtml($product) ?>"],
  ["", '  <button @click="addToCart(<?= (int) $product->getId() ?>)">'],
  ["", "    <?= $escaper->escapeHtml(__('Add to Bag')) ?>"],
  ["", "  </button>"],
  ["", "</article>"],
];

const Template = () => (
  <div className="flex h-full flex-col justify-center">
    <div className="overflow-hidden rounded-md border border-line bg-canvas">
      <p className="flex items-center justify-between border-b border-line px-4 py-2">
        <Tag>Magento_Catalog/templates/product/card.phtml</Tag>
        <Tag>phtml</Tag>
      </p>
      <pre className="overflow-hidden px-0 py-3 font-mono text-[0.72rem] leading-[1.75] sm:text-[0.78rem]">
        {TEMPLATE.map(([kind, line], i) => (
          <code
            key={i}
            className={`block whitespace-pre px-4 ${kind === "hl" ? "bg-accent/10 text-accent" : kind === "c" ? "text-muted" : "text-fg/80"}`}
          >
            <span className="mr-4 inline-block w-4 select-none text-right text-muted/60">{i + 1}</span>
            {line}
          </code>
        ))}
      </pre>
    </div>
  </div>
);

const Api = ({ s }) => (
  <div className="flex h-full flex-col justify-center gap-4">
    <div className="overflow-hidden rounded-md border border-line bg-canvas font-mono text-[0.74rem] leading-[1.7] sm:text-[0.8rem]">
      <p className="flex justify-between border-b border-line px-4 py-2 text-muted">
        <span>{s.request}</span>
        <span>REST</span>
      </p>
      <pre className="overflow-hidden whitespace-pre px-4 py-3 text-fg/85">
        <span className="text-accent">POST</span> /rest/V1/carts/mine/items{"\n"}
        {'{ "cartItem": { "sku": "…", "qty": 1 } }'}
      </pre>
      <p className="flex justify-between border-y border-line px-4 py-2 text-muted">
        <span>{s.response}</span>
        <span className="text-accent">200 OK</span>
      </p>
      <pre className="overflow-hidden whitespace-pre px-4 py-3 text-fg/85">{'{ "item_id": …, "qty": 1 }'}</pre>
    </div>
    <ul className="border-t border-line">
      {s.notes.map(([what, how]) => (
        <li key={what} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line py-2.5">
          <span className="text-[0.92rem] text-fg">{what}</span>
          <Tag>{how}</Tag>
        </li>
      ))}
    </ul>
  </div>
);

const Table = ({ name, cols, rows, fresh, row }) => (
  <div className="overflow-hidden rounded-md border border-line bg-canvas font-mono text-[0.72rem] sm:text-[0.78rem]">
    <p className="border-b border-line px-3 py-2 text-muted">{name}</p>
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="text-muted">
          {cols.map((c) => (
            <th key={c} scope="col" className="px-3 py-1.5 font-normal">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t border-line text-fg/55">
            {r.map((v, j) => (
              <td key={j} className="px-3 py-1.5">
                {v}
              </td>
            ))}
          </tr>
        ))}
        <m.tr style={row ? { opacity: row.opacity, x: row.x } : undefined} className="border-t border-accent/40 bg-accent/10 text-accent">
          {fresh.map((v, j) => (
            <td key={j} className="px-3 py-1.5">
              {v}
            </td>
          ))}
        </m.tr>
      </tbody>
    </table>
  </div>
);

const Data = ({ s, row }) => (
  <div className="flex h-full flex-col justify-center gap-3">
    <Table
      name="sales_order"
      cols={["entity_id", "status", "items"]}
      rows={[["1040", "complete", "2"], ["1041", "processing", "1"]]}
      fresh={["1042", "pending", "1"]}
      row={row}
    />
    <Table
      name="sales_order_item"
      cols={["order_id", "name", "qty"]}
      rows={[["1041", "…", "1"]]}
      fresh={["1042", s.product, "1"]}
      row={row}
    />
    <p className="flex items-baseline gap-2 pt-1 text-[0.9rem] text-fg/80">
      <span className="text-accent" aria-hidden="true">
        +
      </span>
      {s.caches}
    </p>
  </div>
);

const Confirmed = ({ s }) => (
  <div className="flex h-full items-center justify-center">
    <div className="w-full max-w-[21rem] drop-shadow-[0_10px_24px_rgb(0_0_0/0.55)]">
      <div className="receipt">
        <p className="receipt-head">
          <span>{s.receipt} #1042</span>
          <span>{s.product}</span>
        </p>
        <ul className="receipt-lines">
          {s.receiptLines.map((line) => (
            <li key={line}>
              <span>{line}</span>
              <span className="receipt-leader" aria-hidden="true" />
              <span>✓</span>
            </li>
          ))}
        </ul>
        <p className="receipt-total">
          <span>{s.receiptTotal}</span>
          <span className="receipt-leader" aria-hidden="true" />
          <span>200 OK</span>
        </p>
      </div>
    </div>
  </div>
);

const panel = (i, s, live) =>
  [
    <Storefront s={s} cart={live?.cart} />,
    <Template />,
    <Api s={s} />,
    <Data s={s} row={live?.row} />,
    <Confirmed s={s} />,
  ][i];

const Caption = ({ step, index }) => (
  <>
    <p className="font-mono text-[0.78rem] text-muted">
      {index < 4 ? `${index + 1}/4 ` : "↩ "}
      {step.label}
    </p>
    <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1] tracking-[-0.03em]">{step.title}</h3>
    <p className="mt-4 max-w-[30rem] text-[1.02rem] leading-[1.7] text-fg/80">{step.body}</p>
  </>
);

// ── Static: the HTML, reduced motion, arriving below the section ───────────────
const StaticStory = ({ steps, s }) => (
  <ol className="page mt-14 space-y-6">
    {steps.map((step, i) => (
      <li key={step.label} className="card grid gap-8 p-6 md:p-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <Caption step={step} index={i} />
        </div>
        <div className="lg:col-span-7" aria-hidden="true">
          {panel(i, s)}
        </div>
      </li>
    ))}
  </ol>
);

// One stage card: comes up from below, settles, then recedes in depth, gone by
// 1.5 stops later. Cards more than one stop away are display:none (data-far), so
// only three layers exist at a time: building the layer tree was the phone's cost.
// With CSS scroll timelines the motion is CSS (.story-card-<n> in index.css, same
// poses and holds), drawn by the compositor; else Motion writes it.
const StageCard = ({ position, index, css, children }) => {
  const at = [index - 1, index, index + 1, index + 1.5];
  const y = useTransform(position, at, ["30%", "0%", "-9%", "-13%"]);
  const z = useTransform(position, at, [0, 0, -160, -230]);
  const scale = useTransform(position, at, [0.96, 1, 0.94, 0.92]);
  const opacity = useTransform(position, at, [0, 1, 0.3, 0]);
  return (
    <m.div
      style={css ? undefined : { y, z, scale, opacity }}
      data-card={index}
      data-far={index > 1 || undefined}
      className={`story-card story-card-${index} absolute inset-0 rounded-lg border border-line-strong bg-surface p-5 shadow-panel sm:p-7`}
    >
      {children}
    </m.div>
  );
};

// ── Pinned: the scroll story ────────────────────────────────────────────────────
const PinnedStory = ({ steps, s }) => {
  const track = useRef(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, PROGRESS, POSITION);
  // The current stop is written to the DOM directly (caption, dots, counter), not
  // kept in React state: re-rendering the story at each stop was a long frame on
  // phones. Written in Motion's render step; re-applied after every React render
  // (switching language remounts the captions).
  const active = useRef(0);
  const apply = useCallback(() => {
    const root = track.current;
    if (!root) return;
    const n = active.current;
    root.querySelectorAll("[data-step]").forEach((el) => el.toggleAttribute("data-on", Number(el.dataset.step) === n));
    root.querySelectorAll("[data-card]").forEach((el) => el.toggleAttribute("data-far", Math.abs(Number(el.dataset.card) - n) > 1));
    root.querySelectorAll("[data-dot]").forEach((el) => el.toggleAttribute("data-on", Number(el.dataset.dot) <= n));
    const counter = root.querySelector("[data-counter]");
    if (counter) counter.textContent = `${Math.min(n + 1, 4)}/4`;
  }, []);
  useMotionValueEvent(position, "change", (v) => {
    const next = Math.min(STOPS - 1, Math.round(v));
    if (next === active.current) return;
    active.current = next;
    frame.render(apply);
  });
  useLayoutEffect(apply);

  // Inside a stop: the bag fills (storefront) while the first stop holds, and the
  // new row slides in as the data stop comes up
  const live = {
    cart: {
      button: useTransform(scrollYProgress, [0.02, 0.08], [1, 0]),
      added: useTransform(scrollYProgress, [0.02, 0.08], [0, 1]),
      lineY: useTransform(scrollYProgress, [0.02, 0.08], [8, 0]),
    },
    row: {
      opacity: useTransform(position, [2.7, 3], [0, 1]),
      x: useTransform(position, [2.7, 3], [-16, 0]),
    },
  };

  // The request line, where CSS scroll timelines are missing (Motion writes it)
  const [css, setCss] = useState(false);
  useEffect(() => setCss(supportsScrollTimeline()), []);
  const down = useTransform(position, [0, 3], [0, 1]);
  const up = useTransform(position, [3, 4], [0, 1]);

  return (
    <div ref={track} className="story-track relative mt-14" data-css={css || undefined}>
      <div className="story-pin sticky top-[var(--nav-h)] overflow-hidden">
        <div className="page grid h-full grid-rows-[minmax(0,1fr)_auto] gap-6 pb-[5.5rem] pt-8 lg:grid-cols-12 lg:grid-rows-1 lg:gap-12 lg:py-10">
          {/* Captions: all five in the DOM, in order; only the current one shows */}
          <div className="row-start-2 grid lg:col-span-5 lg:row-start-1 lg:self-center">
            {steps.map((step, i) => (
              <div key={step.label} className="story-caption [grid-area:1/1]" data-step={i}>
                <Caption step={step} index={i} />
              </div>
            ))}
          </div>

          <div className="relative row-start-1 h-full min-h-0 lg:col-span-7 lg:h-[min(36rem,100%)] lg:self-center" aria-hidden="true">
            {/* The request: down through the four layers, then back up. Two 1-2px
                lines scaled on Y (a transform, so the compositor draws it), with a
                dot per layer that lights once the request has reached it */}
            <div className="absolute -left-4 bottom-[6%] top-[6%] w-[3px] sm:-left-6">
              <span className="absolute inset-y-0 left-[1px] w-px bg-line-strong" />
              <m.span
                className="story-line-down absolute inset-y-0 left-0 w-[2px] origin-top bg-accent"
                style={css ? undefined : { scaleY: down }}
              />
              {/* The response, beside it, in the text colour */}
              <m.span
                className="story-line-up absolute inset-y-0 left-[7px] w-px origin-bottom bg-fg/70"
                style={css ? undefined : { scaleY: up }}
              />
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="story-dot absolute -left-[3px] h-[9px] w-[9px] -translate-y-1/2 rounded-full border border-line-strong bg-canvas"
                  style={{ top: `${(i / 3) * 100}%` }}
                  data-dot={i}
                />
              ))}
            </div>
            <div className="absolute inset-0 [perspective:1400px]">
              {steps.map((step, i) => (
                <StageCard key={step.label} position={position} index={i} css={css}>
                  {panel(i, s, live)}
                </StageCard>
              ))}
            </div>
            <p className="absolute -top-7 right-0 font-mono text-[0.78rem] tabular-nums text-muted" data-counter="">
              1/4
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const OrderStory = () => {
  const { t } = useLanguage();
  const steps = [...t("story.steps"), t("story.done")];
  const s = t("story.stage");
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  // After mount only (the HTML is the static layout). Pinned only while the section
  // is still ahead: turning it on above the screen would shift what is being read.
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    if (prefersReduced) {
      setPinned(false);
      return undefined;
    }
    // Short screens (a phone held sideways) keep the column: the stage needs height
    if (window.innerHeight < 640) return undefined;
    if (ref.current && ref.current.getBoundingClientRect().top > 0) setPinned(true);
    return undefined;
  }, [prefersReduced]);

  return (
    <section ref={ref} id="order" aria-labelledby="order-title" className="section">
      <div className="page">
        <SectionHeader id="order-title" title={t("story.title")} intro={t("story.intro")} />
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:mt-6 focus:inline-block focus:rounded-sm focus:bg-fg focus:px-4 focus:py-2 focus:text-canvas"
        >
          {t("story.skip")}
        </a>
      </div>
      {pinned ? <PinnedStory steps={steps} s={s} /> : <StaticStory steps={steps} s={s} />}
    </section>
  );
};

export default OrderStory;
