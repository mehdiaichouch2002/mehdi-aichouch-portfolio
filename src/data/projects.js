import AnitaImg from "../assets/projects/anita.webp";
import CarharttImg from "../assets/projects/carhartt.webp";
import CarharttTallImg from "../assets/projects/carhartt-tall.webp";
import FreespaceImg from "../assets/projects/freespace.webp";
import EdwwinImg from "../assets/projects/edwin.webp";
import PortfolioImg from "../assets/projects/portfolio.webp";
import RequestifyImg from "../assets/projects/requestify.webp";
import SlackBotImg from "../assets/projects/slackbot.webp";
import LibraryImg from "../assets/projects/library.webp";
import AttributeImportImg from "../assets/projects/attribute-import.webp";
import MagentoFeaturesImg from "../assets/projects/magento-features.webp";
import EChallengeImg from "../assets/projects/echallenge.webp";
import JeeProductsImg from "../assets/projects/jee-products.webp";
import FreespaceBlogImg from "../assets/projects/freespace-blog.webp";
import AtelierImg from "../assets/projects/atelier.webp";
import JobBotImg from "../assets/projects/job-bot.webp";
import CafeaImg from "../assets/projects/cafea.webp";
import BismilahImg from "../assets/projects/bismilah.webp";
import TmDriveImg from "../assets/projects/tmdrive.webp";
import LuneaImg from "../assets/projects/lunea.webp";

