import type { PortfolioCase } from "@/lib/portfolio-data";

export type PortfolioCaseText = Pick<PortfolioCase,
  "title" | "tag" | "industry" | "type" | "year" | "area" | "location" |
  "shortDescription" | "heroDescription" | "features" | "goals" |
  "leftText1" | "rightText1" | "leftText2" | "rightText2" |
  "showcaseLabel1" | "showcaseLabel2" | "showcaseLabel3" |
  "tagline" | "awardsLine" | "clientNote" | "techStack" | "resultMetrics" | "imageGallery"
> & {
  showcasePair?: { label?: string };
};

export const PORTFOLIO_EN_BY_SLUG: Partial<Record<string, PortfolioCaseText>> = {
  "dubai-real-estate": {
    title: "Dubai Real Estate Portal",
    tag: "Website",
    industry: "REAL ESTATE, PROPTECH",
    type: "WEB, API, INTEGRATIONS",
    year: "2025",
    area: "Portal + personal account",
    location: "Dubai, UAE",
    shortDescription:
      "A website for renting, buying, and closing deals: property cards, map, blog, FAQ, and lead forms. Six integrations — PMS, maps, analytics, property database, MasterDB, and FAQ linked to CTAs.",
    heroDescription:
      "The largest real estate company in Dubai approached us to build a polished, user-friendly portal on par with well-known Russian services — focused on renting, buying, and selling apartments. The company operates several major lines of business: rentals, transactions, document flow, and legal support; all of this had to be reflected in the site structure and user journeys.",
    features: [
      "Intuitive navigation: language, online consultation, favorites",
      "Residential complex and unit cards with expandable area and pricing by type",
      "Blog section and FAQ block with consultation form and subscription",
      "Catalog + interactive map with location-based search",
      "Six backend integrations for real-time operations and data",
    ],
    goals:
      "Give users a fast path from interest to inquiry, reduce manager workload with up-to-date data from databases and PMS, and enable measurable traffic and conversion for marketing.",
    leftText1:
      "The design concept relies on bold typography, the brand's red accent, and generous spacing between blocks. The header includes language switching, an online consultation indicator, favorites, and a contact phone — users immediately understand how to rent, buy, or move to property management and services. The home screen is built as a bento grid: a rental hero, a vertical turnkey purchase block, and separate tiles for service and property management.",
    rightText1:
      "Properties are shown with large photos and a price “from”; interacting with a card reveals a summary of apartments for sale — bedrooms, area, starting price, and a link to details. The blog publishes expert content on investments, choosing a home, and renting. At the bottom of the page — answers to common questions alongside a “didn't find an answer” form and a subscription to new listings in the footer.",
    showcaseLabel1: "Home — rent, buy, service, and management",
    leftText2:
      "Integration with Octorate PMS and a proprietary API covers reservations, guest check-ins and check-outs — arrival data flows into operational processes without manual entry. A mapping service calculates distances to city infrastructure. Web analytics and traffic tools are connected for audience segmentation and funnel tracking.",
    rightText2:
      "The property database and API ensure automatic catalog updates and secure data access. The FAQ block is linked to target actions: the user gets an answer or submits a question. MasterDB integration via API unifies bookings, availability, descriptions, and filters — when a room is booked, its status updates in the system, eliminating double bookings.",
    showcaseLabel2: "Complex and unit cards with breakdown by type",
  },

  "supplier-loyalty-wood": {
    title: "Loyalty System and Technical Support for a Global Wood Processing Leader",
    tag: "B2B portal",
    industry: "WOOD PROCESSING, MANUFACTURING",
    type: "WEB SYSTEM, SAP BW, API",
    year: "2024",
    area: "Supplier portal + admin panel",
    location: "Russia",
    shortDescription:
      "Loyalty system and technical support for a global wood processing leader: stabilized point accrual and redemption, supplier tiers, chat and support, statistics with filters and Excel export, SAP BW integration, point-to-ruble rate in the admin panel, and data protection.",
    heroDescription:
      "A global wood processing leader came to code1618 to enhance the supplier loyalty system and provide ongoing product support. Existing functionality was unstable; we restored and evolved the platform — from UX to integrations — so sections became useful and convenient, and the client could grow the number of suppliers and raw material volume.",
    features: [
      "Restored bonus accrual and redemption, supplier tiers",
      "Loyalty–SAP BW integration: requests to SAP BW and JSON into Loyalty-CORE",
      "Chat and multi-level interfaces for users, managers, and administrators",
      "Statistics: filters (mill, KPI, tier, status), Excel export",
      "Admin panel: suppliers and users, point-to-ruble conversion rate, transaction history",
      "Notifications, password and PII encryption, responsive interface, support and product development",
    ],
    goals:
      "Stable loyalty program operation, transparent points and benefits instead of year-end ruble recalculation only, convenient reporting for managers, and supplier self-service.",
    leftText1:
      "The supplier home page was visually refreshed: emphasis on point balance, tier, and KPI charts. We critically fixed date filters — they previously did not work; we restored logic and display of actual raw material deliveries. The “Bonuses” section was turned from a placeholder into a working flow: points are spent on real options — priority access, quotas, plant tours, and more, with clear terms and timers (e.g., until monetization).",
    rightText1:
      "Previously, points accumulated and were converted to rubles at year-end through adjustments; we reworked the model so the program is useful throughout the year. We added a notification system and a fully responsive interface: on mobile, balance, tier, KPI, charts with periods, xlsx/csv export, and compensation requests are available.",
    showcaseLabel1: "Before and after: home page and delivery chart",
    leftText2:
      "We built supplier statistics from scratch: sorting by mill, loyalty tier, activation status, KPI, and periods; data export for analysis. Administrators see all suppliers; managers see only their mill. In the incentives section, the administrator sets the “1 point = N rub.” rate in the interface instead of manual database edits; users see the rate and a countdown to the end of the reporting period.",
    rightText2:
      "The main challenge was the lack of a ready specification and mockups — we had to define requirements and UX ourselves; legacy code was in poor condition, and a significant portion was rewritten and optimized. SAP BW integration required reliable serialization and data consistency between the corporate environment and the loyalty core.",
    showcaseLabel2: "Bonus catalog redeemable for points",
    showcaseLabel3: "Home and bonuses — composite portal view",
  },

  "glass-igu-configurator": {
    title: "Insulated Glass Unit Configurator",
    tag: "Software",
    industry: "GLASS INDUSTRY",
    type: "WEB, API, CALCULATION ENGINE",
    year: "2024",
    area: "Configurator + account + log",
    location: "Russia",
    shortDescription:
      "A unified interactive configurator for three production sites: IGU composition visualization with proportions, personal account, calculation log with comments and export, API integration with the calculation engine, caching and error handling, admin module, and access control.",
    heroDescription:
      "A glass industry leader came to code1618: three production facilities in different regions used different systems for pricing and product parameters — leading to documentation errors, disputes, and sales bureaucracy. The goal was a unified configurator with a clear interface so all sites work under the same logic.",
    features: [
      "IGU composition visualization with proportional accuracy and interactive selection of standard solutions",
      "Personal account: request history and settings",
      "Calculation log: analysis, sharing with colleagues, comments on calculations and formulas",
      "Configurator linked to a calculation engine on a separate server via API",
      "API error handling and caching to reduce wait time",
      "Admin module: reference data, statistics, external and internal user permissions",
      "Report export to Word/PDF, email delivery; log synchronized with API",
    ],
    goals:
      "Eliminate discrepancies between production sites, speed up and standardize calculations and documentation, and provide transparent history and collaboration without re-entering data.",
    leftText1:
      "The configurator collects IGU parameters and displays composition dynamically: layer diagram, reorderable list, properties panel for the selected layer, glazing type and thickness selection. A 3D profile and unit cross-section helps align visual representation with entered values. Calculations are performed by an external engine; we built API exchange so the front end stays responsive while heavy logic runs on its own server.",
    rightText1:
      "For reliability, we implemented predictable API response and failure handling and reference data caching — users see a blank screen less often on repeat requests. Administrators have access to settings, reference data, and aggregated request statistics; permission separation distinguishes external users from internal workflows.",
    showcaseLabel1: "Composition editor: layer diagram and properties",
    leftText2:
      "The calculation log provides history of past runs for comparison and reuse without full re-entry. Comments on calculations and individual formulas, export to Word and PDF, and report distribution to colleagues and clients are supported. Log storage and retrieval are tied to the API so data stays consistent with the calculation environment.",
    rightText2:
      "The key challenge was role separation: the configurator does not calculate itself but passes structure to the engine and displays results; this required a clear API contract, field versioning, and resilience to partial responses. A unified system for three plants reduced the risk of price and specification mismatches between sites.",
    showcaseLabel2: "3D cross-section and glass parameter panel",
  },

  "nuclear-engineering-cad": {
    title: "Online Drawing Constructor and 3D Editor",
    tag: "NPP software",
    industry: "NUCLEAR INDUSTRY",
    type: "WEB APPLICATION, 2D/3D, CALCULATIONS",
    year: "2024",
    area: "Dashboard + constructor + 3D",
    location: "Russia",
    shortDescription:
      "Specialized software for engineers: projects and drawings for pipeline supports and suspended equipment, dashboard with history and printing, 1:1 2D constructor with load and temperature constraints, 3D viewing and assembly from a parts catalog, “Calculate” button with an external calculation team for accurate drawings.",
    heroDescription:
      "The largest enterprise in the Russian nuclear industry came to code1618 to replace foreign software (Licad) with a proprietary solution for producing drawings — with the prospect of sublicensing on the market. Professional engineers at mission-critical facilities would use the product; predictable processes, accurate documentation, and industrial-grade UI were required.",
    features: [
      "Process analytics, specifications, competitor review, and concept from sketches to final UI",
      "Dashboard: projects, documents, drawings, printing, change history, quick project switching",
      "2D constructor: add, remove, and edit elements, 1:1 scale, load and temperature limits",
      "3D mode: model rotation, “+” button and catalog of compatible connections for given parameters",
      "“Calculate”: converts configuration into a detailed drawing based on complex formulas (dedicated calculation team)",
      "2D-first architecture + lightweight 3D from ready-made parts to work around web renderer limits",
    ],
    goals:
      "Provide a domestic alternative to Licad with a clear “project → constructor → calculation → drawing” cycle, speed up node design, and reduce documentation errors at client sites.",
    leftText1:
      "The start screen is designed as a working dashboard: project tree and favorites, active order card with metadata, grid of quick actions (design, specification, catalog, print, send drawings). At the bottom — a drawing gallery with filters and thumbnails. The engineer sees order context and goes straight to the needed document or print without extra screens.",
    rightText1:
      "The constructor opens from a project: modes on the left (static/dynamic), pipe direction, positions, and reference data; a canvas with a full-scale drawing and dimension lines in the center; load, diameter, temperature, units, and standard node selection on the right. The “Calculate” button triggers a chain that turns the assembled model into a final drawing — mathematical accuracy is critical here, so the calculation part was handled by outsourced specialists.",
    showcaseLabel1: "Project dashboard: actions, parameters, drawing gallery",
    leftText2:
      "The 3D editor is layered on the 2D outline: after entering parameters, the user switches to volumetric view, rotates the assembly, and opens a list of compatible elements at connection points. Instead of heavy from-scratch online modeling, we rely on a library of prepared parts and a scene built from 2D logic — achieving acceptable speed and smoothness in the browser compared to full desktop DCC packages.",
    rightText2:
      "The main challenge is combining responsibility for the outcome (drawings for nuclear facilities) with WebGL/browser constraints. We separated “fast” 2D work and “verification” 3D view, synchronized panel state and scene, and refined UX for typical support and suspension scenarios. The result is a tool for technologically complex nodes that shortens the approval cycle compared to the previous imported software.",
    showcaseLabel2: "2D constructor: canvas, parameters, “Calculate”",
    showcaseLabel3: "3D: “+” connections, 2D/3D switch, node assembly",
  },

  "uyut-dealer-cabinet": {
    title: "UYUT Dealer Portal with Product Configurator",
    tag: "B2B portal",
    industry: "SUN PROTECTION MANUFACTURING, WINDOW DECOR",
    type: "VUE 2, NUXT, NEST, GRAPHQL, TS, PINIA",
    year: "2023",
    area: "Dealer portal + configurator + admin",
    location: "Russia, CIS",
    shortDescription:
      "B2B portal for the largest sun protection manufacturer: online configurator with visualization, cart and orders, integration with production database (billions of combinations, 300+ modifiers, calculations up to 66k lines per item), onboarding 10,000+ clients by ID, order previews from stable IDs without breaking after product discontinuation, modifier admin panel. Live in production for dealers.",
    heroDescription:
      "UYUT is the largest sun protection and window decor manufacturer in Russia and the CIS; the company is B2B-focused through dealers, and assortment and modification count make ordering extremely complex for a “marketplace storefront.” code1618 was tasked with a personal account and configurator: visually assemble a product and place an order in a few clicks, eliminating manual forms, email, and re-entry at intake.",
    features: [
      "Product configurator with preview and modifier mapping to production database",
      "Real-time price calculation; automatic order creation in production without manual duplication",
      "“My Orders” section: list, search, filters, invoices and waybills; item previews from stable composition IDs",
      "Profile: company, address and consignee templates, logo swap in header for showroom branding",
      "Admin panel: fabrics, modifiers, groups — no developer release for new color or configuration",
      "Integration of 10,000+ clients: internal ID from legacy database — auto-fill of details and addresses",
      "Legacy refactor: ~70–80% of backend rewritten, ~4,000 lines removed / ~2,500 new; integration partner coordination",
    ],
    goals:
      "Minimize order processing time and human error: the dealer assembles an order with the client, data goes straight to production. Results for the client — up to ~5× faster manager and intake work, ~2× faster onboarding of new staff at distributors.",
    leftText1:
      "Previously, a showroom manager filled out a form, sent it by email, and UYUT re-entered the order — now configuration goes to the database automatically. Each selected modifier maps to a production system field; a heavy calculation (on the order of 66,000 lines of logic) runs per item, with up to 18 unique modifiers. Accurate mapping to the legacy 1980s–90s database is critical — otherwise the order is distorted.",
    rightText1:
      "Previews in “My Orders” were tied to unique composition IDs in the database: the image does not break if an item is removed from the public site — a dealer still sees the same view a year later. Cart and order include delivery/pickup, saved addresses and consignees as templates for retail chains. The first month closed roughly 80 urgent front-end tasks, then we linked products, clients, addresses, consignees, and online pricing.",
    showcaseLabel1: "Order list: statuses, totals, item previews, documents",
    leftText2:
      "The profile pulls details, contacts, addresses, and consignees from the production environment; the dealer can add their logo and place orders “under the showroom” with the client present. The admin panel lets UYUT staff add fabrics, colors, and modifiers independently — the configurator storefront catalog updates without a development queue.",
    rightText2:
      "Client database integration: each company has dozens of fields; instead of full duplication, we built a layer and lookup by ID from the old database — the manager enters an identifier and the form fills in. This reduced manual transfer and preserved familiar business processes. We kept the stack close to legacy (Vue 2, Nuxt); design was partly from the client, some screens refined together.",
    showcaseLabel2: "Order card: composition, modifiers, reorder, invoices",
    showcaseLabel3: "Admin panel: modifiers, fabrics, product systems",
  },

  "s7-cabin-crew-pad": {
    title: "Cabin Crew App: 20 Integrations and Offline Operation",
    tag: "Mobile app",
    industry: "AVIATION, S7 AIRLINES, ENTERPRISE SOFTWARE",
    type: "iOS, ANDROID, BACKEND, ADMIN PORTAL, API",
    year: "2016—2024",
    area: "iPad • Android • admin web portal",
    location: "Russia",
    shortDescription:
      "Cabin Crew Pad for S7 Airlines: 20 integrations, backend and analytics, design and UX. Offline-first with >200 MB of data per flight, diff sync, admin portal. Top rating from cabin crew; Tagline #3 — best automation service; RB Digital Awards shortlist.",
    tagline: "#3 — best service for workflow automation",
    awardsLine: "RB Digital Awards — shortlist “Operational Activity”",
    clientNote: "S7 Airlines — top rating from cabin crew",
    heroDescription:
      "We were tasked with building a powerful service (20 integrations, backend, frontend, analytics, design) that would solve several problems for S7 Airlines and its cabin crew at once.",
    features: [
      "Library of regulatory documents with search and bookmarks",
      "Informative flight calendar and shared flight information block",
      "Economy / business / special meals; menus and passenger preferences",
      "Aircraft defect alerts, cargo, emergency equipment diagrams",
      "Surveys and feedback; two chats — service desk and passenger center",
      "Reporting with photo and video of incidents, waybills and consumables tracking",
      "Passenger management, cabin map, crew and position reassignment",
      "Admin portal: settings, device data loading, post-flight analytics",
    ],
    goals:
      "Reduce time spent on reporting before, during, and after a flight. Give cabin crew constant access to passenger data for personalized service. Ensure up-to-date information on weak channels and offline — without extra paperwork. Collect analytics for company development.",
    leftText1:
      "Before CODE1618, cabin crew struggled to track new documents; paper reports took 20 to 60 minutes, and senior crew carried a stack of documents on board. Administrators had trouble processing data due to illegible handwriting. Crew received paper briefings — with delays and in-flight changes, there was no way to get current information.\n\nWe embedded systems and business analysts next to Domodedovo: for about a year they worked daily in S7's office, conducted dozens of interviews with passenger service, logistics, safety, cabin crew, and marketing. We formed requirements, described processes, and broke the product into blocks — from library and calendar to chats, reports, and crew. Separate technical specifications were prepared for each block.",
    rightText1:
      "We needed a service that delivers current flight data online — but most of the time it is used in the air, offline, or on EDGE only. At the same time, more than 200 MB of flight-critical data must be stored on the device. A second challenge — 20 dynamically evolving external systems: we had to steadily maintain API contracts and backward compatibility.\n\nA separate focus — reports with attachments: there is no stable internet on the aircraft, and airport channels are often weak. It took six months of iterations so heavy reports with photo and video of incidents would not be lost and would reliably reach the admin panel.",
    showcaseLabel1: "Flight — atomic dashboard layout",
    showcaseLabel2: "Reports — interface and delivery to admin",
    showcaseLabel3: "Cabin map",
    leftText2:
      "We shipped Cabin Crew Pad — the primary tool for cabin crew before, during, and after a flight. For senior crew — an iPad app with extended functionality; for line crew we are developing Android. There is a web admin portal for settings, loading data to devices, and post-flight report analysis.\n\nThe product includes an electronic library (300+ acts) with search and table of contents, targeted passenger service, passenger categories, business-class menus, compensation, waybills, surveys, chat with ground services, widget, and a unified UI kit. Cabin crew see delays, equipment, unused meals, full safety instructions, and menu composition.",
    rightText2:
      "On the backend — unit and functional tests, monitoring; seven containers in Master–Slave setup, Zabbix for SLA. Distributed database for fault tolerance; separate apps for client scenarios, task scheduling, and metrics.\n\nOffline: before going offline, the server fills data as much as possible; diff sync loads only changes. On iOS in 2016 we sped up launch with Apple's enterprise profile; authorization was cut to ~2 s, we dropped the spinner until full load in favor of background loading with progress. Android: offline-first, AlarmManager for preflight updates, cabin map and PDF optimization, Firebase Crashlytics and performance metrics. We also addressed Android hardware diversity vs. more predictable iOS GPU behavior.",
    techStack: [
      "Swift",
      "Kotlin",
      "PostgreSQL",
      "Kafka",
      "Angular",
      "Yii2",
      "PHP 8.2",
      "NGINX Unit",
      "Redis",
    ],
    resultMetrics: [
      { value: "2,500", label: "users" },
      { value: "20", label: "integrated systems" },
      { value: "3,250", label: "reports digitized per day" },
      { value: "×2", label: "faster report completion" },
      { value: "250", label: "flights per day on the software" },
      { value: "8,000,000", label: "reports digitized overall" },
      { value: "4,500,000", label: "consumables tracked per year" },
    ],
    imageGallery: [
      { src: "/portfolio/s7-cabin-crew/show-06-passenger.png", label: "Passenger card" },
      { src: "/portfolio/s7-cabin-crew/show-07-menu.png", label: "Business-class menu and preferences" },
      { src: "/portfolio/s7-cabin-crew/show-08-feedback.png", label: "Survey and feedback" },
      { src: "/portfolio/s7-cabin-crew/show-09-compensation.png", label: "Compensation" },
      { src: "/portfolio/s7-cabin-crew/show-10-waybills.png", label: "Waybills and asset tracking" },
      { src: "/portfolio/s7-cabin-crew/show-11-crew.png", label: "Crew and positions" },
      { src: "/portfolio/s7-cabin-crew/show-12-chat.png", label: "Chat with ground services" },
      { src: "/portfolio/s7-cabin-crew/show-13-library.png", label: "Regulatory document library" },
      { src: "/portfolio/s7-cabin-crew/show-14-widget.png", label: "Widget" },
      { src: "/portfolio/s7-cabin-crew/show-15-ui-kit.jpg", label: "UI kit and interface optimization" },
    ],
  },

  "tfl-container-monitoring": {
    title: "Global Container Monitoring System",
    tag: "Web services",
    industry: "TRANSPORT, LOGISTICS, CONTAINER SHIPPING",
    type: "CLIENT PORTAL, REACT, FRONTEND, API",
    year: "2022",
    area: "Client portal · shipment monitoring",
    location: "International shipping",
    shortDescription:
      "Client portal for TFL: aggregation of current and past shipments, online access to services, interactive statistics, tables with search and column customization, shipment profiles with per-container documents, feedback on completed voyages, and client instructions. Backend preserved; design and frontend built from scratch with request caching and a design system per brand guidelines.",
    clientNote: "TFL",
    heroDescription:
      "Support spent a lot of time answering clients and handling documents. TFL asked us to automate the process and build a full client portal. Service quality had to improve: aggregate information on current and past shipments and provide online access to services at any time.",
    features: [
      "Tight timeline: kept existing backend, focused on design and frontend; many interactive scenarios",
      "Legacy employee app analytics: functions, data, priorities for the client app",
      "Design per corporate guidelines: prototypes → components and screens; art director review at stages",
      "Backend API integration, scalable architecture, server request caching",
      "Centralized design system for the brand; small iterative releases to staging",
      "Interactive statistics, shipment tables with search and column configuration",
      "Shipment card: containers and documents; feedback on completed voyages; instructions section",
    ],
    goals:
      "Improve service quality for clients: give a transparent view of shipments and containers without manual manager contact, reduce support load, and speed up routine operations.",
    leftText1:
      "CODE 1.618 analyzed TFL's current employee application, identified key functions and displayed data. We gathered requirements for the client app and set priorities. We worked flexibly: when needed, we quickly shifted task focus.\n\nPreviously, clients received shipment and container information only through managers — by phone and messengers, or by email.",
    rightText1:
      "The project hallmark was a tight deadline and a deliberate decision not to rewrite the backend: the client kept the server side, we built design and frontend. The interface has many interactive elements — from dashboards to tables and forms — with emphasis on response speed and predictable API behavior.",
    showcaseLabel1: "Analytics: functions, data, and priorities",
    leftText2:
      "The client provided brand style guidelines; we relied on them in every decision. Design was built iteratively: prototypes first, then components and screen layouts — so we could show interim results early and stay aligned on scenarios. An art director joined at stages: layout review and detail control.",
    rightText2:
      "Once the existing backend API was available, frontend development started immediately. We designed a scalable architecture for future features beyond the initial design — this sped up rollout of new capabilities. We added server request caching for fast data delivery and page loads. We built a centralized design system per client guidelines. Changes were released in small batches to staging, then to the client's production environment.\n\nWe are gradually moving processes into a convenient client portal. We implemented an interactive statistics page: the client sees how many loads are in transit and can quickly jump to relevant shipments. The table supports column customization and search; the shipment card shows data for each container and documents. A feedback form sends ratings on completed voyages to management. We also prepared clear instructions for switching to the new service.",
    showcaseLabel3: "Development: API, caching, design system",
    techStack: ["React", "Redux", "RTK", "Yup"],
    resultMetrics: [
      { value: "1,000", label: "shipments per month" },
      { value: "350", label: "users" },
      { value: "70", label: "service ratings per month" },
      { value: "25,000", label: "tons of cargo per month" },
      { value: "×5", label: "faster request submission" },
      { value: "60", label: "hours saved per manager per month" },
    ],
    imageGallery: [
      { src: "/portfolio/tfl/gallery-statistics.png", label: "Statistics: cargo in transit" },
      { src: "/portfolio/tfl/gallery-table.png", label: "Shipment table: columns and search" },
      { src: "/portfolio/tfl/gallery-shipment-profile.png", label: "Shipment profile: containers and documents" },
      { src: "/portfolio/tfl/gallery-feedback.png", label: "Feedback on completed shipment" },
      { src: "/portfolio/tfl/gallery-instructions.png", label: "Client instructions" },
    ],
  },

  "agropoliya-gis-apk-tatarstan": {
    title: "Architecture and Design System for Tatarstan's Main Agri Portal: 8 Integrations",
    tag: "UX/UI",
    industry: "AGRI GIS, MINISTRY OF AGRICULTURE RT, AGRO-INDUSTRIAL COMPLEX",
    type: "ARCHITECTURE, DESIGN SYSTEM, GOST-34, ESIA, 8 INTEGRATIONS",
    year: "2022",
    area: "Unified portal · agri data ecosystem",
    location: "Republic of Tatarstan, Russia",
    shortDescription:
      "GIS “Agropoliya” — unified digital ecosystem for the agro-industrial complex of RT: portal architecture and design system uniting six services; 8 integrations, GOST-34, ESIA. RIVTs — agribusiness automation and driver of digital transformation in agriculture. WDA — “Websites” shortlist.",
    clientNote:
      "RIVTS implements agribusiness automation and drives digital transformation of the agro-industrial complex of the Republic of Tatarstan.",
    awardsLine: "WDA (World Design Awards) — “Websites” shortlist",
    heroDescription:
      "The task was to develop architecture and a design system for a unified portal that would reunite six separate services. Some services did not yet exist: architecture, integration rules, and unified authentication had to be defined before the systems themselves. “Agropoliya” is a unified digital ecosystem for agri data in the Republic of Tatarstan. Timelines were tight: start in July, by September — technical documentation and detailed mockups for the entire system.",
    features: [
      "8 integrations with external and internal environments",
      "Documentation per GOST-34",
      "New design system and scalable UI kit",
      "Architecture for unified identification and authentication via ESIA",
      "Single sign-on and aligned scenarios for six services in one portal",
    ],
    goals:
      "Consolidate scattered services into one clear architecture and visual language, define integration and access rules before missing modules are built, so further feature growth proceeds without UX and data chaos.",
    leftText1:
      "Six separate services had to be reunited in one portal; some were still to be developed — so architecture, integration rules, and unified authentication (including via ESIA) were fixed before all modules existed.\n\nTimeline: start in July, by September — technical documentation and a full set of mockups. “Agropoliya” is a unified digital ecosystem for agri data in the Republic of Tatarstan.",
    rightText1:
      "Project specifics: 8 integrations; project documentation per GOST-34; new design system; unified identification and authentication via ESIA.\n\n“Agropoliya” already existed as an application: as scenarios grew, a friendly interface and scalable structure were needed — not just cosmetic updates, but aligned logic for all subsystems.",
    showcaseLabel1: "Goal — unified portal and integrations",
    showcaseLabel2: "Before: existing application",
    showcaseLabel3: "Stages: analytics and documentation package",
    leftText2:
      "CODE1618 started with functional descriptions. Output — technical specification with a complex role model and system integration methods, user and administrator guides, testing regulations.\n\nFor design requirements we prepared prototypes and chose minimalism: clear navigation and scalability. After concept approval with the client — detailed mockups along user journeys: they show not only how the system looks, but how it works.",
    rightText2:
      "By decree of the Cabinet of Ministers of the Republic of Tatarstan, the platform was granted state status. The system became the official data source of the Ministry of Agriculture and Food of the Republic of Tatarstan for use in regulations of various kinds.",
    techStack: ["Figma", "Miro", "Jira", "Confluence"],
    resultMetrics: [
      { value: "2,500", label: "organizations" },
      { value: "3,000", label: "users" },
      { value: "8", label: "integrated systems" },
    ],
    imageGallery: [
      { src: "/portfolio/agropoliya/gallery-05-prototypes.png", label: "Agropoliya: architecture and design — prototypes" },
      { src: "/portfolio/agropoliya/gallery-frame-minimal.png", label: "Minimalism: navigation and scalability" },
      { src: "/portfolio/agropoliya/gallery-frame-mockups.png", label: "Mockups along user journeys" },
      { src: "/portfolio/agropoliya/gallery-07-after.png", label: "Agropoliya: architecture and design — after" },
      { src: "/portfolio/agropoliya/gallery-08-uikit.png", label: "Scalable UI kit" },
      { src: "/portfolio/agropoliya/gallery-09-mobile.png", label: "Mobile version" },
    ],
  },

  "bushe-mobile-ecosystem": {
    title: "Bushe Mobile App: Built from Scratch, 100,000+ Users and Ecosystem",
    tag: "Mobile app",
    industry: "RETAIL, CAFES AND BAKERIES, HoReCa",
    type: "iOS, ANDROID, LARAVEL, MICROSERVICES",
    year: "2023",
    area: "Super app · delivery · loyalty · content",
    location: "Saint Petersburg, Russia",
    shortDescription:
      "New Bushe chain app from scratch replacing Xamarin: design and UX, iOS/Android, microservices backend for peak load. Catalog without mandatory login, OTP, stories and promos with one-tap product navigation, projects and events, cart with pre-order and order-for-someone-else, loyalty and QR, plastic card digitization, reviews, dark theme, content and order admin. Live in App Store.",
    tagline: "WDA — #1 mobile apps",
    awardsLine:
      "Runet Rating — #2 best mobile apps · Tagline Awards — best retail app · Kirillitsa — #2 best apps 2023",
    clientNote: "Bushe — largest cafe and bakery chain in Saint Petersburg, 70+ locations",
    heroDescription:
      "Goals: new design (the old one was outdated and needed new meaning); app from scratch — cross-platform legacy did not scale for new ideas; architecture that withstands holiday peak load. Challenge: turn an app “for pastries and QR” into a super app — articles, event announcements, city atmosphere, while keeping Tillypad, CRM, and loyalty integrations for ~80 thousand active users on the old solution.",
    features: [
      "Analytics: CJM, action maps, AS IS / TO BE, functional map and new structure; navigation closer to familiar patterns",
      "Design: client brand and tone of voice; UX review of 10+ apps; prototypes → components and UI kit",
      "New backend architecture: multiple services, separation of concerns, peak resilience (including September 1 with no outages)",
      "Phone and email OTP auth; backward-compatible data without re-registration; migration without access to previous vendor codebase",
      "Home: one-tap checkout QR; “more than pastries,” projects and events, stories, promos and news; new products in a separate section",
      "One-click navigation from stories and news to product, promo, or event",
      "Catalog in tab bar, product card swipes; Moscow catalog (pickup), pre-orders with date",
      "Cart: client illustrations, order for someone else, delivery slots, pre-order days ahead",
      "Profile: loyalty, QR and points for guests and cashiers; e-receipt; light/dark theme; plastic card digitization; post-order reviews",
      "Admin: users, push, promo codes, certificate resend, orders like POS; sections for stories, events, projects, promos and news",
    ],
    goals:
      "Refresh product meaning and visual language; replace non-scalable cross-platform app with native clients and manageable backend; ensure peak stability and a foundation for a content ecosystem, not just checkout QR.",
    leftText1:
      "We built CJM and action maps, studied the old app, described AS IS and TO BE, functional map and new structure. Already in analytics we shifted navigation toward familiar patterns and planned sections that did not exist before.\n\nThe client had a strong brand, palette, and tone of voice; they were cautious about radical redesign. We ran UX research on more than ten apps, sorted features into “take / skip,” and based on that built a prototype, then components, layouts, and UI kit.",
    rightText1:
      "Previously, a Xamarin app connected roughly 80 thousand active users to Tillypad, CRM, and loyalty. We had to keep capabilities and links but add killer features and simplify the interface — while rewriting from scratch: extending old code for the same scope would have meant more risk than a new codebase.\n\nBefore: catalog only after login; “show QR” scenario; login/password; confusing path to catalog. After: phone and code login, catalog without registration; beyond food — articles, city and company; clear structure.",
    showcaseLabel1: "Analytics: CJM, AS IS / TO BE, new structure",
    showcaseLabel2: "Design: prototype, components, UI kit",
    showcaseLabel3: "Authorization and registration",
    leftText2:
      "The old product already had a product matrix and services, but we deliberately rewrote the system: refactoring legacy while adding features would take comparable time with greater uncertainty. The old client could not handle holiday peaks — orders were lost and loyalty suffered; there were over 300 thousand installs.\n\nWe designed a new architecture: backend split into services with separation of concerns — load is distributed more evenly, response speed improves. The first September 1 after launch passed without outages. The splash screen shows a “Schrödinger's croissant” animation — an Easter egg for long-time guests.",
    rightText2:
      "Phone and email OTP auth; we migrated old user data without re-registration — without access to the previous vendor's source code the task was harder but completed.\n\nOn home — quick QR, the message that Bushe is “not just about food”: articles, projects and events (including YouTube and ticket links), stories and promos/news block. We refined navigation: from stories, one tap to product or event. Catalog in tab bar, card swipes; pre-orders with date; Moscow catalog (pickup). Cart — client illustrations, order for someone else, slots and pre-order. Profile — loyalty, checkout QR, point redemption and tiers, paperless receipt, themes, plastic card digitization, order reviews.\n\nNew admin: user moderation, push, promo codes, certificate resend, POS-like orders, home content uploads.",
    techStack: [
      "Laravel",
      "Docker",
      "React.js",
      "Redis",
      "PostgreSQL",
      "Grafana",
      "Swift",
      "Kibana",
      "Kotlin",
      "Prometheus",
      "Elasticsearch",
    ],
    resultMetrics: [
      { value: "195,000+", label: "users" },
      { value: "49,000+", label: "new users after the update" },
      { value: "42,000+", label: "orders through the app" },
    ],
    imageGallery: [
      { src: "/portfolio/bushe/gallery-stories-news.jpg", label: "Stories, promos, and news" },
      { src: "/portfolio/bushe/gallery-ecosystem.jpg", label: "More than pastries: articles and brand story" },
      { src: "/portfolio/bushe/gallery-events.jpg", label: "Projects and events" },
      { src: "/portfolio/bushe/gallery-new-products.jpg", label: "New products in a dedicated section" },
      { src: "/portfolio/bushe/gallery-catalog.jpg", label: "Catalog: tabs and product cards" },
      { src: "/portfolio/bushe/gallery-cart.jpg", label: "Cart and checkout" },
      { src: "/portfolio/bushe/gallery-cart-flow.jpg", label: "Delivery, pre-order, order for someone else" },
      { src: "/portfolio/bushe/gallery-profile.jpg", label: "Profile and loyalty" },
      { src: "/portfolio/bushe/gallery-loyalty-qr.jpg", label: "QR and points at checkout" },
      { src: "/portfolio/bushe/gallery-loyalty-spend.jpg", label: "Point redemption and tiers" },
      { src: "/portfolio/bushe/gallery-receipt-email.jpg", label: "E-receipt instead of paper" },
      { src: "/portfolio/bushe/gallery-theme.jpg", label: "Light and dark theme" },
      { src: "/portfolio/bushe/gallery-plastic-card.jpg", label: "Plastic card digitization" },
      { src: "/portfolio/bushe/gallery-reviews.jpg", label: "Order reviews" },
    ],
  },

  "auction-gpbl": {
    title: "Car Auction with 4 Integrations",
    tag: "Web service",
    industry: "GAZPROMBANK LEASING JSC, LEASING, TRANSPORT",
    type: "WEB SERVICES, BACKEND, INTEGRATIONS, SSR",
    year: "2022—2024",
    area: "Auction · admin · analytics · PWA",
    location: "Russia",
    shortDescription:
      "Online car auction to sell warehouse stock and up to 500 vehicles per year at market price: SMS registration, instant auto-valuation, showcase with filters, real-time bidding, lot and bid admin panel, analytics module (16+ metrics), SSR. Integrations: SMS, valuation, VIN, catalog. Microservices sized for ~1,000 concurrent users. Live in production.",
    clientNote: "Gazprombank Leasing JSC — largest leasing company in Russia",
    tagline: "WDA — #2 “Websites. Auto & Moto”",
    awardsLine: "Runet Rating — #2 “Best Websites”",
    heroDescription:
      "Build an auction that lets the client sell a current warehouse of 200 vehicles and up to 500 company cars per year at maximum market price.",
    features: [
      "MVP in six months",
      "Automatic vehicle valuation in one second",
      "Admin panel: new lot published in two minutes",
      "Real-time auction progress",
    ],
    goals:
      "Build an auction to sell a large warehouse of vehicles that lose value every day waiting for manager-led sales on classified sites. Create a unified vehicle valuation system so sales do not lose money or time from under- or overpricing. Use auction mechanics to engage users and sell at maximum market price.",
    leftText1:
      "We analyzed the client's goals and tasks. We reviewed direct and indirect competitors and broke down tools and component functions.\n\nOn boards we captured feature prioritization (including a “must / nice” × “easy / hard” matrix) to focus the MVP and roadmap.",
    rightText1:
      "We built CJM and action maps to identify core needs of potential auction users. We listed features, built and tested UX prototypes.\n\nNext we developed a scalable design system: mockups for all possible screens and states — before development, both we and the client understood how the product would work.",
    showcaseLabel1: "Project highlights",
    showcaseLabel2: "The result",
    showcaseLabel3: "Scalable design system and screen mockups",
    leftText2:
      "We built a car auction with 4 integrations — a unified system for selling company vehicles.\n\nFor client staff — a platform for fast, consistent lot publishing; “Auto Valuation” provides current market prices and correct starting and buy-now prices; they can monitor bidding and contact winners.\n\nFor buyers — a channel with easy phone registration, fast real-time bidding, and transparent pricing.\n\nMicroservice architecture for scale. High load: up to 1,000 concurrent users.\n\nAdmin module: complex status system; auction parameter settings; real-time lot and bid control; notifications on important events.\n\nValuation integration: market price in one request in ~1 s; unified valuation logic; VIN decoding for data and valuation; up-to-date specification catalog.\n\nPublic auction: SMS registration; customizable showcase with filters; real-time bidding; bid amounts visible, names masked; SSR for indexing.",
    rightText2:
      "Analytics module in admin: dashboard with metrics for any period (from one day onward), data refreshed every ~10 minutes, 16+ metrics collected; report export. Chart, diagram, and calendar components built from scratch.\n\nMobile client pages were first built as responsive web; then PWA — visually and functionally close to an app, without store risk or native development cost.\n\nDuring development — continuous testing and fast delivery iterations to the client.",
    techStack: [
      "Node.js",
      "Nest.js",
      "PostgreSQL",
      "NATS",
      "ClickHouse",
      "RabbitMQ",
      "Redis",
    ],
    resultMetrics: [
      { value: "500", label: "lots published" },
      { value: "70", label: "cars sold in the first month" },
      { value: "3 h", label: "saved for managers per week" },
      { value: "×4", label: "less time to sell a car" },
    ],
    imageGallery: [
      { src: "/portfolio/auction-gpbl/gallery-05.png", label: "Analytics: competitors and tool breakdown" },
      { src: "/portfolio/auction-gpbl/gallery-06.png", label: "CJM, action maps, and UX prototypes" },
      { src: "/portfolio/auction-gpbl/gallery-08.png", label: "Microservice architecture and load" },
      { src: "/portfolio/auction-gpbl/gallery-09.png", label: "Admin module: lots, bidding, statuses" },
      { src: "/portfolio/auction-gpbl/gallery-10.png", label: "Valuation integration" },
      { src: "/portfolio/auction-gpbl/gallery-11.png", label: "Lot showcase and integrations" },
      { src: "/portfolio/auction-gpbl/gallery-12.png", label: "Real-time bidding and bid transparency" },
      { src: "/portfolio/auction-gpbl/gallery-13.png", label: "Admin analytics module" },
      { src: "/portfolio/auction-gpbl/gallery-14.png", label: "Mobile version and PWA" },
    ],
  },

  "ababank": {
    title: "ABA Bank: Corporate Website and Growth in Bank Guarantee Applications",
    tag: "Website",
    industry: "FINANCE, BROKERAGE, BANK GUARANTEES",
    type: "CORPORATE WEBSITE, SEO, UX/UI, RESPONSIVE",
    year: "2024—2025",
    area: "Info site · calculator · content",
    location: "Moscow, Russia",
    shortDescription:
      "Information and commercial site for the Association of Banking Agents: clear explanation of bank guarantees and related services, calculator, case studies, news and materials. Restrained corporate UI, SEO for commercial queries, steady lead generation. Live in production.",
    clientNote: "ABA Bank — bank guarantee brokerage for public and commercial procurement",
    heroDescription:
      "ABA Bank approached us for an information and commercial website that explains complex financial products, converts visitors into clients, strengthens brand trust, and serves as a traffic acquisition tool.",
    features: [
      "Clear presentation of bank guarantees and scenarios for tenders and contracts",
      "Strong entry points to services and application forms",
      "Corporate visual language and brand trust",
      "Foundation for SEO and ad campaigns",
    ],
    goals:
      "Grow traffic on commercial keywords, increase bank guarantee applications, improve usability for a corporate audience.",
    leftText1:
      "The project was implemented as a full corporate site for a business audience and high-frequency commercial queries in bank guarantees. The goal was not just a “website” but a digital tool: explain products in plain language, build trust, and generate leads consistently.\n\nAt the start we defined interaction logic: financial topics require clarity, structure, and confidence in every element. Architecture is built around core services — bank guarantees for tenders, contract performance, and advance repayment. Navigation and entry points are separated for different client categories — from contractors to companies with government contracts.",
    rightText1:
      "Special attention went to user experience and visuals: a restrained business style that emphasizes reliability and expert status. Content is structured so visitors quickly find answers, understand product benefits, and move to an application without friction.",
    showcaseLabel1: "Home: structure, offer, and trust block",
    showcaseLabel2: "Content and sections for organic traffic",
    showcaseLabel3: "Strong closing accents and user states",
    leftText2:
      "A separate phase — content and SEO: semantic structure, copy for core services, “News” and “Materials” sections, meta tags for key pages. Copy targets commercial queries: obtaining bank guarantees, tender participation, complex deal support — to strengthen organic growth and attract the target audience after launch.",
    rightText2:
      "Technical implementation accounts for load speed, responsiveness, and easy content management: the site displays correctly on all devices, the client updates materials and news without developers. Analytics systems are connected and configured for performance and user behavior.\n\nABA Bank received a working sales and market communication tool: stronger online presence, audience trust, and a foundation for further SEO and advertising.",
  },

  "crm-neftegaz": {
    title: "Innovative CRM for the Oil & Gas Industry",
    tag: "Concept",
    industry: "OIL & GAS, CRM, ENERGY",
    type: "UX/UI, DASHBOARDS, ANALYTICS",
    year: "2024",
    area: "Upstream · Midstream · Downstream · Company Efficiency",
    location: "International client",
    shortDescription:
      "CRM concept for oil & gas: collect and analyze upstream, midstream, and downstream data on clear dashboards. Interface design with clear hierarchy, bold typography, and logical color coding — from production trends to transport, market, and equipment efficiency.",
    clientNote: "Major international client — request for a platform that did not yet exist on the market",
    heroDescription:
      "The client asked us to design a CRM that would gather data from different oil & gas business lines and display it on visually clear dashboards. Design had to lower the entry barrier: the industry offers few public references, and existing solutions are often overloaded and weak at distinguishing what matters from what does not.",
    features: [
      "Four major sections: Oil & Gas Production (upstream), Transportation (midstream), Customer and Market Analytics (downstream), Company Efficiency",
      "Dashboards with KPIs, trends, filters, and tooltips",
      "Well tables with sorting, statuses, and color accents",
      "Transport charts, costs, pipeline load, delivery heatmap, downstream market analytics",
      "Company efficiency screen: multiples, revenue/expense distribution, MTTR/MTBF and equipment reliability",
    ],
    goals:
      "Unite diverse tasks of three lines (production, transport, refining and market) in one visual system so real-time analytics and forecasts are accessible without long interface training.",
    leftText1:
      "Challenge: the industry is closed to public research — almost no reference screens; typical software is visually and UX outdated. Yet upstream, midstream, and downstream differ strongly in product logic: production needs wells and pressures, transport needs routes and capacity, downstream needs prices and demand.\n\nWe reviewed platform presentations, articles, and competitor sites to gather at least baseline patterns.",
    rightText1:
      "The client's goal — a “platform that does not exist yet”: a single service that pulls data from equipment and adjacent systems and shows both detailed metrics and the overall enterprise picture.\n\nMain pain of existing interfaces: no clear hierarchy, small fonts and charts, similar shades without legends — users waste time orienting.",
    showcaseLabel1: "Industry context and problem statement",
    showcaseLabel2: "Upstream: production trends and wells",
    showcaseLabel3: "Midstream: volume transport",
    leftText2:
      "We built navigation logic: menu sections, header, screen scenarios. On the production dashboard, key metrics sit at the top; dynamics use arrows and percentages. Oil and Gas Production Trends chart with well and region filters; top 5 wells — horizontal plan/actual bars; Well Details table — sorting and status colors.\n\nTransport: volumes over time, costs by category, pipeline load, delivery time heatmap, and transport utilization.",
    rightText2:
      "Downstream: market KPI blocks, price dynamics, forecasts, and volumes by region. Company Efficiency: normalized multiples with series selection, circular revenue and expense distribution by segment; at the bottom — MTTR, MTBF, equipment reliability. Top financial cards compare the current period with the previous one.\n\nDashboard data comes from sensors and integrations; the interface focuses on fast reading and comparison.",
    techStack: ["Figma", "Miro"],
    imageGallery: [
      { src: "/portfolio/crm-neftegaz/top5-wells.png", label: "Top 5 wells by production" },
      { src: "/portfolio/crm-neftegaz/well-details.png", label: "Well Details table" },
      { src: "/portfolio/crm-neftegaz/transport-volumes.png", label: "Oil and gas transport volumes" },
      { src: "/portfolio/crm-neftegaz/transport-costs.png", label: "Transport costs by category" },
      { src: "/portfolio/crm-neftegaz/pipeline-utilization.png", label: "Pipeline capacity utilization" },
      { src: "/portfolio/crm-neftegaz/delivery-heatmap.png", label: "Average delivery time by route and month" },
      { src: "/portfolio/crm-neftegaz/downstream-kpi.png", label: "Downstream: key market metrics" },
      { src: "/portfolio/crm-neftegaz/downstream-charts.png", label: "Price dynamics and demand forecasts" },
      { src: "/portfolio/crm-neftegaz/company-efficiency.png", label: "Company Efficiency: overview" },
      { src: "/portfolio/crm-neftegaz/normalized-multiples.png", label: "Normalized multiples" },
      { src: "/portfolio/crm-neftegaz/equipment-efficiency.png", label: "Equipment efficiency (MTTR, MTBF)" },
    ],
  },

  "okno-audio": {
    title: "OKNO-AUDIO: Corporate Website and Professional Audio Catalog",
    tag: "Website · catalog",
    industry: "PROFESSIONAL AUDIO, DISTRIBUTION, HoReCa",
    type: "CORPORATE WEBSITE, CATALOG, UX/UI, CONTENT",
    year: "2012—2026",
    area: "Website · catalog · design · service",
    location: "Moscow, Russia",
    shortDescription:
      "Major supplier of professional musical equipment: corporate site for wholesale buyers, catalog with tens of thousands of SKUs, acoustic design, tuning and equipment service. Representation of leading brands; interactive solution block diagrams for stadiums and restaurants. Live in production.",
    clientNote: "Audioproject LLC — OKNO-AUDIO, official professional audio distributor in Russia",
    heroDescription:
      "We were tasked with building a corporate website for wholesale buyers of professional musical equipment: design a convenient interface and catalog tens of thousands of products — while keeping clear navigation by brands, categories, and venue solutions.",
    features: [
      "Corporate site and unified catalog for B2B audience and dealer network",
      "Product and category display structure for a large assortment",
      "Prototypes and iterations together with the client",
      "Information sections and ready-made solution catalog",
      "Interactive block diagrams for stadiums, restaurants, and other venues",
      "Brand representation for Music Tribe, Harman (Samsung), and dozens of partners in the Russian market",
    ],
    goals:
      "Give wholesale buyers and integrators fast access to the catalog and expert context (design, service), reduce manager load through self-service and transparent product structure.",
    leftText1:
      "The client is a major supplier of professional musical equipment with in-house room acoustic design, tuning, and equipment service. The need was not a “showcase” but a working digital channel for wholesale procurement: clear catalog hierarchy, brand trust, and a fast path from task to equipment selection.\n\nWe designed an interface that handles tens of thousands of SKUs: unified card logic, filters, and cross-links between brands and categories so users do not get lost in catalog depth.",
    rightText1:
      "On the home page and key screens — emphasis on distributor expertise: brands, industry news, ready-made solutions, and pro audio visual language. The site works as the entry point to the OKNO-AUDIO ecosystem: from choosing a microphone to complex installations.",
    showcaseLabel1: "Interface and catalog scale",
    leftText2:
      "We analyzed product catalogs and defined display schema and product structure for the future site. We created a prototype and tested it with the client — refining procurement scenarios, section priorities, and card requirements.\n\nWe refined navigation and product categories. We developed information sections and a solutions catalog; for installation scenarios we drew interactive block diagrams — including for stadiums and restaurants — so integrators can explain system composition to clients more easily.",
    rightText2:
      "Two of the world's largest audio market players — Music Tribe and Harman (Samsung company) — entrusted OKNO-AUDIO with representing their products. RØDE, DPA, TASCAM, Cordial, RME, PreSonus, Ultimate Support, Genelec, Phonak, Canare, Lectrosonics, Neutrik, Mogami, and other manufacturers joined the same approach.\n\nToday equipment from these brands runs in more than 300 projects delivered by OKNO-AUDIO and in countless partner installations — in Russia's largest professional sound equipment dealer network.",
    showcaseLabel2: "Catalog structure and prototyping",
    showcaseLabel3: "Brands and venue solutions",
    resultMetrics: [
      { value: "300+", label: "projects with distributor equipment" },
      { value: "10,000+", label: "SKUs in catalog logic" },
      { value: "50+", label: "represented brands" },
    ],
  },

  "sssromantik": {
    title: "SSSR: Club Website, Competition Catalog, and Event Registration",
    tag: "Website · registration",
    industry: "SPORTS, COMMUNITY, COUNTRY CLUB",
    type: "CORPORATE WEBSITE, EVENT CATALOG, UX/UI",
    year: "2010—2026",
    area: "Website · events · gallery · registration",
    location: "Moscow, Moscow Region",
    shortDescription:
      "Union of Strong Brave Romantics (SSSR) — sports movement with international formats. Club website: event catalog by year and sport, media and reports, competition registration. Country club “Romantik” as a venue for sponsors and spectators. Live in production.",
    clientNote: "SSSR — Union of Strong Brave Romantics; championship and club ecosystem",
    heroDescription:
      "A unique project aimed at sports and mass events, including international ones. The Union of Strong Brave Romantics brings participants together around competition schedules, a media archive, and clear registration for starts — without unnecessary bureaucracy from interest to participation.",
    features: [
      "Event catalog split by seasons and themes (sports, cups, year history)",
      "User registration and tournament application submission",
      "News, announcements, and past events with views and discussions",
      "Photo and video galleries, event reports",
      "Integration with the club's social context: comments, calendar, home page widgets",
      "SSSR branding: recognizable graphics and competition type grid on the home page",
    ],
    goals:
      "Create a single entry point for participants and partners: quickly find a suitable event, understand terms and fees, submit an application; boost engagement through media and year archives.",
    leftText1:
      "We had to reflect the scale of the movement: from the championship as a set of disciplines to a living community of people of different ages, genders, nationalities, and backgrounds. Visual language follows the SSSR brand: contrasting blocks, sport type grid, and calm readable typography for dense lists and results tables.\n\nThe interface is tuned for regular use: participants return to schedules, protocols, and discussions — so navigation by year and sport must be predictable.",
    rightText1:
      "On the home page and in sections — a link between “announcements / past events / competition types”: users see upcoming starts, can dive into a season archive, and go to photo or video reports. Side blocks (calendar, registration by sport, comment feed) support the “learn — register — discuss” flow.",
    showcaseLabel1: "Catalog by year, media, and competition registration",
    leftText2:
      "The club site is an event catalog organized by year and theme: tournaments, relays, cups, non-standard formats. An extensive gallery and start reports are presented; users can register and apply for selected competitions.\n\nThe SSSR sports movement is a project with no direct analogs in Russia or abroad: from a set of events it grew into a strong union that for years brings people together around shared rules of fair play and the brand's self-irony.",
    rightText2:
      "Country club “Romantik” is a venue for sponsors: posters, flags, advertising media, spectator audience, and media presence make championship participation attractive for partners.\n\nDespite the project's long history, the website remains relevant and convenient: participants actively sign up for competitions, the club lives and grows — the digital layer stays a working community tool.",
    showcaseLabel2: "Schedule interfaces and multi-device presentation",
    showcaseLabel3: "Romantik club, sponsors, and product longevity",
  },

  "fuzailov": {
    title: "FUZAILOV: Corporate Website and Jewelry Workshop Catalog",
    tag: "Website · catalog",
    industry: "JEWELRY BRAND, LUXURY, E-COMMERCE",
    type: "CORPORATE WEBSITE, CATALOG, UX/UI, INTEGRATIONS",
    year: "2023—2026",
    area: "Website · catalog · filters · CRM",
    location: "Moscow, Russia",
    shortDescription:
      "Diamond jewelry from a family workshop with half a century of history. Corporate website reflecting brand aesthetics: product catalog, convenient filters, and integration with business processes. Live in production.",
    clientNote: "FUZAILOV — family jewelry workshop and full-cycle production",
    heroDescription:
      "Half a century of family jewelry expertise to create unique pieces for you.",
    features: [
      "Corporate site with premium visual presentation and clear section structure",
      "Assortment catalog: jewelry, diamonds, and colored stones",
      "Filters and search scenarios by product attributes",
      "Full Bitrix24 integration for leads, deals, and communications",
      "Responsive layout and consistent UX for desktop and mobile",
    ],
    goals:
      "Build a corporate website that reflects FUZAILOV's advantages and the beauty of its jewelry and stones; catalog all product types separately and build convenient search filters; implement full Bitrix24 integration.",
    leftText1:
      "Artisans create custom diamond pieces with animal and bird cuts. These are unique jewelry pieces on the Russian market.",
    rightText1:
      "We were tasked with building a corporate website that reflects the advantages and beauty of FUZAILOV jewelry and stones. Separately catalog all product types and develop convenient search filters. Also implement full Bitrix24 integration.",
    showcaseLabel1: "Catalog and collection presentation",
    showcasePair: {
      label:
        "Stone cutting and supply. The company offers a wide range of colored gemstones and jewelry.",
    },
    showcaseLabel2: "Quality standards and certification",
    showcaseLabel3: "Context: tradition and modern technology",
    leftText2:
      "All My Diamonds pieces are produced to international and Russian quality standards, assayed and hallmarked by the State Assay Office of the Russian Federation, accompanied by certificates from Russian or international gemological laboratories (for diamonds from 0.30 carat), and a warranty certificate.",
    rightText2:
      "In modern times, jewelry remains a symbol of status and wealth. Pieces are made from gold, silver, platinum, and gemstones. New manufacturing technologies emerged, such as computer-aided design and 3D printing.\n\nIn the modern era, jewelry became accessible beyond kings and aristocrats. Pieces were made from glass, plastic, and metals. New styles and directions appeared in jewelry art, such as Art Deco and Art Nouveau.",
    techStack: ["1C-Bitrix", "Bitrix24", "Responsive layout", "CRM integrations"],
  },

  "znak": {
    title: "ZNAK: Corporate Website and Awards Product Catalog",
    tag: "Website · catalog",
    industry: "MEDAL, AWARD, AND SOUVENIR MANUFACTURING",
    type: "CORPORATE WEBSITE, CATALOG, UX/UI",
    year: "2023—2026",
    area: "Website · catalog · filters · product presentation",
    location: "Moscow, Russia",
    shortDescription:
      "ZNAK company — one of Russia's leaders in medals, awards, orders, and souvenir products. Site with a presentation home page and convenient catalog; memorable styling for the segment. Live in production.",
    clientNote: "ZNAK — production of medals, awards, orders, and custom pieces",
    heroDescription:
      "ZNAK company is one of Russia's leaders in medals, awards, orders, and other custom products.\n\nZNAK has the broadest range of metalworking techniques, enabling top-level pieces and implementation of virtually any concept.",
    features: [
      "Presentation home page and clear section structure",
      "Catalog with filters by product type, material, and selection scenario",
      "Large product images and exhibition-style presentation of finished work",
      "Market and competitor research as the basis for information architecture",
      "Memorable styling, atypical for the industry",
    ],
    goals:
      "Make the site convenient and clear for daily use, boost sales, and serve as a showcase of finished products — with emphasis on production advantages and visual quality.",
    leftText1:
      "The client asked for a site that is easy to use, visually pleasing, and clear. The site should sell and also serve as an exhibition space for finished products. The case header includes a video demo of the interface and product presentation.",
    rightText1:
      "We researched the market and nearest competitors and assessed product strengths. We developed a site structure with a presentation home page and a convenient filtered catalog. We designed styling unusual for this field — easy to remember and distinctive among competitors.",
    showcaseLabel1: "Presentation home and section logic",
    showcaseLabel2: "Catalog: filters and large images",
    showcasePair: {
      label: "Theme comparison and full-screen section presentation",
    },
    leftText2:
      "We highlighted and presented the company's competitive advantages. The catalog looks attractive; images are large and polished. Filters are clear and site management is intuitive overall.",
    rightText2:
      "The project turned out unusual, engaging, and fully fulfills its commercial role. The client is satisfied with the result, as is the project team.",
  },

  "polaris": {
    title: "POLARIS: Home Appliances Online Store",
    tag: "E-commerce · catalog",
    industry: "HOME APPLIANCES, MANUFACTURING, OMNI-CHANNEL",
    type: "ONLINE STORE, UX/UI, INTEGRATIONS, 1C-BITRIX",
    year: "2018—2026",
    area: "Store · catalog · CRM · accounting",
    location: "Russia",
    shortDescription:
      "POLARIS — Swiss brand and manufacturer of innovative home appliances: online store with a large assortment integrated with corporate systems, accounting, and CRM. Live in production.",
    clientNote: "POLARIS — home appliances brand; “People's Brand #1 in Russia” and “Product of the Year” awards",
    heroDescription:
      "Polaris is a Swiss brand. Manufacturer of innovative products. The brand is a winner of the consumer trust award “People's Brand #1 in Russia” and “Product of the Year.”\n\nPOLARIS has established itself on the Russian market as a reliable manufacturer focused first on consumer comfort and coziness, with no equals in many categories. Each year the company develops and patents many innovative solutions that expand home appliance functionality.",
    features: [
      "Online store with a large manufacturer catalog of home appliances",
      "Link to corporate site and unified brand context",
      "Integrations with internal accounting and CRM systems",
      "Category structure and key page scenarios for assortment scale",
      "Responsive layout for different device types and screen resolutions",
    ],
    goals:
      "Build a site for online sales of a broad home appliance line; integrate the store with the corporate site, accounting, and CRM — with predictable order and service operation.",
    leftText1:
      "The project goal was to build a site for selling a large volume of manufacturer home appliances online.",
    rightText1:
      "Integrate the store with the corporate site, internal accounting, and CRM.",
    showcaseLabel1: "Home and catalog navigation",
    showcasePair: {
      label:
        "We analyzed the product range, structured and categorized it. We listed pages required for operation. We developed a prototype that guided further design work.",
    },
    showcaseLabel2: "Categories and catalog completeness",
    showcaseLabel3: "Product card and mobile version",
    leftText2:
      "A team of specialists worked on design to ensure strong visual quality and store interface usability. The result is a clear, attractive design that stays relevant.",
    rightText2:
      "The client-approved design was carefully implemented by our specialists for correct operation on all device types and screen resolutions.\n\nThe admin area is built on 1C-Bitrix with substantial code customization. All integrations are in place. The site effectively fulfills its role.",
    techStack: ["1C-Bitrix", "CRM and accounting integrations", "Responsive layout"],
  },

  "e-consult": {
    title: "E-Consult: Law Firm Corporate Website",
    tag: "Website · UX/UI",
    industry: "LEGAL SERVICES, CONSULTING, B2B",
    type: "CORPORATE WEBSITE, UX/UI, RESPONSIVE, INTEGRATIONS",
    year: "2024—2026",
    area: "Website · content · forms · CMS",
    location: "Moscow, Russia",
    shortDescription:
      "Modern E-Consult corporate website: clear service presentation, concise visual style, and convenience on all devices. A working client communication tool that strengthens brand trust. Live in production.",
    clientNote: "E-Com Consult — crisis management and business case support",
    heroDescription:
      "E-Consult approached us to create a modern corporate website that would become a key client communication tool and reflect brand values.\n\nThe focus was on clear service presentation, a concise visual style, and usability on all devices. The task was not just a beautiful showcase but a working tool that simplifies client contact and builds trust.",
    features: [
      "Structure and scenarios around client decisions: services and benefits from the first sections",
      "Minimalist visual concept: typography, restrained palette, business brand tone",
      "UX refinement: from buttons to block behavior on different screens",
      "Design system and aligned mockups for further development",
      "Mobile-first and responsive for phones, tablets, and desktop",
      "Contact forms, CMS for self-service content updates, room to scale",
    ],
    goals:
      "Make the site not only brand-focused but a practical contact channel: clear services, brand trust, and convenient scenarios on any device.",
    leftText1:
      "We started by deeply understanding the company's work and analyzing the target audience. It was important to see how E-Consult clients decide to engage and what information they seek first. This let us structure the site so key benefits and services are visible from the first moments.",
    rightText1:
      "We paid special attention to the visual concept. Design follows minimalism: clean typography, a restrained palette, and emphasis on key blocks. This highlights the brand's business character and makes information easier to absorb. Every interface element was refined for user experience — from button placement to adaptive behavior on different screens.",
    showcaseLabel1: "First screen and brand introduction logic",
    showcasePair: {
      label:
        "After prototype approval we moved to a design system that unified all elements in one visual logic.",
    },
    showcaseLabel2: "Mockups with mobile-first and screen adaptation",
    showcaseLabel3: "Contact form and page closing",
    leftText2:
      "Mockups are adapted for mobile using mobile-first, ensuring correct content display on any screen.\n\nTechnical implementation was done from scratch. We built optimized markup focused on fast page loads, smooth animation and transitions, integrated contact forms and a content management system so the E-Consult team can update materials independently. The codebase is built for scaling — future feature expansion can proceed smoothly.",
    rightText2:
      "The result is a site that combines strict business aesthetics with user convenience. Navigation is intuitive, key services and benefits are presented concisely and clearly, and responsive design ensures a comfortable experience on phones, tablets, and computers.\n\nThe new site became for E-Consult not only a brand asset but a functional tool for client contact, trust, and professional image. Development — CODE1618 web studio.",
  },

  "armada-psk": {
    title: "Armada-PSK: Developer Corporate Website and Client Portal",
    tag: "Website · portal",
    industry: "COUNTRY HOME CONSTRUCTION, FRAME, SIP",
    type: "CORPORATE WEBSITE, UX/UI, CLIENT PORTAL",
    year: "2024—2026",
    area: "Public site · partner and contractor portal",
    location: "Russia",
    shortDescription:
      "Leader in low-rise country construction: project and technology presentation (frame, SIP), representative network. Functional minimalist interface without visual clutter; separate portal for construction participants. Live in production.",
    clientNote: "Armada-PSK — turnkey country homes; hundreds of representatives nationwide.",
    heroDescription:
      "Leader in low-rise country construction in Russia. Hundreds of representatives nationwide.\n\nFrame homes and SIP panel construction. Highly efficient and aesthetic building technologies.",
    features: [
      "Project catalog and construction quality presentation without visual noise",
      "Functional minimalist UI: typography, space, product focus",
      "Client scenarios: from project overview to inquiries and consultations",
      "Client portal for contractor and partner communication during construction",
      "Adaptive presentation: from smartphone to wide screen",
    ],
    goals:
      "Match the level of a major developer: modern public site and a convenient portal for construction participants — focused on trust, clarity, and fast content work.",
    leftText1:
      "We were tasked with building a modern site matching a developer company's level and a client portal for communication with contractors and partners.",
    rightText1:
      "We studied the market and developed project prototypes and styling. Since product and construction quality presentation were central, we deliberately avoided overloading the interface with graphics and interactivity — choosing functional minimalist design.",
    showcaseLabel1: "Project catalog and showcase on desktop",
    showcasePair: {
      label: "Project grid on tablet and catalog presentation on monitor",
    },
    leftText2:
      "Screens show catalog presentation: project grid, cards with price and parameters, restrained typography and an even grid without extra decoration.",
    rightText2:
      "The project turned out stylish and modern and fully fulfills company presentation and client and partner acquisition. A convenient client portal was built for communication with other construction participants.\n\nDevelopment — Big Fish web studio.",
  },

  "specinvestleasing": {
    title: "SIL: Corporate Website and CRM for Specinvestleasing",
    tag: "Website · CRM",
    industry: "LEASING, FINANCE, B2B",
    type: "CORPORATE WEBSITE, CRM, UX/UI, ADMIN PANEL",
    year: "2024—2026",
    area: "Website · admin panel · CRM",
    location: "Moscow, Russia",
    shortDescription:
      "Universal leasing company: public site in a business minimalist style, admin panel for content and reporting, CRM for deal participants. Live in production.",
    clientNote: "Specinvestleasing LLC — years of leasing experience; SMB and corporate clients.",
    heroDescription:
      "Specinvestleasing is a universal company with years of experience in the leasing industry.\n\nThe company serves small and medium businesses as well as corporate clients and offers accessible financial solutions — from passenger vehicles to large multi-tier projects on favorable terms.",
    features: [
      "Corporate website aligned with brand guidelines and business minimalist aesthetic",
      "Dynamic interface elements without overloaded presentation",
      "Admin panel: news, documents, and financial reporting — content on the client side",
      "CRM for data exchange between clients and deal participants",
      "Process systematization and simpler deal closing",
    ],
    goals:
      "Launch a modern brand and sales website for a leasing company and a CRM for transparent data exchange with all deal parties — with unified branding and manageable content.",
    leftText1:
      "We were tasked with building a corporate website for a leasing company and a CRM for data exchange with clients and other deal participants.",
    rightText1:
      "The site follows a minimalist business style based on the client's brand guidelines. Stylish dynamic elements complement the interface and support brand trust without visual noise.",
    showcaseLabel1: "Home structure and key sections",
    showcaseLabel2: "Multi-device presentation and interface demo",
    showcasePair: {
      label: "Content admin panel and CRM for deal participants",
    },
    leftText2:
      "We built a convenient admin panel: the client uploads site data independently — financial reports, news, and other materials. The site is pleasant to use; the public part fully delivers on its goals.",
    rightText2:
      "A CRM was implemented separately for communication among all deal participants. Company workflow became more systematized; deal closing is simpler and more transparent.\n\nDevelopment — CODE1618 web studio.",
    techStack: ["Corporate website", "CRM", "Admin panel", "Responsive layout", "UX/UI"],
  },

  "rns-med": {
    title: "RNS-MED: Clinic Test Website",
    tag: "Website (test)",
    industry: "MEDICINE, CLINIC, HEALTH",
    type: "CORPORATE WEBSITE, UX/UI, INTEGRATIONS",
    year: "2024—2026",
    area: "Test stand · appointments · clinic sections",
    location: "Russia",
    shortDescription:
      "Clinic with a systematic patient approach: modern site in brand colors, emphasis on team and services, external system integrations. Mobile and tablet presentation, clear appointment booking.",
    clientNote: "RNS-MED — clinic with a systematic approach; materials from test stand.",
    heroDescription:
      "RNS-MED clinic with a systematic approach to every patient.\n\nIndividually necessary diagnostics for the right treatment strategy, accounting for the close interconnection of organs and systems in the human body.",
    features: [
      "Modern interface in clinic brand colors",
      "Highlighted physician qualifications and service structure",
      "Integrations with external services for booking and communications",
      "Responsive layout: from smartphone to desktop",
      "Full physician cards and service descriptions without screen clutter",
    ],
    goals:
      "Create a clear, trustworthy digital entry to the clinic: from first touch to appointment booking — with emphasis on systematic care and transparent information.",
    leftText1:
      "The task was to build a modern site in the clinic's brand colors, highlight staff qualifications, and integrate external services.",
    rightText1:
      "All clinic directions are clearly interconnected and aimed at a comprehensive approach to each patient — guiding them from objective examination and an assessment plan with primary care through diagnosis, main treatment, and restorative medicine.",
    showcaseLabel1: "Home page: specialist, booking, and navigation",
    showcasePair: {
      label: "Tablet and smartphone: unified style and section scenarios",
    },
    leftText2:
      "The demo covers interface and scenarios: visitors can easily navigate services and understand the clinic's systematic approach.",
    rightText2:
      "Clients enjoy interacting with the site. Booking is easy. Information about physicians and services is available in full.",
    techStack: ["Corporate website", "Responsive layout", "Integrations", "UX/UI", "Appointment booking"],
  },

  "garant-montazh": {
    title: "Garant Montazh: Corporate Website for an Electrical Contractor",
    tag: "Website · calculator · admin",
    industry: "ELECTRICAL INSTALLATION, SMART HOME, LOW-VOLTAGE SYSTEMS",
    type: "CORPORATE WEBSITE, UX/UI, ESTIMATE CALCULATOR, ADMIN PANEL",
    year: "2025—2026",
    area: "Website · estimate calculator · custom CMS · project portfolio",
    location: "Sochi · Krasnodar Krai · Rostov · Moscow",
    shortDescription:
      "Full-cycle turnkey electrical installation. Corporate site with an interactive hero, estimate calculator, project portfolio, and a custom admin panel for content and pricing. Live in production.",
    clientNote:
      "Garant Montazh — electrical installation, smart home, low-voltage systems; office in Sochi, work across southern Russia and in Moscow.",
    tagline: "We don't create problems — we solve them",
    heroDescription:
      "Garant Montazh — full-cycle electrical installation.\n\nDesign, supply, and installation of electrics for restaurants, offices, and apartments. Power networks, panel equipment, lighting — from design through commissioning.",
    features: [
      "Interactive hero: 3D house with service markers and day/night lighting",
      "Six directions: electrical, acoustics, low-voltage, smart home, CCTV, architectural lighting",
      "Estimate calculator: object type, area, 27 sections and 263 work types",
      "Custom admin panel: site content, portfolio, price list, and calculator parameters",
      "Project portfolio with filters and case cards",
      "Scroll section: the electrical panel fills as the user scrolls",
    ],
    goals:
      "Build a strong digital entry for a full-cycle contractor: show expertise and geography, give a cost orientation via the calculator, capture leads, and give the team a tool to update content without a developer.",
    leftText1:
      "The task was to build a corporate site for an electrical installation company that immediately explains the level of work — and how it differs from “just a crew with tools.” We needed a strong visual presentation, transparent pricing, and a portfolio of commercial projects — hotels, restaurants, and national brands.",
    rightText1:
      "The site is built around service and outcome: an interactive hero with a slogan and 3D house, a six-direction grid, pricing without hidden markups, advantages (proprietary installation method, GOST/PUE/SNiP, deadlines, geography), and a live portfolio — from hotels to FG & Novikov Group restaurants.",
    showcaseLabel1: "Services: six full-cycle directions",
    showcasePair: {
      label:
        "Estimate calculator: quick calc by object type and area · 27 sections, 263 work types",
    },
    showcaseLabel2: "Project portfolio: filters and case cards",
    showcaseLabel3: "Scroll section: panel fills on scroll · geography and metrics",
    leftText2:
      "We also designed and built a custom admin panel. Through it, the Garant Montazh team manages site content on their own: services and copy, portfolio cards, the current price list, and calculator parameters (object types, sections, and work types). No developer ticket for every edit — the site stays up to date with the client’s own effort.\n\nFor visitors, the calculator gives a first cost orientation: object type and area, automatic volumes by cable norms, with manual line adjustments. The final estimate is agreed after a site visit — with no forced extras.",
    rightText2:
      "The portfolio covers commercial projects: Lavicon 4★ Sochi, Lali and Sorrento restaurants (Krasnaya Polyana), Radisson Lazurnaya, Pro. Khinkali in Krasnodar. Geography — Krasnodar Krai, Rostov Region, Moscow. Trust markers on the site: estimate before start, staged payment, SRO clearance, checklist handover, in-house crews, 2-year warranty.\n\nVisual concept, interface, calculator, admin panel, and technical implementation — CODE 1.618 studio. Live in production.",
    resultMetrics: [
      { value: "13", label: "years on the market" },
      { value: "250+", label: "projects delivered" },
      { value: "145,000+", label: "m of cable in 2025" },
      { value: "3", label: "regions of work" },
    ],
    techStack: [
      "Corporate website",
      "Custom admin panel",
      "Estimate calculator",
      "Responsive layout",
      "UX/UI",
      "Dark / light theme",
    ],
  },
};
