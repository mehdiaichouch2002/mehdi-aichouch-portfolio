import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import SectionHeader from "./common/SectionHeader";
import projects from "../data/projects";
import SKILL_USES, { skillToken } from "../data/skillUses";
import { caseStudyPath } from "../data/site";

// Mirrors the Skills section of the resume PDFs in public/.
export const SKILL_GROUPS = {
  ecommerce: [
    "Shopify", "Liquid", "Horizon theme", "Magento 2 / Adobe Commerce", "Hyvä Theme", "Bagisto", "Adyen / Apple Pay", "PayPal",
    "Multilingual and RTL stores",
  ],
  backend: ["PHP 8", "Laravel", "Java / Spring Boot", "C# / .NET", "Python", "OOP", "Design patterns"],
  frontend: [
    "React", "JavaScript (ES6+)", "Alpine.js", "Tailwind CSS", "Knockout.js", "HTML5 / CSS3", "Responsive design",
  ],
  apis: ["REST API design", "OAuth2 / JWT", "Microsoft Entra ID SSO", "RBAC", "Third-party integrations (Amplience, Adyen)"],
  data: ["MySQL (query and index tuning)", "Elasticsearch / OpenSearch", "Redis", "Varnish", "Caching strategy"],
  devops: ["Docker", "Git / GitHub", "CI/CD pipelines", "Nginx", "Linux (Ubuntu)", "Composer", "Xdebug"],
  practices: ["Agile / Scrum", "Code review", "Refactoring legacy code", "Debugging in production"],
};

// Row order. Practices and spoken languages are set quieter than the tools.
const ORDER = ["ecommerce", "backend", "frontend", "apis", "data", "devops", "practices", "languages"];
const QUIET = new Set(["practices", "languages"]);

// Brand icons are ~65 kB of SVG paths, so they load in their own chunk once the
// page is idle. Until then each chip keeps an icon-sized gap (no layout shift).
const loadIcons = () => import("./skills/skillIcons");
const HAS_ICON = new Set([
  "Shopify", "Adyen / Apple Pay", "PayPal", "PHP 8", "Laravel", "Magento 2 / Adobe Commerce", "Java / Spring Boot", "C# / .NET", "Python", "React",
  "JavaScript (ES6+)", "Alpine.js", "Tailwind CSS", "HTML5 / CSS3", "OAuth2 / JWT", "MySQL (query and index tuning)",
  "Elasticsearch / OpenSearch", "Redis", "Docker", "Git / GitHub", "CI/CD pipelines", "Nginx", "Linux (Ubuntu)", "Composer",
]);

const useIdleIcons = () => {
  const [mod, setMod] = useState(null);
  useEffect(() => {
    let cancelled = false;
    const run = () => loadIcons().then((m) => !cancelled && setMod(m));
    const id = window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 3000 }) : setTimeout(run, 1500);
    return () => {
      cancelled = true;
      window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id);
    };
  }, []);
  return mod;
};

// While a tool is hovered, focused or tapped, everything on the page that isn't
// evidence for it dims (projects and timeline entries carry data-uses). One rule
// per tool, generated from the data, so hover needs no state. :has() can't be
// nested, hence [data-on] for taps. Attached once after mount as a constructed
// stylesheet: nothing to hydrate, and a browser (or jsdom) that can't parse it
// just goes without.
// Hover only counts on devices that really hover: a phone keeps :hover on the
// last thing tapped, which would hold the dimming after a second tap.
const DIM = "{opacity:.35!important}";
const tokens = Object.keys(SKILL_USES).map(skillToken);
const DIM_CSS =
  tokens
    .map((tok) => `main:has(.skill[data-skill="${tok}"][data-on],.skill[data-skill="${tok}"] :focus-visible) [data-uses]:not([data-uses~="${tok}"])${DIM}`)
    .join("") +
  `@media (hover:hover){${tokens
    .map((tok) => `main:has(.skill[data-skill="${tok}"]:hover) [data-uses]:not([data-uses~="${tok}"])${DIM}`)
    .join("")}}`;

const useDimRules = () => {
  useEffect(() => {
    let sheet;
    try {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(DIM_CSS);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    } catch {
      return undefined;
    }
    return () => {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
    };
  }, []);
};

const MAX_REFS = 3;

