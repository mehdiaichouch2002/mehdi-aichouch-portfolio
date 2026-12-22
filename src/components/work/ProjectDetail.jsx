import { useEffect, useRef } from "react";
import { m, useIsPresent } from "motion/react";
import { FiArrowUpRight, FiGithub, FiX } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import { DUR, EASE } from "../../lib/motion";
import { coverAlt, hostname, TechList } from "./ProjectCard";
import CaseMedia from "./CaseMedia";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// A full case study: one-line result, context, the hard part, decisions with their
// reasons, and the result. Short sections, so it reads in 20 seconds or 2 minutes.
const CaseBody = ({ study, t }) => (
  <>
    <p className="mt-5 max-w-[40rem] text-[1.2rem] leading-[1.55] text-fg">{study.summary}</p>

    <h3 className="sr-only">{t("caseStudy.context")}</h3>
    <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-line py-6 sm:grid-cols-2">
      {study.context.map(([key, value]) => (
        <div key={key}>
          <dt className="text-[0.85rem] text-muted">{t(`caseStudy.${key}`)}</dt>
          <dd className="mt-1 text-[0.98rem] text-fg/90">{value}</dd>
        </div>
      ))}
    </dl>

    <h3 className="mt-10 text-[1.15rem] tracking-[-0.02em]">{t("caseStudy.challenge")}</h3>
    <p className="mt-3 max-w-[42rem] leading-[1.7] text-fg/85">{study.challenge}</p>

    <h3 className="mt-10 text-[1.15rem] tracking-[-0.02em]">{t("caseStudy.decisions")}</h3>
    <ol className="mt-4 space-y-5">
      {study.decisions.map(([what, why], i) => (
        <li key={what} className="grid grid-cols-[2rem_1fr] gap-x-2">
          <span className="font-mono text-[0.85rem] leading-[1.7] text-accent" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <p className="leading-[1.6] text-fg">{what}</p>
            <p className="mt-1 leading-[1.6] text-muted">
              <span className="text-fg/70">{t("caseStudy.why")}: </span>
              {why}
            </p>
          </div>
        </li>
      ))}
    </ol>

    <h3 className="mt-10 text-[1.15rem] tracking-[-0.02em]">{t("caseStudy.result")}</h3>
    <p className="mt-3 max-w-[42rem] leading-[1.7] text-fg/85">{study.result}</p>
  </>
);

// Case-study overlay. The image and title share a layoutId with the card,
// so they travel from the card into the dialog (and back on close).
const ProjectDetail = ({ project, onClose }) => {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const isClient = project.category === "commercial";
  const isStore = !!project.store;
  // Projects with a slug have a full case study (caseStudies.<slug>), with its own URL
  const study = project.slug ? t(`caseStudies.${project.slug}`) : null;
  const isCase = study && typeof study === "object";
  // False while the exit animation plays: from that moment it's no longer a dialog
  const isPresent = useIsPresent();

  useEffect(() => {
    if (!isPresent) return;
    closeRef.current?.focus({ preventScroll: true });
    document.body.classList.add("overflow-hidden");

    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      // Keep keyboard focus inside the dialog
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-hidden");
    };
  }, [onClose, isPresent]);

  const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6 ${isPresent ? "" : "pointer-events-none"}`}
      inert={isPresent ? undefined : ""}
    >
      <m.div
        {...fade}
        transition={{ duration: DUR.base, ease: EASE }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role={isPresent ? "dialog" : undefined}
        aria-modal={isPresent ? "true" : undefined}
        aria-hidden={isPresent ? undefined : "true"}
        aria-labelledby={`project-${project.id}-title`}
        className="relative max-h-[92dvh] w-full max-w-[880px] overflow-y-auto rounded-t-lg border border-line-strong bg-surface-2 shadow-panel sm:rounded-lg"
      >
        {isCase ? (
          // Pinned while the text slides up over it, coming apart as it does
          <m.div layoutId={`media-${project.id}`} className="sticky top-0 z-0 aspect-[1200/630] overflow-hidden border-b border-line bg-surface">
            <CaseMedia project={project} layers={study.layers} scrollRef={dialogRef} />
          </m.div>
        ) : (
          <m.div layoutId={`media-${project.id}`} className="relative aspect-[1200/630] overflow-hidden border-b border-line bg-surface">
            <img src={project.src} alt={coverAlt(project, t)} width="1200" height="630" decoding="async" className="h-full w-full object-cover" />
          </m.div>
        )}

        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-canvas/70 text-fg backdrop-blur transition-colors duration-fast hover:border-muted"
          aria-label={t("portfolio.close")}
        >
          <FiX size={20} aria-hidden="true" />
        </button>

        <div className="relative z-10 bg-surface-2 p-6 md:p-10">
          <p className="eyebrow">{isStore ? t("portfolio.caseStudy") : t(`portfolio.kind.${project.category}`)}</p>
          <m.h2
            layoutId={`title-${project.id}`}
            id={`project-${project.id}-title`}
            className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] tracking-[-0.04em]"
          >
            {project.title}
          </m.h2>

          <m.div {...fade} transition={{ duration: DUR.base, ease: EASE, delay: 0.12 }}>
            {isCase ? (
              <CaseBody study={study} t={t} />
            ) : (
              <>
                {isClient && (
                  <p className="mt-4 text-sm">
                    <span className="text-muted">{t("portfolio.role")}: </span>
                    <span className="text-fg">{t("portfolio.clientRole")}</span>
                  </p>
                )}
                <p className="mt-5 max-w-[42rem] text-[1.05rem] leading-[1.7] text-fg/85">
                  {t(`portfolio.projects.${project.descriptionKey}`)}
                </p>
                <TechList tech={project.tech} className="mt-6" />
              </>
            )}

            <a href={project.href} target="_blank" rel="noreferrer" className="btn-primary mt-8">
              {isStore || project.hosted ? (
                <>
                  {t(isStore ? "portfolio.visitStore" : "portfolio.visitSite")} · {hostname(project.href)}
                  <FiArrowUpRight aria-hidden="true" />
                </>
              ) : (
                <>
                  <FiGithub aria-hidden="true" />
                  {t("portfolio.viewCode")}
                </>
              )}
              <span className="sr-only">({t("portfolio.opensNewTab")})</span>
            </a>
          </m.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
