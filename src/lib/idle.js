// Runs `fn` once the browser is idle, or after `fallback` ms where there is no
// requestIdleCallback (Safari). `timeout` caps the wait on a busy page. Returns
// a function that cancels it, for effect cleanups.
export const whenIdle = (fn, { timeout = 2000, fallback = 600 } = {}) => {
  if (typeof window === "undefined") return () => {};
  if (window.requestIdleCallback) {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(fn, fallback);
  return () => clearTimeout(id);
};
