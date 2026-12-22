// Motion budget: a repeatable measure of animation smoothness and loading cost.
// Every change that adds motion has to pass it (see CLAUDE.md, "Performance gate").
//
//   npm i --no-save puppeteer-core          (once; Chrome itself is the system install)
//   CI=false npm run build
//   npm run perf:motion                      # check against scripts/perf/baseline.json
//   npm run perf:motion -- --write-baseline  # record a new baseline
//   npm run perf:motion -- --lighthouse      # also run Lighthouse mobile x3 (median)
//   npm run perf:motion -- --only=desktop    # one profile
//   npm run perf:motion -- --runs=3          # median of 3 runs (use it before trusting a phone failure)
//
// It serves build/ itself (port 5240), then for each profile runs the interactions
// below and records, per interaction:
//   - frame times: requestAnimationFrame deltas (p50, p95, max)
//   - Long Animation Frames (PerformanceObserver "long-animation-frame"): count, longest
//   - style recalculation and layout time, from a DevTools trace
// It fails when an interaction's p95 frame is over 17 ms on desktop or 34 ms on the
// throttled phone, when any LoAF has over 100 ms of main-thread work, or when the
// main bundle grows by more than 3 kB gzip against the baseline. An interaction that
// was already over a budget when the baseline was written (listed there) fails only
// if it gets worse than its baseline by more than 25% (noise between runs is about
// that on the throttled phone). CHROME overrides the Chrome path.
const puppeteer = require("puppeteer-core");
const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { spawn } = require("child_process");

const ROOT = path.join(__dirname, "..", "..");
const BUILD = process.env.PERF_BUILD ? path.resolve(process.env.PERF_BUILD) : path.join(ROOT, "build");
const BASELINE = path.join(__dirname, "baseline.json");
const PORT = 5240;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";

const args = process.argv.slice(2);
const WRITE = args.includes("--write-baseline");
const LIGHTHOUSE = args.includes("--lighthouse") || args.includes("--lighthouse-only") || WRITE;
const DEBUG = args.includes("--debug");
// --runs=N: run each profile N times and keep the median of every number (the
// throttled phone varies a lot between runs). The baseline is written from 3.
const RUNS = Number((args.find((a) => a.startsWith("--runs=")) || "").split("=")[1]) || (WRITE ? 3 : 1);
// --lighthouse-only: skip the frame measurements (with --write-baseline, only the
// baseline's Lighthouse numbers are replaced)
const LH_ONLY = args.includes("--lighthouse-only");
const ONLY = (args.find((a) => a.startsWith("--only=")) || "").split("=")[1];

const PROFILES = {
  desktop: {
    viewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
    cpu: 1,
    p95: 17,
  },
  phone: {
    viewport: { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
    cpu: 4,
    p95: 34,
  },
};
// Fails on main-thread work over this in one frame (see loafs[].work)
const LOAF_MAX = 100;
const BUNDLE_SLACK = 3 * 1024;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- static server for build/ (clean URLs like Vercel: /fr, /work/<slug>) ----------
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".txt": "text/plain",
  ".xml": "application/xml",
};
// Compressed like Vercel serves it (gzip here, brotli there): uncompressed, the
// main bundle alone took seconds over Lighthouse's throttled network
const COMPRESS = new Set([".html", ".js", ".css", ".json", ".svg", ".txt", ".xml"]);
const gzCache = new Map();
const serve = () =>
  new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = decodeURIComponent(req.url.split("?")[0].split("#")[0]);
      const candidates = [url, path.posix.join(url, "index.html")];
      for (const c of candidates) {
        const file = path.join(BUILD, c);
        if (file.startsWith(BUILD) && fs.existsSync(file) && fs.statSync(file).isFile()) {
          const type = TYPES[path.extname(file)] || "application/octet-stream";
          if (COMPRESS.has(path.extname(file)) && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
            if (!gzCache.has(file)) gzCache.set(file, zlib.gzipSync(fs.readFileSync(file), { level: 9 }));
            res.writeHead(200, { "Content-Type": type, "Content-Encoding": "gzip", Vary: "Accept-Encoding" });
            res.end(gzCache.get(file));
            return;
          }
          res.writeHead(200, { "Content-Type": type });
          fs.createReadStream(file).pipe(res);
          return;
        }
      }
      res.writeHead(404, { "Content-Type": "text/html" });
      fs.createReadStream(path.join(BUILD, "404.html")).pipe(res);
    });
    server.listen(PORT, "127.0.0.1", () => resolve(server));
  });

