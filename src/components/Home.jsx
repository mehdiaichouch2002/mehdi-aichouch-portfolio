import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import projects from "../data/projects";
import { useLanguage } from "../context/LanguageContext";
import { useResumeModal } from "../context/ResumeModalContext";
import HeroVisual from "./hero/HeroVisual";
import Magnetic from "./motion/Magnetic";
import RollText from "./motion/RollText";

const liveStores = projects.filter((p) => p.category === "commercial");
const hostname = (url) => new URL(url).hostname.replace(/^www\./, "");

// The subline names the four layers of the stack; each phrase carries data-layer,
// and hovering it lights that layer in HeroVisual (pure CSS, :has() in index.css)
const Subline = ({ parts }) =>
  parts.map((part, i) =>
    typeof part === "string" ? (
      part
    ) : (
      <span key={i} data-layer={part.layer} className="hero-layer">
        {part.text}
      </span>
    )
  );

const Home = () => {
  const { t } = useLanguage();
  const { open: openResume } = useResumeModal();
  const headline = t("home.headline");

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="page relative flex min-h-[100svh] flex-col pb-10 pt-[calc(var(--nav-h)+3rem)] md:pt-[calc(var(--nav-h)+3.5rem)]">
        {/* Grainy iridescent field seen through a pane of fluted glass, behind the stack */}
        <div className="pointer-events-none absolute -z-10 inset-0" aria-hidden="true">
          <div className="hero-aura -right-32 top-6 h-[420px] w-[460px] opacity-60 lg:right-[2%] lg:top-[16%] lg:h-[68%] lg:w-[44%] lg:opacity-100" />
          <div className="fluted -right-10 top-24 hidden h-[300px] w-[150px] opacity-70 sm:block lg:right-[9%] lg:top-[20%] lg:h-[58%] lg:w-[15%] lg:opacity-100" />
        </div>

        {/* On a phone, in the flow under the buttons, labels readable; on tablets
            decorative behind the copy; its own column on large screens */}
        <HeroVisual className="relative order-2 mx-auto -mb-4 mt-4 w-[min(96vw,420px)] md:pointer-events-none md:absolute md:-right-24 md:top-16 md:-z-10 md:order-none md:m-0 md:w-[min(110vw,520px)] md:opacity-40 lg:pointer-events-auto lg:z-0 lg:-right-6 lg:top-1/2 lg:w-[46%] lg:max-w-[620px] lg:-translate-y-1/2 lg:opacity-100" />

        {/* From lg the copy column's box covers the stack beside it: clicks go through
            to the stack's button, except on the column's own links, buttons and
            layer phrases */}
        <div className="order-1 my-auto lg:pointer-events-none lg:relative lg:z-10 lg:[&_.hero-layer]:pointer-events-auto lg:[&_a]:pointer-events-auto lg:[&_button]:pointer-events-auto">
          {/* The name is part of the h1 (it is what people search for), styled as the eyebrow */}
          <h1 id="hero-title">
            <span className="eyebrow hero-in block font-normal">{t("home.eyebrow")}</span>{" "}
            <span className="mt-6 block max-w-[15ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em] lg:max-w-[14.5ch]">
              {headline.map((line) => (
                <span key={line} className="rise-line">
                  <span>{line}</span>{" "}
                </span>
              ))}
            </span>
          </h1>

          <p className="mt-6 max-w-[30rem] text-[1.15rem] leading-relaxed text-muted md:text-[1.25rem]">
            <Subline parts={t("home.subline")} />
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "380ms" }}>
            <Magnetic>
              <a href="#portfolio" className="btn-primary group">
                <RollText>{t("home.cta")}</RollText>
                <FiArrowRight className="transition-transform duration-fast ease-out group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
            <a href="#contact" className="btn-secondary group">
              <RollText>{t("home.contactCta")}</RollText>
            </a>
            <button onClick={openResume} className="inline-flex min-h-[44px] items-center gap-2 px-3 text-[0.95rem] text-muted transition-colors duration-fast hover:text-fg">
              <FiDownload aria-hidden="true" />
              {t("home.resume")}
            </button>
          </div>

          <p className="hero-in mt-8 max-w-[44rem] font-mono text-[0.74rem] leading-relaxed text-muted" style={{ "--d": "480ms" }}>
            {t("home.availability")}
          </p>
        </div>

        <div className="hero-in order-3 mt-14 border-t border-line pt-5" style={{ "--d": "560ms" }}>
          <p className="eyebrow">{t("home.liveStores")}</p>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {liveStores.map((store) => (
              <li key={store.id}>
                <a
                  href={store.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-fg"
                >
                  <span className="h-2 w-2 rounded-full bg-live shadow-[0_0_10px_rgb(var(--live)/0.7)]" aria-hidden="true" />
                  {store.title}
                  <span className="hidden font-mono text-[0.72rem] font-normal text-muted transition-colors sm:inline duration-fast group-hover:text-fg">
                    {hostname(store.href)}
                  </span>
                  <FiArrowUpRight className="text-muted transition-transform duration-fast ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Home;
