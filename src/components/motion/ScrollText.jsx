import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { supportsScrollTimeline } from "../../lib/scrollTimeline";

// One word whose opacity follows the scroll position. Opacity only, driven by a
// motion value, so scrolling never re-renders React.
const Word = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <m.span style={{ opacity }} className="inline">
      {children}
    </m.span>
  );
};

// Paragraph that "reads itself" as it scrolls through the viewport: words light up
// from dim to full. Split by word, never by letter. Plain text with reduced motion.
// Where the browser has CSS scroll timelines, each word is a CSS animation on the
// paragraph's view timeline (.st-word in index.css, same range as the Motion
// version), so scrolling writes nothing from JavaScript: the Motion version wrote
// the opacity of every word on every frame and restyled them all.
const ScrollText = ({ text, className = "" }) => {
  const ref = useRef(null);
  // Applied after mount: the first render has to match the prerendered HTML,
  // which is always the word-by-word Motion version
  const prefersReduced = useReducedMotion();
  const [reduce, setReduce] = useState(false);
  const [css, setCss] = useState(false);
  useEffect(() => setReduce(!!prefersReduced), [prefersReduced]);
  useEffect(() => setCss(supportsScrollTimeline()), []);
  const { scrollYProgress } = useScroll({ target: css ? undefined : ref, offset: ["start 85%", "end 50%"] });

  if (reduce) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  const words = text.split(" ");
  if (css) {
    return (
      <p ref={ref} className={`st ${className}`}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {words.map((w, i) => (
            <span key={i} className="st-word" style={{ "--a": i / words.length, "--b": (i + 1) / words.length }}>
              {w}
              {i < words.length - 1 && " "}
            </span>
          ))}
        </span>
      </p>
    );
  }
  return (
    <p ref={ref} className={className}>
      {/* Screen readers get the sentence once, not word by word */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
            {i < words.length - 1 && " "}
          </Word>
        ))}
      </span>
    </p>
  );
};

export default ScrollText;
