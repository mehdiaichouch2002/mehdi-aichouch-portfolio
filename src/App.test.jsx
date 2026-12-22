import { render, screen, fireEvent, within, act, waitFor } from "@testing-library/react";
import ScrollProgress from "./components/common/ScrollProgress";
import App from "./App";

describe("App smoke test", () => {
  test("renders all main sections", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /shopify\s& magento developer\. from the database to the checkout/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^work$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^skills$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /^about$/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /^experience$/i })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: /what's it about/i })).toBeInTheDocument();
  });

  test("renders navigation with all section links", () => {
    render(<App />);

    for (const label of [/about/i, /experience/i, /work/i, /skills/i, /contact/i]) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }
  });

  test("lists the live client stores in the hero", () => {
    render(<App />);

    for (const store of [/carhartt wip/i, /anita/i, /edwin/i]) {
      expect(screen.getAllByRole("link", { name: store }).length).toBeGreaterThan(0);
    }
  });
});

describe("Experience and education", () => {
  test("shows the ENSA diploma with honours and no dates on diplomas", () => {
    render(<App />);

    const diploma = screen.getByText(/university diploma \(d\.u\., bac\+3\)/i).closest("article");
    expect(within(diploma).getByText(/mention très bien/i)).toBeInTheDocument();
    expect(within(diploma).queryByText(/20\d\d/)).not.toBeInTheDocument();
  });

  test("keeps dates on jobs", () => {
    render(<App />);

    expect(screen.getByText(/jan 2024 – jul 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/aug 2026 – present/i)).toBeInTheDocument();
  });
});

describe("Language switcher", () => {
  test("switches the UI to French", () => {
    render(<App />);

    fireEvent.click(screen.getAllByRole("link", { name: "Français" })[0]);

    expect(
      screen.getByRole("heading", { level: 1, name: /développeur shopify\s& magento\. de la donnée au panier/i })
    ).toBeInTheDocument();
  });

  test("links to the other language, named in that language", () => {
    render(<App />);
    const toFrench = screen.getAllByRole("link", { name: "Français" })[0];
    expect(toFrench).toHaveAttribute("href", "/fr");
    expect(toFrench).toHaveAttribute("hreflang", "fr");

    fireEvent.click(toFrench);

    // The switch now offers English, and takes the page back to it
    fireEvent.click(screen.getAllByRole("link", { name: "English" })[0]);
    expect(window.location.pathname).toBe("/");
    expect(document.documentElement.lang).toBe("en");
  });
});

describe("SEO", () => {
  test("has a single h1 that carries the name", () => {
    render(<App />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/mehdi aichouch/i);
  });

  test("each language has its own URL and title", () => {
    render(<App />);
    expect(window.location.pathname).toBe("/");
    expect(document.title).toMatch(/^Mehdi Aichouch \| Shopify & Magento 2 Developer/);

    fireEvent.click(screen.getAllByRole("link", { name: "Français" })[0]);

    expect(window.location.pathname).toBe("/fr");
    expect(document.documentElement.lang).toBe("fr");
    expect(document.title).toMatch(/^Mehdi Aichouch \| Développeur Shopify & Magento 2/);
  });

  test("opens in French at /fr", () => {
    window.history.replaceState(null, "", "/fr");
    render(<App />);

    expect(screen.getByRole("heading", { level: 2, name: /^à propos$/i })).toBeInTheDocument();
  });

  test("describes every image", () => {
    render(<App />);

    expect(screen.getByAltText("Portrait of Mehdi Aichouch")).toBeInTheDocument();
    expect(screen.getByAltText("Screenshot of the B2B Carhartt WIP website")).toBeInTheDocument();
    for (const img of document.querySelectorAll("img")) expect(img).toHaveAttribute("alt", expect.stringMatching(/\S/));
  });
});

describe("Projects", () => {
  test("shows all other projects on demand", () => {
    render(<App />);

    const showAll = screen.getByRole("button", { name: /show all \d+ projects/i });
    fireEvent.click(showAll);

    expect(screen.getByRole("button", { name: /show fewer/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 4, name: "Portfolio" })).toBeInTheDocument();
  });
});

describe("Freelance client sites", () => {
  test("are labelled as client sites and link to their code", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /details.*tm drive/i }));

    const dialog = screen.getByRole("dialog", { name: /tm drive/i });
    expect(within(dialog).getByText("Client site")).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /view code/i })).toHaveAttribute("href", "https://github.com/mehdiaichouch2002/tm-drive");
  });
});

