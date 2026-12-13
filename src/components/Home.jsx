import { useRef } from "react";
import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import projects from "../data/projects";
import { useLanguage } from "../context/LanguageContext";
import { useResumeModal } from "../context/ResumeModalContext";
import HeroDeck from "./hero/HeroDeck";
import Magnetic from "./motion/Magnetic";
import RollText from "./motion/RollText";

const liveStores = projects.filter((p) => p.category === "commercial");
const hostname = (url) => new URL(url).hostname.replace(/^www\./, "");

// The subline's phrases name what he builds, a shade brighter than the words between
const Subline = ({ parts }) =>
  parts.map((part, i) =>
    typeof part === "string" ? (
      part
    ) : (
      <span key={i} className="text-fg">
        {part.text}
      </span>
    )
  );

const Home = () => {
  const { t } = useLanguage();
  const { open: openResume } = useResumeModal();
  const headline = t("home.headline");
  const deck = useRef(null);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="page relative flex min-h-[100svh] flex-col pb-10 pt-[calc(var(--nav-h)+3rem)] md:pt-[calc(var(--nav-h)+3.5rem)]">
        {/* Grainy iridescent field behind the deck of stores */}
        <div className="pointer-events-none absolute -z-10 inset-0" aria-hidden="true">
          <div className="hero-aura bottom-[22%] left-1/2 h-[380px] w-[min(90vw,520px)] -translate-x-1/2 opacity-50 xl:bottom-auto xl:left-auto xl:right-[2%] xl:top-[18%] xl:h-[64%] xl:w-[46%] xl:translate-x-0 xl:opacity-90" />
        </div>

        {/* Copy, then the deck of real stores: under the copy up to xl, its own column from xl */}
        <div className="my-auto grid items-center gap-12 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] xl:gap-14">
        <div>
          {/* The name is part of the h1 (it is what people search for), styled as the eyebrow */}
          <h1 id="hero-title">
            <span className="eyebrow hero-in block font-normal">{t("home.eyebrow")}</span>{" "}
            <span className="mt-6 block max-w-[15ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em] lg:max-w-[14.5ch] xl:text-[clamp(3.4rem,4.5vw,4.5rem)]">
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

        <HeroDeck ref={deck} className="hero-in mx-auto w-full max-w-[600px] xl:max-w-none" style={{ "--d": "300ms" }} />
        </div>

        <div className="hero-in mt-14 border-t border-line pt-5" style={{ "--d": "560ms" }}>
          <p className="eyebrow">{t("home.liveStores")}</p>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {liveStores.map((store) => (
              <li key={store.id}>
                <a
                  href={store.href}
                  target="_blank"
                  rel="noreferrer"
                  onPointerEnter={(e) => e.pointerType === "mouse" && deck.current?.show(store.slug)}
                  onPointerLeave={() => deck.current?.show(null)}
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
