const translations = {
  en: {
    // <title> and meta description (scripts/seo/prerender.js writes them into the HTML)
    seo: {
      title: "Mehdi Aichouch | Shopify & Magento 2 Developer",
      description:
        "Portfolio of Mehdi Aichouch, Shopify and Magento 2 developer in Fès, Morocco: fast online stores from the database to the checkout, with Laravel and React.",
      jobTitle: "Shopify & Magento Developer",
      // One line that tells this Mehdi Aichouch apart from namesakes (Person schema)
      disambiguation: "Shopify and Magento 2 / Adobe Commerce developer in Fès, Morocco, also working with PHP, Laravel and React.",
      // Factual bio for the Person schema (About itself is written in first person)
      bio: "Shopify and Magento 2 developer with 3 years on the backend and frontend of international e-commerce platforms for Carhartt WIP, Anita and Edwin Europe (50,000+ monthly users across Europe), and freelance stores in Morocco. PHP 8 with Magento 2 and Laravel, React, Alpine.js and Tailwind CSS, with a strong focus on performance.",
    },
    nav: {
      home: "Home",
      about: "About",
      portfolio: "Work",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
    home: {
      headline: ["Shopify\u00A0& Magento developer.", "From the database to the checkout."], // "&" never starts a line
      eyebrow: "Mehdi Aichouch, based in Fès, Morocco",
      // What he builds, from the storefront down to the data: the phrases are a shade brighter
      subline: [
        { layer: "interface", text: "React and Liquid storefronts" },
        ", ",
        { layer: "commerce", text: "Shopify and Magento\u00A02 stores" }, // no break inside "Magento 2"
        ", ",
        { layer: "api", text: "Laravel APIs" },
        " and ",
        { layer: "data", text: "the MySQL data behind them" },
        ", in Europe and Morocco.", // longer and the buttons fall below the fold at 1440×720
      ],
      cta: "See my work",
      contactCta: "Get in touch",
      resume: "Download resume",
      availability: "Available now for remote, hybrid or on-site work.",
      liveStores: "Live stores I've worked on",
      visualAlt: "The layers of a web app: interface, commerce, API and data",
      // The deck of real stores in the hero (HeroDeck.jsx). Proof lines from the resume only
      deck: {
        label: "Work I've shipped",
        roledescription: "slideshow",
        prev: "Previous project",
        next: "Next project",
        pause: "Pause the slideshow",
        play: "Play the slideshow",
        open: "Open the case study",
        desktopAlt: "The {title} website on a computer",
        phoneAlt: "The {title} website on a phone",
        proof: {
          "carhartt-wip-b2b": "Magento 2 wholesale store for retail partners: Entra ID sign-in and a REST API to the brand's asset system.",
          anita: "Magento 2 store of the German lingerie brand: features built and maintained end to end.",
          "edwin-europe": "Magento 2 store of the Japanese denim brand in Europe: Apple Pay on Adyen at the checkout.",
          "cafea-espresso": "Concept site for a Moroccan coffee importer, one scroll from the farm to the cup, in Next.js and Three.js.",
          "lunea-home": "Shopify store of a Moroccan furniture brand, on Horizon: the selection goes to an advisor on WhatsApp, in French, Arabic and English.",
        },
      },
    },
    about: {
      title: "About",
      lead:
        "I start with the merchant, not the code: how orders arrive, who answers the customers, what slows the team down. I measure before I optimise, because a store is only as fast as its slowest query. I've shipped stores in four languages, Arabic right to left included, and I build every checkout to work on a cheap phone and a slow connection. Shopify or Magento, the goal is the same: a store the team can run without me.",
      photoAlt: "Portrait of Mehdi Aichouch",
      intro:
        "At Cartware / Morocommerce in Fès from 2024 to 2026, freelance since August 2026. Backed by a Bac+3 university diploma in web development frameworks and Java EE, and preparing the Adobe Commerce Developer Professional certification (AD0-E724).",
    },
    timeline: {
      title: "Experience",
      intro: "Three years of Magento in production at Cartware / Morocommerce, then Shopify, Laravel and Next.js sites as a freelancer.",
      educationTitle: "Education",
      allChanges: "Show all changes ({count})",
      added: "Added:",
      certificationTitle: "Certification",
    },
    portfolio: {
      title: "Work",
      description: "Magento 2 stores for three European brands, a Shopify store and client sites for Moroccan businesses, plus modules and tools.",
      live: "Live",
      role: "My role",
      clientRole: "Magento 2 developer (full-stack) at Cartware / Morocommerce",
      // Delivery receipts on the client cards (work/Receipt.jsx). Per-store lines only
      // where the resume or the store's description says so; the users figure covers
      // the three stores together.
      receipt: {
        title: "Delivery receipt",
        period: "2024–2026",
        totalLabel: "Monthly users, all 3 stores",
        totalValue: "50,000+",
      },
      receipts: {
        carhartt: [
          ["REST API layer, DAM / Amplience", "×1"],
          ["Entra ID single sign-on", "×1"],
          ["B2B tiered pricing", "✓"],
          ["Catalogue permissions", "✓"],
          ["Inventory sync over REST", "✓"],
        ],
        anita: [
          ["Backend modules", "✓"],
          ["Storefront features", "✓"],
          ["Maintenance, end to end", "✓"],
        ],
        edwin: [
          ["Features, end to end", "✓"],
          ["Apple Pay on Adyen", "×1"],
        ],
        lunea: [
          ["Horizon theme, custom Liquid sections", "✓"],
          ["Languages, Arabic right to left", "×3"],
          ["Selection sent on WhatsApp", "✓"],
          ["Search & Discovery filters", "✓"],
          ["Theme Check errors", "0"],
        ],
      },
      // Stores outside the shared users figure: their own period and total line
      receiptMeta: {
        lunea: { period: "2026", totalLabel: "Accessibility, every page type", totalValue: "100" },
      },
      opensNewTab: "opens in a new tab",
      otherTitle: "Freelance, open-source and personal projects",
      otherDescription: "Client sites, Magento modules, web apps and tools, most with the source code on GitHub.",
      // Label in the project dialog, by category (client stores use caseStudy)
      kind: { freelance: "Client site", opensource: "Open source", personal: "Personal project" },
      viewCode: "View code",
      showAll: "Show all {count} projects",
      showLess: "Show fewer",
      clientTitle: "Client stores",
      details: "Details",
      caseStudy: "Case study",
      close: "Close",
      visitStore: "Visit the store",
      visitSite: "Visit the site",
      // Cover image alt text: real screenshots for live sites, drawn covers for the rest
      screenshotAlt: "Screenshot of the {title} website",
      coverAlt: "{title} project cover",
      projects: {
        lunea:
          "The Shopify store of Lunéa Home, a Moroccan furniture and decoration brand, on Shopify's Horizon theme with custom Liquid sections. Prices are given on quote, so visitors build a selection and send it to an advisor on WhatsApp. French, Arabic (right to left) and English, Search & Discovery filters, 0 Theme Check errors and a Lighthouse accessibility score of 100 on every page type.",
        bismilah:
          "Website for a real estate agency in Meknès, in French and Arabic (right-to-left). Visitors filter properties for sale or rent by type, neighbourhood, budget and bedrooms, open a listing with its photo gallery, and send the agency a pre-written WhatsApp message. Owners can submit a property the same way. No server or database: the agency edits listings, hours and reviews in one data file. Next.js 16, TypeScript, Tailwind CSS, RealEstateAgent structured data.",
        tmdrive:
          "Website for a car rental company in Meknès, open 24/7, in French and Arabic (right-to-left). Visitors filter cars by category, gearbox, fuel and daily budget, check a car's details, and book by sending their dates in a pre-written WhatsApp message. No server or database: the owner edits the fleet, prices and hours in one data file. Next.js 16, TypeScript, Tailwind CSS, AutoRental structured data.",
        carhartt:
          "B2B wholesale store for Carhartt WIP's retail partners. I designed the REST API layer for the digital asset integration (Amplience CDN), integrated Microsoft Entra ID single sign-on, and built B2B features: tiered pricing, catalogue permissions and inventory sync over REST.",
        anita:
          "Online store for the German lingerie and swimwear brand, on Magento 2.4. I built and maintained features end to end, from backend modules to the storefront.",
        edwin:
          "European online store for the Japanese denim brand, on Magento 2.4. I built features end to end and set up Apple Pay on Adyen.",
        cafea:
          "Concept one-page site for CAFEA Espresso, a Moroccan importer of coffee from 41 countries, told as one scroll story from the farm to the cup: a 3D coffee bean, a WebGL globe with routes to Casablanca, and 16,000 particles that morph from a coffee branch into a ship, a roaster and an espresso. Next.js 16, three.js with custom GLSL, GSAP and Lenis.",
        freespace: "Application for managing spaces, written in PHP.",
        requestify: "Request management system built with Laravel.",
        portfolio: "This site: React, Tailwind CSS, Motion, a CSS 3D hero and an AI assistant that answers questions about my work.",
        slackbot:
          "Python Slack bot that automatically hosts and manages daily stand-up meetings.",
        library:
          "Dockerized system with book cataloging, user auth, and automated borrowing workflows.",
        attributeImport:
          "Magento 2 module for bulk importing product attribute options from CSV files via the Admin Panel.",
        magentoFeatures:
          "Fully Dockerized Magento 2 sandbox with Varnish, Redis, RabbitMQ, and Robo task runner for developing production-quality custom modules.",
        echallenge:
          "Online exam platform with timed tests, slot booking and admin management. Spring Boot 3 REST API secured with JWT, React 19 front end.",
        freespaceBlog:
          "Django 6 blog platform with featured-post slider, nested comments, AJAX likes, infinite scroll, and user profiles.",
        jeeProducts:
          "Layered Jakarta EE product catalog with full CRUD, servlet MVC controller, and JDBC DAO on MySQL.",
        atelier:
          "Management app for a Moroccan handicraft workshop: weekly pay, cash advances, customer orders, expenses and a single cash ledger, with 13 reports. Next.js 16 and PostgreSQL row-level security, in French, Arabic (RTL), English and Spanish.",
        jobBot:
          "Python bot that scrapes seven job boards, scores each ad against my profile with deterministic matching, drafts applications with a free LLM, and only emails verified recruiter addresses. Runs on a GitHub Actions schedule.",
      },
    },
    // Case studies, one per project slug (projects.js). Facts from the resume and the
    // store descriptions only. seoTitle/seoDescription are the page's own <title> and
    // description at /work/<slug> (scripts/seo/prerender.js).
    caseStudy: {
      context: "Context",
      challenge: "The hard part",
      decisions: "Decisions",
      why: "Why",
      result: "Result",
      client: "Client",
      role: "Role",
      when: "When",
      stack: "Stack",
      layersLabel: "The store, layer by layer",
    },
    caseStudies: {
      "lunea-home": {
        seoTitle: "Lunéa Home Shopify store: case study | Mehdi Aichouch",
        seoDescription: "Case study: the Shopify store of Lunéa Home, a Moroccan furniture brand, on the Horizon theme, in French, Arabic (RTL) and English, with orders on WhatsApp.",
        summary: "The Shopify store of a Moroccan furniture brand, in three languages, where visitors send their selection to an advisor on WhatsApp.",
        context: [
          ["client", "Lunéa Home, Moroccan furniture and decoration brand (freelance)"],
          ["role", "Shopify development"],
          ["when", "Nov – Dec 2026"],
          ["stack", "Shopify, Horizon theme, Liquid, Search & Discovery"],
        ],
        challenge: "Sell furniture online without online payment, by the client's choice, in three languages, one of them written right to left.",
        decisions: [
          ["Shopify's official Horizon theme, extended with custom Liquid sections", "The brand gets the pages it needs while the theme stays on Shopify's update path."],
          ["The cart becomes a selection sent to an advisor on WhatsApp", "Prices are given on quote by an advisor, so the store's job is to start that conversation with everything already chosen."],
          ["French, Arabic and English from one theme, with the layout mirrored for Arabic", "One set of sections to maintain instead of a separate right-to-left design."],
          ["Shopify Theme Check and Lighthouse on every page type, tested from 360 to 1440 px", "Problems were caught before launch, not reported by customers."],
        ],
        result: "Live at luneahome.ma since December 2026: 0 Theme Check errors and a Lighthouse accessibility score of 100 on every page type.",
        layers: ["Shopify, Horizon theme", "Custom Liquid sections", "WhatsApp, Search & Discovery"],
      },
      "carhartt-wip-b2b": {
        seoTitle: "Carhartt WIP B2B store: case study | Mehdi Aichouch",
        seoDescription: "How the Carhartt WIP wholesale store connects to partners: a REST API layer for the Amplience DAM, Entra ID single sign-on and B2B pricing, on Magento 2.4.",
        summary: "A wholesale store for Carhartt WIP's retail partners, wired to their company sign-in and to the brand's digital asset system.",
        context: [
          ["client", "Carhartt WIP, through Cartware / Morocommerce"],
          ["role", "Magento 2 developer (full-stack)"],
          ["when", "2024–2026"],
          ["stack", "Magento 2.4, PHP 8, REST API, Microsoft Entra ID, Amplience"],
        ],
        challenge: "Partners sign in with their company accounts, and their own systems need customer, credential and image data from the store. Both had to work without exposing Magento's internals.",
        decisions: [
          ["A REST API layer on repositories and service contracts (webapi.xml)", "Partner systems depend on a stable contract instead of Magento's internal models, so the store can change behind it."],
          ["Single sign-on with Microsoft Entra ID, tokens checked against its published keys (JWKS)", "Partners keep the accounts they already have, and Microsoft can rotate its keys without a change on the store's side."],
          ["Product imagery served from the Amplience CDN", "The brand manages its images in one DAM; the store reads them from there instead of keeping copies."],
          ["B2B rules in the catalogue: tiered pricing, catalogue permissions, stock synced over REST", "Each partner sees its own prices and range."],
        ],
        result: "Live at b2b.carhartt-wip.com, behind the partner login. With Anita and Edwin, the stores I worked on at Cartware / Morocommerce serve 50,000+ monthly users across Europe.",
        layers: ["Magento 2.4, PHP 8", "REST API, Entra ID SSO, Amplience", "MySQL"],
      },
      anita: {
        seoTitle: "Anita online store: case study | Mehdi Aichouch",
        seoDescription: "Building and maintaining features end to end, from backend modules to the storefront, on the Magento 2.4 store of the German lingerie and swimwear brand Anita.",
        summary: "The online store of the German lingerie and swimwear brand, where I built and maintained features end to end.",
        context: [
          ["client", "Anita, through Cartware / Morocommerce"],
          ["role", "Magento 2 developer (full-stack)"],
          ["when", "2024–2026"],
          ["stack", "Magento 2.4, PHP 8"],
        ],
        challenge: "A live brand store keeps selling while it changes: every feature ships into a catalogue customers are using.",
        decisions: [
          ["Features built end to end, from backend modules to the storefront", "One developer owns the whole path, so nothing gets lost between the module and what the customer sees."],
        ],
        result: "Live at anita.com. With Carhartt WIP and Edwin, the stores I worked on at Cartware / Morocommerce serve 50,000+ monthly users across Europe.",
        layers: ["Magento 2.4, PHP 8", "Backend modules", "MySQL"],
      },
      "edwin-europe": {
        seoTitle: "Edwin Europe store: case study | Mehdi Aichouch",
        seoDescription: "Features built end to end and Apple Pay set up on Adyen for the European Magento 2.4 store of the Japanese denim brand Edwin.",
        summary: "The European store of the Japanese denim brand, with Apple Pay on Adyen at the checkout.",
        context: [
          ["client", "Edwin Europe, through Cartware / Morocommerce"],
          ["role", "Magento 2 developer (full-stack)"],
          ["when", "2024–2026"],
          ["stack", "Magento 2.4, PHP 8, Adyen"],
        ],
        challenge: "Adding a wallet payment to a live European checkout.",
        decisions: [
          ["Apple Pay through Adyen", "Cards and the wallet go through one payment provider and one integration."],
          ["Features built end to end", "From the module to the storefront, one developer owns the change."],
        ],
        result: "Live at edwin-europe.com. With Carhartt WIP and Anita, the stores I worked on at Cartware / Morocommerce serve 50,000+ monthly users across Europe.",
        layers: ["Magento 2.4, PHP 8", "Adyen, Apple Pay", "MySQL"],
      },
      "cafea-espresso": {
        seoTitle: "CAFEA Espresso concept site | Mehdi Aichouch",
        seoDescription: "A concept one-page site for a Moroccan coffee importer: a 3D coffee bean, a WebGL globe and 16,000 particles, built with Next.js 16, three.js, GLSL and GSAP.",
        summary: "A concept site for a Moroccan coffee importer, told as one scroll from the farm to the cup.",
        context: [
          ["client", "Concept for a client pitch"],
          ["role", "Design and development"],
          ["when", "2026"],
          ["stack", "Next.js 16, three.js, custom GLSL, GSAP, Lenis"],
        ],
        challenge: "Make coffee from 41 producing countries, shipped to Casablanca, read as one story instead of a list.",
        decisions: [
          ["A 3D coffee bean and a WebGL globe with routes to Casablanca", "The import routes are the business: the globe shows them instead of listing them."],
          ["16,000 particles that morph from a coffee branch into a ship, a roaster and an espresso", "One continuous object carries the visitor through every chapter, so the scroll reads as a single journey."],
          ["GSAP timelines with Lenis smooth scrolling", "The scene's timing follows the scroll exactly."],
        ],
        result: "Live at cafea-espresso.vercel.app. The repository is private.",
        layers: ["Next.js 16", "three.js, custom GLSL", "GSAP, Lenis"],
      },
    },
    skills: {
      title: "Skills",
      description: "The stack behind those stores, from the database to the browser.",
      usedIn: "Used in:",
      more: "+{count} more",
      groups: {
        ecommerce: "E-commerce",
        backend: "Backend",
        frontend: "Frontend",
        apis: "APIs and auth",
        data: "Data and performance",
        devops: "DevOps",
        practices: "Practices",
        languages: "Spoken languages",
      },
      terms: {},
      spoken: ["Arabic, native", "English, professional (B2)", "French, intermediate (B1)"],
    },
    contact: {
      title: "Contact",
      subtitle:
        "Hiring for a Shopify, Magento or full-stack role, or need help with a store? Send me a message here or by email.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      sending: "Sending…",
      cta: "Send message",
      resume: "Resume",
      direct: "Or reach me directly",
      copyEmail: "Copy email address",
      copied: "Copied",
      // One-step form: optional topic chips, then name, email and message
      topicLegend: "What's it about?",
      optionalTag: "(optional)",
      needs: ["Shopify store", "Magento work", "Laravel or React app", "Full-time role", "Something else"],
      messagePlaceholder: "A few lines about the store, the role or the problem.",
      replyNote: "I read every message and reply myself.",
      confirmed: {
        heading: "Message sent",
        body: "Thanks, {name}. I'll reply to {email} myself.",
        again: "Send another message",
      },
      errors: {
        name: "Enter your name",
        email: "Enter a valid email address, like name@company.com",
        message: "Enter a message",
      },
    },
    notification: {
      success: "Message sent. I'll reply by email.",
      error: "Your message wasn't sent. Check your connection and try again, or email me directly.",
    },
    resumeModal: {
      title: "Download my resume",
      subtitle: "Full-stack developer, one PDF per language.",
      english: "English (PDF)",
      french: "French (PDF)",
      cancel: "Close",
    },
    footer: {
      // The closing line: what he does and from where
      closing: "Building Shopify and Magento stores from Fès, Morocco, for brands in Europe and Morocco.",
      backToTop: "Back to top",
      // {time} is replaced with the current time in Fès (Footer.jsx)
      localTime: "It's {time} in Fès right now.",
      elsewhere: "Elsewhere",
    },
    // Command palette (components/chat/CommandPalette.jsx), ⌘K / Ctrl+K
    palette: {
      title: "Search the site or ask the AI",
      placeholder: "Search projects, skills, sections, or ask a question",
      followUp: "Ask a follow-up question",
      groups: { ask: "Ask the AI", actions: "Actions", sections: "Sections", work: "Work", skills: "Skills", mentioned: "In this answer" },
      askRow: "Ask the AI: “{q}”",
      noResults: "Nothing on the site matches. Press Enter to ask the AI.",
      resumeEn: "Download resume (English, PDF)",
      resumeFr: "Download resume (French, PDF)",
      copyEmail: "Copy email address",
      copied: "Copied",
      switchLang: "Passer en français",
      section: "Section",
      skill: "Skill",
      caseStudy: "Case study",
      back: "Back to search",
      hints: { move: "move", open: "open", ask: "ask the AI", close: "close" },
    },
    chat: {
      open: "Ask AI",
      close: "Close",
      title: "Ask about my work",
      subtitle: "AI assistant that knows my resume",
      greeting: "Ask about my experience, projects or skills. The assistant answers from my resume.",
      suggestions: [
        "What did Mehdi build at Morocommerce?",
        "What Shopify work has he done?",
        "Is he available, and for what kind of work?",
      ],
      placeholder: "Ask a question",
      disclaimer: "AI answers can be wrong. Check the resume for details.",
      errors: {
        dailyLimit: "The assistant has used up its free answers for today. Email Mehdi at [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com) or use the [contact form](#contact): he replies himself.",
        rateLimit: "The free AI model is busy right now. Try again in a few seconds.",
        visitorLimit: "That's all the questions I can answer for you today: the assistant runs on a free plan shared by every visitor. Email Mehdi at [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com) or use the [contact form](#contact): he replies himself.",
        generic: "Something went wrong. Try again, or email Mehdi at [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com).",
      },
    },
    experience: [
      {
        id: "freelance",
        short: "Freelance work",
        version: "v2.0",
        added: "Shopify, Liquid, Horizon, Bagisto, Astro, Keystatic",
        highlights: [
          "Shipped Mercato TNG's store on Laravel 12 / Bagisto in 4 languages, with the old site's full catalogue migrated.",
          "Built and launched Lunéa Home's Shopify store on the Horizon theme (luneahome.ma): 0 Theme Check errors and an accessibility score of 100.",
        ],
        org: "Self-employed, remote",
        role: "Full-stack developer (freelance)",
        date: "Aug 2026 – Present",
        note: "Client projects for businesses in Morocco, some through agencies.",
        points: [
          "Through the J2HB agency, built the online store of Mercato TNG, a Moroccan home-appliance retailer, on Laravel 12 / Bagisto, PHP 8.3, MySQL and Redis: 4 languages (French, Arabic RTL, English, Spanish), stock management, cash on delivery and PayPal, the old site's full catalogue migrated, Docker setup, Pest and Playwright tests.",
          "Built the Shopify store of Lunéa Home, a Moroccan furniture brand, on the Horizon theme with custom Liquid sections: visitors send their selection to an advisor on WhatsApp, in French, Arabic (RTL) and English, with Search & Discovery filters, 0 Theme Check errors and a Lighthouse accessibility score of 100. Live at luneahome.ma since December 2026.",
          "Building the catalogue site of a Moroccan wall and floor surfaces brand with Astro, Tailwind CSS and the Keystatic CMS, so the client edits products and articles without code: French and English, quotes requested on WhatsApp. In progress.",
          "Built the websites of a real estate agency and a car rental company in Meknès (Next.js 16, TypeScript, French and Arabic RTL): search by criteria and contact through pre-written WhatsApp messages.",
        ],
      },
      {
        id: "morocommerce",
        short: "Morocommerce",
        version: "v1.0",
        added: "Magento 2.4, Hyvä, Entra ID SSO, Amplience, Adyen",
        highlights: [
          "Cut production bugs by 45% by refactoring 50,000+ lines of legacy code and stabilising Docker and CI/CD.",
          "Kept Hyvä storefronts above 95 on Google PageSpeed, on stores serving 50,000+ monthly users.",
          "Connected Carhartt WIP's B2B store to its partners: a REST API for the Amplience DAM and Entra ID single sign-on.",
        ],
        org: "Cartware / Morocommerce, Fès",
        role: "Magento\u00A02 developer (full-stack)",
        date: "Jan 2024 – Jul 2026",
        points: [
          "Built and maintained features end to end on three Magento 2.4.x platforms (Carhartt WIP B2B, Anita, Edwin Europe) serving 50,000+ monthly users.",
          "Designed the REST API layer for the Carhartt WIP DAM integration (repositories, service contracts, webapi.xml, Amplience CDN), exposing customer, credential and image endpoints to partner systems.",
          "Integrated Microsoft Entra ID (Azure AD) single sign-on: app registration, JWKS-based JWT validation and callback handling.",
          "Delivered Hyvä storefronts with Alpine.js and Tailwind CSS, scoring consistently above 95 on Google PageSpeed.",
          "Sped up product listing pages through Elasticsearch mapping, MySQL query and index tuning, Redis and Varnish caching.",
          "Built B2B features (tiered pricing, catalogue permissions, inventory sync over REST) and set up Apple Pay on Adyen for Edwin Europe.",
          "Shipped an admin module for translation management with CSV import and bulk upsert, using UI Components.",
          "Refactored 50,000+ lines of legacy code and stabilised Docker and CI/CD pipelines, cutting production bugs by 45%.",
        ],
      },
      {
        id: "laravel-internship",
        short: "Laravel internship",
        version: "v0.2",
        added: "Laravel 10, REST, RBAC",
        highlights: [
          "Halved response times on an internal platform used daily by 25+ employees, with role-based access and query tuning.",
        ],
        org: "Cartware / Morocommerce, Fès",
        role: "Laravel developer (internship)",
        date: "Aug – Dec 2023",
        points: [
          "Built a full-stack internal management platform with Laravel 10 and Tailwind CSS, used daily by 25+ employees.",
          "Designed 15+ REST endpoints with proper HTTP semantics, request validation and Eloquent relationships.",
          "Implemented role-based access control and optimised the underlying queries, halving response times.",
        ],
      },
      {
        id: "university-internship",
        short: "University internship",
        version: "v0.1",
        added: "PHP, MySQL",
        highlights: [
          "Removed 70% of manual HR work with a PHP / MySQL leave and payroll app.",
        ],
        org: "Sidi Mohamed Ben Abdellah University, Fès",
        role: "Web developer (internship)",
        date: "Mar – Apr 2023",
        points: [
          "Built a PHP / MySQL HR app automating leave requests and payroll tracking, removing 70% of manual HR work.",
        ],
      },
    ],
    education: [
      {
        id: "ensa",
        short: "ENSA diploma",
        org: "ENSA Fès, Sidi Mohamed Ben Abdellah University",
        degree: "University Diploma (D.U., Bac+3) in Web Development Frameworks & Java EE",
        note: "Highest honours (mention Très Bien). Java EE, Spring Boot, C# / .NET, software architecture.",
      },
      {
        id: "ofppt",
        short: "OFPPT diploma",
        org: "OFPPT, Fès",
        degree: "Specialised technician diploma in digital development",
        note: "Full-stack web development: PHP, MySQL, JavaScript, OOP.",
      },
    ],
    certification: {
      name: "Adobe Commerce Developer Professional (AD0-E724)",
      status: "In preparation",
      note: "Magento 2.4.7 backend development, Adobe Commerce Cloud, checkout and sales flow.",
    },
  },

  fr: {
    seo: {
      title: "Mehdi Aichouch | Développeur Shopify & Magento 2",
      description:
        "Portfolio de Mehdi Aichouch, développeur Shopify et Magento 2 à Fès, au Maroc : des boutiques en ligne rapides, de la donnée au panier, avec Laravel et React.",
      jobTitle: "Développeur Shopify & Magento",
      disambiguation: "Développeur Shopify et Magento 2 / Adobe Commerce à Fès, au Maroc, qui travaille aussi avec PHP, Laravel et React.",
      bio: "Développeur Shopify et Magento 2, 3 ans sur le backend et le frontend de plateformes e-commerce internationales pour Carhartt WIP, Anita et Edwin Europe (50 000+ utilisateurs mensuels en Europe), et des boutiques en freelance au Maroc. PHP 8 avec Magento 2 et Laravel, React, Alpine.js et Tailwind CSS, avec une attention particulière à la performance.",
    },
    nav: {
      home: "Accueil",
      about: "À propos",
      portfolio: "Projets",
      skills: "Compétences",
      experience: "Parcours",
      contact: "Contact",
    },
    home: {
      // Forced break: on one line the last line would run over the stack's top layer
      headline: ["Développeur Shopify\u00A0& Magento.", "De la donnée", "au panier."],
      eyebrow: "Mehdi Aichouch, basé à Fès, au Maroc",
      subline: [
        { layer: "interface", text: "Des vitrines React et Liquid" },
        ", ",
        { layer: "commerce", text: "des boutiques Shopify et Magento\u00A02" },
        ", ",
        { layer: "api", text: "des API Laravel" },
        " et ",
        { layer: "data", text: "les données MySQL derrière" },
        ", en Europe et au Maroc.", // longer and the buttons fall below the fold at 1440×720
      ],
      cta: "Voir mes projets",
      contactCta: "Me contacter",
      resume: "Télécharger le CV",
      availability: "Disponible dès maintenant, en télétravail, hybride ou sur site.",
      liveStores: "Boutiques en ligne sur lesquelles j'ai travaillé",
      visualAlt: "Les couches d'une application web : interface, e-commerce, API et données",
      deck: {
        label: "Projets livrés",
        roledescription: "diaporama",
        prev: "Projet précédent",
        next: "Projet suivant",
        pause: "Mettre le diaporama en pause",
        play: "Lancer le diaporama",
        open: "Ouvrir l'étude de cas",
        desktopAlt: "Le site {title} sur ordinateur",
        phoneAlt: "Le site {title} sur téléphone",
        proof: {
          "carhartt-wip-b2b": "Boutique de gros Magento 2 pour les revendeurs : connexion Entra ID et API REST vers le système de ressources numériques de la marque.",
          anita: "Boutique Magento 2 de la marque allemande de lingerie : fonctionnalités développées et maintenues de bout en bout.",
          "edwin-europe": "Boutique Magento 2 de la marque de denim japonaise en Europe : Apple Pay sur Adyen au paiement.",
          "cafea-espresso": "Site conceptuel pour un importateur de café marocain, un seul défilement de la ferme à la tasse, en Next.js et Three.js.",
          "lunea-home": "Boutique Shopify d'une marque marocaine de mobilier, sur Horizon : la sélection part chez un conseiller sur WhatsApp, en français, arabe et anglais.",
        },
      },
    },
    about: {
      title: "À propos",
      lead:
        "Je commence par le commerçant, pas par le code : comment arrivent les commandes, qui répond aux clients, ce qui ralentit l'équipe. Je mesure avant d'optimiser, parce qu'une boutique n'est jamais plus rapide que sa requête la plus lente. J'ai livré des boutiques en quatre langues, dont l'arabe de droite à gauche, et je conçois chaque panier pour fonctionner sur un téléphone d'entrée de gamme et une connexion lente. Shopify ou Magento, le but reste le même : une boutique que l'équipe fait vivre sans moi.",
      photoAlt: "Portrait de Mehdi Aichouch",
      intro:
        "Chez Cartware / Morocommerce à Fès de 2024 à 2026, en freelance depuis août 2026. Titulaire d'un Diplôme d'Université Bac+3 en frameworks de développement web et Java EE, et en préparation de la certification Adobe Commerce Developer Professional (AD0-E724).",
    },
    timeline: {
      title: "Parcours",
      intro: "Trois ans de Magento en production chez Cartware / Morocommerce, puis des sites Shopify, Laravel et Next.js en freelance.",
      educationTitle: "Formation",
      allChanges: "Voir tous les changements ({count})",
      added: "Ajouté :",
      certificationTitle: "Certification",
    },
    portfolio: {
      title: "Projets",
      description: "Des boutiques Magento 2 pour trois marques européennes, une boutique Shopify et des sites clients pour des entreprises marocaines, plus des modules et des outils.",
      live: "En ligne",
      role: "Mon rôle",
      clientRole: "Développeur Magento 2 (full-stack) chez Cartware / Morocommerce",
      receipt: {
        title: "Bon de livraison",
        period: "2024–2026",
        totalLabel: "Utilisateurs mensuels, 3 boutiques",
        totalValue: "50\u00A0000+",
      },
      receipts: {
        carhartt: [
          ["Couche API REST, DAM / Amplience", "×1"],
          ["SSO Entra ID", "×1"],
          ["Prix B2B par paliers", "✓"],
          ["Droits sur le catalogue", "✓"],
          ["Synchro des stocks via REST", "✓"],
        ],
        anita: [
          ["Modules backend", "✓"],
          ["Fonctionnalités de la vitrine", "✓"],
          ["Maintenance, de bout en bout", "✓"],
        ],
        edwin: [
          ["Fonctionnalités, de bout en bout", "✓"],
          ["Apple Pay sur Adyen", "×1"],
        ],
        lunea: [
          ["Thème Horizon, sections Liquid sur mesure", "✓"],
          ["Langues, arabe de droite à gauche", "×3"],
          ["Sélection envoyée sur WhatsApp", "✓"],
          ["Filtres Search & Discovery", "✓"],
          ["Erreurs Theme Check", "0"],
        ],
      },
      receiptMeta: {
        lunea: { period: "2026", totalLabel: "Accessibilité, chaque type de page", totalValue: "100" },
      },
      opensNewTab: "s'ouvre dans un nouvel onglet",
      otherTitle: "Projets freelance, open source et personnels",
      otherDescription: "Sites clients, modules Magento, applications web et outils, pour la plupart avec le code source sur GitHub.",
      kind: { freelance: "Site client", opensource: "Open source", personal: "Projet personnel" },
      viewCode: "Voir le code",
      showAll: "Afficher les {count} projets",
      showLess: "Afficher moins",
      clientTitle: "Boutiques clientes",
      details: "Détails",
      caseStudy: "Étude de cas",
      close: "Fermer",
      visitStore: "Voir la boutique",
      visitSite: "Voir le site",
      screenshotAlt: "Capture d'écran du site {title}",
      coverAlt: "Visuel du projet {title}",
      projects: {
        lunea:
          "La boutique Shopify de Lunéa Home, marque marocaine de mobilier et de décoration, sur le thème Horizon de Shopify avec des sections Liquid sur mesure. Les prix sont sur devis : le visiteur compose sa sélection et l'envoie à un conseiller sur WhatsApp. Français, arabe (de droite à gauche) et anglais, filtres Search & Discovery, 0 erreur Theme Check et un score d'accessibilité Lighthouse de 100 sur chaque type de page.",
        bismilah:
          "Site d'une agence immobilière de Meknès, en français et en arabe (de droite à gauche). Les visiteurs filtrent les biens à vendre ou à louer par type, quartier, budget et nombre de chambres, ouvrent une annonce avec sa galerie photo et contactent l'agence par un message WhatsApp déjà rédigé. Les propriétaires peuvent proposer leur bien de la même façon. Sans serveur ni base de données : l'agence modifie les annonces, les horaires et les avis dans un seul fichier. Next.js 16, TypeScript, Tailwind CSS, données structurées RealEstateAgent.",
        tmdrive:
          "Site d'un loueur de voitures de Meknès, ouvert 24h/24, en français et en arabe (de droite à gauche). Les visiteurs filtrent les voitures par catégorie, boîte de vitesses, carburant et budget journalier, consultent la fiche d'une voiture et réservent en envoyant leurs dates par un message WhatsApp déjà rédigé. Sans serveur ni base de données : le gérant modifie la flotte, les tarifs et les horaires dans un seul fichier. Next.js 16, TypeScript, Tailwind CSS, données structurées AutoRental.",
        carhartt:
          "Boutique B2B de vente en gros pour les revendeurs de Carhartt WIP. J'ai conçu la couche API REST pour l'intégration des ressources numériques (CDN Amplience), intégré le SSO Microsoft Entra ID et développé des fonctionnalités B2B : prix par paliers, droits sur le catalogue et synchronisation des stocks via REST.",
        anita:
          "Boutique en ligne de la marque allemande de lingerie et de maillots de bain, sous Magento 2.4. J'ai développé et maintenu des fonctionnalités de bout en bout, des modules backend à la vitrine.",
        edwin:
          "Boutique en ligne européenne de la marque de denim japonaise, sous Magento 2.4. J'ai développé des fonctionnalités de bout en bout et mis en place Apple Pay sur Adyen.",
        cafea:
          "Site one-page conceptuel pour CAFEA Espresso, importateur marocain de café de 41 pays, raconté en un seul défilement, de la ferme à la tasse : un grain de café en 3D, un globe WebGL avec les routes vers Casablanca et 16 000 particules qui passent d'une branche de caféier à un navire, un torréfacteur puis un espresso. Next.js 16, three.js avec GLSL sur mesure, GSAP et Lenis.",
        freespace: "Application de gestion d'espaces, écrite en PHP.",
        requestify: "Système de gestion des demandes développé avec Laravel.",
        portfolio: "Ce site : React, Tailwind CSS, Motion, un visuel 3D en CSS et un assistant IA qui répond aux questions sur mon travail.",
        slackbot:
          "Bot Slack Python qui anime et gère automatiquement les réunions daily stand-up.",
        library:
          "Système dockerisé avec catalogage de livres, authentification et gestion d'emprunts.",
        attributeImport:
          "Module Magento 2 pour l'importation en masse d'options d'attributs produit depuis des fichiers CSV via le panneau d'administration.",
        magentoFeatures:
          "Environnement de développement Magento 2 entièrement dockerisé avec Varnish, Redis, RabbitMQ et Robo pour développer des modules personnalisés de qualité production.",
        echallenge:
          "Plateforme d'examens en ligne avec tests chronométrés, réservation de créneaux et gestion admin. API REST Spring Boot 3 sécurisée par JWT, front end React 19.",
        freespaceBlog:
          "Plateforme de blog Django 6 avec slider de posts mis en avant, commentaires imbriqués, likes AJAX, défilement infini et profils utilisateurs.",
        jeeProducts:
          "Catalogue de produits Jakarta EE en couches avec CRUD complet, contrôleur servlet MVC et DAO JDBC sur MySQL.",
        atelier:
          "Application de gestion pour un atelier d'artisanat marocain : paie hebdomadaire, msrouf (avances), commandes clients, dépenses et journal de caisse unique, avec 13 rapports. Next.js 16 et sécurité PostgreSQL au niveau des lignes, en français, arabe (RTL), anglais et espagnol.",
        jobBot:
          "Bot Python qui collecte les offres de sept sites d'emploi, évalue chaque annonce face à mon profil avec un matching déterministe, rédige les candidatures avec un LLM gratuit et n'écrit qu'à des adresses de recruteurs vérifiées. Planifié sur GitHub Actions.",
      },
    },
    caseStudy: {
      context: "Contexte",
      challenge: "La difficulté",
      decisions: "Décisions",
      why: "Pourquoi",
      result: "Résultat",
      client: "Client",
      role: "Rôle",
      when: "Quand",
      stack: "Stack",
      layersLabel: "La boutique, couche par couche",
    },
    caseStudies: {
      "lunea-home": {
        seoTitle: "Boutique Shopify Lunéa Home : étude de cas | Mehdi Aichouch",
        seoDescription: "Étude de cas : la boutique Shopify de Lunéa Home, marque marocaine de mobilier, sur le thème Horizon, en français, arabe (RTL) et anglais, avec WhatsApp.",
        summary: "La boutique Shopify d'une marque marocaine de mobilier, en trois langues, où le visiteur envoie sa sélection à un conseiller sur WhatsApp.",
        context: [
          ["client", "Lunéa Home, marque marocaine de mobilier et de décoration (freelance)"],
          ["role", "Développement Shopify"],
          ["when", "Nov. – déc. 2026"],
          ["stack", "Shopify, thème Horizon, Liquid, Search & Discovery"],
        ],
        challenge: "Vendre des meubles en ligne sans paiement en ligne, par choix du client, en trois langues dont une qui s'écrit de droite à gauche.",
        decisions: [
          ["Le thème officiel Horizon de Shopify, étendu par des sections Liquid sur mesure", "La marque a les pages dont elle a besoin, et le thème reste dans le cycle de mises à jour de Shopify."],
          ["Le panier devient une sélection envoyée à un conseiller sur WhatsApp", "Les prix sont donnés sur devis par un conseiller : la boutique sert à lancer cette conversation, avec tout déjà choisi."],
          ["Français, arabe et anglais dans un seul thème, avec la mise en page inversée pour l'arabe", "Un seul jeu de sections à maintenir au lieu d'un design séparé de droite à gauche."],
          ["Shopify Theme Check et Lighthouse sur chaque type de page, testé de 360 à 1440 px", "Les problèmes ont été trouvés avant le lancement, pas signalés par les clients."],
        ],
        result: "En ligne sur luneahome.ma depuis décembre 2026 : 0 erreur Theme Check et un score d'accessibilité Lighthouse de 100 sur chaque type de page.",
        layers: ["Shopify, thème Horizon", "Sections Liquid sur mesure", "WhatsApp, Search & Discovery"],
      },
      "carhartt-wip-b2b": {
        seoTitle: "Boutique B2B Carhartt WIP : étude de cas | Mehdi Aichouch",
        seoDescription: "Comment la boutique de gros Carhartt WIP se connecte aux revendeurs : API REST pour le DAM Amplience, SSO Entra ID et prix B2B, sous Magento 2.4.",
        summary: "Une boutique de gros pour les revendeurs de Carhartt WIP, reliée à leur connexion d'entreprise et au système de ressources numériques de la marque.",
        context: [
          ["client", "Carhartt WIP, via Cartware / Morocommerce"],
          ["role", "Développeur Magento 2 (full-stack)"],
          ["when", "2024–2026"],
          ["stack", "Magento 2.4, PHP 8, API REST, Microsoft Entra ID, Amplience"],
        ],
        challenge: "Les revendeurs se connectent avec leur compte d'entreprise, et leurs propres systèmes ont besoin des données clients, des identifiants et des images de la boutique. Les deux devaient fonctionner sans exposer les entrailles de Magento.",
        decisions: [
          ["Une couche API REST sur des repositories et des service contracts (webapi.xml)", "Les systèmes partenaires dépendent d'un contrat stable plutôt que des modèles internes de Magento : la boutique peut évoluer derrière."],
          ["Un SSO Microsoft Entra ID, avec des jetons vérifiés contre ses clés publiées (JWKS)", "Les revendeurs gardent les comptes qu'ils ont déjà, et Microsoft peut changer ses clés sans modification côté boutique."],
          ["Des visuels produits servis par le CDN Amplience", "La marque gère ses images dans un seul DAM ; la boutique les y lit au lieu d'en garder des copies."],
          ["Des règles B2B dans le catalogue : prix par paliers, droits sur le catalogue, stocks synchronisés via REST", "Chaque revendeur voit ses propres prix et sa gamme."],
        ],
        result: "En ligne sur b2b.carhartt-wip.com, derrière la connexion revendeurs. Avec Anita et Edwin, les boutiques sur lesquelles j'ai travaillé chez Cartware / Morocommerce servent plus de 50\u00A0000 utilisateurs par mois en Europe.",
        layers: ["Magento 2.4, PHP 8", "API REST, SSO Entra ID, Amplience", "MySQL"],
      },
      anita: {
        seoTitle: "Boutique Anita : étude de cas | Mehdi Aichouch",
        seoDescription: "Des fonctionnalités développées et maintenues de bout en bout, des modules backend à la vitrine, sur la boutique Magento 2.4 de la marque allemande Anita.",
        summary: "La boutique en ligne de la marque allemande de lingerie et de maillots de bain, où j'ai développé et maintenu des fonctionnalités de bout en bout.",
        context: [
          ["client", "Anita, via Cartware / Morocommerce"],
          ["role", "Développeur Magento 2 (full-stack)"],
          ["when", "2024–2026"],
          ["stack", "Magento 2.4, PHP 8"],
        ],
        challenge: "Une boutique de marque en ligne continue de vendre pendant qu'elle évolue : chaque fonctionnalité arrive dans un catalogue que les clients utilisent.",
        decisions: [
          ["Des fonctionnalités de bout en bout, des modules backend à la vitrine", "Un seul développeur porte tout le chemin : rien ne se perd entre le module et ce que voit le client."],
        ],
        result: "En ligne sur anita.com. Avec Carhartt WIP et Edwin, les boutiques sur lesquelles j'ai travaillé chez Cartware / Morocommerce servent plus de 50\u00A0000 utilisateurs par mois en Europe.",
        layers: ["Magento 2.4, PHP 8", "Modules backend", "MySQL"],
      },
      "edwin-europe": {
        seoTitle: "Boutique Edwin Europe : étude de cas | Mehdi Aichouch",
        seoDescription: "Des fonctionnalités de bout en bout et Apple Pay sur Adyen pour la boutique européenne Magento 2.4 de la marque de denim japonaise Edwin.",
        summary: "La boutique européenne de la marque de denim japonaise, avec Apple Pay sur Adyen au paiement.",
        context: [
          ["client", "Edwin Europe, via Cartware / Morocommerce"],
          ["role", "Développeur Magento 2 (full-stack)"],
          ["when", "2024–2026"],
          ["stack", "Magento 2.4, PHP 8, Adyen"],
        ],
        challenge: "Ajouter un paiement par portefeuille à un tunnel de commande européen en production.",
        decisions: [
          ["Apple Pay via Adyen", "Les cartes et le portefeuille passent par un seul prestataire et une seule intégration."],
          ["Des fonctionnalités de bout en bout", "Du module à la vitrine, un seul développeur porte le changement."],
        ],
        result: "En ligne sur edwin-europe.com. Avec Carhartt WIP et Anita, les boutiques sur lesquelles j'ai travaillé chez Cartware / Morocommerce servent plus de 50\u00A0000 utilisateurs par mois en Europe.",
        layers: ["Magento 2.4, PHP 8", "Adyen, Apple Pay", "MySQL"],
      },
      "cafea-espresso": {
        seoTitle: "Site conceptuel CAFEA Espresso | Mehdi Aichouch",
        seoDescription: "Un site one-page conceptuel pour un importateur de café marocain : grain 3D, globe WebGL et 16 000 particules, avec Next.js 16, three.js, GLSL et GSAP.",
        summary: "Un site conceptuel pour un importateur de café marocain, raconté en un seul défilement, de la ferme à la tasse.",
        context: [
          ["client", "Concept pour une proposition client"],
          ["role", "Design et développement"],
          ["when", "2026"],
          ["stack", "Next.js 16, three.js, GLSL sur mesure, GSAP, Lenis"],
        ],
        challenge: "Faire d'un café venu de 41 pays producteurs, expédié vers Casablanca, une seule histoire plutôt qu'une liste.",
        decisions: [
          ["Un grain de café en 3D et un globe WebGL avec les routes vers Casablanca", "Les routes d'import sont le métier : le globe les montre au lieu de les énumérer."],
          ["16 000 particules qui passent d'une branche de caféier à un navire, un torréfacteur puis un espresso", "Un seul objet continu porte le visiteur d'un chapitre à l'autre : le défilement se lit comme un seul voyage."],
          ["Des timelines GSAP avec le défilement fluide de Lenis", "Le rythme de la scène suit exactement le défilement."],
        ],
        result: "En ligne sur cafea-espresso.vercel.app. Le dépôt est privé.",
        layers: ["Next.js 16", "three.js, GLSL sur mesure", "GSAP, Lenis"],
      },
    },
    skills: {
      title: "Compétences",
      description: "La stack derrière ces boutiques, de la base de données au navigateur.",
      usedIn: "Utilisé dans\u00A0:",
      more: "+{count} autres",
      groups: {
        ecommerce: "E-commerce",
        backend: "Backend",
        frontend: "Frontend",
        apis: "API et authentification",
        data: "Données et performance",
        devops: "DevOps",
        practices: "Méthodes",
        languages: "Langues",
      },
      // French names for the skills that are words rather than product names (Skills.jsx)
      terms: {
        "Horizon theme": "Thème Horizon",
        "Multilingual and RTL stores": "Boutiques multilingues et RTL",
        OOP: "POO",
        "Hyvä Theme": "Thème Hyvä",
        "REST API design": "Conception d'API REST",
        "Microsoft Entra ID SSO": "SSO Microsoft Entra ID",
        "Third-party integrations (Amplience, Adyen)": "Intégrations tierces (Amplience, Adyen)",
        "MySQL (query and index tuning)": "MySQL (optimisation des requêtes et index)",
        "Caching strategy": "Stratégie de cache",
        "CI/CD pipelines": "Pipelines CI/CD",
        "Code review": "Revue de code",
        "Refactoring legacy code": "Refactorisation de code legacy",
        "Debugging in production": "Débogage en production",
      },
      spoken: ["Arabe, langue maternelle", "Anglais, professionnel (B2)", "Français, intermédiaire (B1)"],
    },
    contact: {
      title: "Contact",
      subtitle:
        "Vous recrutez pour un poste Shopify, Magento ou full-stack, ou vous avez besoin d'aide sur une boutique ? Écrivez-moi ici ou par email.",
      nameLabel: "Nom",
      emailLabel: "Email",
      messageLabel: "Message",
      sending: "Envoi…",
      cta: "Envoyer le message",
      resume: "CV",
      direct: "Ou contactez-moi directement",
      copyEmail: "Copier l'adresse e-mail",
      copied: "Copié",
      topicLegend: "C'est à quel sujet ?",
      optionalTag: "(facultatif)",
      needs: ["Boutique Shopify", "Travail sur Magento", "Application Laravel ou React", "Poste à temps plein", "Autre chose"],
      messagePlaceholder: "Quelques lignes sur la boutique, le poste ou le problème.",
      replyNote: "Je lis chaque message et j'y réponds moi-même.",
      confirmed: {
        heading: "Message envoyé",
        body: "Merci, {name}. Je vous réponds moi-même à {email}.",
        again: "Envoyer un autre message",
      },
      errors: {
        name: "Saisissez votre nom",
        email: "Saisissez une adresse email valide, par exemple nom@entreprise.com",
        message: "Saisissez un message",
      },
    },
    notification: {
      success: "Message envoyé. Je vous répondrai par email.",
      error: "Votre message n'a pas été envoyé. Vérifiez votre connexion et réessayez, ou écrivez-moi directement par email.",
    },
    resumeModal: {
      title: "Télécharger mon CV",
      subtitle: "Développeur full-stack, un PDF par langue.",
      english: "Anglais (PDF)",
      french: "Français (PDF)",
      cancel: "Fermer",
    },
    footer: {
      closing: "Je construis des boutiques Shopify et Magento depuis Fès, au Maroc, pour des marques en Europe et au Maroc.",
      backToTop: "Haut de page",
      localTime: "Il est {time} à Fès en ce moment.",
      elsewhere: "Ailleurs",
    },
    palette: {
      title: "Chercher sur le site ou demander à l'IA",
      placeholder: "Chercher un projet, une compétence, une section, ou poser une question",
      followUp: "Poser une autre question",
      groups: { ask: "Demander à l'IA", actions: "Actions", sections: "Sections", work: "Projets", skills: "Compétences", mentioned: "Dans cette réponse" },
      askRow: "Demander à l'IA : « {q} »",
      noResults: "Rien sur le site ne correspond. Appuyez sur Entrée pour demander à l'IA.",
      resumeEn: "Télécharger le CV (anglais, PDF)",
      resumeFr: "Télécharger le CV (français, PDF)",
      copyEmail: "Copier l'adresse email",
      copied: "Copiée",
      switchLang: "Switch to English",
      section: "Section",
      skill: "Compétence",
      caseStudy: "Étude de cas",
      back: "Retour à la recherche",
      hints: { move: "naviguer", open: "ouvrir", ask: "demander à l'IA", close: "fermer" },
    },
    chat: {
      open: "Demander à l'IA",
      close: "Fermer",
      title: "Questions sur mon parcours",
      subtitle: "Assistant IA qui connaît mon CV",
      greeting: "Posez vos questions sur mon expérience, mes projets ou mes compétences. L'assistant répond à partir de mon CV.",
      suggestions: [
        "Qu'a fait Mehdi chez Morocommerce ?",
        "Qu'a-t-il réalisé avec Shopify ?",
        "Est-il disponible, et pour quel type de mission ?",
      ],
      placeholder: "Posez une question",
      disclaimer: "Les réponses de l'IA peuvent être inexactes. Consultez le CV pour les détails.",
      errors: {
        dailyLimit: "L'assistant a épuisé ses réponses gratuites pour aujourd'hui. Écrivez à Mehdi à [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com) ou via le [formulaire de contact](#contact) : il répond lui-même.",
        rateLimit: "Le modèle d'IA gratuit est occupé. Réessayez dans quelques secondes.",
        visitorLimit: "C'est tout ce que je peux répondre pour vous aujourd'hui : l'assistant fonctionne avec une offre gratuite partagée par tous les visiteurs. Écrivez à Mehdi à [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com) ou via le [formulaire de contact](#contact) : il répond lui-même.",
        generic: "Une erreur s'est produite. Réessayez, ou écrivez à Mehdi à [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com).",
      },
    },
    experience: [
      {
        id: "freelance",
        short: "Missions freelance",
        version: "v2.0",
        added: "Shopify, Liquid, Horizon, Bagisto, Astro, Keystatic",
        highlights: [
          "Boutique de Mercato TNG livrée sous Laravel 12 / Bagisto en 4 langues, avec tout le catalogue de l'ancien site migré.",
          "Boutique Shopify de Lunéa Home livrée et lancée sur le thème Horizon (luneahome.ma) : 0 erreur Theme Check et un score d'accessibilité de 100.",
        ],
        org: "Indépendant, à distance",
        role: "Développeur full-stack freelance",
        date: "Depuis août 2026",
        note: "Projets clients pour des entreprises au Maroc, dont certains via des agences.",
        points: [
          "Via l'agence J2HB, développement de la boutique en ligne de Mercato TNG, distributeur marocain d'électroménager, sous Laravel 12 / Bagisto, PHP 8.3, MySQL et Redis : 4 langues (français, arabe RTL, anglais, espagnol), gestion des stocks, paiement à la livraison et PayPal, migration complète du catalogue de l'ancien site, environnement Docker, tests Pest et Playwright.",
          "Développement de la boutique Shopify de Lunéa Home, marque marocaine de mobilier, sur le thème Horizon, avec des sections Liquid sur mesure : le visiteur envoie sa sélection à un conseiller sur WhatsApp, en français, arabe (RTL) et anglais, avec les filtres Search & Discovery, 0 erreur Theme Check et un score d'accessibilité Lighthouse de 100. En ligne sur luneahome.ma depuis décembre 2026.",
          "Développement en cours du site catalogue d'une marque marocaine de revêtements muraux et de sols avec Astro, Tailwind CSS et le CMS Keystatic, pour que le client modifie produits et articles sans code : français et anglais, devis demandés sur WhatsApp.",
          "Sites d'une agence immobilière et d'un loueur de voitures à Meknès (Next.js 16, TypeScript, français et arabe RTL) : recherche par critères et contact par messages WhatsApp pré-remplis.",
        ],
      },
      {
        id: "morocommerce",
        short: "Morocommerce",
        version: "v1.0",
        added: "Magento 2.4, Hyvä, SSO Entra ID, Amplience, Adyen",
        highlights: [
          "-45 % de bugs en production en refactorisant 50 000+ lignes de code legacy et en fiabilisant Docker et la CI/CD.",
          "Vitrines Hyvä constamment au-dessus de 95 sur Google PageSpeed, sur des boutiques à 50 000+ utilisateurs mensuels.",
          "Boutique B2B Carhartt WIP reliée à ses partenaires : API REST pour le DAM Amplience et SSO Entra ID.",
        ],
        org: "Cartware / Morocommerce, Fès",
        role: "Développeur Magento\u00A02 (full-stack)",
        date: "Janv. 2024 – Juil. 2026",
        points: [
          "Développement de fonctionnalités de bout en bout sur trois plateformes Magento 2.4.x (Carhartt WIP B2B, Anita, Edwin Europe), 50 000+ utilisateurs mensuels.",
          "Conception de la couche API REST de l'intégration DAM Carhartt WIP (repositories, service contracts, webapi.xml, CDN Amplience), exposant des endpoints client, accès et images aux systèmes partenaires.",
          "Intégration du SSO Microsoft Entra ID (Azure AD) : enregistrement d'application, validation JWT via JWKS, gestion des callbacks.",
          "Vitrines Hyvä (Alpine.js, Tailwind CSS), Google PageSpeed constamment au-dessus de 95.",
          "Accélération des pages catalogue : mapping Elasticsearch, requêtes et index MySQL, cache Redis et Varnish.",
          "Fonctionnalités B2B (prix par palier, permissions catalogue, synchronisation des stocks via REST) et Apple Pay sur Adyen pour Edwin Europe.",
          "Livraison d'un module admin de gestion des traductions avec import CSV et upsert en masse via UI Components.",
          "Refactorisation de 50 000+ lignes de code legacy, fiabilisation de Docker et des pipelines CI/CD : -45 % de bugs en production.",
        ],
      },
      {
        id: "laravel-internship",
        short: "Stage Laravel",
        version: "v0.2",
        added: "Laravel 10, REST, RBAC",
        highlights: [
          "Temps de réponse divisé par deux sur une plateforme interne utilisée chaque jour par 25+ collaborateurs, avec RBAC et optimisation des requêtes.",
        ],
        org: "Cartware / Morocommerce, Fès",
        role: "Développeur Laravel (stage)",
        date: "Août – Déc. 2023",
        points: [
          "Plateforme de gestion interne full-stack sous Laravel 10 et Tailwind CSS, utilisée chaque jour par 25+ collaborateurs.",
          "Conception de 15+ endpoints REST avec une sémantique HTTP correcte, validation des requêtes et relations Eloquent.",
          "Mise en place d'un contrôle d'accès par rôles (RBAC) et optimisation des requêtes : temps de réponse divisé par deux.",
        ],
      },
      {
        id: "university-internship",
        short: "Stage à l'université",
        version: "v0.1",
        added: "PHP, MySQL",
        highlights: [
          "-70 % d'opérations RH manuelles avec une application de congés et de paie en PHP / MySQL.",
        ],
        org: "Université Sidi Mohamed Ben Abdellah, Fès",
        role: "Développeur web (stage)",
        date: "Mars – Avr. 2023",
        points: [
          "Application RH en PHP / MySQL automatisant congés et suivi de paie : -70 % d'opérations manuelles.",
        ],
      },
    ],
    education: [
      {
        id: "ensa",
        short: "Diplôme ENSA",
        org: "ENSA Fès, Université Sidi Mohamed Ben Abdellah",
        degree: "Diplôme d'Université (D.U.) Bac+3 en Frameworks de développement web & Java EE",
        note: "Mention Très Bien. Java EE, Spring Boot, C# / .NET, architecture logicielle.",
      },
      {
        id: "ofppt",
        short: "Diplôme OFPPT",
        org: "OFPPT, Fès",
        degree: "Diplôme de technicien spécialisé en développement digital",
        note: "Développement web full-stack : PHP, MySQL, JavaScript, POO.",
      },
    ],
    certification: {
      name: "Adobe Commerce Developer Professional (AD0-E724)",
      status: "En préparation",
      note: "Développement backend Magento 2.4.7, Adobe Commerce Cloud, tunnel de commande.",
    },
  },
};

export default translations;