// ---------- bundle weight ----------
const bundleSizes = () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(BUILD, "asset-manifest.json"), "utf8"));
  const gz = (rel) => zlib.gzipSync(fs.readFileSync(path.join(BUILD, rel)), { level: 9 }).length;
  const js = manifest.files["main.js"];
  const css = manifest.files["main.css"];
  return { mainJsGzip: gz(js), mainCssGzip: gz(css) };
};

// ---------- in-page instrumentation ----------
// Runs before any page script: a rAF loop that records frame deltas, and a LoAF observer.
const INSTRUMENT = () => {
  window.__perf = { frames: [], loafs: [], on: false };
  let last = 0;
  const loop = (t) => {
    if (window.__perf.on && last) window.__perf.frames.push(t - last);
    last = t;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  try {
    new PerformanceObserver((list) => {
      if (!window.__perf.on) return;
      for (const e of list.getEntries()) {
        const scripts = (e.scripts || []).reduce((sum, sc) => sum + sc.duration, 0);
        const rendering = e.renderStart ? e.startTime + e.duration - e.renderStart : 0;
        window.__perf.loafs.push({
          duration: Math.round(e.duration),
          // Main-thread work in the frame (scripts + rendering). A long frame whose
          // main thread sat idle was waiting on raster/GPU: it shows up in the frame
          // times, but it is not code to fix on the main thread.
          work: Math.round(Math.max(e.blockingDuration ? e.duration : 0, scripts + rendering)),
          blocking: Math.round(e.blockingDuration || 0),
          // Where the time went: before rendering (tasks, rAF), then style+layout, then paint
          toRender: Math.round((e.renderStart || e.startTime) - e.startTime),
          render: Math.round(e.styleAndLayoutStart ? e.styleAndLayoutStart - e.renderStart : 0),
          styleLayout: Math.round(e.styleAndLayoutStart ? e.startTime + e.duration - e.styleAndLayoutStart : 0),
          scripts: (e.scripts || []).slice(0, 3).map((s) => `${s.invoker || s.name} ${Math.round(s.duration)}ms`),
        });
      }
    }).observe({ type: "long-animation-frame", buffered: false });
  } catch (_) {
    /* LoAF unsupported: only frame times */
  }
};

const percentile = (arr, p) => {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))];
};

const TRACE_CATEGORIES = ["devtools.timeline", "disabled-by-default-devtools.timeline"];

// Style recalc (UpdateLayoutTree / RecalculateStyles) and Layout time from a trace, in ms
const traceTotals = (buffer) => {
  const { traceEvents = [] } = JSON.parse(Buffer.from(buffer).toString("utf8"));
  let style = 0;
  let layout = 0;
  const big = [];
  for (const e of traceEvents) {
    if (e.ph !== "X" || !e.dur) continue;
    if (e.name === "UpdateLayoutTree" || e.name === "RecalculateStyles") {
      style += e.dur;
      big.push({ ms: e.dur / 1000, elements: e.args?.elementCount ?? e.args?.data?.elementCount });
    } else if (e.name === "Layout") layout += e.dur;
  }
  if (DEBUG) {
    // The longest main-thread tasks, broken down by what ran inside them
    const main = traceEvents.find((e) => e.name === "thread_name" && e.args?.name === "CrRendererMain");
    const onMain = traceEvents.filter((e) => e.ph === "X" && main && e.pid === main.pid && e.tid === main.tid);
    const tasks = onMain.filter((e) => e.name === "RunTask" && e.dur > 50000).sort((a, b) => b.dur - a.dur).slice(0, 3);
    for (const t of tasks) {
      const by = {};
      for (const e of onMain)
        if (e !== t && e.ts >= t.ts && e.ts + e.dur <= t.ts + t.dur && e.name !== "RunTask") by[e.name] = (by[e.name] || 0) + e.dur;
      const top = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 6);
      console.log(`    task ${(t.dur / 1000).toFixed(0)}ms: ${top.map(([n, d]) => `${n} ${(d / 1000).toFixed(1)}`).join(", ")}`);
    }
    big.sort((a, b) => b.ms - a.ms);
    const n = big.length;
    console.log(`    style passes: ${n}, top: ${big.slice(0, 6).map((b) => `${b.ms.toFixed(1)}ms/${b.elements}el`).join(", ")}`);
  }
  return { styleMs: Math.round(style / 100) / 10, layoutMs: Math.round(layout / 100) / 10 };
};

