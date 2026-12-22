// Reads and edits the site's content modules (src/i18n/translations.js,
// src/data/projects.js...) in place. An edit replaces only the source range of
// the value it changes, so comments, key order and formatting stay exactly as
// they were: the files remain hand-editable and diffs stay one line per change.
//
// A module is read as a tree of plain nodes:
//   { kind: "object" | "array" | "string" | "number" | "boolean" | "other",
//     path: ["home", "cta"], value?, children?, note? }
// `note` is the comment written above the key in the source, shown to the
// editor as help ("Facts from the resume only", ...).
const parser = require("@babel/parser");

const parse = (code) => parser.parse(code, { sourceType: "module", plugins: ["jsx"] });

// The object or array literal a module is about: `const <name> = {...}`
const rootOf = (ast, name) => {
  for (const top of ast.program.body) {
    const stmt = top.type === "ExportNamedDeclaration" ? top.declaration : top;
    if (stmt?.type !== "VariableDeclaration") continue;
    for (const d of stmt.declarations) {
      if (d.id.name === name && d.init && /^(Object|Array)Expression$/.test(d.init.type)) return d.init;
    }
  }
  throw new Error(`No \`const ${name} = { ... }\` or [ ... ] found`);
};

const keyName = (prop) => (prop.key.type === "Identifier" ? prop.key.name : String(prop.key.value));

const noteOf = (node) => {
  const lines = (node.leadingComments || []).map((c) => c.value.replace(/^\s*\*?\s?/gm, "").trim());
  return lines.length ? lines.join(" ") : undefined;
};

const toTree = (node, path = [], note) => {
  const base = { path, ...(note ? { note } : {}) };
  switch (node.type) {
    case "ObjectExpression":
      return {
        ...base,
        kind: "object",
        children: node.properties
          .filter((p) => p.type === "ObjectProperty")
          .map((p) => toTree(p.value, [...path, keyName(p)], noteOf(p))),
      };
    case "ArrayExpression":
      return {
        ...base,
        kind: "array",
        children: node.elements.map((el, i) => toTree(el, [...path, i], noteOf(el))),
      };
    case "StringLiteral":
      return { ...base, kind: "string", value: node.value };
    case "TemplateLiteral":
      return node.expressions.length
        ? { ...base, kind: "other" }
        : { ...base, kind: "string", value: node.quasis[0].value.cooked };
    case "NumericLiteral":
      return { ...base, kind: "number", value: node.value };
    case "BooleanLiteral":
      return { ...base, kind: "boolean", value: node.value };
    default:
      // Identifiers (image imports), calls...: shown, never edited
      return { ...base, kind: "other", source: node.type === "Identifier" ? node.name : node.type };
  }
};

const find = (root, path) => {
  let node = root;
  for (const k of path) {
    if (node.type === "ObjectExpression") {
      node = node.properties.find((p) => p.type === "ObjectProperty" && keyName(p) === String(k))?.value;
    } else if (node.type === "ArrayExpression") {
      node = node.elements[Number(k)];
    } else node = undefined;
    if (!node) throw new Error(`No value at ${path.join(".")}`);
  }
  return node;
};

// A JS string literal in the file's own style: double quotes, and invisible
// characters (no-break spaces, line separators) kept as escapes, so they stay
// visible to whoever reads the source
const quote = (value) =>
  '"' +
  String(value).replace(/[\\"\n\r\t\u0000-\u001f\u00a0\u2028\u2029\u200b-\u200d\ufeff]/g, (ch) => {
    const named = { "\\": "\\\\", '"': '\\"', "\n": "\\n", "\r": "\\r", "\t": "\\t" }[ch];
    return named || "\\u" + ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0");
  }) +
  '"';

const literal = (kind, value) => {
  if (kind === "string") return quote(value);
  if (kind === "number") {
    if (typeof value !== "number" || !Number.isFinite(value)) throw new Error("Not a number");
    return String(value);
  }
  if (kind === "boolean") {
    if (typeof value !== "boolean") throw new Error("Not a boolean");
    return String(value);
  }
  throw new Error(`Can't write a ${kind}`);
};

const KIND = { StringLiteral: "string", TemplateLiteral: "string", NumericLiteral: "number", BooleanLiteral: "boolean" };

const splice = (code, start, end, text) => code.slice(0, start) + text + code.slice(end);

// The indentation of the line `pos` is on
const indentAt = (code, pos) => code.slice(code.lastIndexOf("\n", pos - 1) + 1, pos).match(/^\s*/)[0];

// One edit: { op: "set", path, value } on a string/number/boolean,
// { op: "insert", path (the array), index, value } adds a string item,
// { op: "remove", path (the item) } removes an item of an array.
const applyOne = (code, name, edit) => {
  const root = rootOf(parse(code), name);
  if (edit.op === "set") {
    const node = find(root, edit.path);
    const kind = KIND[node.type];
    if (!kind || (node.type === "TemplateLiteral" && node.expressions.length))
      throw new Error(`${edit.path.join(".")} is not a plain value`);
    return splice(code, node.start, node.end, literal(kind, edit.value));
  }
  if (edit.op === "insert") {
    const arr = find(root, edit.path);
    if (arr.type !== "ArrayExpression") throw new Error(`${edit.path.join(".")} is not a list`);
    if (arr.elements.some((el) => el.type !== "StringLiteral")) throw new Error("Only lists of text can grow here");
    const items = arr.elements;
    const index = Math.max(0, Math.min(edit.index ?? items.length, items.length));
    const text = quote(edit.value ?? "");
    if (!items.length) return splice(code, arr.start + 1, arr.end - 1, text);
    const multiline = code.slice(arr.start, arr.end).includes("\n");
    // The file's own line ending (a Windows checkout with autocrlf has CRLF)
    const eol = code.includes("\r\n") ? "\r\n" : "\n";
    if (index < items.length) {
      const at = items[index].start;
      const sep = multiline ? "," + eol + indentAt(code, at) : ", ";
      return splice(code, at, at, text + sep);
    }
    const last = items[items.length - 1];
    const sep = multiline ? "," + eol + indentAt(code, last.start) : ", ";
    return splice(code, last.end, last.end, sep + text);
  }
  if (edit.op === "remove") {
    const parentPath = edit.path.slice(0, -1);
    const arr = find(root, parentPath);
    const i = Number(edit.path[edit.path.length - 1]);
    if (arr.type !== "ArrayExpression" || !arr.elements[i]) throw new Error(`No item at ${edit.path.join(".")}`);
    const items = arr.elements;
    const el = items[i];
    // Remove the item with the separator after it (or before it, for the last one),
    // keeping the item's own comment with it
    const start = el.leadingComments?.length ? el.leadingComments[0].start : el.start;
    if (items.length === 1) return splice(code, arr.start + 1, arr.end - 1, "");
    if (i < items.length - 1) {
      const next = items[i + 1];
      const nextStart = next.leadingComments?.length ? next.leadingComments[0].start : next.start;
      return splice(code, start, nextStart, "");
    }
    return splice(code, items[i - 1].end, el.end, "");
  }
  throw new Error(`Unknown edit ${edit.op}`);
};

// Applies the edits in order and checks the result still parses and still has
// its root, so a bad edit can never leave a broken file on disk
const applyEdits = (code, name, edits) => {
  let out = code;
  for (const edit of edits) out = applyOne(out, name, edit);
  rootOf(parse(out), name);
  return out;
};

const readTree = (code, name) => toTree(rootOf(parse(code), name));

module.exports = { readTree, applyEdits, quote };
