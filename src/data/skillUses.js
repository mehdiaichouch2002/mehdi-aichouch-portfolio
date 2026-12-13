// Where each tool in Skills was used: project ids (src/data/projects.js) and
// timeline entry ids (experience and education `id` in the translations). Built
// from the projects' tech and the resume; a test fails if a tool in SKILL_GROUPS
// has no evidence or points at an id that doesn't exist. Only claim what the
// resume or the project says.
const SKILL_USES = {
  // E-commerce
  Shopify: { projects: [19], entries: ["freelance"] },
  Liquid: { projects: [19], entries: ["freelance"] },
  "Horizon theme": { projects: [19], entries: ["freelance"] },
  "Magento 2 / Adobe Commerce": { projects: [3, 4, 5, 9, 10], entries: ["morocommerce"] },
  "Hyvä Theme": { entries: ["morocommerce"] },
  Bagisto: { entries: ["freelance"] },
  "Adyen / Apple Pay": { projects: [5], entries: ["morocommerce"] },
  PayPal: { entries: ["freelance"] },
  "Multilingual and RTL stores": { projects: [19, 17, 18], entries: ["freelance"] },
  // Backend
  "PHP 8": { projects: [3, 4, 5], entries: ["morocommerce", "freelance"] },
  Laravel: { projects: [2], entries: ["freelance", "laravel-internship"] },
  "Java / Spring Boot": { projects: [11, 13], entries: ["ensa"] },
  "C# / .NET": { entries: ["ensa"] },
  Python: { projects: [15, 7, 12] },
  OOP: { entries: ["morocommerce", "ofppt"] },
  "Design patterns": { entries: ["morocommerce", "ensa"] },
  // Frontend
  React: { projects: [6, 16, 17, 18, 14, 11] },
  "JavaScript (ES6+)": { projects: [6, 16], entries: ["ofppt"] },
  "Alpine.js": { entries: ["morocommerce"] },
  "Tailwind CSS": { projects: [17, 18, 16, 14, 12, 6], entries: ["morocommerce", "laravel-internship", "freelance"] },
  "Knockout.js": { entries: ["morocommerce"] },
  "HTML5 / CSS3": { projects: [6, 16], entries: ["ofppt"] },
  "Responsive design": { projects: [19, 17, 18, 6], entries: ["freelance"] },
  // APIs and auth
  "REST API design": { projects: [3], entries: ["morocommerce", "laravel-internship"] },
  "OAuth2 / JWT": { projects: [3], entries: ["morocommerce"] },
  "Microsoft Entra ID SSO": { projects: [3], entries: ["morocommerce"] },
  RBAC: { entries: ["laravel-internship"] },
  "Third-party integrations (Amplience, Adyen)": { projects: [3, 5], entries: ["morocommerce"] },
  // Data and performance
  "MySQL (query and index tuning)": { projects: [8, 11, 12, 13], entries: ["morocommerce", "freelance", "university-internship"] },
  "Elasticsearch / OpenSearch": { entries: ["morocommerce"] },
  Redis: { entries: ["morocommerce", "freelance"] },
  Varnish: { entries: ["morocommerce"] },
  "Caching strategy": { entries: ["morocommerce"] },
  // DevOps and tooling
  Docker: { projects: [8, 10], entries: ["morocommerce", "freelance"] },
  "Git / GitHub": { projects: [15], entries: ["morocommerce"] },
  "CI/CD pipelines": { projects: [15], entries: ["morocommerce"] },
  Nginx: { projects: [8] },
  "Linux (Ubuntu)": { entries: ["morocommerce"] },
  Composer: { projects: [9, 10], entries: ["morocommerce"] },
  Xdebug: { entries: ["morocommerce"] },
  // Practices
  "Agile / Scrum": { entries: ["morocommerce"] },
  "Code review": { entries: ["morocommerce"] },
  "Refactoring legacy code": { entries: ["morocommerce"] },
  "Debugging in production": { entries: ["morocommerce"] },
};

// The token a tool goes by in data-uses / data-skill attributes
export const skillToken = (skill) =>
  skill
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const tokensWhere = (has) =>
  Object.entries(SKILL_USES)
    .filter(([, uses]) => has(uses))
    .map(([skill]) => skillToken(skill))
    .join(" ");

// The tools a project or a timeline entry is evidence for, as a data-uses value
export const projectUses = (id) => tokensWhere((uses) => uses.projects?.includes(id));
export const entryUses = (id) => tokensWhere((uses) => uses.entries?.includes(id));

export default SKILL_USES;
