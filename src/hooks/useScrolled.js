import { useState, useEffect } from "react";
import { cancelFrame, frame } from "motion/react";
import { whenIdle } from "../lib/idle";

// True once the page is scrolled past `threshold` px. Reads the scroll position in
// the read phase of Motion's frame loop (once per frame, before any style writes, so
// it never forces a style/layout pass) and only sets state when the answer flips.
const useScrolled = (threshold = 20) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = null;
    const update = () => {
      const next = window.scrollY > threshold;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };
    const onScroll = () => frame.read(update);
    // No read during the load: it forced a style and layout pass over the whole
    // document. Scroll events cover a #hash jump; one read once the page is idle
    // covers a scroll position the browser restored before this listener existed.
    window.addEventListener("scroll", onScroll, { passive: true });
    const cancelIdle = whenIdle(onScroll);
    return () => {
      cancelIdle();
      window.removeEventListener("scroll", onScroll);
      cancelFrame(update);
    };
  }, [threshold]);

  return scrolled;
};

export default useScrolled;