describe("Project case study", () => {
  test("opens a dialog with the project details and closes on Escape", async () => {
    render(<App />);

    const open = screen.getByRole("link", { name: /case study.*anita/i });
    expect(open).toHaveAttribute("href", "/work/anita");
    fireEvent.click(open);

    const dialog = screen.getByRole("dialog", { name: /anita/i });
    expect(window.location.pathname).toBe("/work/anita");
    expect(document.title).toMatch(/^Anita online store: case study/);
    expect(within(dialog).getByRole("heading", { name: /decisions/i })).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /visit the store/i })).toHaveAttribute("href", "https://www.anita.com");

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog", { name: /anita/i })).not.toBeInTheDocument());
    await waitFor(() => expect(window.location.pathname).toBe("/"));
  });

  test("opens straight away on its own URL, in its language", () => {
    window.history.replaceState(null, "", "/fr/work/edwin-europe");
    render(<App />);

    const dialog = screen.getByRole("dialog", { name: /edwin/i });
    expect(within(dialog).getByRole("heading", { name: /décisions/i })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("fr");
  });
});

describe("Resume modal", () => {
  test("opens with a download button per language", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /download resume/i }));

    const dialog = screen.getByRole("dialog", { name: /download my resume/i });
    expect(within(dialog).getByRole("button", { name: /english \(pdf\)/i })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: /french \(pdf\)/i })).toBeInTheDocument();
  });
});

describe("Contact form validation", () => {
  test("shows every field at once and an inline error for each empty one on submit", async () => {
    render(<App />);
    expect(screen.getByLabelText(/^name$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^message$/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a message/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^name$/i)).toHaveFocus();
  });

  test("shows an inline error for an invalid email", async () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "not-an-email" } });
    expect(await screen.findByText(/enter a valid email address/i)).toBeInTheDocument();
  });

  test("clears the field error once the user types", async () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText(/enter your name/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: "Jane" } });
    expect(screen.queryByText(/enter your name/i)).not.toBeInTheDocument();
  });
});

describe("Contact form sending", () => {
  test("puts the chosen topics at the top of the email and confirms", async () => {
    const service = require("./services/contactService");
    const submit = jest.spyOn(service, "submitContact").mockResolvedValue({});
    render(<App />);

    fireEvent.click(screen.getByRole("checkbox", { name: "Magento work" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Full-time role" }));
    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: "Jane" } });
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "jane@company.com" } });
    fireEvent.change(screen.getByLabelText(/^message$/i), { target: { value: "Hello" } });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => expect(submit).toHaveBeenCalled());
    expect(submit.mock.calls[0][0]).toMatchObject({
      name: "Jane",
      email: "jane@company.com",
      message: "Need: Magento work, Full-time role\n\nHello",
    });
    const done = await screen.findByRole("status", { name: /message sent/i });
    expect(within(done).getByText("Thanks, Jane. I'll reply to jane@company.com myself.")).toBeInTheDocument();

    fireEvent.click(within(done).getByRole("button", { name: /send another message/i }));
    expect(screen.getByLabelText(/^name$/i)).toHaveValue("");
    submit.mockRestore();
  });

  test("sends without any topic chosen", async () => {
    const service = require("./services/contactService");
    const submit = jest.spyOn(service, "submitContact").mockResolvedValue({});
    render(<App />);
    fireEvent.change(screen.getByLabelText(/^name$/i), { target: { value: "Jane" } });
    fireEvent.change(screen.getByLabelText(/^email$/i), { target: { value: "jane@company.com" } });
    fireEvent.change(screen.getByLabelText(/^message$/i), { target: { value: "Hello" } });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(() => expect(submit).toHaveBeenCalled());
    expect(submit.mock.calls[0][0].message).toBe("Hello");
    submit.mockRestore();
  });
});

describe("Scroll progress line", () => {
  test("grows when scrolling down and shrinks when scrolling back up", async () => {
    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 3000 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });
    const { container } = render(<ScrollProgress />);
    const bar = container.querySelector("[aria-hidden] > div");
    const scrollTo = async (y) => {
      window.scrollY = y;
      await act(async () => {
        window.dispatchEvent(new Event("scroll"));
        await new Promise((r) => requestAnimationFrame(r));
      });
    };

    await scrollTo(1000);
    expect(bar.style.transform).toBe("scaleX(0.5)");
    await scrollTo(2000);
    expect(bar.style.transform).toBe("scaleX(1)");
    await scrollTo(500);
    expect(bar.style.transform).toBe("scaleX(0.25)");
  });
});

