import { lazy, startTransition, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { BsX } from "react-icons/bs";
import { FiMessageSquare } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import useChat from "../../hooks/useChat";
import { warmUpChat } from "../../services/chatService";

// The panel (and the markdown renderer it needs) is a separate chunk, fetched
// when the visitor first hovers, focuses or opens the launcher on a touch screen.
// The same gesture opens the connection to the AI API, so the first answer
// doesn't also pay for the TLS handshake.
const loadPanel = () => {
  warmUpChat();
  return import("./ChatPanel");
};
const ChatPanel = lazy(loadPanel);

// The command palette (⌘K / Ctrl+K, and the launcher with a mouse) is its own
// chunk too. It talks to the AI only when asked, so no warm-up here.
const loadPalette = () => import("./CommandPalette");
const CommandPalette = lazy(loadPalette);

const finePointer = () => window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

export default function AIChatAssistant() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  // { origin } while the palette is open: where it grows from
  const [palette, setPalette] = useState(null);
  // The shortcut hint is only known in the browser (platform, pointer), so it
  // appears after mount and the first render matches the prerendered HTML
  const [shortcut, setShortcut] = useState(null);
  const launcherRef = useRef(null);
  const returnFocus = useRef(null);
  // Lives here, not in the panel, so the conversation survives closing it
  const chat = useChat();

  // In a transition: the palette's Suspense boundary below may not be hydrated yet
  // when this runs, and an urgent update to it makes React throw away its hydration
  // (error #421)
  useEffect(() => {
    if (!finePointer()) return;
    const key = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘K" : "Ctrl K";
    startTransition(() => setShortcut(key));
  }, []);

  const openPalette = useCallback((fromLauncher) => {
    returnFocus.current = document.activeElement;
    setIsOpen(false);
    let origin = "50% 0%";
    const rect = fromLauncher && launcherRef.current?.getBoundingClientRect();
    if (rect) {
      // The palette sits centred, 12vh from the top, at most 40rem wide
      const width = Math.min(640, window.innerWidth - 32);
      const left = (window.innerWidth - width) / 2;
      origin = `${rect.left + rect.width / 2 - left}px ${rect.top + rect.height / 2 - window.innerHeight * 0.12}px`;
    }
    setPalette({ origin });
  }, []);

  const paletteOpen = useRef(false);
  paletteOpen.current = !!palette;

  const closePalette = useCallback(({ restoreFocus }) => {
    setPalette(null);
    if (restoreFocus) returnFocus.current?.focus?.({ preventScroll: true });
  }, []);

  // ⌘K / Ctrl+K toggles the palette anywhere on the page
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        loadPalette();
        if (paletteOpen.current) closePalette({ restoreFocus: true });
        else openPalette(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPalette, closePalette]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // With a mouse the launcher opens the palette; on touch, the chat panel
  const onLauncher = () => {
    if (!isOpen && finePointer()) return openPalette(true);
    setMounted(true);
    setIsOpen((v) => !v);
  };
  const preload = () => (finePointer() ? loadPalette() : loadPanel());

  return (
    <>
      <button
        ref={launcherRef}
        onClick={onLauncher}
        onPointerEnter={preload}
        onFocus={preload}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 h-12 w-12 sm:w-auto justify-center sm:pl-4 sm:pr-5 rounded-full bg-surface-2/90 backdrop-blur text-fg border border-line-strong shadow-panel flex items-center gap-2 text-[0.9rem] font-semibold transition-[border-color,transform] duration-fast ease-out hover:border-accent/60 active:scale-95"
        aria-label={isOpen ? t("chat.close") : t("chat.open")}
        aria-expanded={isOpen || !!palette}
        aria-keyshortcuts="Control+K Meta+K"
      >
        {isOpen ? <BsX size={22} aria-hidden="true" /> : <FiMessageSquare size={18} aria-hidden="true" />}
        <span className="hidden sm:inline">{isOpen ? t("chat.close") : t("chat.open")}</span>
        {shortcut && !isOpen && (
          <kbd className="ml-1 hidden rounded-sm border border-line px-1.5 py-0.5 font-mono text-[0.7rem] font-normal text-muted sm:inline" aria-hidden="true">
            {shortcut}
          </kbd>
        )}
      </button>

      {mounted && (
        <Suspense fallback={null}>
          <ChatPanel isOpen={isOpen} chat={chat} />
        </Suspense>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>
          {palette && <CommandPalette key="palette" origin={palette.origin} chat={chat} onClose={closePalette} />}
        </AnimatePresence>
      </Suspense>
    </>
  );
}
