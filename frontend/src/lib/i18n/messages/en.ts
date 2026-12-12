import type { Messages } from "@/lib/i18n/messages/types";

export const enMessages = {
  meta: {
    tagline: "CODE 1.618 · product & engineering",
    description:
      "CODE 1.618 — a digital product studio: web, portals, integrations, and AI automation. Case studies describe projects — not payment services.",
    keywords: [
      "CODE 1.618",
      "development studio",
      "digital products",
      "corporate portals",
      "AI automation",
      "web development",
      "code1618",
    ],
  },
  locale: {
    label: "Language",
    ru: "RU",
    en: "EN",
    switchToEn: "English",
    switchToRu: "Russian",
  },
  nav: {
    portfolio: "Cases",
    services: "Services",
    aiAutomation: "AI & automation",
    blog: "News",
    contacts: "Contact",
    all: "All",
    allServices: "All services",
    devSoftware: "Websites & custom software",
    smartContracts: "Smart contracts",
    uxUi: "UX/UI design",
    discovery: "Discovery & pre-project",
    testing: "QA & testing",
    personalCabinet: "Portals & personal accounts",
    outstaff: "Team augmentation",
    monday: "Monday.com & process setup",
    aiWorkers: "AI workers & digital robots",
    blogStudio: "Studio blog",
    discuss: "Discuss a project",
    menu: "Menu",
    close: "Close",
    contactUs: "Contact us",
    home: "Home",
    academy: "Academy",
  },
  sectors: {
    "web-services": "Web services",
    "corporate-soft": "Corporate portals",
    "ux-ui": "UX/UI",
    retail: "Retail",
    "mobile-apps": "Mobile apps",
    "transport-logistics": "Transport & logistics",
    manufacturing: "Manufacturing",
    industry: "Industry",
    "real-estate": "Real estate",
    commerce: "Commerce",
  },
  services: {
    byId: {
      "ai-automation": {
        title: "AI & automation",
        shortDescription:
          "Monday.com, workflows, AI workers, and RPA — less routine in marketing, sales, and operations.",
      },
      testing: {
        title: "QA & testing",
        shortDescription:
          "Websites, apps, software, and APIs. Manual and automated QA, vendor deliverable reviews.",
      },
      "personal-cabinet": {
        title: "Personal accounts & portals",
        shortDescription:
          "Employee and client portals: corporate services, integrations, security. Time & material.",
      },
      "preproject-research": {
        title: "Discovery & pre-project research",
        shortDescription:
          "Discovery and zero sprint: workshops, market analysis, Figma prototype, specs, and roadmap before build.",
      },
      "ux-ui-design": {
        title: "UX/UI design",
        shortDescription:
          "Website and app interfaces: research, prototypes, UI kits, and design systems in Figma.",
      },
      development: {
        title: "Development",
        shortDescription:
          "Frontend, backend, iOS, Android, API. Custom apps and web services with deep integrations.",
      },
      "smart-contracts": {
        title: "Smart contracts",
        shortDescription:
          "Solidity, logic tests and audits, EVM deployment, frontend integration, and safe upgrades.",
      },
      outstaff: {
        title: "Outstaffing",
        shortDescription:
          "Developers, designers, analysts, QA engineers. We extend your team or assemble one from scratch.",
      },
      advertising: {
        title: "Advertising & growth",
        listTitle: "Advertising",
        shortDescription: "Paid social, search, SEO, SMM — leads and cross-channel analytics.",
      },
    },
  },
  stats: [
    { value: 7, label: "years in development", suffix: "+" },
    { value: 45, label: "projects delivered", suffix: "+" },
    { value: 12, label: "specialists on the team", suffix: "" },
    { value: 60, label: "day software warranty", suffix: "" },
  ],
  footer: {
    discussProject: "Discuss a project",
    privacy: "Privacy policy",
  },
  home: {
    banner: {
      offer: "Discuss a project",
      slides: [
        {
          num: "01",
          title: "WEB",
          titleGhost: "DEVELOPMENT",
          subtitle: "[ WEB DEVELOPMENT ]",
          tab: "Development",
          href: "/services/development",
          lines: [
            "Websites, landing pages, corporate portals",
            "SaaS platforms and web applications",
            "React · Next.js · Node.js · TypeScript",
            "Full cycle: from prototype to production",
            "Responsive layout and cross-browser support",
            "SEO optimization built in",
          ],
        },
        {
          num: "02",
          title: "UI/UX",
          titleGhost: "DESIGN",
          subtitle: "[ UI/UX DESIGN ]",
          tab: "Design",
          href: "/services/ux-ui-design",
          lines: [
            "User research and analytics",
            "Prototyping and wireframes",
            "Design systems and UI kits",
            "Motion design and micro-interactions",
            "Figma → code without loss",
            "Branding and identity",
          ],
        },
        {
          num: "03",
          title: "AI",
          titleGhost: "SOLUTIONS",
          subtitle: "[ AI SOLUTIONS ]",
          tab: "AI solutions",
          href: "/services/ai-automation",
          lines: [
            "Chatbots and voice assistants",
            "Recommendation systems",
            "Computer vision and OCR",
            "Content generation and copywriting",
            "Predictive analytics",
            "GPT / Claude / LLM integration",
          ],
        },
        {
          num: "04",
          title: "GROWTH",
          titleGhost: "& ADS",
          subtitle: "[ ADVERTISING ]",
          tab: "Advertising",
          href: "/services/advertising",
          lines: [
            "Paid social campaigns",
            "Search ads: Yandex · Google",
            "SMM strategy and social management",
            "SEO and analytics",
            "A/B tests and funnel optimization",
            "Cross-channel analytics and dashboards",
          ],
        },
      ],
    },
    whatWeDo: {
      aria: "Demos and formats",
      openDemo: "Open demo",
      openSection: "Open section",
      items: [
        {
          id: "film",
          title: "Film",
          subtitle: "Film strip · frames",
          description:
            "Scroll-driven frames, HUD, background video, and a news ticker — a demo of the studio visual language.",
        },
        {
          id: "ancient",
          title: "Ancient",
          subtitle: "Glyphs · pyramids · mystery",
          description:
            "Alternative UX/UI page: paleo contact, Rosetta Stone, quipu, irrigation channels — an interactive design showcase.",
        },
        {
          id: "artistic",
          title: "Art styles",
          subtitle: "Cubism · dada · op-art · pointillism",
          description:
            "Alternative UX/UI page: cube geometry, dada collage, op-art and pointillism — interface as exhibition.",
        },
      ],
    },
    portfolio: {
      title: "Portfolio",
      allCases: "All cases",
    },
    capabilities: {
      title: "What we do",
    },
    viewAllServices: "All services",
  },
  portfolio: {
    title: "Cases",
    allProjects: "All projects",
    back: "All projects",
    industry: "Industry",
    service: "Service",
    area: "Scope",
    year: "Year",
    tagline: "Tagline",
    awards: "Awards",
    viewProduction: "View live product",
    keyTasks: "Key objectives:",
    results: "Results",
    technologies: "Technologies",
    prevProject: "Previous project",
    nextProject: "Next project",
    openFullscreen: "Open image full size",
    close: "Close",
    fullscreen: "Fullscreen view",
    screenshot: "Interface screenshot",
    screenshotLeft: "Left screenshot",
    screenshotRight: "Right screenshot",
    heroScreenshot: "Project hero screenshot",
    heroVideo: "Project video",
    caseDisclaimer:
      "CODE 1.618 portfolio case study. Project description only — not a payments or banking service.",
  },
  blog: {
    title: "Blog",
    readMore: "Read",
  },
  form: {
    name: "Name",
    phone: "Phone",
    email: "Email",
    service: "Topic",
    message: "About the project",
    submit: "Send request",
    sending: "Sending…",
    selectService: "Select a topic",
    validation: {
      nameMin: "Enter your name",
      nameMax: "Name is too long",
      phoneMin: "Enter a valid phone number",
      phoneMax: "Phone number is too long",
      phoneFormat: "Invalid phone format",
      email: "Enter a valid email",
      service: "Select a topic",
      messageMin: "Describe the task in a bit more detail (at least 10 characters)",
      messageMax: "Text is too long",
    },
  },
  thanks: {
    received: "Request received",
    inbox: "inbox · ok",
    title: "Thank you",
    subtitle: "for your trust",
    message:
      "Our engineer will contact you during the next business day — usually within one day.",
    home: "Back to home",
    cases: "View cases",
    footer: "not an automated reply",
  },
  errors: {
    notFoundTitle: "Page not found",
    notFoundText: "The page you requested does not exist or has been moved.",
    notFoundHome: "Back to home",
    errorTitle: "Something went wrong",
    errorText: "Try refreshing the page or return to the home page.",
    tryAgain: "Refresh",
  },
  common: {
    loading: "Loading…",
  },
} satisfies Messages;