// Runs one interaction with frame, LoAF and trace recording around it
const measure = async (page, name, fn) => {
  await page.evaluate(() => {
    window.__perf.frames = [];
    window.__perf.loafs = [];
    window.__perf.on = true;
  });
  await page.tracing.start({ categories: TRACE_CATEGORIES });
  const t0 = Date.now();
  await fn();
  process.stdout.write(`  ${name}: ${((Date.now() - t0) / 1000).toFixed(1)} s\n`);
  await wait(400); // let the last animation settle inside the window
  const trace = await page.tracing.stop();
  const { frames, loafs } = await page.evaluate(() => {
    window.__perf.on = false;
    return { frames: window.__perf.frames, loafs: window.__perf.loafs };
  });
  if (DEBUG)
    for (const l of [...loafs].sort((a, b) => b.duration - a.duration).slice(0, 4))
      console.log(`    LoAF ${l.duration}ms (work ${l.work}, blocking ${l.blocking}, before render ${l.toRender}, rAF/render ${l.render}, style+layout+paint ${l.styleLayout}): ${l.scripts.join(" | ") || "no script (style/layout/paint)"}`);
  // The first delta can include the evaluate round trip; drop it
  const f = frames.slice(1);
  return {
    name,
    frames: f.length,
    p50: Math.round(percentile(f, 50) * 10) / 10,
    p95: Math.round(percentile(f, 95) * 10) / 10,
    max: Math.round(Math.max(0, ...f) * 10) / 10,
    loafCount: loafs.length,
    loafMax: Math.max(0, ...loafs.map((l) => l.duration)),
    loafWork: Math.max(0, ...loafs.map((l) => l.work)),
    loafWorst: [...loafs].sort((a, b) => b.work - a.work)[0] || null,
    ...traceTotals(trace),
  };
};

// ---------- interactions ----------
const scrollPage = async (page, profile, cdp) => {
  const height = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  if (profile === "phone") {
    // Touch flings, like a thumb
    let y = 0;
    for (let i = 0; i < 60 && y < height - 2; i++) {
      await cdp.send("Input.synthesizeScrollGesture", {
        x: 195,
        y: 600,
        yDistance: -700,
        speed: 2400,
        gestureSourceType: "touch",
        repeatCount: 1,
      });
      y = await page.evaluate(() => window.scrollY);
    }
  } else {
    await page.mouse.move(720, 450);
    for (let i = 0; i < 400; i++) {
      await page.mouse.wheel({ deltaY: 120 });
      await wait(16);
      if (i % 10 === 9 && (await page.evaluate(() => window.scrollY)) >= height - 2) break;
    }
    await wait(600); // Lenis inertia
  }
};

const jumpTo = (page, selector) =>
  page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return false;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "instant" });
    return true;
  }, selector);

const hoverAll = async (page, selector, limit = 99) => {
  const handles = (await page.$$(selector)).slice(0, limit);
  for (const h of handles) {
    await h.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await wait(120);
    const box = await h.boundingBox();
    if (!box) continue;
    // Enter, travel across, leave: the spotlight and the cursor pill follow
    const y = box.y + box.height / 2;
    for (let s = 0; s <= 12; s++) {
      await page.mouse.move(box.x + (box.width * s) / 12, y);
      await wait(16);
    }
    await wait(250);
  }
  await page.mouse.move(2, 2);
};

const tapSkills = async (page, profile) => {
  await jumpTo(page, "#skills");
  await wait(300);
  const tools = (await page.$$("#skills .skill-tool")).slice(0, 3);
  for (const t of tools) {
    await t.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await wait(100);
    if (profile === "phone") await t.tap();
    else await t.hover();
    await wait(450);
    if (profile === "phone") await t.tap();
  }
  await page.mouse.move(2, 2);
};

const caseStudy = async (page, profile, cdp) => {
  await jumpTo(page, "#work");
  await wait(300);
  const link = await page.$("#work a[data-case]");
  await link.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await wait(150);
  if (profile === "phone") await link.tap();
  else await link.click();
  await page.waitForSelector("[role=dialog]", { timeout: 5000 });
  await wait(900);
  // Scroll the dialog (the cover comes apart as it scrolls)
  if (profile === "phone") {
    for (let i = 0; i < 4; i++)
      await cdp.send("Input.synthesizeScrollGesture", { x: 195, y: 600, yDistance: -600, speed: 2000, gestureSourceType: "touch" });
  } else {
    await page.mouse.move(720, 500);
    for (let i = 0; i < 40; i++) {
      await page.mouse.wheel({ deltaY: 100 });
      await wait(16);
    }
  }
  await wait(300);
  await page.keyboard.press("Escape");
  await wait(900);
};

