// Extra interactions for scripts/perf/motion-budget.js: each new scroll story or
// effect adds the gesture that exercises it, so the budget covers it.
//   { name, profiles?: ["desktop", "phone"], run: async (page, profile, cdp, { jumpTo, wait }) => {} }
module.exports = [
  {
    // "One order, end to end": scroll the pinned walkthrough from its top to Work
    name: "story scroll",
    run: async (page, profile, cdp, { wait }) => {
      const span = await page.evaluate(() => {
        const el = document.getElementById("order");
        if (!el) return 0; // an older build, measured through PERF_BUILD
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top - window.innerHeight, behavior: "instant" });
        return el.offsetHeight + window.innerHeight;
      });
      await wait(600); // the chunk loads within one viewport, then the story pins
      if (profile === "phone") {
        for (let y = 0; y < span; y += 600)
          await cdp.send("Input.synthesizeScrollGesture", { x: 195, y: 600, yDistance: -600, speed: 1800, gestureSourceType: "touch" });
      } else {
        await page.mouse.move(720, 450);
        for (let y = 0; y < span; y += 100) {
          await page.mouse.wheel({ deltaY: 100 });
          await wait(16);
        }
        await wait(600);
      }
    },
  },
];
