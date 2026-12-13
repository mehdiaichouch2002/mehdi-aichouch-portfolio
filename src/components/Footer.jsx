import { useEffect, useState } from "react";
import { FiFacebook, FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { contactLinks, socialLinks } from "../data/contactLinks";
import { scrollToTarget } from "../lib/smoothScroll";

const fesTime = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());

// "It's 18:24 in Fès right now", refreshed twice a minute (text only, no animation).
// Hidden until mounted: the prerendered HTML can't know what time it is, and the
// first client render has to match it.
const LocalTime = ({ sentence, className }) => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(fesTime());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  const [before, after] = sentence.split("{time}");
  return (
    <p className={`${className} ${time ? "" : "invisible"}`}>
      {before}
      <span className="tabular-nums text-fg">{time || "00:00"}</span>
      {after}
    </p>
  );
};

// The X mark (Simple Icons, CC0), inline: importing it from react-icons/si added
// 27 kB to the main bundle
const XMark = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);
const PROFILE_ICONS = { LinkedIn: FiLinkedin, GitHub: FiGithub, X: XMark, Instagram: FiInstagram, Facebook: FiFacebook };

// A quiet close to the page, on the same grid as the sections: what he does and
// from where, the local time there, his profiles, and the way back up
const Footer = () => {
  const { t } = useLanguage();
  const toTop = () => {
    scrollToTarget(0);
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer className="border-t border-line">
      <div className="page flex flex-col gap-10 pb-12 pt-16 md:flex-row md:items-end md:justify-between md:gap-16 md:pt-20">
        <div className="max-w-[36rem]">
          <p className="text-[clamp(1.3rem,2.2vw,1.65rem)] leading-[1.35] tracking-[-0.02em] text-fg">{t("footer.closing")}</p>
          <LocalTime sentence={t("footer.localTime")} className="mt-4 text-muted" />
        </div>

        {/* Profiles as one quiet row of marks, the way product sites sign off: no
            heading, no arrows. The name is the accessible label and the tooltip. */}
        <ul aria-label={t("footer.profiles")} className="-ml-2.5 flex items-center gap-1 md:-mr-2.5 md:ml-0">
          {[...contactLinks, ...socialLinks].map(({ label, href }) => {
            const Icon = PROFILE_ICONS[label];
            return (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="me noreferrer"
                  title={label}
                  className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors duration-fast hover:text-fg focus-visible:text-fg"
                >
                  {/* X is a filled mark among outlines: a size smaller to weigh the same */}
                  <Icon size={label === "X" ? 16 : 19} aria-hidden="true" />
                  <span className="sr-only">
                    {label} ({t("portfolio.opensNewTab")})
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Left-aligned: the floating "Ask AI" button sits over the bottom right corner,
          and the bottom padding leaves room for it on small screens. The rule is inside
          .page so it spans the text column, not its padding. */}
      <div className="page pb-24 text-sm text-muted sm:pb-6">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line pt-6">
          <p>&copy; {new Date().getFullYear()} Mehdi Aichouch</p>
          <button
            onClick={toTop}
            className="min-h-[44px] underline decoration-line-strong underline-offset-4 transition-colors duration-fast hover:text-fg hover:decoration-accent"
          >
            {t("footer.backToTop")}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