describe("Chat reply language", () => {
  // Small free models drift into French or English on Arabic and Darija, so the
  // service tells them which language to answer in.
  const { replyLanguage } = require("./services/chatService");

  test("spots Darija in Latin letters", () => {
    expect(replyLanguage("chno kaydir mehdi? wach disponible?")).toMatch(/Darija, written in Latin/);
  });

  test("tells Darija in Arabic script from Modern Standard Arabic", () => {
    expect(replyLanguage("واش كيعرف Shopify؟")).toMatch(/Darija, written in Arabic/);
    expect(replyLanguage("ما هي خبرته في Magento؟")).toBe("Arabic");
  });

  test("leaves English and French to the model", () => {
    expect(replyLanguage("What Shopify work has he done?")).toMatch(/same language/);
    expect(replyLanguage("Quelles sont ses compétences backend ?")).toMatch(/same language/);
  });
});

describe("Client store receipts", () => {
  test("list what was delivered, with the users total shared by the three stores", () => {
    render(<App />);
    const work = document.getElementById("work");
    expect(within(work).getAllByText("Entra ID single sign-on").length).toBeGreaterThan(0);
    expect(within(work).getAllByText("Apple Pay on Adyen").length).toBeGreaterThan(0);
    expect(within(work).getAllByText("Monthly users, all 3 stores").length).toBeGreaterThan(0);
  });
});

describe("Skills as evidence", () => {
  test("every tool points at projects or timeline entries that exist", () => {
    const { SKILL_GROUPS } = require("./components/Skills");
    const SKILL_USES = require("./data/skillUses").default;
    const projects = require("./data/projects").default;
    const translations = require("./i18n/translations").default;
    for (const lang of ["en", "fr"]) {
      const entries = [...translations[lang].experience, ...translations[lang].education];
      for (const skill of Object.values(SKILL_GROUPS).flat()) {
        const uses = SKILL_USES[skill];
        expect({ skill, hasEvidence: !!uses && (uses.projects?.length ?? 0) + (uses.entries?.length ?? 0) > 0 }).toEqual({ skill, hasEvidence: true });
        for (const id of uses.projects ?? []) expect({ skill, project: id, found: projects.some((p) => p.id === id) }).toEqual({ skill, project: id, found: true });
        for (const id of uses.entries ?? []) expect({ skill, lang, entry: id, found: entries.some((e) => e.id === id && e.short) }).toEqual({ skill, lang, entry: id, found: true });
      }
    }
    // No evidence for a tool that isn't on the page
    const listed = new Set(Object.values(SKILL_GROUPS).flat());
    expect(Object.keys(SKILL_USES).filter((skill) => !listed.has(skill))).toEqual([]);
  });

  test("tapping a tool shows where it was used, with links", () => {
    render(<App />);

    const tool = screen.getByRole("button", { name: /^shopify/i });
    expect(tool).toHaveAttribute("aria-pressed", "false");
    expect(tool).toHaveAccessibleDescription(/used in: lunéa home\s*, freelance work/i);
    fireEvent.click(tool);
    expect(tool).toHaveAttribute("aria-pressed", "true");

    const magento = screen.getByRole("button", { name: /^magento 2 \/ adobe commerce/i });
    const line = document.getElementById(magento.getAttribute("aria-describedby"));
    expect(within(line).getByRole("link", { name: "B2B Carhartt WIP" })).toHaveAttribute("href", "/work/carhartt-wip-b2b");
    expect(line).toHaveTextContent(/\+3 more$/);
  });
});

describe("Order walkthrough", () => {
  const STEPS = {
    en: ["The storefront", "The template", "The application", "The data", "Order confirmed"],
    fr: ["La vitrine", "Le gabarit", "L'application", "Les données", "Commande confirmée"],
  };

  test.each(["en", "fr"])("follows one order through the four layers and back, as real text (%s)", async (lang) => {
    if (lang === "fr") window.history.replaceState(null, "", "/fr");
    render(<App />);
    const section = await waitFor(() => {
      const el = document.getElementById("order");
      expect(el).not.toBeNull();
      return el;
    });
    const titles = within(section).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(STEPS[lang]);
    // Skippable, and it lands on the work
    expect(within(section).getByRole("link", { name: lang === "en" ? "Skip the walkthrough" : "Passer la démonstration" })).toHaveAttribute("href", "#work");
    // The figure it quotes is the resume's
    expect(section.textContent).toMatch(/95/);
  });
});

