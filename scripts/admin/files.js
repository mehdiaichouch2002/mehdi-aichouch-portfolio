// The content modules the admin panel may read and edit. Nothing else on disk
// is reachable from the panel: a request names one of these ids, never a path.
const path = require("path");

const ROOT = path.join(__dirname, "../..");

const FILES = [
  {
    id: "translations",
    label: "Text",
    file: "src/i18n/translations.js",
    roots: ["translations"],
    // en and fr side by side, one row per key
    i18n: true,
  },
  { id: "projects", label: "Projects", file: "src/data/projects.js", roots: ["projects"] },
  { id: "skills", label: "Skill evidence", file: "src/data/skillUses.js", roots: ["SKILL_USES"] },
  { id: "links", label: "Profiles", file: "src/data/contactLinks.js", roots: ["contactLinks", "identityLinks", "socialLinks"] },
  { id: "figures", label: "Key figures", file: "src/data/keyFigures.js", roots: ["KEY_FIGURES"] },
];

const byId = (id) => FILES.find((f) => f.id === id);
const absolute = (f) => path.join(ROOT, f.file);

module.exports = { FILES, ROOT, byId, absolute };