const palette = async (page) => {
  await page.keyboard.down("Control");
  await page.keyboard.press("KeyK");
  await page.keyboard.up("Control");
  await page.waitForSelector("[role=dialog] [role=listbox], [role=listbox]", { timeout: 5000 }).catch(() => {});
  await wait(500);
  for (const ch of "magento") {
    await page.keyboard.type(ch);
    await wait(60);
  }
  await page.keyboard.press("ArrowDown");
  await wait(200);
  await page.keyboard.press("Escape");
  await wait(600);
};

const runProfile = async (browser, name) => {
  const cfg = PROFILES[name];
  const page = await browser.newPage();
  if (cfg.ua) await page.setUserAgent(cfg.ua);
  await page.setViewport(cfg.viewport);
  await page.evaluateOnNewDocument(INSTRUMENT);
  const cdp = await page.target().createCDPSession();
  if (cfg.cpu > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: cfg.cpu });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));

  await page.goto(`${ORIGIN}/`, { waitUntil: "networkidle0", timeout: 60000 });
  await wait(2500); // idle chunks (Lenis, icons) arrive
  // PERF_EVAL="..." runs code in the page before measuring (to test a hypothesis)
  if (process.env.PERF_EVAL) await page.evaluate(process.env.PERF_EVAL);

  const results = [];
  results.push(await measure(page, "scroll page", () => scrollPage(page, name, cdp)));
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await wait(400);
  if (name === "desktop") {
    await jumpTo(page, "#work");
    await wait(400);
    results.push(await measure(page, "hover work cards", () => hoverAll(page, "#work [data-uses]")));
  }
  results.push(await measure(page, name === "phone" ? "tap 3 skills" : "hover 3 skills", () => tapSkills(page, name)));
  results.push(await measure(page, "case study open+scroll", () => caseStudy(page, name, cdp)));
  results.push(await measure(page, "command palette", () => palette(page)));

  for (const extra of require("./interactions")) {
    if (extra.profiles && !extra.profiles.includes(name)) continue;
    results.push(await measure(page, extra.name, () => extra.run(page, name, cdp, { jumpTo, wait })));
  }

  const hydration = errors.filter((e) => /#418|#423|#425|Hydration/i.test(e));
  await page.close();
  return { results, hydration };
};

// ---------- Lighthouse mobile x3 (median) ----------
// Asynchronous on purpose: the static server runs in this process, and a blocking
// exec would stop it from answering Lighthouse
const run = (cmd, env) =>
  new Promise((resolve) => {
    const child = spawn(cmd, { shell: true, stdio: "ignore", env });
    child.on("exit", (code) => resolve(code));
  });
const lighthouse = async () => {
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const out = path.join(require("os").tmpdir(), `lh-${process.pid}-${i}.json`);
    const code = await run(
      `npx --yes lighthouse@12 ${ORIGIN}/ --form-factor=mobile --only-categories=performance --output=json --output-path="${out}" --quiet --chrome-flags="--headless=new"`,
      { ...process.env, CHROME_PATH: CHROME }
    );
    // On Windows it can exit non-zero after writing the report (it fails to delete
    // Chrome's temporary profile): only a missing report is an error
    if (!fs.existsSync(out)) throw new Error(`Lighthouse failed (exit ${code})`);
    const r = JSON.parse(fs.readFileSync(out, "utf8"));
    fs.unlinkSync(out);
    runs.push({
      performance: Math.round(r.categories.performance.score * 100),
      lcpMs: Math.round(r.audits["largest-contentful-paint"].numericValue),
      tbtMs: Math.round(r.audits["total-blocking-time"].numericValue),
      cls: Math.round(r.audits["cumulative-layout-shift"].numericValue * 1000) / 1000,
    });
  }
  const med = (k) => [...runs.map((r) => r[k])].sort((a, b) => a - b)[1];
  return { performance: med("performance"), lcpMs: med("lcpMs"), tbtMs: med("tbtMs"), cls: med("cls"), runs };
};

const table = (rows) => {
  const cols = ["name", "frames", "p50", "p95", "max", "loafCount", "loafMax", "loafWork", "styleMs", "layoutMs"];
  const w = cols.map((c) => Math.max(c.length, ...rows.map((r) => String(r[c]).length)));
  const line = (vals) => vals.map((v, i) => String(v).padEnd(w[i])).join("  ");
  return [line(cols), line(w.map((n) => "-".repeat(n))), ...rows.map((r) => line(cols.map((c) => r[c])))].join("\n");
};

