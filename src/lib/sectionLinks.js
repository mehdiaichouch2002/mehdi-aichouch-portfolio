import { scrollToTarget } from "./smoothScroll";

// The address bar names pages (/, /fr, /work/<slug>), not scroll positions: a link
// to a section on this page (<a href="#skills">) scrolls there and leaves the URL
// alone, on every device. The href stays a real #anchor, so it works without
// JavaScript and crawlers can follow it.
//
// Left to the browser: modified clicks and links a handler already took
// (defaultPrevented, e.g. the case study links). Focus moves to the section, as
// after a native anchor jump, so the next Tab continues from there.
export const installSectionLinks = () => {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = e.target.closest?.('a[href^="#"]')?.getAttribute("href").slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target);
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
};
