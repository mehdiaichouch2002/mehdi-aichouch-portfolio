import { useRef } from "react";
import { hasFinePointer } from "../lib/motion";

// Cursor spotlight for cards. The glow is its own element (render <span
// ref={glow} className="spot-glow" />), moved with a transform written straight to
// its style: compositor only. Writing --mx/--my on the card instead made the
// browser restyle the card's whole subtree (and re-match the page's :has() rules)
// on every pointer move, seconds of style work per hover pass.
// The card's box is measured once on enter, in page coordinates, so a scroll
// under a still hover doesn't need a new measurement.
const usePointerCard = () => {
  const glow = useRef(null);
  const box = useRef(null);

  const onPointerEnter = (e) => {
    if (!hasFinePointer()) return;
    const r = e.currentTarget.getBoundingClientRect();
    box.current = { cx: r.left + window.scrollX + r.width / 2, cy: r.top + window.scrollY + r.height / 2 };
  };
  const onPointerMove = (e) => {
    if (!box.current) onPointerEnter(e);
    const b = box.current;
    if (!b || !glow.current) return;
    glow.current.style.transform = `translate3d(${e.pageX - b.cx}px, ${e.pageY - b.cy}px, 0)`;
  };
  const onPointerLeave = () => {
    box.current = null;
  };

  return { glow, handlers: { onPointerEnter, onPointerMove, onPointerLeave } };
};

export default usePointerCard;