// The places a tool was used, strongest first: client stores, then jobs and
// diplomas, then other projects. Each is a link: a case study opens over the page,
// anything else scrolls to its section.
const useEvidence = () => {
  const { t, lang } = useLanguage();
  const entries = [...t("experience"), ...t("education")];
  return (skill) => {
    const uses = SKILL_USES[skill];
    if (!uses) return null;
    const own = (uses.projects ?? []).map((id) => projects.find((p) => p.id === id));
    const refs = [
      ...own.filter((p) => p.category === "commercial"),
      ...(uses.entries ?? []).map((id) => entries.find((e) => e.id === id)),
      ...own.filter((p) => p.category !== "commercial"),
    ].map((ref) =>
      "title" in ref
        ? { key: `p${ref.id}`, name: ref.title, href: ref.slug ? caseStudyPath(lang, ref.slug) : "#portfolio", slug: ref.slug }
        : { key: `e${ref.id}`, name: ref.short, href: "#experience" }
    );
    return refs;
  };
};

// A case study link opens the case study over the page (Portfolio listens for
// popstate) instead of loading its URL; modified clicks keep the browser's default
const openCase = (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  window.history.pushState(null, "", e.currentTarget.getAttribute("href"));
  window.dispatchEvent(new PopStateEvent("popstate"));
};

const Skills = () => {
  const { t } = useLanguage();
  const icons = useIdleIcons();
  const groups = { ...SKILL_GROUPS, languages: t("skills.spoken") };
  // Skill names stay in English except the plain-word ones listed in skills.terms
  const terms = t("skills.terms");
  const label = (skill) => terms?.[skill] ?? skill;
  const evidence = useEvidence();
  useDimRules();
  // The tool tapped open (touch) or clicked; hover and focus need no state
  const [active, setActive] = useState(null);

  return (
    <section id="skills" aria-labelledby="skills-title" className="section isolate overflow-x-clip">
      <div className="topo-bg pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="page">
        <SectionHeader id="skills-title" title={t("skills.title")} intro={t("skills.description")} />

        {/* A typeset list, not a grid of cards: one ruled row per area, the area on
            the left, its tools set as text on the right */}
        <ul className="mt-14 border-b border-line">
          {ORDER.map((group) => (
            // From md the bottom padding is the room the "Used in" line appears
            // in, so nothing moves on hover; on a phone the row makes room when a
            // tool is tapped (CSS)
            <li key={group} className="skill-row relative grid gap-x-10 gap-y-3 border-t border-line pb-6 pt-6 md:grid-cols-[13rem_1fr] md:pb-14 md:pt-7">
              <h3 className={`text-[1.05rem] tracking-[-0.01em] ${QUIET.has(group) ? "text-muted" : ""}`}>
                {t(`skills.groups.${group}`)}
              </h3>
              <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
                {groups[group].map((skill) => {
                  const Icon = icons?.ICONS[skill];
                  const refs = evidence(skill);
                  const tok = skillToken(skill);
                  const tone = QUIET.has(group) ? "text-muted" : "text-fg/90";
                  const name = (
                    <>
                      {HAS_ICON.has(skill) &&
                        (Icon ? (
                          <Icon
                            className="h-[0.95em] w-[0.95em] shrink-0"
                            style={{ color: icons.COLORS[skill] }}
                            aria-hidden="true"
                          />
                        ) : (
                          <span className="h-[0.95em] w-[0.95em] shrink-0" aria-hidden="true" />
                        ))}
                      {label(skill)}
                    </>
                  );
                  // Spoken languages are not tools: no evidence, plain text
                  if (!refs) {
                    return (
                      <li key={skill} className={`inline-flex items-center gap-2 text-[1.05rem] ${tone}`}>
                        {name}
                      </li>
                    );
                  }
                  const on = active === tok;
                  return (
                    <li key={skill} className="skill" data-skill={tok} data-on={on || undefined}>
                      <button
                        type="button"
                        aria-pressed={on}
                        aria-describedby={`uses-${tok}`}
                        onClick={() => setActive(on ? null : tok)}
                        className={`skill-tool inline-flex items-center gap-2 text-[1.05rem] ${tone}`}
                      >
                        {name}
                        <sup className="skill-count" aria-hidden="true">
                          {refs.length}
                        </sup>
                      </button>
                      <span id={`uses-${tok}`} className="skill-uses">
                        {t("skills.usedIn")}{" "}
                        {refs.slice(0, MAX_REFS).map((ref, i) => (
                          <span key={ref.key}>
                            {i > 0 && ", "}
                            <a href={ref.href} onClick={ref.slug ? openCase : undefined}>
                              {ref.name}
                            </a>
                          </span>
                        ))}
                        {refs.length > MAX_REFS && ` ${t("skills.more").replace("{count}", refs.length - MAX_REFS)}`}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
