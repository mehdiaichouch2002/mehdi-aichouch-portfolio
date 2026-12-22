// node --test scripts/admin  (npm run test:admin)
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { readTree, applyEdits, quote } = require("./source");

const SAMPLE = `import Img from "./a.webp";

const content = {
  en: {
    // The call to action
    cta: "See my work", // inline note
    name: "Magento\\u00A02",
    count: 3,
    live: true,
    points: [
      "First",
      // Second, with a note
      "Second",
      "Third",
    ],
    tags: ["a", "b"],
    img: Img,
  },
};

export default content;
`;

const leaf = (tree, p) => p.reduce((n, k) => n.children.find((c) => String(c.path.at(-1)) === String(k)), tree);

test("reads a tree with values and the comments above keys", () => {
  const tree = readTree(SAMPLE, "content");
  assert.equal(leaf(tree, ["en", "cta"]).value, "See my work");
  assert.equal(leaf(tree, ["en", "cta"]).note, "The call to action");
  assert.equal(leaf(tree, ["en", "name"]).value, "Magento\u00a02");
  assert.equal(leaf(tree, ["en", "count"]).kind, "number");
  assert.equal(leaf(tree, ["en", "img"]).kind, "other");
  assert.equal(leaf(tree, ["en", "points"]).children.length, 3);
});

test("a set changes only that value: comments and layout stay", () => {
  const out = applyEdits(SAMPLE, "content", [{ op: "set", path: ["en", "cta"], value: 'See "it"' }]);
  assert.equal(out, SAMPLE.replace('"See my work"', '"See \\"it\\""'));
});

test("setting a value to itself leaves the file byte for byte", () => {
  const out = applyEdits(SAMPLE, "content", [{ op: "set", path: ["en", "name"], value: "Magento\u00a02" }]);
  assert.equal(out, SAMPLE);
});

test("numbers and booleans keep their type", () => {
  const out = applyEdits(SAMPLE, "content", [
    { op: "set", path: ["en", "count"], value: 4 },
    { op: "set", path: ["en", "live"], value: false },
  ]);
  assert.match(out, /count: 4,/);
  assert.match(out, /live: false,/);
  assert.throws(() => applyEdits(SAMPLE, "content", [{ op: "set", path: ["en", "count"], value: "4" }]));
});

test("insert and remove items in multi-line and one-line lists", () => {
  let out = applyEdits(SAMPLE, "content", [{ op: "insert", path: ["en", "points"], value: "Fourth" }]);
  assert.match(out, /"Third",\n      "Fourth",\n    \]/);
  out = applyEdits(out, "content", [{ op: "insert", path: ["en", "points"], index: 0, value: "Zero" }]);
  assert.deepEqual(leaf(readTree(out, "content"), ["en", "points"]).children.map((c) => c.value), [
    "Zero", "First", "Second", "Third", "Fourth",
  ]);
  out = applyEdits(out, "content", [{ op: "remove", path: ["en", "points", 2] }]);
  assert.doesNotMatch(out, /Second, with a note/);
  out = applyEdits(out, "content", [{ op: "remove", path: ["en", "points", 3] }]);
  assert.deepEqual(leaf(readTree(out, "content"), ["en", "points"]).children.map((c) => c.value), ["Zero", "First", "Third"]);
  out = applyEdits(out, "content", [{ op: "insert", path: ["en", "tags"], value: "c" }]);
  assert.match(out, /tags: \["a", "b", "c"\]/);
});

test("a file with CRLF line endings keeps them", () => {
  const crlf = SAMPLE.replace(/\n/g, "\r\n");
  const out = applyEdits(crlf, "content", [
    { op: "insert", path: ["en", "points"], value: "Fourth" },
    { op: "insert", path: ["en", "points"], index: 0, value: "Zero" },
    { op: "remove", path: ["en", "points", 2] },
  ]);
  assert.doesNotMatch(out.replace(/\r\n/g, ""), /\n/);
});

test("refuses edits it can't make safely", () => {
  assert.throws(() => applyEdits(SAMPLE, "content", [{ op: "set", path: ["en", "img"], value: "x" }]), /not a plain value/);
  assert.throws(() => applyEdits(SAMPLE, "content", [{ op: "set", path: ["en", "nope"], value: "x" }]), /No value/);
  assert.throws(() => applyEdits(SAMPLE, "content", [{ op: "insert", path: ["en", "cta"], value: "x" }]), /not a list/);
});

test("quote keeps invisible characters visible as escapes", () => {
  assert.equal(quote("a\u00a0b\nc"), '"a\\u00A0b\\nc"');
  assert.equal(eval(quote('x "y" \\ \u2028')), 'x "y" \\ \u2028');
});

test("the real content files read, and a no-op edit keeps them identical", () => {
  const root = path.join(__dirname, "../..");
  for (const [file, name, probe] of [
    ["src/i18n/translations.js", "translations", ["en", "home", "cta"]],
    ["src/data/projects.js", "projects", [0, "title"]],
  ]) {
    const code = fs.readFileSync(path.join(root, file), "utf8");
    const value = leaf(readTree(code, name), probe).value;
    assert.equal(typeof value, "string");
    assert.equal(applyEdits(code, name, [{ op: "set", path: probe, value }]), code, file);
  }
});
