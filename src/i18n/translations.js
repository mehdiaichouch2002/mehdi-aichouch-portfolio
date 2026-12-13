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
      // One phrase per layer of the stack, top to bottom: hovering a phrase lights its layer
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
      stack: { interface: "interface", commerce: "commerce", api: "api", data: "data" },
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
      certificationTitle: "Certification",
    },
    portfolio: {
      title: "Work",
      description: "Magento 2 stores for three European brands, client sites for Moroccan businesses, plus modules and tools.",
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
    skills: {
      title: "Skills",
      description: "The stack behind those stores, from the database to the browser.",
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
      location: "Fès, Morocco.",
      backToTop: "Back to top",
      // {time} is replaced with the current time in Fès (Footer.jsx)
      localTime: "It's {time} in Fès.",
      builtWith: "Set in Geist. Built with React, Tailwind CSS and Motion.",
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
        generic: "Something went wrong. Try again, or email Mehdi at [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com).",
      },
    },
    experience: [
      {
        org: "Self-employed, remote",
        role: "Full-stack developer (freelance)",
        date: "Aug 2026 – Present",
        note: "Client projects through agencies.",
        points: [
          "Through the J2HB agency, built the online store of Mercato TNG, a Moroccan home-appliance retailer, on Laravel 12 / Bagisto, PHP 8.3, MySQL and Redis: 4 languages (French, Arabic RTL, English, Spanish), stock management, cash on delivery and PayPal, the old site's full catalogue migrated, Docker setup, Pest and Playwright tests.",
        ],
      },
      {
        org: "Cartware / Morocommerce, Fès",
        role: "Magento 2 developer (full-stack)",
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
        org: "ENSA Fès, Sidi Mohamed Ben Abdellah University",
        degree: "University Diploma (D.U., Bac+3) in Web Development Frameworks & Java EE",
        note: "Highest honours (mention Très Bien). Java EE, Spring Boot, C# / .NET, software architecture.",
      },
      {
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
      stack: { interface: "interface", commerce: "e-commerce", api: "api", data: "données" },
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
      certificationTitle: "Certification",
    },
    portfolio: {
      title: "Projets",
      description: "Des boutiques Magento 2 pour trois marques européennes, des sites clients pour des entreprises marocaines, plus des modules et des outils.",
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
    skills: {
      title: "Compétences",
      description: "La stack derrière ces boutiques, de la base de données au navigateur.",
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
      location: "Fès, Maroc.",
      backToTop: "Haut de page",
      localTime: "Il est {time} à Fès.",
      builtWith: "Composé en Geist. Réalisé avec React, Tailwind CSS et Motion.",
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
        generic: "Une erreur s'est produite. Réessayez, ou écrivez à Mehdi à [mehdi2002aichouch@gmail.com](mailto:mehdi2002aichouch@gmail.com).",
      },
    },
    experience: [
      {
        org: "Indépendant, à distance",
        role: "Développeur full-stack freelance",
        date: "Depuis août 2026",
        note: "Projets clients via des agences.",
        points: [
          "Via l'agence J2HB, développement de la boutique en ligne de Mercato TNG, distributeur marocain d'électroménager, sous Laravel 12 / Bagisto, PHP 8.3, MySQL et Redis : 4 langues (français, arabe RTL, anglais, espagnol), gestion des stocks, paiement à la livraison et PayPal, migration complète du catalogue de l'ancien site, environnement Docker, tests Pest et Playwright.",
        ],
      },
      {
        org: "Cartware / Morocommerce, Fès",
        role: "Développeur Magento 2 (full-stack)",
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
        org: "ENSA Fès, Université Sidi Mohamed Ben Abdellah",
        degree: "Diplôme d'Université (D.U.) Bac+3 en Frameworks de développement web & Java EE",
        note: "Mention Très Bien. Java EE, Spring Boot, C# / .NET, architecture logicielle.",
      },
      {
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
