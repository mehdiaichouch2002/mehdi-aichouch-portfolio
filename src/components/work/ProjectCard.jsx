import { memo, useEffect, useRef, useState } from "react";
import { m, useMotionValue, useScroll, useTransform } from "motion/react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import usePointerCard from "../../hooks/usePointerCard";
import Receipt from "./Receipt";
import { caseStudyPath } from "../../data/site";
import { projectUses } from "../../data/skillUses";
import { DUR, EASE, fadeUp } from "../../lib/motion";
import { supportsScrollTimeline } from "../../lib/scrollTimeline";

export const hostname = (url) => new URL(url).hostname.replace(/^www\./, "");

// Live sites have real screenshots as covers, the other projects a drawn cover
export const coverAlt = (project, t) =>
  t(project.category === "commercial" || project.category === "freelance" || project.hosted ? "portfolio.screenshotAlt" : "portfolio.coverAlt").replace("{title}", project.title);

export const TechList = ({ tech, className = "" }) => (
  <ul className={`flex flex-wrap gap-1.5 ${className}`}>
    {tech.map((name) => (
      <li key={name} className="chip">
        {name}
      </li>
    ))}
  </ul>
);

// What opens a project's dialog. A project with a case study opens from a real link
// to its URL (/work/<slug>), so crawlers find the page and a middle click opens it
// in a new tab; a plain click stays on the page and opens the dialog.
export const OpenControl = ({ project, lang, onOpen, className, children }) =>
  project.slug ? (
    <a
      href={caseStudyPath(lang, project.slug)}
      data-case={project.slug}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onOpen(project, e.currentTarget);
      }}
      className={className}
    >
      {children}
    </a>
  ) : (
    <button onClick={(e) => onOpen(project, e.currentTarget)} className={className}>
      {children}
    </button>
  );

const inView = { once: true, margin: "0px 0px -12% 0px" };

