// CSS scroll-driven animations (animation-timeline: scroll() / view()) run off the
// main thread in Chromium and Safari. Where an effect is a pure function of the
// scroll position, it uses them when the browser has them and keeps the Motion
// version as the fallback. Checked after mount only (never during render: the
// first render has to match the prerendered HTML).
export const supportsScrollTimeline = () =>
  typeof CSS !== "undefined" && !!CSS.supports?.("animation-timeline: view()");
