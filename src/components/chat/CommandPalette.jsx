import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { m } from "motion/react";
import { FiArrowLeft, FiCornerDownLeft, FiSearch } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";
import projects from "../../data/projects";
import navLinks from "../../data/navLinks";
import { EMAIL } from "../../data/contactLinks";
import SKILL_USES, { skillToken } from "../../data/skillUses";
import { scrollToTarget } from "../../lib/smoothScroll";
import { DUR, EASE } from "../../lib/motion";
import { warmUpChat } from "../../services/chatService";
// The answer bubbles (and the markdown renderer behind them) load only when the
// AI is asked: evaluating them made opening the palette a long frame on phones
const loadBubbles = () => import("./ChatPanel");
const UserBubble = lazy(() => loadBubbles().then((mod) => ({ default: mod.UserBubble })));
const AssistantBubble = lazy(() => loadBubbles().then((mod) => ({ default: mod.AssistantBubble })));

// The command palette: instant local results first (no network), the AI
// assistant only when the visitor asks it (Tab, or Enter on the "Ask the AI" row),
// so the free daily quota is spent on real questions. A lazy chunk, like the chat
// panel; the conversation lives in useChat, shared with the panel.

const GROUP_ORDER = ["work", "skills", "sections", "actions"];
const PER_GROUP = 5;

const fold = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Letters of `word` in order inside `text` (fuzzy: "crhrt" finds "carhartt")
const inOrder = (word, text) => {
  let i = 0;
  for (const ch of text) if (ch === word[i]) i += 1;
  return i === word.length;
};

// Higher is better; 0 means no match. Every word of the query has to match the
// label (a word start beats the middle of a word), the keywords, or, for words of
// three letters or more, the label's letters in order.
const score = (query, item) => {
  let total = 0;
  for (const word of query.split(/\s+/).filter(Boolean)) {
    const at = item.label.indexOf(word);
    if (at === 0 || (at > 0 && /[\s/(-]/.test(item.label[at - 1]))) total += 6;
    else if (at > 0) total += 4;
    else if (item.keys.includes(word)) total += 2;
    else if (word.length >= 3 && inOrder(word, item.label)) total += 1;
    else return 0;
  }
  return total;
};

// Run after the palette has closed and unlocked the page
const later = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));

const goTo = (id, focusSelector) =>
  later(() => {
    const target = document.getElementById(id);
    if (!target) return;
    scrollToTarget(target);
    if (focusSelector) document.querySelector(focusSelector)?.focus({ preventScroll: true });
  });

const download = (file) => {
  const link = document.createElement("a");
  link.href = `/${file}`;
  link.download = file;
  link.click();
};

const useItems = () => {
  const { t, lang, setLang } = useLanguage();
  return useMemo(() => {
    const terms = t("skills.terms") || {};
    const items = [
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        group: "work",
        text: p.title,
        meta: p.slug ? t("palette.caseStudy") : t(`portfolio.kind.${p.category}`),
        keys: fold(`${p.tech.join(" ")} ${p.category} ${t(`portfolio.projects.${p.descriptionKey}`)}`),
        // Portfolio opens it (and pushes a case study's URL)
        run: () => later(() => window.dispatchEvent(new CustomEvent("project:open", { detail: p.id }))),
      })),
      ...Object.keys(SKILL_USES).map((skill) => ({
        id: `skill-${skillToken(skill)}`,
        group: "skills",
        text: terms[skill] ?? skill,
        meta: t("palette.skill"),
        keys: fold(skill),
        // Lands on the tool with its "Used in" line open (keyboard focus shows it)
        run: () => goTo("skills", `[data-skill="${skillToken(skill)}"] button`),
      })),
      ...navLinks.map(({ link }) => ({
        id: `section-${link}`,
        group: "sections",
        text: t(`nav.${link}`),
        meta: t("palette.section"),
        keys: link,
        run: () => goTo(link),
      })),
      {
        id: "resume-en",
        group: "actions",
        text: t("palette.resumeEn"),
        keys: "cv resume pdf download english",
        run: () => download("MEHDI-AICHOUCH-EN.pdf"),
      },
      {
        id: "resume-fr",
        group: "actions",
        text: t("palette.resumeFr"),
        keys: "cv resume pdf telecharger download french francais",
        run: () => download("MEHDI-AICHOUCH-FR.pdf"),
      },
      {
        id: "copy-email",
        group: "actions",
        text: t("palette.copyEmail"),
        meta: EMAIL,
        keys: `email mail contact ${EMAIL}`,
        keepOpen: true,
        run: () => navigator.clipboard?.writeText(EMAIL),
      },
      {
        id: "switch-lang",
        group: "actions",
        text: t("palette.switchLang"),
        keys: "language langue english francais french",
        run: () => setLang(lang === "fr" ? "en" : "fr"),
      },
    ];
    return items.map((item) => ({ ...item, label: fold(item.text) }));
  }, [t, lang, setLang]);
};

