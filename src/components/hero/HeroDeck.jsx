import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { frame } from "motion/react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiPause, FiPlay } from "react-icons/fi";
import projects from "../../data/projects";
import { caseStudyPath } from "../../data/site";
import { useLanguage } from "../../context/LanguageContext";
import carhartt from "../../assets/hero/carhartt-1040.webp";
import carharttSm from "../../assets/hero/carhartt-560.webp";
import carharttPhone from "../../assets/hero/carhartt-phone.webp";
import anita from "../../assets/hero/anita-1040.webp";
import anitaSm from "../../assets/hero/anita-560.webp";
import anitaPhone from "../../assets/hero/anita-phone.webp";
import edwin from "../../assets/hero/edwin-1040.webp";
import edwinSm from "../../assets/hero/edwin-560.webp";
import edwinPhone from "../../assets/hero/edwin-phone.webp";
import lunea from "../../assets/hero/lunea-1040.webp";
import luneaSm from "../../assets/hero/lunea-560.webp";
import luneaPhone from "../../assets/hero/lunea-phone.webp";

// The hero's object is the work itself: a deck of the real stores, each a browser
// window (a real screenshot of the live site, scripts/covers/.shots) with the
// phone version in front. The front card cycles every few seconds; the clock is
// the CSS progress bar under the caption (its animationend advances the deck),
// so pausing it on hover, focus, off screen or with the pause button stops the
// deck exactly where it is. With reduced motion it never starts.
const SHOTS = {
  "carhartt-wip-b2b": [carhartt, carharttSm, carharttPhone],
  "lunea-home": [lunea, luneaSm, luneaPhone],
  anita: [anita, anitaSm, anitaPhone],
  "edwin-europe": [edwin, edwinSm, edwinPhone],
};
export const DECK = Object.keys(SHOTS).map((slug) => {
  const p = projects.find((x) => x.slug === slug);
  const [lg, sm, phone] = SHOTS[slug];
  return { ...p, lg, sm, phone, domain: new URL(p.href).hostname.replace(/^www\./, "") };
});
const N = DECK.length;
const pad = (n) => String(n).padStart(2, "0");