const main = async () => {
  if (!fs.existsSync(path.join(BUILD, "index.html"))) throw new Error("No build/: run `CI=false npm run build` first");
  const server = await serve();
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--hide-scrollbars", "--enable-experimental-web-platform-features"],
  });
  const failures = [];
  const report = { date: new Date().toISOString(), profiles: {} };
  try {
    const base = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, "utf8")) : null;
    const baseOf = (profile, interaction) => base?.profiles?.[profile]?.find((r) => r.name === interaction);
    // Over budget: fails, unless the baseline was over it too and this run is not worse
    const over = (value, budget, baseValue) =>
      value > budget && !(WRITE || (baseValue > budget && value <= baseValue * 1.25));
    for (const name of Object.keys(PROFILES)) {
      if ((ONLY && ONLY !== name) || LH_ONLY) continue;
      const runs = [];
      for (let i = 0; i < RUNS; i++) runs.push(await runProfile(browser, name));
      const hydration = runs.flatMap((r) => r.hydration);
      const NUM = ["frames", "p50", "p95", "max", "loafCount", "loafMax", "loafWork", "styleMs", "layoutMs"];
      const results = runs[0].results.map((first, k) => {
        const all = runs.map((r) => r.results[k]);
        const med = (key) => [...all.map((r) => r[key])].sort((a, b) => a - b)[Math.floor(all.length / 2)];
        return { ...first, ...Object.fromEntries(NUM.map((key) => [key, med(key)])) };
      });
      report.profiles[name] = results;
      console.log(`\n${name} (${PROFILES[name].cpu}x CPU, p95 budget ${PROFILES[name].p95} ms${RUNS > 1 ? `, median of ${RUNS} runs` : ""})\n${table(results)}`);
      for (const r of results) {
        const b = baseOf(name, r.name) || {};
        if (over(r.p95, PROFILES[name].p95, b.p95)) failures.push(`${name} / ${r.name}: p95 frame ${r.p95} ms > ${PROFILES[name].p95} ms`);
        if (over(r.loafWork, LOAF_MAX, b.loafWork))
          failures.push(`${name} / ${r.name}: long animation frame with ${r.loafWork} ms of main-thread work > ${LOAF_MAX} ms (${(r.loafWorst?.scripts || []).join(", ")})`);
      }
      if (hydration.length) failures.push(`${name}: hydration errors: ${hydration.join(" | ")}`);
    }
    report.bundle = bundleSizes();
    console.log(`\nmain bundle: ${(report.bundle.mainJsGzip / 1024).toFixed(1)} kB gzip JS, ${(report.bundle.mainCssGzip / 1024).toFixed(1)} kB gzip CSS`);

    if (base && !WRITE) {
      const grew = report.bundle.mainJsGzip - base.bundle.mainJsGzip;
      console.log(`against baseline: ${grew >= 0 ? "+" : ""}${(grew / 1024).toFixed(2)} kB gzip JS`);
      if (grew > BUNDLE_SLACK) failures.push(`main bundle grew ${(grew / 1024).toFixed(2)} kB gzip (> 3 kB)`);
    }

    if (LIGHTHOUSE) {
      console.log("\nLighthouse mobile x3...");
      if (LH_ONLY && base) Object.assign(report, { profiles: base.profiles, bundle: base.bundle });
      // The frame numbers are kept even if Lighthouse fails
      if (WRITE) fs.writeFileSync(BASELINE, `${JSON.stringify(report, null, 2)}\n`);
      report.lighthouse = await lighthouse();
      const l = report.lighthouse;
      console.log(`median: performance ${l.performance}, LCP ${l.lcpMs} ms, TBT ${l.tbtMs} ms, CLS ${l.cls}`);
      if (base?.lighthouse && !WRITE) {
        // 95 is the target on the live site; a local build on a slow machine scores
        // lower, so locally it must not drop more than 3 points under its baseline
        if (l.performance < Math.min(95, base.lighthouse.performance - 3))
          failures.push(`Lighthouse performance ${l.performance} < ${Math.min(95, base.lighthouse.performance - 3)}`);
        if (l.cls >= 0.02) failures.push(`CLS ${l.cls} >= 0.02`);
        if (l.tbtMs > base.lighthouse.tbtMs + 50) failures.push(`TBT ${l.tbtMs} ms > baseline ${base.lighthouse.tbtMs} + 50 ms`);
      }
    }

    if (WRITE) {
      fs.writeFileSync(BASELINE, `${JSON.stringify(report, null, 2)}\n`);
      console.log(`\nbaseline written to ${path.relative(ROOT, BASELINE)}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
  if (failures.length) {
    console.error(`\nFAIL\n- ${failures.join("\n- ")}`);
    process.exit(1);
  }
  console.log("\nPASS");
};

if (require.main === module) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