describe("Experience changelog", () => {
  // Key figures from the resume bullets: rewriting the timeline must keep every one
  const FIGURES = {
    en: ["50,000+ monthly users", "95 on Google PageSpeed", "45%", "50,000+ lines", "25+ employees", "15+ REST endpoints", "halving response times", "70% of manual HR work", "4 languages"],
    fr: ["50 000+ utilisateurs mensuels", "au-dessus de 95", "-45 %", "50 000+ lignes", "25+ collaborateurs", "15+ endpoints REST", "divisé par deux", "-70 %", "4 langues"],
  };

  test.each(["en", "fr"])("keeps every key figure of the resume (%s)", (lang) => {
    if (lang === "fr") window.history.replaceState(null, "", "/fr");
    render(<App />);
    const timeline = document.getElementById("experience").textContent;
    for (const figure of FIGURES[lang]) expect({ figure, found: timeline.includes(figure) }).toEqual({ figure, found: true });
  });

  test("shows outcomes first, with the full list in a closed disclosure", () => {
    render(<App />);
    const section = document.getElementById("experience");
    expect(within(section).getByText("v1.0")).toBeInTheDocument();
    const details = section.querySelectorAll("details");
    expect(details.length).toBeGreaterThan(0);
    details.forEach((d) => expect(d.open).toBe(false));
    expect(within(section).getByText(/show all changes \(8\)/i)).toBeInTheDocument();
  });
});

