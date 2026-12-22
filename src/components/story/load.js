// The walkthrough ("One order, end to end") is its own chunk. In the production
// build its HTML is prerendered, and React keeps that HTML as it is (the section
// stays dehydrated, which is fine: it is static until then) until the chunk
// arrives. The chunk is only fetched once the section comes within one viewport of
// the screen, so nobody who never scrolls that far pays for it.
//
// The prerender (Node) can't wait for a dynamic import: it puts the module on
// globalThis.__PRERENDER__ before rendering, and this hands it to React.lazy as an
// already resolved thenable, so the first render is synchronous.
export const loadOrderStory = () => {
  // eslint-disable-next-line no-undef
  const pre = typeof window === "undefined" ? globalThis.__PRERENDER__?.OrderStory : null;
  if (pre) return { then: (resolve) => resolve(pre) };
  const el = typeof document !== "undefined" && document.getElementById("order");
  // Dev server and tests: nothing was prerendered, load at once
  if (!el || typeof IntersectionObserver === "undefined") return import("./OrderStory");
  return new Promise((resolve) => {
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        resolve();
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
  }).then(() => import("./OrderStory"));
};