const HeroDeck = forwardRef(({ className = "", style }, ref) => {
  const { t, lang } = useLanguage();
  const root = useRef(null);
  const [active, setActive] = useState(0);
  // Off until mounted (the prerendered HTML is still), and never with reduced motion
  const [autoplay, setAutoplay] = useState(false);
  const [holds, setHolds] = useState({});
  const [open, setOpen] = useState(false);
  const [announce, setAnnounce] = useState("");
  const running = autoplay && !Object.values(holds).some(Boolean);

  const hold = useCallback((key, on) => setHolds((h) => (h[key] === on ? h : { ...h, [key]: on })), []);
  const go = useCallback(
    (i, say = true) => {
      const next = (i + N) % N;
      setActive(next);
      if (say) setAnnounce(`${pad(next + 1)} / ${pad(N)}: ${DECK[next].title}`);
    },
    []
  );

  // The live stores under the hero bring their card to the front while hovered
  useImperativeHandle(ref, () => ({
    show: (slug) => {
      const i = DECK.findIndex((s) => s.slug === slug);
      hold("external", i >= 0);
      if (i >= 0) go(i, false);
    },
  }));

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoplay(true);
    const onVisibility = () => hold("hidden", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [hold]);

  // Pointer tilt (desktop) and the deck tipping back as it leaves the top of the
  // screen (all devices; measured from the deck itself, since under xl it sits low
  // in the hero): CSS variables, read in frame.read and written in frame.render
  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      hold("offscreen", !visible);
      if (visible) schedule();
    });
    let visible = false;
    let queued = false;
    let x = 0;
    let y = 0;
    let top = 0;
    let vh = 1;
    const last = {};
    const set = (k, v) => {
      if (last[k] !== v) {
        last[k] = v;
        el.style.setProperty(`--${k}`, v);
      }
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const read = () => {
      top = el.getBoundingClientRect().top;
      vh = window.innerHeight;
    };
    const render = () => {
      queued = false;
      set("s", Math.min(1, Math.max(0, (vh * 0.15 - top) / vh)).toFixed(3));
      if (fine) {
        set("px", x.toFixed(3));
        set("py", y.toFixed(3));
      }
    };
    const schedule = () => {
      if (!visible || queued || reduce) return;
      queued = true;
      frame.read(read);
      frame.render(render);
    };
    const onMove = (e) => {
      x = (e.clientX / window.innerWidth) * 2 - 1;
      y = (e.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };
    io.observe(el);
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
    };
  }, [hold]);

  const front = DECK[active];
  const openCase = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("project:open", { detail: front.id }));
  };

  return (
    <div
      ref={root}
      className={`deck ${className}`}
      style={style}
      data-open={open || undefined}
      role="region"
      aria-roledescription={t("home.deck.roledescription")}
      aria-label={t("home.deck.label")}
      onFocus={() => hold("focus", true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) hold("focus", false);
      }}
    >
      {/* The cards repeat the caption below, so they are hidden from screen readers
          and out of the tab order; a click brings a card forward, or opens the front one */}
      <div
        className="deck-stage"
        aria-hidden="true"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          hold("hover", true);
          setOpen(true);
        }}
        onPointerLeave={() => {
          hold("hover", false);
          setOpen(false);
        }}
      >
        <div className="deck-scene">
          {DECK.map((store, i) => {
            const d = (i - active + N) % N;
            return (
              <div
                key={store.slug}
                className="deck-card"
                style={{ "--pos": d }}
                data-front={d === 0 || undefined}
                onClick={(e) => (d === 0 ? openCase(e) : go(i))}
              >
                <div className="deck-window">
                  <div className="deck-bar">
                    <span className="deck-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="deck-url">
                      <span className="deck-live" />
                      {store.domain}
                    </span>
                  </div>
                  <img
                    src={store.lg}
                    srcSet={`${store.sm} 560w, ${store.lg} 1040w`}
                    // The rendered width: about 68vw on phones, 60vw on tablets, 390px
                    // from xl (measured). Too large a guess sent phones the 1040 file.
                    sizes="(min-width: 1280px) 390px, (min-width: 768px) 60vw, 68vw"
                    width="1040"
                    height="650"
                    alt={t("home.deck.desktopAlt").replace("{title}", store.title)}
                    // Every window is in the first screen (any one of them can be the
                    // LCP): lazy loading only delayed them. The front one goes first.
                    loading="eager"
                    fetchpriority={i === 0 ? "high" : undefined}
                    decoding="async"
                    className="deck-shot"
                  />
                </div>
                <img
                  src={store.phone}
                  width="240"
                  height="480"
                  alt={t("home.deck.phoneAlt").replace("{title}", store.title)}
                  loading="lazy"
                  decoding="async"
                  className="deck-phone"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="deck-caption">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[0.72rem] text-muted">
              <span className="text-fg">{pad(active + 1)}</span> / {pad(N)}
              <span className="ml-3 hidden sm:inline">{front.domain}</span>
            </p>
            <p className="mt-1.5 text-[1.05rem] font-semibold text-fg">{front.title}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" className="deck-btn" onClick={() => go(active - 1)} aria-label={t("home.deck.prev")}>
              <FiArrowLeft aria-hidden="true" />
            </button>
            <button type="button" className="deck-btn" onClick={() => go(active + 1)} aria-label={t("home.deck.next")}>
              <FiArrowRight aria-hidden="true" />
            </button>
            <button
              type="button"
              className="deck-btn"
              onClick={() => setAutoplay((on) => !on)}
              aria-label={autoplay ? t("home.deck.pause") : t("home.deck.play")}
              aria-pressed={!autoplay}
            >
              {autoplay ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
            </button>
          </div>
        </div>
        <p className="mt-2 max-w-[34rem] text-[0.92rem] leading-relaxed text-muted">{t(`home.deck.proof.${front.slug}`)}</p>
        <a href={caseStudyPath(lang, front.slug)} onClick={openCase} className="text-link mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[0.92rem]">
          {t("home.deck.open")}
          <span className="sr-only">: {front.title}</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
        {/* The deck's clock: a hairline that fills, then hands over to the next store */}
        <div className="deck-track" aria-hidden="true">
          <span
            key={active}
            className={`deck-progress${autoplay ? " is-on" : ""}`}
            style={{ animationPlayState: running ? "running" : "paused" }}
            onAnimationEnd={() => go(active + 1, false)}
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
      </div>
    </div>
  );
});

export default HeroDeck;
