import { useEffect } from "react";
import { m, useMotionValue, useScroll, useTransform } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { coverAlt } from "./ProjectCard";

// How far the dialog scrolls (px) for the cover to come fully apart
const SPREAD_PX = 360;
// Plate distance at full spread, in % of the cover's width (the scene scales with it)
const GAP = 7;

// The case study's cover, taken apart as the visitor reads: it stays pinned at the
// top of the dialog (sticky) while the text slides up over it, and with the
// dialog's scroll the flat screenshot tilts back and separates into the layers
// the project is built from (layers: three labels under the cover, top to bottom).
// At rest it is exactly the flat cover, so the shared-element transition from the
// card still lands on the same picture. Transform and opacity only.
// Reduced motion: shown already apart, nothing follows the scroll. That is decided
// after mount, so the first render matches the prerendered HTML.
const CaseMedia = ({ project, layers, scrollRef }) => {
  const { t } = useLanguage();
  const { scrollY } = useScroll({ container: scrollRef });
  const forced = useMotionValue(0);
  const spread = useTransform([scrollY, forced], ([y, f]) => Math.max(f, Math.min(1, y / SPREAD_PX)));

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) forced.set(1);
  }, [forced]);

  const scene = useTransform(spread, (v) => `rotateX(${v * 52}deg) rotateZ(${v * -24}deg) scale(${1 - v * 0.42})`);
  // Top plate (the screenshot) rises, the layers below it sink, evenly spaced
  const plates = [0, 1, 2, 3].map((i) => (v) => `translate3d(0, 0, ${(1.5 - i) * v * GAP}cqw)`);
  const z0 = useTransform(spread, plates[0]);
  const z1 = useTransform(spread, plates[1]);
  const z2 = useTransform(spread, plates[2]);
  const z3 = useTransform(spread, plates[3]);
  const glass = useTransform(spread, [0, 0.35], [0, 1]);

  return (
    <div className="cx-root">
      <m.div className="cx-scene" style={{ transform: scene }}>
        {[z3, z2, z1].map((z, i) => (
          <m.div key={layers[2 - i]} className="cx-plate cx-glass" style={{ transform: z, opacity: glass }}>
            <span className="cx-label">{layers[2 - i]}</span>
          </m.div>
        ))}
        <m.div className="cx-plate cx-cover" style={{ transform: z0 }}>
          <img src={project.src} alt={coverAlt(project, t)} width="1200" height="630" decoding="async" />
        </m.div>
      </m.div>
    </div>
  );
};

export default CaseMedia;
