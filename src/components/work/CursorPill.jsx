import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { m, useMotionValue } from "motion/react";
import { DUR, EASE, hasFinePointer } from "../../lib/motion";

// "Case study" label that rides beside the cursor over project cards (mouse/trackpad
// only). The native cursor stays visible: the pill sits below and right of it and
// follows it directly, with no spring, so it never trails behind.
// The cards call show(label, event) / show(null) through a ref; position lives in
// motion values, so following the pointer never re-renders React.
const CursorPill = forwardRef((_, ref) => {
  // Decided after mount: the prerendered HTML has no pill, and the first render must match it
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(hasFinePointer()), []);
  const [label, setLabel] = useState(null);
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const lastLabel = useRef(null);
  const shown = useRef(""); // text kept during the fade-out

  useImperativeHandle(ref, () => ({
    show: (next, e) => {
      if (!enabled) return;
      if (next && !lastLabel.current && e) {
        // Appear where the pointer is, not sliding in from the last spot
        rawX.jump(e.clientX);
        rawY.jump(e.clientY);
      }
      if (next !== lastLabel.current) {
        lastLabel.current = next;
        if (next) shown.current = next;
        setLabel(next);
      }
    },
  }));

  useEffect(() => {
    if (!enabled || !label) return undefined;
    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    // Scrolling moves the page under a still pointer: hide until it moves again
    const onScroll = () => {
      lastLabel.current = null;
      setLabel(null);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled, label, rawX, rawY]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[55]"
      style={{ x: rawX, y: rawY }}
    >
      {/* Offset on its own element: motion's scale would overwrite the translate */}
      <div className="translate-x-[14px] translate-y-[18px]">
        <m.div
          className="origin-top-left whitespace-nowrap rounded-full bg-accent px-3 py-1.5 text-[0.78rem] font-semibold text-canvas shadow-glow"
          initial={false}
          animate={label ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
          transition={{ duration: DUR.fast, ease: EASE }}
        >
          {label ?? shown.current}
        </m.div>
      </div>
    </m.div>
  );
});

export default CursorPill;
