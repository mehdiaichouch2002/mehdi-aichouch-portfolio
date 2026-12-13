import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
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
      <div className="page grid gap-12 pb-12 pt-16 md:grid-cols-[minmax(0,1fr)_auto] md:gap-20 md:pt-20">
        <div className="max-w-[36rem]">
          <p className="text-[clamp(1.3rem,2.2vw,1.65rem)] leading-[1.35] tracking-[-0.02em] text-fg">{t("footer.closing")}</p>
          <LocalTime sentence={t("footer.localTime")} className="mt-4 text-muted" />
        </div>

        <nav aria-labelledby="footer-elsewhere">
          <p id="footer-elsewhere" className="eyebrow">
            {t("footer.elsewhere")}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 md:flex-col">
            {[...contactLinks, ...socialLinks].map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="me noreferrer"
                  className="group inline-flex min-h-[40px] items-center gap-1.5 text-fg/85 transition-colors duration-fast hover:text-accent"
                >
                  {label}
                  <FiArrowUpRight
                    className="text-muted transition-transform duration-fast ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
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