// Image entrance: a curtain lifts off while the picture settles from a slight zoom.
// Client cards also drift a little with the scroll (parallax); the extra scale gives
// the drift room so no edge ever shows. Transform only.
// srcTall: a taller cover for the featured card, whose box is roughly square from lg up.
// Client stores (parallax) stay in full colour: their brand photography is the proof;
// the other covers get the halftone screen.
// The parallax is a pure function of the scroll: a CSS view timeline where the
// browser has one (.parallax-css, on the individual translate property so it
// composes with Motion's scale), else Motion's useScroll on the card. Either way
// the element stays the same m.div (swapping elements after hydration remounted the
// cover under its shared layoutId, which made React drop the hydration of a case
// study opened by its URL), and covers without parallax only follow the page's
// scroll, which costs nothing.
const MediaImage = ({ src, srcTall, alt, parallax }) => {
  const ref = useRef(null);
  const rest = parallax ? 1.12 : 1;
  // After mount only: the first render matches the prerendered HTML
  const [css, setCss] = useState(false);
  useEffect(() => setCss(supportsScrollTimeline()), []);
  const motionParallax = parallax && !css;
  const { scrollYProgress } = useScroll({ target: motionParallax ? ref : undefined, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const still = useMotionValue("0%");

  const layer = (
    <m.div
      className={`${parallax ? (css ? "parallax-css " : "") : "halftone "}h-full w-full`}
      style={{ y: motionParallax ? drift : still }}
      initial={{ scale: rest + 0.14 }}
      whileInView={{ scale: rest }}
      viewport={inView}
      transition={{ duration: DUR.slow * 1.1, ease: EASE }}
    >
      <picture>
        {srcTall && <source media="(min-width: 1024px)" srcSet={srcTall} width="1200" height="1050" />}
        <img
          src={src}
          alt={alt}
          width="1200"
          height="630"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-base ease-out group-hover:scale-[1.03] group-hover:will-change-transform"
        />
      </picture>
    </m.div>
  );

  return (
    <div ref={ref} className="h-full w-full">
      {layer}
      <m.span
        className="absolute inset-0 origin-top bg-surface-2"
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={inView}
        transition={{ duration: DUR.slow * 0.8, ease: EASE, delay: 0.05 }}
        aria-hidden="true"
      />
    </div>
  );
};

// The whole card opens the case study (a stretched button covers it);
// the external link sits above that layer so it stays independently clickable.
// wide: a full-row card (image beside the text from lg), for a store that would
// otherwise sit alone under the bento
const ProjectCard = ({ project, onOpen, onHover, featured = false, wide = false, index = 0, className = "" }) => {
  const { t, lang } = useLanguage();
  // Spotlight only: a spring tilt trailed the pointer and made big cards feel heavy
  const { glow, handlers } = usePointerCard();
  const isClient = !!project.store;
  // Client stores and other hosted projects link to the live site, the rest to GitHub
  const isLive = isClient || project.hosted;
  const cta = isClient ? t("portfolio.caseStudy") : t("portfolio.details");

  // Cursor pill (Portfolio's CursorPill): shown over the card, hidden over its own link
  const hover = {
    onPointerMove: (e) => {
      handlers.onPointerMove(e);
      // Hidden over the card's own outside links; the case study link (data-case)
      // covers the whole card, so it must not count, or the pill never shows
      onHover?.(e.target.closest("a:not([data-case])") ? null : cta, e);
    },
    onPointerLeave: (e) => {
      handlers.onPointerLeave(e);
      onHover?.(null, e);
    },
  };

  return (
    <m.article
      {...fadeUp((index % 3) * 0.08)}
      {...handlers}
      {...hover}
      data-uses={projectUses(project.id)}
      className={`card spotlight group flex flex-col overflow-hidden transition-colors duration-fast ease-out hover:border-line-strong ${wide ? "lg:flex-row" : ""} ${className}`}
    >
      <span ref={glow} className="spot-glow" aria-hidden="true" />
      <m.div
        layoutId={`media-${project.id}`}
        className={`relative overflow-hidden border-b border-line bg-surface-2 ${featured ? "aspect-[1200/630] lg:aspect-auto lg:flex-1" : wide ? "aspect-[1200/630] lg:w-[62%] lg:shrink-0 lg:border-b-0 lg:border-r" : "aspect-[1200/630]"}`}
      >
        <MediaImage src={project.src} srcTall={featured ? project.srcTall : undefined} alt={coverAlt(project, t)} parallax={isClient} />
        {project.receiptKey && <Receipt receiptKey={project.receiptKey} variant="overlay" />}
      </m.div>

      <div className={`flex flex-col ${featured ? "p-6 md:p-8" : wide ? "p-5 md:p-6 lg:flex-1 lg:justify-center lg:p-8" : "p-5 md:p-6"}`}>
        <div className="flex items-center justify-between gap-4">
          {isLive ? (
            <p className="inline-flex items-center gap-2 text-[0.85rem] text-live">
              <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
              {t("portfolio.live")}
            </p>
          ) : (
            <p className="text-[0.85rem] text-muted">GitHub</p>
          )}
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[0.75rem] text-muted transition-colors duration-fast hover:text-accent"
          >
            {isLive ? hostname(project.href) : <><FiGithub aria-hidden="true" /> {t("portfolio.viewCode")}</>}
            {isLive && <FiArrowUpRight aria-hidden="true" />}
            <span className="sr-only">
              : {project.title} ({t("portfolio.opensNewTab")})
            </span>
          </a>
        </div>

        <m.h4
          layoutId={`title-${project.id}`}
          className={`mt-2 tracking-[-0.03em] ${featured ? "text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.05]" : "text-[1.2rem] leading-snug"}`}
        >
          {project.title}
        </m.h4>
        {/* The small client cards carry the case study's one-sentence summary, not
            the long description: clamped, that one lost its key facts mid-sentence */}
        <p className={`mt-3 leading-[1.6] text-muted ${featured ? "max-w-[36rem]" : project.slug ? "text-[0.95rem]" : "line-clamp-3 text-[0.95rem]"}`}>
          {!featured && project.slug ? t(`caseStudies.${project.slug}.summary`) : t(`portfolio.projects.${project.descriptionKey}`)}
        </p>
        {project.receiptKey && <Receipt receiptKey={project.receiptKey} variant="inline" />}
        <TechList tech={project.tech} className="mt-5" />

        <OpenControl
          project={project}
          lang={lang}
          onOpen={onOpen}
          className="mt-5 self-start text-[0.95rem] font-semibold text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-fast group-hover:decoration-accent after:absolute after:inset-0 after:rounded-[inherit] after:content-['']"
        >
          {cta}
          <span className="sr-only">: {project.title}</span>
        </OpenControl>
      </div>
    </m.article>
  );
};

// Memoized: opening a case study re-renders Portfolio, and re-rendering every
// card with it made the click a long frame on phones (its props are stable)
export default memo(ProjectCard);