describe("Command palette", () => {
  const press = (key, init = {}) => fireEvent.keyDown(document.activeElement, { key, ...init });

  test("opens with Ctrl+K, searches locally and moves with the arrow keys", async () => {
    const fetchSpy = jest.spyOn(window, "fetch").mockImplementation(() => Promise.reject(new Error("no network")));
    render(<App />);

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    // The palette is a lazy chunk: the first import is slow under Jest
    const dialog = await screen.findByRole("dialog", { name: /search the site or ask the ai/i }, { timeout: 8000 });
    const input = within(dialog).getByRole("combobox");
    await waitFor(() => expect(input).toHaveFocus());

    fireEvent.change(input, { target: { value: "carhartt" } });
    const first = within(dialog).getAllByRole("option")[0];
    expect(first).toHaveTextContent("B2B Carhartt WIP");
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(input).toHaveAttribute("aria-activedescendant", first.id);

    press("ArrowDown");
    const second = within(dialog).getAllByRole("option")[1];
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(input).toHaveAttribute("aria-activedescendant", second.id);
    // The last row always offers to ask the AI, but searching never calls it
    expect(within(dialog).getAllByRole("option").at(-1)).toHaveTextContent(/ask the ai: “carhartt”/i);
    expect(fetchSpy).not.toHaveBeenCalled();

    press("ArrowUp");
    press("Enter");
    await waitFor(() => expect(window.location.pathname).toBe("/work/carhartt-wip-b2b"));
    expect(await screen.findByRole("dialog", { name: /carhartt/i })).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  test("finds a project from a typo and closes on Escape", async () => {
    render(<App />);
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    const dialog = await screen.findByRole("dialog", { name: /search the site/i }, { timeout: 8000 });
    fireEvent.change(within(dialog).getByRole("combobox"), { target: { value: "crhrt" } });
    expect(within(dialog).getAllByRole("option")[0]).toHaveTextContent("B2B Carhartt WIP");

    press("Escape");
    await waitFor(() => expect(screen.queryByRole("dialog", { name: /search the site/i })).not.toBeInTheDocument());
  });
});

describe("Hero deck", () => {
  test("shows the real stores and steps through them with its buttons", () => {
    render(<App />);
    const deck = screen.getByRole("region", { name: "Work I've shipped" });
    expect(within(deck).getByText("B2B Carhartt WIP")).toBeInTheDocument();
    expect(within(deck).getByRole("link", { name: /Open the case study/ })).toHaveAttribute("href", "/work/carhartt-wip-b2b");

    fireEvent.click(within(deck).getByRole("button", { name: "Next project" }));
    expect(within(deck).getByText("Lunéa Home")).toBeInTheDocument();
    expect(within(deck).getByRole("link", { name: /Open the case study/ })).toHaveAttribute("href", "/work/lunea-home");

    fireEvent.click(within(deck).getByRole("button", { name: "Previous project" }));
    fireEvent.click(within(deck).getByRole("button", { name: "Previous project" }));
    expect(within(deck).getByText("Edwin")).toBeInTheDocument();
  });
});

describe("Lunéa Home", () => {
  test("is a live store everywhere: hero row, store card with its own receipt, case study", async () => {
    render(<App />);
    const hero = document.getElementById("home");
    expect(within(hero).getByRole("link", { name: /Lunéa Home/ })).toHaveAttribute("href", "https://luneahome.ma");

    const work = document.getElementById("work");
    const card = within(work).getByRole("heading", { level: 4, name: "Lunéa Home" }).closest("article");
    expect(within(card).getByRole("link", { name: /case study\s*: Lunéa Home/i })).toHaveAttribute("href", "/work/lunea-home");
    // Its receipt has its own total, not the shared figure of the three Magento stores
    expect(within(card).getAllByText("Accessibility, every page type").length).toBeGreaterThan(0);
    expect(within(card).queryByText("Monthly users, all 3 stores")).toBeNull();

    fireEvent.click(within(card).getByRole("link", { name: /case study\s*: Lunéa Home/i }));
    const dialog = await screen.findByRole("dialog", { name: "Lunéa Home" });
    expect(within(dialog).getByText(/Live at luneahome.ma since December 2026/)).toBeInTheDocument();
    expect(window.location.pathname).toBe("/work/lunea-home");
  });
});

describe("Chat quota per visitor", () => {
  const { quotaBlock, recordQuestion, recordSiteEmpty, VISITOR_DAILY_LIMIT } = require("./lib/chatQuota");
  const day1 = new Date("2026-12-13T10:00:00Z");
  const day2 = new Date("2026-12-14T00:01:00Z");

  test("stops a visitor after the daily limit and resets at 00:00 UTC", () => {
    for (let i = 0; i < VISITOR_DAILY_LIMIT; i++) {
      expect(quotaBlock(day1)).toBeNull();
      recordQuestion(day1);
    }
    expect(quotaBlock(day1)).toBe("visitor_limit");
    expect(quotaBlock(day2)).toBeNull();
  });

  test("remembers an empty shared quota for the rest of the day", () => {
    recordSiteEmpty(day1);
    expect(quotaBlock(day1)).toBe("daily_limit");
    expect(quotaBlock(day2)).toBeNull();
  });

  test("a capped visitor's question never reaches the network", async () => {
    const fetchSpy = jest.spyOn(window, "fetch").mockImplementation(() => Promise.reject(new Error("no network")));
    for (let i = 0; i < VISITOR_DAILY_LIMIT; i++) recordQuestion();
    render(<App />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const dialog = await screen.findByRole("dialog", { name: /search the site or ask the ai/i }, { timeout: 8000 });
    const input = within(dialog).getByRole("combobox");
    fireEvent.change(input, { target: { value: "what does he do with shopify" } });
    fireEvent.keyDown(input, { key: "Tab" });
    expect(await within(dialog).findByText(/all the questions i can answer for you today/i)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
});

describe("URLs", () => {
  test("the name links to the home page, never #home, and sections use #work", () => {
    render(<App />);
    expect(screen.getAllByRole("link", { name: "Mehdi Aichouch" })[0]).toHaveAttribute("href", "/");
    const nav = screen.getAllByRole("navigation")[0];
    expect(within(nav).getAllByRole("link", { name: /^work$/i })[0]).toHaveAttribute("href", "#work");
    expect(document.getElementById("work")).toBeInTheDocument();
    expect(document.querySelector('a[href="#home"], a[href="#portfolio"]')).toBeNull();
  });

  test("the French name links to /fr", () => {
    window.history.replaceState(null, "", "/fr");
    render(<App />);
    expect(screen.getAllByRole("link", { name: "Mehdi Aichouch" })[0]).toHaveAttribute("href", "/fr");
  });

  test("a section link scrolls without writing #section in the address", () => {
    render(<App />);
    const nav = screen.getAllByRole("navigation")[0];
    fireEvent.click(within(nav).getAllByRole("link", { name: /^skills$/i })[0]);
    expect(window.location.pathname + window.location.hash).toBe("/");
    expect(document.getElementById("skills")).toHaveFocus();
  });

  test("a shared #section link lands, then the address drops the hash (old #portfolio too)", async () => {
    window.history.replaceState(null, "", "/#portfolio");
    const { unmount } = render(<App />);
    await waitFor(() => expect(window.location.href).toMatch(/\/$/));
    unmount();
    window.history.replaceState(null, "", "/fr#contact");
    render(<App />);
    await waitFor(() => expect(window.location.href).toMatch(/\/fr$/));
  });
});
