import { lazy, startTransition, Suspense, useEffect, useState } from "react";
import { domMax, LazyMotion, MotionConfig } from "motion/react";
import About from "./components/About";
import Skills from "./components/Skills";
import Home from "./components/Home";
import NavBar from "./components/NavBar";
import Portfolio from "./components/Portfolio";
import { loadOrderStory } from "./components/story/load";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ResumeModalProvider } from "./context/ResumeModalContext";
import { LanguageProvider } from "./context/LanguageContext";
import ResumeLanguageModal from "./components/common/ResumeLanguageModal";
import AIChatAssistant from "./components/chat/AIChatAssistant";
import { startSmoothScroll } from "./lib/smoothScroll";
import { installSectionLinks } from "./lib/sectionLinks";

// The hero renders in the first pass. Everything below the fold renders right after,
// inside a transition, so React time-slices that rendering instead of running it
// inside the initial long task. This keeps Total Blocking Time and INP down.
// When the HTML was prerendered (production build), the sections are already in the
// page, so they render at once to match it; the Suspense boundaries below then let
// React hydrate them one by one, after the hero, instead of in one long task.
const HASH_ALIASES = { portfolio: "work", home: "" };

const useBelowFold = (prerendered) => {
  const [ready, setReady] = useState(prerendered);

  useEffect(() => {
    startTransition(() => setReady(true));
  }, []);

  // A shared link like /fr#contact lands on its section (which may not have existed
  // on first paint), then the address drops the hash: the URL names pages, not
  // scroll positions (lib/sectionLinks.js). Old links still land: #portfolio is now
  // #work, and #home is the top of the page.
  useEffect(() => {
    if (!ready || !window.location.hash) return;
    const raw = window.location.hash.slice(1);
    const id = raw in HASH_ALIASES ? HASH_ALIASES[raw] : raw;
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
    if (target || raw in HASH_ALIASES) window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, [ready]);

  return ready;
};

// The walkthrough is its own chunk, fetched when it comes near (see story/load.js)
const OrderStory = lazy(loadOrderStory);

// One hydration unit per section
const Section = ({ children }) => <Suspense fallback={null}>{children}</Suspense>;

// prerendered: the page's HTML already exists (build-time prerender, then hydration)
// initialLang, initialPath: only set by the prerender, which has no URL to read them from
function App({ prerendered = false, initialLang, initialPath }) {
  const belowFold = useBelowFold(prerendered);
  // Desktop inertial scrolling, loaded when the page is idle (see lib/smoothScroll.js)
  useEffect(() => startSmoothScroll(), []);
  useEffect(() => installSectionLinks(), []);

  return (
    // Features are passed synchronously on purpose: they're already in the main bundle
    // (m components share the same runtime), and loading them async made LazyMotion
    // re-render the whole app in one long task when they arrived.
    // `strict` makes sure nothing imports the full `motion` component by mistake (use `m`).
    <LazyMotion features={domMax} strict>
      {/* With prefers-reduced-motion, motion drops transforms and keeps opacity fades */}
      <MotionConfig reducedMotion="user">
        <LanguageProvider initialLang={initialLang} initialPath={initialPath}>
          <ResumeModalProvider>
            {/* isolate: one stacking context for the page, the chat and the dialogs */}
            <div className="isolate">
              <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:bg-fg focus:text-canvas focus:px-4 focus:py-2 focus:rounded-sm">
                Skip to content
              </a>
              <NavBar />
              <main id="main" tabIndex={-1} className="page-sheet outline-none">
                <Home />
                {belowFold && (
                  <>
                    <Section><About /></Section>
                    <Section><OrderStory /></Section>
                    <Section><Portfolio /></Section>
                    <Section><Skills /></Section>
                    <Section><Experience /></Section>
                    <Section><Contact /></Section>
                  </>
                )}
              </main>
              {belowFold && <Section><Footer /></Section>}
              {/* Inside the isolated wrapper so their z-indexes still rank against the
                  nav, the menu and the project dialog */}
              <ResumeLanguageModal />
              <AIChatAssistant />
            </div>
          </ResumeModalProvider>
        </LanguageProvider>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
