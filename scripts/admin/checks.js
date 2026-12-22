// Content checks the panel runs after every save. Each issue names the file and
// the path it is about, so the panel can jump to the field. Severity: "error"
// breaks the site or a rule in CLAUDE.md; "warn" is worth a look.
const at = (tree, path) =>
  path.reduce((n, k) => n?.children?.find((c) => String(c.path[c.path.length - 1]) === String(k)), tree);

const leaves = (node, out = []) => {
  if (!node) return out;
  if (node.children) node.children.forEach((c) => leaves(c, out));
  else out.push(node);
  return out;
};

const textOf = (node) => leaves(node).filter((l) => l.kind === "string").map((l) => l.value).join(" \n ");
const key = (p) => p.join(".");

const issue = (severity, file, path, message) => ({ severity, file, path, message });

// Recommended lengths for search results (Google truncates around these)
const SEO_LIMITS = { title: 60, description: 160 };

// Keys that exist in one language only, on purpose: French names for the skills
// that are words rather than product names (Skills.jsx)
const ONE_LANGUAGE = ["skills.terms"];
const oneLanguage = (k) => ONE_LANGUAGE.some((p) => k === p || k.startsWith(p + "."));

// A sentence rather than a list of names: three or more lowercase words
const isProse = (s) => (s.match(/(^|\s)[a-zà-ÿ]{3,}/g) || []).length >= 3;

const checkTranslations = (t, out) => {
  const en = at(t, ["en"]);
  const fr = at(t, ["fr"]);
  // Same keys and list lengths in both languages: t() falls back to the key itself
  const index = (node) => new Map(leaves(node).map((l) => [key(l.path.slice(1)), l]));
  const E = index(en);
  const F = index(fr);
  // A list may have a different number of lines in each language (a headline
  // broken differently); a key missing from an object may not
  const inList = (l) => typeof l.path[l.path.length - 1] === "number";
  const listsSeen = new Set();
  const report = (other, l, lang) => {
    const k = key(l.path.slice(1));
    if (other.has(k) || oneLanguage(k)) return;
    if (inList(l)) {
      const list = key(l.path.slice(1, -1));
      if (listsSeen.has(list)) return;
      listsSeen.add(list);
      out.push(issue("warn", "translations", l.path.slice(0, -1), "Not the same number of lines in English and French"));
    } else out.push(issue("error", "translations", [lang, ...l.path.slice(1)], lang === "en" ? "Missing in French" : "Missing in English"));
  };
  for (const l of E.values()) report(F, l, "en");
  for (const l of F.values()) report(E, l, "fr");
  for (const [k, l] of E) {
    if (l.kind !== "string") continue;
    const f = F.get(k);
    if (!l.value.trim()) out.push(issue("error", "translations", l.path, "Empty text"));
    if (f && f.kind === "string" && !f.value.trim()) out.push(issue("error", "translations", f.path, "Empty text"));
    // Same sentence in both languages: probably not translated yet
    if (f && f.value === l.value && isProse(l.value))
      out.push(issue("warn", "translations", f.path, "Same text as in English: not translated?"));
  }
  // Search result lengths, for the home pages and every case study
  for (const lang of ["en", "fr"]) {
    const pairs = [[[lang, "seo", "title"], "title"], [[lang, "seo", "description"], "description"]];
    for (const cs of at(t, [lang, "caseStudies"])?.children || []) {
      pairs.push([[...cs.path, "seoTitle"], "title"], [[...cs.path, "seoDescription"], "description"]);
    }
    for (const [p, kind] of pairs) {
      const l = at(t, p);
      if (l?.kind === "string" && l.value.length > SEO_LIMITS[kind])
        out.push(issue("warn", "translations", p, `${l.value.length} characters: search results cut a ${kind} after about ${SEO_LIMITS[kind]}`));
    }
  }
};

const checkProjects = (projects, t, out) => {
  const ids = new Set();
  for (const p of projects.children) {
    const field = (k) => at(p, [k]);
    const id = field("id")?.value;
    if (ids.has(id)) out.push(issue("error", "projects", [...p.path, "id"], `Duplicate id ${id}`));
    ids.add(id);
    const href = field("href")?.value;
    if (href && !/^https:\/\//.test(href)) out.push(issue("warn", "projects", [...p.path, "href"], "Link is not https"));
    const dk = field("descriptionKey")?.value;
    const slug = field("slug")?.value;
    for (const lang of ["en", "fr"]) {
      if (dk && !at(t, [lang, "portfolio", "projects", dk]))
        out.push(issue("error", "projects", [...p.path, "descriptionKey"], `No description at ${lang}.portfolio.projects.${dk}`));
      if (slug && !at(t, [lang, "caseStudies", slug]))
        out.push(issue("error", "projects", [...p.path, "slug"], `No case study at ${lang}.caseStudies.${slug}`));
    }
  }
  return ids;
};

const checkSkills = (skills, projectIds, t, out) => {
  const entryIds = new Set(
    ["experience", "education"].flatMap((k) => (at(t, ["en", k])?.children || []).map((e) => at(e, ["id"])?.value))
  );
  for (const tool of skills.children) {
    const name = tool.path[tool.path.length - 1];
    const projects = at(tool, ["projects"])?.children || [];
    const entries = at(tool, ["entries"])?.children || [];
    if (!projects.length && !entries.length) out.push(issue("error", "skills", tool.path, `${name} has no evidence`));
    for (const p of projects)
      if (!projectIds.has(p.value)) out.push(issue("error", "skills", p.path, `${name}: no project with id ${p.value}`));
    for (const e of entries)
      if (!entryIds.has(e.value)) out.push(issue("error", "skills", e.path, `${name}: no timeline entry "${e.value}"`));
  }
};

const checkFigures = (figures, t, out) => {
  for (const lang of ["en", "fr"]) {
    const text = textOf(at(t, [lang, "experience"]));
    for (const f of at(figures, [lang])?.children || []) {
      if (!text.includes(f.value))
        out.push(issue("error", "figures", f.path, `"${f.value}" is no longer in the ${lang === "en" ? "English" : "French"} timeline`));
    }
  }
};

// trees: { translations, projects, skills, figures } (each the first root's tree)
const runChecks = (trees) => {
  const out = [];
  const t = trees.translations;
  checkTranslations(t, out);
  const projectIds = checkProjects(trees.projects, t, out);
  checkSkills(trees.skills, projectIds, t, out);
  checkFigures(trees.figures, t, out);
  return out;
};

module.exports = { runChecks, SEO_LIMITS };
