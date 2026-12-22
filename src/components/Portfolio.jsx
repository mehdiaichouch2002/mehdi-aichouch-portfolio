import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import projects from "../data/projects";
import { pageTitle, useLanguage } from "../context/LanguageContext";
import { caseStudyPath, langFromPath, langPath, slugFromPath } from "../data/site";
import SectionHeader from "./common/SectionHeader";
import ProjectCard from "./work/ProjectCard";
import ProjectRow from "./work/ProjectRow";
import ProjectDetail from "./work/ProjectDetail";
import CursorPill from "./work/CursorPill";

const clientWork = projects.filter((p) => p.store);
// Live sites first (they can be opened, not just read), then Magento modules:
// they're closest to the client work above
const isMagento = (p) => p.tech.includes("Magento 2");
const otherWork = projects
  .filter((p) => !p.store)
  .sort((a, b) => b.hosted - a.hosted || isMagento(b) - isMagento(a));
const INITIAL_VISIBLE = 6;
const bySlug = (slug) => (slug && projects.find((p) => p.slug === slug)) || null;

const Portfolio = () => {
  const [expanded, setExpanded] = useState(false);
  const { t, lang, initialPath } = useLanguage();
  // A case-study URL (/work/<slug>) opens with its case study over the page, in the
  // prerendered HTML too
  const [selected, setSelected] = useState(() => bySlug(slugFromPath(initialPath)));
  const triggerRef = useRef(null);
  // Whether the open case study pushed its own history entry (closing then goes Back)
  const pushedRef = useRef(false);
  const visible = expanded ? otherWork : otherWork.slice(0, INITIAL_VISIBLE);

  const open = useCallback(
    (project, trigger) => {
      pill.current?.show(null);
      triggerRef.current = trigger;
      // A transition: React renders the dialog in slices between frames instead of
      // one long task inside the click (a long frame on phones)
      startTransition(() => setSelected(project));
      if (project.slug && slugFromPath(window.location.pathname) !== project.slug) {
        window.history.pushState(null, "", caseStudyPath(lang, project.slug));
        pushedRef.current = true;
        document.title = pageTitle(lang, window.location.pathname);
      }
    },
    [lang]
  );
  const pill = useRef(null);
  const onHover = useCallback((label, e) => pill.current?.show(label, e), []);
  const close = useCallback(() => {
    const slug = slugFromPath(window.location.pathname);
    setSelected(null);
    if (slug && pushedRef.current) {
      // Opened from the page: closing is the same as Back
      pushedRef.current = false;
      window.history.back();
    } else if (slug) {
      // Landed on the case study's URL: the page behind it becomes the URL
      window.history.replaceState(null, "", langPath(lang));
      document.title = pageTitle(lang, window.location.pathname);
    }
    // Return focus to the card that opened the dialog, or to this project's card
    // when the visit started on the case study
    const trigger = triggerRef.current ?? (slug && document.querySelector(`[data-case="${slug}"]`));
    trigger?.focus({ preventScroll: !!triggerRef.current });
    triggerRef.current = null;
  }, [lang]);

  // The command palette opens projects by id
  useEffect(() => {
    const onOpen = (e) => {
      const project = projects.find((p) => p.id === e.detail);
      if (project) open(project, null);
    };
    window.addEventListener("project:open", onOpen);
    return () => window.removeEventListener("project:open", onOpen);
  }, [open]);

  // Back and Forward open and close case studies
  useEffect(() => {
    const onPop = () => {
      pushedRef.current = false;
      setSelected(bySlug(slugFromPath(window.location.pathname)));
      document.title = pageTitle(langFromPath(window.location.pathname), window.location.pathname);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="page">
        <SectionHeader id="work-title" title={t("portfolio.title")} intro={t("portfolio.description")} />

        <h3 className="eyebrow mt-16">{t("portfolio.clientTitle")}</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {clientWork.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={open}
              onHover={onHover}
              featured={i === 0}
              wide={i === 3}
              index={i}
              className={i === 0 ? "md:col-span-2 lg:row-span-2" : i === 3 ? "md:col-span-2 lg:col-span-3" : ""}
            />
          ))}
        </div>

        <div className="mt-24">
          <h3 className="text-[1.6rem] leading-tight tracking-[-0.03em]">{t("portfolio.otherTitle")}</h3>
          <p className="mt-2 max-w-[36rem] text-muted">{t("portfolio.otherDescription")}</p>
          {/* An index, not a second grid of cards. From lg the rows share the list's
              columns (subgrid), so stack and links line up from row to row. */}
          <ul className="mt-8 border-b border-line lg:grid lg:grid-cols-[9rem_1fr_15rem_auto] lg:gap-x-8">
            {visible.map((project) => (
              <ProjectRow key={project.id} project={project} onOpen={open} onHover={onHover} />
            ))}
          </ul>
          {otherWork.length > INITIAL_VISIBLE && (
            <button onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} className="btn-secondary mt-10">
              {expanded ? t("portfolio.showLess") : t("portfolio.showAll").replace("{count}", otherWork.length)}
            </button>
          )}
        </div>
      </div>

      <CursorPill ref={pill} />
      {/* initial={false}: a case study opened by its URL is in the HTML already and
          shows at once (its cover is the page's LCP), instead of fading in after
          hydration. Opening one from the page still animates. */}
      <AnimatePresence initial={false}>
        {selected && <ProjectDetail key={selected.id} project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
