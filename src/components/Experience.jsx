import { useEffect, useRef, useState } from "react";
import { m, useAnimate, useScroll, useSpring } from "motion/react";
import { FiChevronDown } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import SectionHeader from "./common/SectionHeader";
import Reveal from "./motion/Reveal";
import { DUR, EASE } from "../lib/motion";
import { entryUses } from "../data/skillUses";
import { supportsScrollTimeline } from "../lib/scrollTimeline";

// The full list of a role's changes, behind a native <details>: closed in the
// prerendered HTML, works without JavaScript. With it, the list fades in when
// opened (opacity and transform only, skipped with reduced motion).
const AllChanges = ({ points, label }) => {
  const [scope, animate] = useAnimate();
  const onToggle = (e) => {
    if (!e.currentTarget.open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animate(scope.current, { opacity: [0, 1], y: [-6, 0] }, { duration: DUR.base, ease: EASE });
  };
  return (
    <details className="changes mt-4 max-w-[44rem]" onToggle={onToggle}>
      <summary className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[0.95rem] text-fg/80 transition-colors duration-fast hover:text-accent">
        {label}
        <FiChevronDown className="changes-chevron" aria-hidden="true" />
      </summary>
      <ul ref={scope} className="mt-2 space-y-2.5 border-l border-line pl-5">
        {points.map((point) => (
          <li key={point} className="leading-[1.65] text-fg/70">
            {point}
          </li>
        ))}
      </ul>
    </details>
  );
};

const Experience = () => {
  const { t } = useLanguage();
  const experience = t("experience");
  const education = t("education");
  const certification = t("certification");
  const listRef = useRef(null);
  // 0 → 1 while the list crosses the middle of the viewport; drives the accent line
  // (scaleY only). A CSS view timeline where the browser has one (.xp-line[data-css],
  // switched after mount), else Motion's useScroll with a spring.
  const [css, setCss] = useState(false);
  useEffect(() => setCss(supportsScrollTimeline()), []);
  const { scrollYProgress } = useScroll({ target: css ? undefined : listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="page grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
          <SectionHeader id="experience-title" title={t("timeline.title")} intro={t("timeline.intro")} />
        </div>

        <div>
          {/* Jobs keep their dates; diplomas below don't */}
          <ol ref={listRef} className="xp-list relative" data-css={css || undefined}>
            <span className="absolute bottom-2 left-[5px] top-2 w-px bg-line" aria-hidden="true" />
            {css ? (
              <span
                data-css=""
                className="xp-line absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/0"
                aria-hidden="true"
              />
            ) : (
              <m.span
                style={{ scaleY: progress }}
                className="xp-line absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/0"
                aria-hidden="true"
              />
            )}
            {experience.map((job) => (
              <Reveal as="li" key={job.id} data-uses={entryUses(job.id)} className="relative pb-14 pl-10 last:pb-0 sm:pl-12">
                <span className="absolute left-0 top-[0.4rem] h-[11px] w-[11px] rounded-full border border-line-strong bg-canvas" aria-hidden="true" />
                {/* Lights up as the accent line reaches it (the line runs at 60% of the viewport) */}
                <m.span
                  className="absolute left-0 top-[0.4rem] h-[11px] w-[11px] rounded-full border border-accent bg-accent shadow-[0_0_14px_rgb(var(--accent)/0.6)]"
                  initial={{ opacity: 0, scale: 0.3 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                  transition={{ duration: DUR.base, ease: EASE }}
                  aria-hidden="true"
                />
                {/* Each role is a release: version, date, then what it shipped */}
                <p className="flex flex-wrap items-baseline gap-x-3 text-[0.9rem] text-muted tabular-nums">
                  <span className="font-mono text-[0.8rem] text-fg">{job.version}</span>
                  {job.date}
                </p>
                <h3 className="mt-2 text-[1.3rem] leading-snug tracking-[-0.02em]">{job.role}</h3>
                <p className="mt-0.5 text-fg/70">{job.org}</p>
                {job.note && <p className="mt-1 text-sm text-muted">{job.note}</p>}
                <p className="mt-3 font-mono text-[0.78rem] leading-[1.6] text-muted">
                  <span className="sr-only">{t("timeline.added")} </span>
                  <span className="text-accent" aria-hidden="true">
                    +{" "}
                  </span>
                  {job.added}
                </p>
                {/* Outcomes first; the full list stays one click away */}
                <ul className="mt-4 max-w-[44rem] space-y-2.5">
                  {job.highlights.map((point) => (
                    <li key={point} className="relative pl-5 leading-[1.65] text-fg/85">
                      <span className="absolute left-0 top-[0.8em] h-px w-2.5 bg-muted" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                {job.points.length > 1 && (
                  <AllChanges points={job.points} label={t("timeline.allChanges").replace("{count}", job.points.length)} />
                )}
              </Reveal>
            ))}
          </ol>

          <div className="mt-20 grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <h3 className="eyebrow">{t("timeline.educationTitle")}</h3>
            </div>
            {education.map((item) => (
              <Reveal as="article" key={item.id} data-uses={entryUses(item.id)} className="card p-6">
                <h4 className="text-[1.05rem] leading-snug tracking-[-0.01em]">{item.degree}</h4>
                <p className="mt-1 text-sm text-fg/70">{item.org}</p>
                <p className="mt-3 text-[0.95rem] leading-[1.6] text-muted">{item.note}</p>
              </Reveal>
            ))}

            <div className="mt-8 md:col-span-2">
              <h3 className="eyebrow">{t("timeline.certificationTitle")}</h3>
            </div>
            <Reveal as="article" className="card p-6 md:col-span-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h4 className="text-[1.05rem] leading-snug tracking-[-0.01em]">{certification.name}</h4>
                <span className="chip border-accent/30 text-accent">{certification.status}</span>
              </div>
              <p className="mt-3 text-[0.95rem] leading-[1.6] text-muted">{certification.note}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