const projects = [
  // Freelance client sites; not deployed yet, so the cards link to the (public) code
  {
    id: 17,
    src: BismilahImg,
    href: "https://github.com/mehdiaichouch2002/agence-bismilah",
    title: "Agence Immobilière Bismilah",
    hosted: false,
    category: "freelance",
    descriptionKey: "bismilah",
    tech: ["Next.js 16", "TypeScript", "Tailwind", "FR / AR (RTL)"],
  },
  {
    id: 18,
    src: TmDriveImg,
    href: "https://github.com/mehdiaichouch2002/tm-drive",
    title: "TM Drive",
    hosted: false,
    category: "freelance",
    descriptionKey: "tmdrive",
    tech: ["Next.js 16", "TypeScript", "Tailwind", "FR / AR (RTL)"],
  },
  {
    id: 16,
    src: CafeaImg,
    // Concept site for a client pitch; the repo is private, so the card links to the live site
    href: "https://cafea-espresso.vercel.app",
    title: "CAFEA Espresso",
    hosted: true,
    category: "personal",
    descriptionKey: "cafea",
    slug: "cafea-espresso", // case study at /work/cafea-espresso (caseStudies.cafea-espresso in translations)
    tech: ["Next.js 16", "Three.js", "GLSL", "GSAP", "Tailwind"],
  },
  {
    id: 14,
    src: AtelierImg,
    href: "https://github.com/mehdiaichouch2002/atelier-artisanat",
    title: "Atelier",
    hosted: false,
    category: "opensource",
    descriptionKey: "atelier",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
  },
  {
    id: 15,
    src: JobBotImg,
    href: "https://github.com/mehdiaichouch2002/job-bot",
    title: "Job Application Bot",
    hosted: false,
    category: "opensource",
    descriptionKey: "jobBot",
    tech: ["Python", "SQLite", "LLM", "GitHub Actions"],
  },
  {
    id: 11,
    src: EChallengeImg,
    href: "https://github.com/mehdiaichouch2002/echallenge",
    title: "EChallenge",
    hosted: false,
    category: "opensource",
    descriptionKey: "echallenge",
    tech: ["Spring Boot", "React", "MySQL"],
  },
  {
    id: 12,
    src: FreespaceBlogImg,
    href: "https://github.com/mehdiaichouch2002/free-space-blog",
    title: "Free Space Blog",
    hosted: false,
    category: "opensource",
    descriptionKey: "freespaceBlog",
    tech: ["Django", "MySQL", "Tailwind"],
  },
  {
    id: 13,
    src: JeeProductsImg,
    href: "https://github.com/mehdiaichouch2002/JEE-Product-management",
    title: "JEE Product Management",
    hosted: false,
    category: "opensource",
    descriptionKey: "jeeProducts",
    tech: ["Java EE", "MySQL"],
  },
  {
    id: 1,
    src: FreespaceImg,
    href: "https://github.com/mehdiaichouch2002/Freespace",
    title: "Freespace",
    hosted: false,
    category: "opensource",
    descriptionKey: "freespace",
    tech: ["PHP"],
  },
  {
    id: 2,
    src: RequestifyImg,
    href: "https://github.com/mehdiaichouch2002/Requestify",
    title: "Requestify",
    hosted: false,
    category: "opensource",
    descriptionKey: "requestify",
    tech: ["Laravel"],
  },
  {
    id: 3,
    src: CarharttImg,
    srcTall: CarharttTallImg, // featured bento card (roughly square from lg up)
    href: "https://b2b.carhartt-wip.com",
    title: "B2B Carhartt WIP",
    hosted: true,
    category: "commercial",
    store: true, // a live store: hero "live stores" row, client store cards
    descriptionKey: "carhartt",
    slug: "carhartt-wip-b2b", // case study at /work/carhartt-wip-b2b (caseStudies.carhartt-wip-b2b in translations)
    receiptKey: "carhartt",
    tech: ["Magento 2.4", "PHP 8", "REST API", "Entra ID SSO", "Amplience"],
  },
  {
    id: 4,
    src: AnitaImg,
    href: "https://www.anita.com",
    title: "Anita",
    hosted: true,
    category: "commercial",
    store: true,
    descriptionKey: "anita",
    slug: "anita", // case study at /work/anita (caseStudies.anita in translations)
    receiptKey: "anita",
    tech: ["Magento 2.4", "PHP 8"],
  },
  {
    id: 5,
    src: EdwwinImg,
    href: "https://edwin-europe.com",
    title: "Edwin",
    hosted: true,
    category: "commercial",
    store: true,
    descriptionKey: "edwin",
    slug: "edwin-europe", // case study at /work/edwin-europe (caseStudies.edwin-europe in translations)
    receiptKey: "edwin",
    tech: ["Magento 2.4", "PHP 8", "Adyen"],
  },
  {
    id: 19,
    src: LuneaImg,
    // Freelance client store (his Shopify store), live since Dec 2026. Freelance, so it
    // stays out of the JSON-LD like the other client work
    href: "https://luneahome.ma",
    title: "Lunéa Home",
    hosted: true,
    category: "freelance",
    store: true,
    descriptionKey: "lunea",
    slug: "lunea-home", // case study at /work/lunea-home (caseStudies.lunea-home in translations)
    receiptKey: "lunea",
    tech: ["Shopify", "Horizon theme", "Liquid", "FR / AR (RTL) / EN"],
  },
  {
    id: 6,
    src: PortfolioImg,
    href: "https://github.com/mehdiaichouch2002/mehdi-aichouch-portfolio",
    title: "Portfolio",
    hosted: false,
    category: "personal",
    descriptionKey: "portfolio",
    tech: ["React", "Tailwind", "Motion", "CSS 3D"],
  },
  {
    id: 7,
    src: SlackBotImg,
    href: "https://github.com/mehdiaichouch2002/Daily-Meeting-Host-Python-Slack-bot-",
    title: "Daily Meeting Host Slack Bot",
    hosted: false,
    category: "opensource",
    descriptionKey: "slackbot",
    tech: ["Python", "Slack API"],
  },
  {
    id: 8,
    src: LibraryImg,
    href: "https://github.com/mehdiaichouch2002/library-system",
    title: "Library Management System",
    hosted: false,
    category: "opensource",
    descriptionKey: "library",
    tech: ["PHP", "MySQL", "Nginx", "Docker"],
  },
  {
    id: 9,
    src: AttributeImportImg,
    href: "https://github.com/mehdiaichouch2002/Aichouchm-AttributeImport",
    title: "Attribute Import",
    hosted: false,
    category: "opensource",
    descriptionKey: "attributeImport",
    tech: ["Magento 2", "PHP"],
  },
  {
    id: 10,
    src: MagentoFeaturesImg,
    href: "https://github.com/mehdiaichouch2002/magento-features",
    title: "Magento 2 Innovation Lab",
    hosted: false,
    category: "opensource",
    descriptionKey: "magentoFeatures",
    tech: ["Magento 2", "Docker", "PHP"],
  },
];

export default projects;
