// node --test scripts/admin  (npm run test:admin)
const test = require("node:test");
const assert = require("node:assert/strict");
const { readTree } = require("./source");
const { runChecks } = require("./checks");

const tree = (code, name) => readTree(code, name);
const T = (en, fr) => tree(`const translations = { en: ${en}, fr: ${fr} };`, "translations");
const empty = {
  projects: tree("const projects = [];", "projects"),
  skills: tree("const SKILL_USES = {};", "SKILL_USES"),
  figures: tree('const KEY_FIGURES = { en: [], fr: [] };', "KEY_FIGURES"),
};
const run = (translations, rest = {}) => runChecks({ ...empty, translations, ...rest }).map((i) => `${i.severity} ${i.path.join(".")} ${i.message}`);

test("a key missing in one language is an error", () => {
  const out = run(T('{ a: "x", b: "y" }', '{ a: "x fr" }'));
  assert.deepEqual(out, ["error en.b Missing in French"]);
});

test("lists may differ in length (a warning), French-only terms are allowed", () => {
  const out = run(T('{ h: ["one", "two"], skills: {} }', '{ h: ["un", "deux", "trois"], skills: { terms: { OOP: "POO" } } }'));
  assert.deepEqual(out, ["warn fr.h Not the same number of lines in English and French"]);
});

test("the same sentence in both languages is flagged, a list of names is not", () => {
  const out = run(T('{ s: "this is not translated yet", n: "Shopify, Liquid, Bagisto" }', '{ s: "this is not translated yet", n: "Shopify, Liquid, Bagisto" }'));
  assert.deepEqual(out, ["warn fr.s Same text as in English: not translated?"]);
});

test("search titles longer than 60 characters are flagged", () => {
  const long = "x".repeat(61);
  const out = run(T(`{ seo: { title: "${long}", description: "d" } }`, `{ seo: { title: "t", description: "d" } }`));
  assert.equal(out.length, 1);
  assert.match(out[0], /^warn en\.seo\.title 61 characters/);
});

test("key figures must stay in the timeline; skills need real evidence", () => {
  const translations = T('{ experience: [{ id: "job", points: ["50,000+ users"] }] }', '{ experience: [{ id: "job", points: ["50 000+ utilisateurs"] }] }');
  const figures = tree('const KEY_FIGURES = { en: ["50,000+ users", "45%"], fr: ["50 000+ utilisateurs"] };', "KEY_FIGURES");
  const skills = tree('const SKILL_USES = { PHP: { entries: ["job"] }, Go: {}, Rust: { projects: [9] } };', "SKILL_USES");
  const out = run(translations, { figures, skills });
  assert.deepEqual(out.sort(), [
    'error Go Go has no evidence',
    'error Rust.projects.0 Rust: no project with id 9',
    'error en.1 "45%" is no longer in the English timeline',
  ]);
});

test("projects need their description and case study in both languages", () => {
  const projects = tree('const projects = [{ id: 1, href: "http://x", descriptionKey: "a", slug: "s" }];', "projects");
  const out = run(T('{ portfolio: { projects: { a: "A" } } }', '{ portfolio: { projects: { a: "A fr" } } }'), { projects });
  assert.deepEqual(out.sort(), [
    "error 0.slug No case study at en.caseStudies.s",
    "error 0.slug No case study at fr.caseStudies.s",
    "warn 0.href Link is not https",
  ]);
});
