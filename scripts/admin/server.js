#!/usr/bin/env node
// The content admin: `npm run admin`, then open the address it prints.
//
// A local editor for the site's text and data. It runs on this computer only
// (bound to 127.0.0.1, never deployed): it reads the content modules listed in
// files.js, shows them in a form (en and fr side by side), and writes each change
// back into the source file in place (source.js), so you review it with git and
// ship it with a commit like any other change. Run `npm start` beside it to see
// edits on the page as you save (the dev server reloads).
//
// Safety: only the files in files.js can be read or written, and only their
// literal values; every write is re-parsed before it touches the disk and goes
// through a temporary file; a write based on an older read of the file is
// refused (someone edited it in the meantime); requests from other sites are
// refused (Host and Origin checks, plus a custom header a cross-site form can't send).
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFile } = require("child_process");
const { readTree, applyEdits } = require("./source");
const { runChecks } = require("./checks");
const { FILES, ROOT, byId, absolute } = require("./files");

const PORT = Number(process.env.ADMIN_PORT) || 5280;
const HOSTS = new Set([`127.0.0.1:${PORT}`, `localhost:${PORT}`]);
const MAX_BODY = 1 << 20;

const hash = (code) => crypto.createHash("sha1").update(code).digest("hex").slice(0, 12);

const load = (f) => {
  const code = fs.readFileSync(absolute(f), "utf8");
  return {
    id: f.id,
    label: f.label,
    file: f.file,
    i18n: !!f.i18n,
    hash: hash(code),
    roots: f.roots.map((name) => ({ name, tree: readTree(code, name) })),
  };
};

const loadAll = () => FILES.map(load);

const checksFor = (files) => {
  const tree = (id) => files.find((f) => f.id === id).roots[0].tree;
  return runChecks({
    translations: tree("translations"),
    projects: tree("projects"),
    skills: tree("skills"),
    figures: tree("figures"),
  });
};

const git = (args) =>
  new Promise((resolve) =>
    execFile("git", args, { cwd: ROOT, maxBuffer: 8 << 20 }, (err, stdout) => resolve(err ? "" : stdout))
  );

const send = (res, status, body, type = "application/json; charset=utf-8") => {
  res.writeHead(status, {
    "content-type": type,
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
    ...(type.startsWith("text/html")
      ? {
          "content-security-policy":
            "default-src 'self'; img-src 'self' data:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
        }
      : {}),
  });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new Error("Request too large"));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });

// Writes through a temporary file, so a crash mid-write never leaves half a file
const writeFile = (file, code) => {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, code, "utf8");
  fs.renameSync(tmp, file);
};

const PAGE = path.join(__dirname, "index.html");
const FONTS = path.join(ROOT, "public/fonts");

const routes = {
  "GET /": (req, res) => send(res, 200, fs.readFileSync(PAGE), "text/html; charset=utf-8"),

  "GET /api/content": (req, res) => {
    const files = loadAll();
    send(res, 200, { files, issues: checksFor(files) });
  },

  // { file, hash, edits: [{ op, path, value, index }] } -> the file again, and the checks
  "POST /api/edit": async (req, res) => {
    const body = await readBody(req);
    const f = byId(body.file);
    if (!f) return send(res, 400, { error: "Unknown file" });
    if (!Array.isArray(body.edits) || !body.edits.length) return send(res, 400, { error: "No edits" });
    const file = absolute(f);
    const code = fs.readFileSync(file, "utf8");
    if (body.hash !== hash(code))
      return send(res, 409, { error: `${f.file} changed on disk since you opened it. Reload to get the latest version.` });
    // Edits name their root: { root: "socialLinks", path: [...] }; default the file's first
    let next = code;
    try {
      for (const e of body.edits) {
        const root = f.roots.includes(e.root) ? e.root : f.roots[0];
        next = applyEdits(next, root, [{ op: e.op, path: e.path, value: e.value, index: e.index }]);
      }
    } catch (err) {
      // An edit the source can't take (wrong path, wrong type): nothing was written
      return send(res, 400, { error: err.message });
    }
    if (next !== code) writeFile(file, next);
    const files = loadAll();
    send(res, 200, { file: files.find((x) => x.id === f.id), issues: checksFor(files) });
  },

  // What changed in the content files since the last commit
  "GET /api/diff": async (req, res) => {
    const paths = FILES.map((f) => f.file);
    const [stat, diff] = await Promise.all([
      git(["diff", "--stat", "--no-color", "--", ...paths]),
      git(["diff", "--no-color", "-U2", "--", ...paths]),
    ]);
    send(res, 200, { stat, diff });
  },
};

const server = http.createServer(async (req, res) => {
  try {
    // Only this machine, under its own name (no DNS rebinding)
    if (!HOSTS.has(req.headers.host)) return send(res, 403, { error: "Forbidden host" });
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname.startsWith("/fonts/")) {
      const name = path.basename(url.pathname);
      const font = path.join(FONTS, name);
      if (/^[\w-]+\.woff2$/.test(name) && fs.existsSync(font))
        return send(res, 200, fs.readFileSync(font), "font/woff2");
      return send(res, 404, { error: "Not found" });
    }

    if (req.method === "POST") {
      // Cross-site requests can't set this header without a preflight, which we never answer
      const origin = req.headers.origin;
      if (req.headers["x-admin"] !== "1" || (origin && origin !== `http://${req.headers.host}`))
        return send(res, 403, { error: "Forbidden" });
    }

    const route = routes[`${req.method} ${url.pathname}`];
    if (!route) return send(res, 404, { error: "Not found" });
    await route(req, res);
  } catch (err) {
    // Malformed requests are 400; anything else is ours
    const client = /Invalid JSON|Request too large/.test(err.message);
    if (!client) console.error(err);
    if (!res.headersSent) send(res, client ? 400 : 500, { error: err.message });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Content admin: http://localhost:${PORT}`);
  console.log("Edits are written to src/ in place. Run `npm start` beside it to see them on the page.");
});