// The rows to show for a query, grouped, with the "Ask the AI" row last
const useResults = (query, items, t) =>
  useMemo(() => {
    const q = fold(query.trim());
    if (!q) {
      const pick = (group) => items.filter((i) => i.group === group);
      const asks = (t("chat.suggestions") || []).map((text, n) => ({ id: `suggest-${n}`, group: "ask", text, ask: text }));
      return [...pick("actions"), ...pick("sections"), ...asks];
    }
    const ranked = items
      .map((item) => ({ item, s: score(q, item) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s);
    const rows = GROUP_ORDER.flatMap((group) =>
      ranked
        .filter((r) => r.item.group === group)
        .slice(0, PER_GROUP)
        .map((r) => r.item)
    );
    return [...rows, { id: "ask", group: "ask", text: t("palette.askRow").replace("{q}", query.trim()), ask: query.trim() }];
  }, [query, items, t]);

// Projects an answer talks about, offered as rows under it
const mentioned = (text) => {
  const lower = fold(text);
  return projects.filter((p) => {
    const names = [fold(p.title), p.slug && p.slug.split("-")[0]].filter((n) => n && n.length > 3);
    return names.some((n) => lower.includes(n));
  });
};

const Kbd = ({ children }) => (
  <kbd className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[0.7rem] text-fg/80">{children}</kbd>
);

export default function CommandPalette({ onClose, origin, chat }) {
  const { t } = useLanguage();
  const items = useItems();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState(chat.messages.length ? "ask" : "search");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(null);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const results = useResults(query, items, t);
  const current = results[Math.min(active, results.length - 1)];
  const onlyAsk = query.trim() && results.length === 1;

  // Lock the page behind (pauses Lenis), unless something else already holds it.
  // Released as soon as the palette closes, not when it unmounts after its exit
  // animation: an action scrolling the page runs before that, and Lenis ignores
  // scrolls while stopped.
  const unlock = useRef(() => {});
  useEffect(() => {
    const body = document.body.classList;
    const held = body.contains("overflow-hidden");
    if (!held) body.add("overflow-hidden");
    unlock.current = () => {
      if (!held) body.remove("overflow-hidden");
      unlock.current = () => {};
    };
    inputRef.current?.focus();
    return () => unlock.current();
  }, []);
  const close = (options) => {
    unlock.current();
    onClose(options);
  };

  useEffect(() => setActive(0), [query]);

  // The connection to the AI API opens only once asking it is one key away
  useEffect(() => {
    if (current?.group === "ask" || mode === "ask") {
      warmUpChat();
      loadBubbles();
    }
  }, [current, mode]);

  // Keep the active row in view
  useEffect(() => {
    document.getElementById(`palette-opt-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const ask = (text) => {
    if (!text) return;
    setMode("ask");
    setQuery("");
    chat.sendMessage(text);
  };

  const run = (item) => {
    if (!item) return;
    if (item.ask) return ask(item.ask);
    if (item.keepOpen) {
      item.run();
      setCopied(item.id);
      setTimeout(() => setCopied(null), 1500);
      return;
    }
    close({ restoreFocus: false });
    item.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close({ restoreFocus: true });
    } else if (mode === "ask") {
      if (e.key === "Enter" && !e.nativeEvent.isComposing) {
        e.preventDefault();
        ask(query.trim());
      }
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + results.length) % results.length);
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      run(current);
    } else if (e.key === "Tab" && query.trim()) {
      e.preventDefault();
      ask(query.trim());
    }
    // Keep Tab inside the dialog
    if (e.key === "Tab" && !e.defaultPrevented) {
      const focusables = [...dialogRef.current.querySelectorAll("button:not([disabled]), input:not([disabled])")];
      const first = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const last = chat.messages[chat.messages.length - 1];
  const sources = mode === "ask" && last?.role === "assistant" && !chat.streaming ? mentioned(last.content) : [];

  // Consecutive rows of one group, each row keeping its index in `results`
  const groups = [];
  results.forEach((item, i) => {
    if (groups[groups.length - 1]?.group !== item.group) groups.push({ group: item.group, rows: [] });
    groups[groups.length - 1].rows.push({ item, i });
  });

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]" onKeyDown={onKeyDown}>
      <m.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DUR.fast }}
        onClick={() => close({ restoreFocus: true })}
        aria-hidden="true"
      />
      <m.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t("palette.title")}
        // Grows out of whatever opened it (the launcher's position, or the top centre)
        style={{ transformOrigin: origin }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: DUR.fast, ease: EASE }}
        className="relative flex max-h-[min(36rem,76vh)] w-full max-w-[40rem] flex-col overflow-hidden rounded-lg border border-line-strong bg-surface-2 shadow-panel"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          {mode === "ask" ? (
            <button
              type="button"
              onClick={() => {
                setMode("search");
                inputRef.current?.focus();
              }}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-sm text-muted hover:text-fg"
              aria-label={t("palette.back")}
            >
              <FiArrowLeft aria-hidden="true" />
            </button>
          ) : (
            <FiSearch className="shrink-0 text-muted" aria-hidden="true" />
          )}
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={mode === "ask" ? t("palette.followUp") : t("palette.placeholder")}
            aria-label={mode === "ask" ? t("palette.followUp") : t("palette.placeholder")}
            {...(mode === "search" && {
              role: "combobox",
              "aria-expanded": true,
              "aria-controls": "palette-list",
              "aria-activedescendant": current ? `palette-opt-${Math.min(active, results.length - 1)}` : undefined,
              "aria-autocomplete": "list",
            })}
            disabled={mode === "ask" && chat.streaming}
            autoComplete="off"
            spellCheck={false}
            className="h-14 min-w-0 flex-1 bg-transparent text-[1rem] text-fg outline-none placeholder:text-muted disabled:opacity-60"
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto" data-lenis-prevent>
          {mode === "search" ? (
            <div className="p-2">
              {onlyAsk && <p className="px-3 pb-2 pt-1 text-[0.85rem] text-muted">{t("palette.noResults")}</p>}
              <div id="palette-list" role="listbox" aria-label={t("palette.title")}>
                {groups.map(({ group, rows }) => (
                  <div key={group} role="group" aria-labelledby={`palette-group-${group}`}>
                    <p id={`palette-group-${group}`} className="px-3 pb-1 pt-3 text-[0.78rem] text-muted">
                      {t(`palette.groups.${group}`)}
                    </p>
                    {rows.map(({ item, i }) => {
                      const on = i === active;
                      return (
                        <div
                          key={item.id}
                          id={`palette-opt-${i}`}
                          role="option"
                          aria-selected={on}
                          onPointerMove={() => !on && setActive(i)}
                          onClick={() => run(item)}
                          className={`flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-[0.95rem] ${
                            on ? "bg-line text-fg" : "text-fg/80"
                          }`}
                        >
                          <span className="min-w-0 flex-1 truncate">{copied === item.id ? t("palette.copied") : item.text}</span>
                          {item.meta && <span className="shrink-0 font-mono text-[0.72rem] text-muted">{item.meta}</span>}
                          {on && <FiCornerDownLeft className="shrink-0 text-muted" aria-hidden="true" />}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3 p-4" aria-live="polite">
              <Suspense fallback={null}>
              {chat.messages.map((msg, i) =>
                msg.role === "user" ? (
                  <UserBubble key={i} text={msg.content} />
                ) : (
                  <AssistantBubble key={i} text={msg.content} streaming={chat.streaming && i === chat.messages.length - 1} />
                )
              )}
              </Suspense>
              <div ref={chat.messagesEndRef} />
              {sources.length > 0 && (
                <div>
                  <p className="pb-1 text-[0.78rem] text-muted">{t("palette.groups.mentioned")}</p>
                  <ul className="flex flex-wrap gap-2">
                    {sources.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => run(items.find((item) => item.id === `project-${p.id}`))}
                          className="rounded-full border border-line-strong px-3 py-1.5 text-[0.85rem] text-fg/85 transition-colors duration-fast hover:border-accent hover:text-accent"
                        >
                          {p.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line px-4 py-2.5 text-[0.75rem] text-muted" aria-hidden="true">
          {mode === "search" && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd> {t("palette.hints.move")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Kbd>Enter</Kbd> {t("palette.hints.open")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Kbd>Tab</Kbd> {t("palette.hints.ask")}
              </span>
            </>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Kbd>Esc</Kbd> {t("palette.hints.close")}
          </span>
        </div>
      </m.div>
    </div>
  );
}
