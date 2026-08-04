import type { BlogPost } from "@/lib/blog-data";

export const BLOG_POSTS_EN: BlogPost[] = [
  {
    slug: "kak-vybrat-podryadchika-na-razrabotku-sayta",
    title: "How to Choose a Web Development Partner",
    excerpt:
      "Portfolio, processes, transparent estimates, and contracts: what to look for as a client when commissioning web development for the first time.",
    category: "Development",
    date: "12.02.2026",
    readTime: "6 min",
    sections: [
      {
        paragraphs: [
          "The first contact with an agency or freelancer rarely starts with code — more often with promises and presentations. To avoid a bad choice, define your criteria upfront: not just “I like the contractor’s website design,” but clear processes, a transparent estimate, and a living portfolio with cases of similar complexity.",
          "A reliable partner is not afraid to show how work is organized: how sprints are structured, where the backlog lives, how acceptance works, and what support includes after launch.",
        ],
      },
      {
        heading: "Portfolio and relevance",
        paragraphs: [
          "Look beyond visuals at the type of work: a corporate portal and a landing page involve different levels of integrations and load. Ask which technologies were used and who handled post-release support.",
          "If a case lists well-known brands, clarify the team’s role: full cycle or a single phase. That is normal — what matters is honesty.",
        ],
      },
      {
        heading: "Contract and estimate",
        paragraphs: [
          "A fixed price is possible when scope is fixed; otherwise, pay by sprint or hourly with regular reports. The contract should cover timelines, acceptance procedures, a warranty period, and what happens when requirements change.",
          "If you are offered “everything included” without clear boundaries, treat that as a signal to clarify details before any prepayment.",
        ],
      },
      {
        heading: "Takeaway",
        paragraphs: [
          "A good contractor answers uncomfortable questions, shows their process, and does not promise “production tomorrow” without an estimate. If you would like to discuss your project, contact us through the form on the site — we will review the task and suggest a collaboration format.",
        ],
      },
    ],
  },
  {
    slug: "monday-com-na-starte-komandy",
    title: "Monday.com for Teams Getting Started: Where to Begin",
    excerpt:
      "Workspaces, statuses, and automations without chaos. A minimal setup to stop losing tasks in chat threads.",
    category: "Automation",
    date: "05.02.2026",
    readTime: "5 min",
    sections: [
      {
        paragraphs: [
          "Monday.com gives you one place for tasks, deadlines, and owners — but without rules it quickly turns into a pile of columns. Start with one workspace and one board mapped to a real process, not to “every scenario at once.”",
        ],
      },
      {
        heading: "Minimal structure",
        paragraphs: [
          "Define the task types and statuses your team actually needs for the week ahead. Connect calendar and notifications so they help rather than duplicate chat.",
          "Automations come second: deadline reminders, reassignment, a weekly report to leadership.",
        ],
      },
      {
        heading: "Rollout without friction",
        paragraphs: [
          "Assign a board owner and short rules: who creates tasks, how epics are closed, what happens with the backlog. After two weeks of use, collect feedback and remove what is unnecessary — not the other way around.",
          "We help configure Monday.com and related integrations for your workflows — see the AI and automation section on the site.",
        ],
      },
    ],
  },
  {
    slug: "ai-assistent-dlya-podderzhki-granicy",
    title: "AI Assistants for Support: Boundaries and Security",
    excerpt:
      "Where neural networks genuinely save time and where a human is still required. Data policies and control over customer-facing answers.",
    category: "AI",
    date: "28.01.2026",
    readTime: "6 min",
    sections: [
      {
        paragraphs: [
          "Chatbots and AI assistants handle routine questions well: order status, reference information, routing to the right section. Where accountability, compensation, or legal wording is required, escalation to a person remains essential.",
        ],
      },
      {
        heading: "Data and policies",
        paragraphs: [
          "Before training or connecting to a knowledge base, document which personal data must not be sent to external APIs without anonymization. Review applicable data protection regulations and your agreement with the model provider.",
          "Log requests and responses for disputed cases; retain them according to company policy.",
        ],
      },
      {
        heading: "Answer quality",
        paragraphs: [
          "Add a disclaimer and a “not sure — handing off to an agent” path. Regularly review a sample of conversations and update the knowledge base — otherwise the model will keep repeating outdated wording.",
        ],
      },
    ],
  },
  {
    slug: "discovery-pered-razrabotkoy-zachem-platit",
    title: "Discovery Before Development: Why Pay for “Conversations”",
    excerpt:
      "How a zero sprint reduces the risk of missed deadlines and rework. What you get at the end: requirements, prototype, estimate.",
    category: "Processes",
    date: "20.01.2026",
    readTime: "7 min",
    sections: [
      {
        paragraphs: [
          "Discovery is not “extra meetings” — it is where goals, constraints, and success criteria are captured. Without it, development hits rework: “we did not know ERP integration was mandatory” or “the design did not account for mobile traffic.”",
        ],
      },
      {
        heading: "Deliverables",
        paragraphs: [
          "Typically this includes a prioritized backlog, user scenarios, a prototype of key screens, and a phased estimate. For the client, it is a way to compare contractor proposals against a comparable scope.",
          "We run pre-project research and Discovery — see the “Pre-project and Discovery” service on the site.",
        ],
      },
    ],
  },
  {
    slug: "lending-vs-mnogostranichnik",
    title: "Landing Page vs Multi-Page Site: What to Choose",
    excerpt:
      "When a single page with a form is enough, and when you need structure, a blog, and a personal account.",
    category: "Strategy",
    date: "14.01.2026",
    readTime: "5 min",
    sections: [
      {
        paragraphs: [
          "A landing page fits when you have one offer, one traffic stream, and one clear action: submit a lead, buy, or register. A multi-page site is needed for SEO across a set of queries, different audiences, and sections such as documentation or a personal account.",
        ],
      },
      {
        heading: "How to decide",
        paragraphs: [
          "Map user journeys: if every scenario fits on one scrollable page, start with a landing page. If you need separate landing pages for ads and a broader brand site, split the structure deliberately so you do not duplicate content.",
        ],
      },
    ],
  },
  {
    slug: "testirovanie-pered-relizom-check-list",
    title: "Pre-Release Testing: A Minimal Checklist",
    excerpt:
      "Regression, cross-browser checks, mobile layout, and forms — what you should not skip before opening production.",
    category: "QA",
    date: "08.01.2026",
    readTime: "4 min",
    sections: [
      {
        paragraphs: [
          "Minimum before production: smoke test the main flows, verify forms and emails, check display on mobile and in two browsers. For e-commerce — cart, payment in test mode, returns.",
        ],
      },
      {
        heading: "Regression",
        paragraphs: [
          "If the release touches a critical path, run automated tests or a manual checklist. Maintain a “must not break” list and verify it after every deploy.",
          "Our dedicated testing service is described in the Testing section on the site.",
        ],
      },
    ],
  },
  {
    slug: "keys-korporativnyy-portal-za-8-nedel",
    title: "Case Study: Corporate Portal in 8 Weeks",
    excerpt:
      "How we met the deadline: sprints, demos every two weeks, and a shared backlog with the client.",
    category: "Case Studies",
    date: "25.12.2025",
    readTime: "5 min",
    sections: [
      {
        paragraphs: [
          "The project started by locking down roles and integrations: SSO, directories, a news section. Two-week sprints with demos reduced end-of-project surprises: the client saw working screens and could adjust backlog priorities.",
        ],
      },
      {
        heading: "What worked",
        paragraphs: [
          "A single product owner on the client side, written decisions on disputed fields, and test content prepared in advance — not in the final week. We scale this format to other corporate systems as well.",
        ],
      },
    ],
  },
  {
    slug: "dizayn-sistema-v-figma-okupaetsya-li",
    title: "Design Systems in Figma: Are They Worth It",
    excerpt:
      "For long-lived products — yes. What a UI kit includes and how it connects to development.",
    category: "Design",
    date: "18.12.2025",
    readTime: "6 min",
    sections: [
      {
        paragraphs: [
          "A design system pays off when the interface lives for years and the team grows: without components, every screen is designed from scratch and spacing and state inconsistencies reach production.",
        ],
      },
      {
        heading: "Components",
        paragraphs: [
          "Typography, grid, palette, components with variants, and usage rules. The link to code — tokens and Storybook or documentation for frontend.",
          "Our UX/UI practice covers both research and ongoing system support as the product evolves.",
        ],
      },
    ],
  },
  {
    slug: "integracii-api-tipichnye-oshibki-v-tz",
    title: "API Integrations: Common Specification Mistakes",
    excerpt:
      "Authentication, rate limits, webhooks, and idempotency — what to agree with API partners upfront.",
    category: "Backend",
    date: "10.12.2025",
    readTime: "6 min",
    sections: [
      {
        paragraphs: [
          "Integration failures often happen not in code but in an unclear spec: error formats, request frequency, and what counts as successful webhook delivery were never defined. Time zone mismatches or duplicate events surface later.",
        ],
      },
      {
        heading: "Checklist",
        paragraphs: [
          "Authentication and token refresh, pagination, idempotency for payments and orders, sandbox access, rate limits and SLA, API versioning.",
          "Allow time for a staging environment and joint testing with the partner before live traffic.",
        ],
      },
    ],
  },
];
