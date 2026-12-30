/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, projects, skills or experience —
 * the components only render what is defined here.
 */

export const profile = {
  name: "Ariel P. Sueño",
  shortName: "Ariel",
  initials: "APS",
  role: "Senior Full Stack .NET Developer",
  specialty: "AI-Augmented Software Engineering",
  tagline:
    "I build and maintain enterprise business applications in C#, ASP.NET and SQL Server, with Angular and React front ends and AWS/Azure services behind them.",
  about: [
    "I'm a Senior Full Stack .NET Developer from South Cotabato, Philippines, with 10+ years of experience building and maintaining enterprise applications in C#, ASP.NET, ASP.NET Core, SQL Server, REST/SOAP APIs, Angular, React, AWS and Azure. Today I deliver features across Midnight, a multi-tenant commercial print production platform covering estimating, order management, inventory, CRM, purchasing, invoicing and reporting.",
    "I use AI-assisted development every day (Claude Code, Claude AI and GitHub Copilot) for code analysis, debugging, refactoring, SQL authoring and documentation. At work I built a Model Context Protocol (MCP) server and API that exposes fulfillment workflows to AI agents, and on my own I built one that lets Claude answer stock and sales questions from my inventory system. I'm at home troubleshooting complex application and database issues, query performance, third-party integrations and data migrations, within structured development, QA and release workflows.",
    "On my own time I build full-stack side projects: React, TypeScript, Node.js and MongoDB apps with real-time multiplayer and installable PWAs, React Native mobile games, an OAuth 2.0 / OpenID Connect identity provider on ASP.NET Core 10, and MCP servers for AI agents. You'll find them below.",
    "Outside of code: basketball, the outdoors and video games.",
  ],
  location: "Norala, South Cotabato, Philippines",
  email: "arieljordz@gmail.com",
  phone: "+63 915 957 6151",
  phoneHref: "tel:+639159576151",
  available: true,
};

export const socials = [
  { label: "GitHub", href: "https://github.com/arieljordz", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arieljordz", icon: "linkedin" },
  { label: "Facebook", href: "https://facebook.com/arieljordz", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com/arieljordz", icon: "instagram" },
  { label: "YouTube", href: "https://youtube.com/@arieljordz", icon: "youtube" },
] as const;

export const stats = [
  { value: "15+", label: "Projects built" },
  { value: "500+", label: "Commits since 2025" },
  { value: "9", label: "Live deployments" },
  { value: "10+", label: "Years experience" },
];

export const focusAreas = [
  {
    title: "Frontend",
    icon: "layout",
    text: "Angular 19/20 and React 19 UIs in TypeScript with Redux, Vite, Tailwind CSS and Bootstrap: dashboards, forms, search and validation.",
  },
  {
    title: "Backend & APIs",
    icon: "server",
    text: "ASP.NET Core, Web Forms, SOAP/ASMX and REST APIs on AWS and Azure, with integrations like Salesforce, Acumatica and ShipStation.",
  },
  {
    title: "Data & Reporting",
    icon: "database",
    text: "SQL Server stored procedures, functions, views, triggers, query optimization and release scripts, plus MongoDB and MySQL, data migration and Stimulsoft/Crystal reports.",
  },
  {
    title: "AI-Augmented Engineering",
    icon: "sparkles",
    text: "Daily Claude Code and GitHub Copilot workflows for analysis, debugging and refactoring, plus MCP servers that expose fulfillment and inventory data to AI agents.",
  },
];

/** Professional experience — taken from CV (2026). Most recent first. */
export const experience = [
  {
    period: "Jan 2025 — Present",
    role: "Senior .NET Developer",
    org: "Intelegencia",
    summary:
      "Develop and maintain Midnight, a multi-tenant commercial print production management platform covering estimating, order entry, production scheduling, CRM, purchasing, warehouse, invoicing, payments, reporting and a customer StoreFront.",
    points: [
      "Deliver full-stack features and fixes across inventory transactions, order versions, estimating, Digital Job Board, CRM, authentication, reporting and StoreFront workflows.",
      "Built and maintain a Model Context Protocol (MCP) server and API that exposes fulfillment workflows to AI agents and LLM-based tools.",
      "Apply AI-assisted development with Claude Code and GitHub Copilot for codebase analysis, debugging, refactoring, SQL authoring and documentation, speeding up delivery while keeping code review and QA standards.",
      "Develop and enhance SOAP/ASMX and REST APIs for order-version retrieval and validation, inventory transaction processing, order filtering and ShipStation integration.",
      "Design and package SQL Server database changes, including stored procedures, functions, views, triggers, schema updates and per-ticket release scripts.",
      "Build Midnight Inventory front-end features in Angular 19/20, TypeScript and Tailwind CSS, including order-version selection, inventory movement forms, search, quantity handling and input validation.",
      "Maintain supporting services, including ShopFloor data collection and a Windows-based PageDNA import service.",
      "Work with AWS S3, Secrets Manager, SES, STS and CloudWatch, and support integrations with Salesforce, Acumatica, OneSource Tax, ReachPay and ShipStation.",
      "Resolve application, API, database and integration issues; improve error handling, logging, validation, startup behavior and data-processing reliability.",
      "Follow ticket-based development and release processes using Git, Bitbucket pull requests, QA, release-candidate branches and deployment scripts.",
    ],
    stack: ["C#", ".NET Framework 4.8", "ASP.NET Web Forms", "SOAP/ASMX", "REST APIs", "SQL Server", "T-SQL", "Angular 19/20", "TypeScript", "React 19", "Redux", "Tailwind CSS", "AWS", "Redis", "Quartz.NET", "Docker", "Git", "Bitbucket", "Claude Code", "GitHub Copilot"],
  },
  {
    period: "Jul 2024 — Oct 2024",
    role: "Backend .NET Developer",
    org: "Deployed Philippines Inc.",
    summary: "Enhanced and maintained The Adviser Platform, including its back-end system APIs.",
    points: [
      "Maintained Azure Functions, Azure Storage and Azure App Configuration resources, and monitored application logs in the Azure Portal.",
      "Performed data migration on Microsoft Azure.",
      "Investigated and resolved production issues through system analysis and log review.",
    ],
    stack: ["C#", ".NET Core", "REST APIs", "Azure Functions", "Azure Storage", "Azure App Configuration"],
  },
  {
    period: "Sep 2022 — Jul 2024",
    role: "Software Engineer",
    org: "Concentrix",
    summary: "Enhanced and maintained the Journal Entry Tool, an internal application supporting business operations.",
    points: [
      "Designed database structures and tables to support new application requirements.",
      "Investigated, troubleshot and resolved application issues.",
      "Prepared project plans, managed project activities and monitored implementation progress.",
      "Provided front-line technical support to end users.",
    ],
    stack: ["C#", "ASP.NET MVC", "SQL Server", "JavaScript", "ExtJS"],
  },
  {
    period: "Apr 2017 — Sep 2022",
    role: "Full Stack Software Developer",
    org: "Geodata Solutions Inc.",
    summary: "Developed and implemented an online Building Permit Administration System from requirements through deployment.",
    points: [
      "Designed and maintained SQL Server database structures and performed data migration.",
      "Interviewed stakeholders and end users to gather and document business and system requirements.",
      "Conducted user acceptance testing and supported project implementation.",
      "Prepared project plans, managed project activities and monitored performance.",
      "Trained end users on system functionality and provided front-line technical support.",
    ],
    stack: ["C#", "ASP.NET MVC", "SQL Server", "JavaScript"],
  },
  {
    period: "Jun 2015 — Mar 2017",
    role: "College IT Instructor",
    org: "Korbel Foundation College, Inc.",
    summary: "Taught programming and IT fundamentals, and supported the school's enrollment system.",
    points: [
      "Taught introductory programming in VB.NET and Java, IT fundamentals and Microsoft Office applications.",
      "Maintained and supported the school's enrollment system.",
    ],
    stack: ["VB.NET", "Java"],
  },
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Holy Child College of Information Technology, Inc.",
  location: "Surallah, South Cotabato",
  period: "2011 — 2015",
};

export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    items: ["C#", "VB.NET", "T-SQL", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    icon: "layout",
    items: ["React 19", "React Native", "Expo", "Angular 19/20", "AngularJS", "Redux", "Vite", "Tailwind CSS", "Bootstrap", "shadcn/ui", "DevExpress", "Ext.NET / ExtJS", "AjaxControlToolkit"],
  },
  {
    title: "Backend & .NET",
    icon: "server",
    items: [".NET Framework 4.8", ".NET Core", "ASP.NET Core", "ASP.NET MVC", "ASP.NET Web Forms", "Entity Framework", "ASMX / SOAP", "REST APIs", "Windows Services", "Quartz.NET", "Node.js", "Express", "Socket.io"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["SQL Server", "MySQL", "MongoDB", "Redis", "Mongoose", "Dapper", "Stored procedures, views & triggers", "Database design", "Data migration"],
  },
  {
    title: "Cloud & Integrations",
    icon: "cloud",
    items: ["AWS S3", "AWS Secrets Manager", "AWS SES", "AWS STS", "CloudWatch", "Azure Functions", "Azure Storage", "Azure App Configuration", "Salesforce", "Acumatica", "OneSource Tax", "ReachPay", "ShipStation"],
  },
  {
    title: "AI-Assisted Development",
    icon: "sparkles",
    items: ["Claude Code", "Claude AI", "GitHub Copilot", "MCP server development", "Prompt engineering", "AI-assisted code review", "Debugging & refactoring", "SQL generation", "Technical documentation"],
  },
  {
    title: "Security & Auth",
    icon: "shield",
    items: ["JWT", "Google OAuth", "ASP.NET Identity", "bcrypt / argon2", "Helmet", "Rate limiting"],
  },
];

export const tools = [
  "Visual Studio",
  "VS Code",
  "Git & GitHub",
  "Bitbucket & Pipelines",
  "Jira",
  "Docker",
  "MSBuild",
  "npm / Gulp",
  "Postman",
  "Swagger",
  "Playwright",
  "Vitest",
  "xUnit / Moq",
  "Serilog / log4net",
  "Stimulsoft Reports",
  "Crystal Reports",
  "RDLC",
  "Vercel",
  "Render",
  "MongoDB Atlas",
  "Cloudinary",
  "React Query",
  "Zod",
  "Chart.js / Recharts",
  "ExcelJS / jsPDF",
];

export type ProjectCategory = "Full-Stack" | "Mobile" | "Frontend" | ".NET" | "Tools";

export type Project = {
  name: string;
  year: string;
  category: ProjectCategory;
  description: string;
  highlights?: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  status?: string;
};

export const projects: Project[] = [
  {
    name: "Inventory & Sales System",
    year: "2025 — 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "An inventory, sales and profit platform for an online seller on Shopee, Lazada and TikTok Shop — my largest project, actively developed since 2025.",
    highlights: [
      "Imports marketplace orders, sales and returns, plus walk-in sales and freebies",
      "Stock movements, price adjustments, commission rates and cost & profit reports with Excel/PDF export",
      "Admin backups with restore, live progress and ZIP download, plus data cleanup tools",
      "Optimized MongoDB aggregations and indexes; audit logs, role-based access and feature flags",
      "Redesigned UI with global search, product image uploads and an installable app",
      "Read-only API-key access for its own MCP server, so Claude can answer stock and sales questions",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Bootstrap", "Sass", "Chart.js", "ExcelJS", "jsPDF", "Cloudinary", "Google Sign-In", "Playwright", "PWA", "MCP"],
    githubUrl: "https://github.com/arieljordz/inventory-system",
    // liveUrl: "https://inventory-system-brown.vercel.app/",
    liveUrl: "https://inventory-system-app-wip1.onrender.com/",
  },
  {
    name: "Inventory MCP Server",
    year: "2026",
    category: "Tools",
    featured: true,
    description:
      "A read-only Model Context Protocol server for my Inventory & Sales System, so Claude can answer questions like \"what needs reordering?\" or \"how did Shopee do this month?\".",
    highlights: [
      "Seven tools: inventory search, low stock, bundle build capacity, stock movements, orders and sales & profit summaries",
      "Talks to the backend over HTTP with a read-only API key tied to a dedicated service account",
      "Runs locally over stdio or hosted over Streamable HTTP, with OAuth sign-in for claude.ai and the Claude apps",
      "Typed tool schemas with Zod and tests with Vitest",
    ],
    technologies: ["TypeScript", "MCP SDK", "Node.js", "Express", "Zod", "OAuth", "Vitest"],
  },
  {
    name: "E-Commerce Store",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    status: "Staging",
    description:
      "A single-store e-commerce platform for managing online shopping, product inventory, customer orders and payments, with an admin dashboard for managing store operations.",
    highlights: [
      "Product catalog with size, color and custom variants, SKU-level inventory tracking",
      "Shopping cart, wishlist and one-page checkout with COD and GCash/Maya via PayMongo",
      "Admin management for products, orders, inventory, vouchers and customer reviews",
      "Manual shipping fees and admin-managed fulfillment; checkout, payment and admin flows tested with Playwright",
      "Redesigned, accessible storefront with light/dark themes; installable PWA with test accounts to try it",
    ],
    technologies: ["React", "React Query", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Zod", "PayMongo", "Nodemailer", "PWA", "Vitest", "Supertest", "Playwright", "GitHub Actions"],
    githubUrl: "https://github.com/arieljordz/e-commerce-app",
    // liveUrl: "https://e-commerce-app-gules-alpha.vercel.app/",
    // liveUrl: "https://e-commerce-app-ok55.onrender.com/",
    liveUrl: "https://e-commerce-app-cczf.onrender.com/",
  },
  {
    name: "Speed Racer",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A 3D arcade lane racer with online multiplayer — dodge traffic across four lanes while the road keeps getting faster.",
    highlights: [
      "Cel-shaded 3D cars, tracks and crash effects built in code with Three.js, with an automatic 2D fallback",
      "Synthesized chiptune audio and an installable PWA that plays offline",
      "Real-time 4-player multiplayer with matchmaking, accept prompts and racer bumps over Socket.io",
      "Accounts and a global leaderboard whose server rejects impossible runs",
      "Tested with Vitest, Supertest and Playwright on desktop, tablet and phones",
    ],
    technologies: ["React", "Three.js", "Vite", "Tailwind CSS", "Socket.io", "Node.js", "Express", "MongoDB", "JWT", "Zod", "Web Audio API", "PWA", "Vitest", "Playwright"],
    githubUrl: "https://github.com/arieljordz/speed-racer-app",
    liveUrl: "https://speed-racer-app.onrender.com",
  },
  {
    name: "Air Striker",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A 3D dogfight for up to 8 players that runs in the browser on computers and phones, with bots filling the empty places.",
    highlights: [
      "Four places to fight over, solo or in 4 v 4 teams, plus practice rounds against bots with three skill levels",
      "Private rooms with invite links, matchmaking, and a bot that holds your seat while you reconnect",
      "Server-authoritative netcode over binary WebSockets with client prediction and lag compensation",
      "Server-recorded high scores, automatic graphics quality, and mouse, keyboard and touch controls",
    ],
    technologies: ["TypeScript", "Three.js", "Vite", "Node.js", "WebSockets", "PostgreSQL", "Vitest", "Playwright"],
    githubUrl: "https://github.com/arieljordz/air-striker-app",
    liveUrl: "https://air-striker-app.onrender.com/",
  },
  {
    name: "Gym Membership System",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A gym membership platform with member self-service, front-desk operations and live QR-based entry, installable as an offline-capable app.",
    highlights: [
      "Plans, promotions, renewals and membership freezes with guided payment and proof-of-payment approval",
      "Live QR passes or check-in by name, with real-time occupancy and attendance insights",
      "Front-desk sales with receipts, email verification and scheduled expiry notifications",
      "Dashboard analytics plus PDF & Excel reports; hardened auth, with Playwright tests in CI",
      "Redesigned UI with light/dark themes, phone navigation and test accounts to try it",
    ],
    technologies: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Chart.js", "Bootstrap", "Cloudinary", "PDFKit", "ExcelJS", "node-cron", "PWA", "Playwright", "GitHub Actions"],
    githubUrl: "https://github.com/arieljordz/gym-membership-system",
    // liveUrl: "https://gym-membership-system-delta.vercel.app/",
    // liveUrl: "https://gym-membership-system-app.onrender.com/",
    liveUrl: "https://gym-membership-system-oec2.onrender.com/",
  },
  {
    name: "Visitor Management Pro",
    year: "2025 — 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A rebuilt, TypeScript-first visitor and appointment system for multi-site front desks, with a hardened API and a responsive dashboard — installable as a PWA.",
    highlights: [
      "Appointment booking with host approval, QR codes and email confirmations",
      "Front desk check-in/out, walk-ins, on-site list and printable badges, with safeguards against double check-ins",
      "Multi-site with per-site time zones, role-based invites and password reset",
      "Dashboard, visit history and CSV reports; OpenAPI docs checked against the real routes in tests",
      "Redesigned UI with per-role phone navigation and test accounts to try it",
    ],
    technologies: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS", "shadcn/ui", "React Query", "Zod", "OpenAPI", "Resend", "PWA", "Vitest", "Supertest", "Playwright"],
    githubUrl: "https://github.com/arieljordz/visitor-management-pro",
    // liveUrl: "https://visitor-management-pro.vercel.app/",
    // liveUrl: "https://visitor-management-pro-app.onrender.com/",
    liveUrl: "https://visitor-management-pro.onrender.com/",
  },
  {
    name: "ReusableAuth – Identity Provider",
    year: "2026",
    category: ".NET",
    description:
      "A central OAuth 2.0 / OpenID Connect identity provider on ASP.NET Core 10 that any React, Angular, .NET or Node.js app can plug into instead of rebuilding login each time.",
    highlights: [
      "OpenIddict with Authorization Code + PKCE, refresh token rotation with reuse detection, client credentials and introspection",
      "Roles, permission-based authorization and a client application management API",
      "Audit logging, signing key rotation, rate limiting and security headers",
      "Docker deployment plus React, Angular, ASP.NET Core and Node.js integration samples",
    ],
    technologies: ["ASP.NET Core 10", "C#", "OpenIddict", "ASP.NET Identity", "EF Core", "SQL Server", "CQRS", "FluentValidation", "Serilog", "Docker", "xUnit"],
    githubUrl: "https://github.com/arieljordz/reusable-auth-api",
  },
  {
    name: "E-Learning Platform",
    year: "2025 — 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A rebuilt e-learning platform where teachers publish lessons and timed quizzes to their classes, and students read, take quizzes and track their results — installable as a PWA.",
    highlights: [
      "Rich-text lessons with images and YouTube videos, drafts and publishing to chosen classes",
      "Auto-graded quizzes plus teacher-graded essays, with question banks, shuffling and extra attempts",
      "Server-timed attempts with autosave and resume after refresh; certificates, badges and leaderboards",
      "Admin, teacher and student roles with analytics, notifications and audit logs; tested with Vitest, Supertest and Playwright",
    ],
    technologies: ["React", "Redux Toolkit", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT", "Zod", "Tiptap", "Swagger", "PWA", "Vitest", "Supertest", "Playwright"],
    githubUrl: "https://github.com/arieljordz/e-learning-app",
    // liveUrl: "https://e-learning-dun-phi.vercel.app/",
    // liveUrl: "https://e-learning-app-4rc8.onrender.com/",
    liveUrl: "https://e-learning-app-8f7n.onrender.com/",
  },
  {
    name: "Play Queue Up",
    year: "2025 — 2026",
    category: "Full-Stack",
    description:
      "A shared YouTube queue for parties and groups, rebuilt in TypeScript — people join a room by QR code, add videos from their phones and play them on one screen.",
    highlights: [
      "PIN-protected rooms with a live queue the server keeps in sync on every device",
      "Drag-and-drop ordering with undo, plus an optional mode that alternates turns between devices",
      "YouTube search, playlist imports, and a library per room with typo-tolerant search and a recommended order",
      "Admin page for rooms, library, YouTube usage and backup & restore; installable PWA with light/dark themes",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "React Query", "Node.js", "Express", "Socket.io", "MongoDB", "Zod", "YouTube API", "PWA", "Vitest", "Playwright"],
    // githubUrl: "https://github.com/arieljordz/yt-queue-app",
    githubUrl: "https://github.com/arieljordz/play-queue-up-app",
    // liveUrl: "https://youtube-queueing-app.vercel.app/",
    // liveUrl: "https://yt-queue-app-zrvc.onrender.com/",
    liveUrl: "https://play-queue-up.onrender.com/",
  },
  {
    name: "BrainQuest Kids",
    year: "2026",
    category: "Mobile",
    featured: true,
    status: "In development",
    description:
      "An educational adventure RPG for children aged 6–12, where kids complete lessons and quests to relight the Knowledge Crystals of the Realm of Lumina.",
    highlights: [
      "Five illustrated worlds covering math, English, science, geography & history and life skills, with paths for grades 1–6",
      "Multiple-choice, drag-and-drop, matching and typing activities with XP, coins, badges and a character shop",
      "Plays offline with progress saved on the phone; no accounts, only anonymous results are sent",
      "Owner dashboard to edit questions, worlds, quests and badges and publish them to phones without an app update",
    ],
    technologies: ["React Native", "Expo", "Expo Router", "Zustand", "SQLite", "Reanimated", "Node.js", "Express", "MongoDB", "Zod", "Jest", "Supertest", "Playwright"],
    githubUrl: "https://github.com/arieljordz/brain-quest-kids-app",
  },
  {
    name: "Kingdom Guardians",
    year: "2026",
    category: "Mobile",
    featured: true,
    status: "In development",
    description:
      "A fantasy tower defense game for Android and iOS, fully offline — build towers, lead a hero and hold the road against goblins, trolls and dragons.",
    highlights: [
      "20 campaign levels across four worlds, plus an endless mode with generated waves and saved records",
      "Four upgradeable tower types with targeting modes, and a hero with abilities that can cancel boss attacks",
      "Pure TypeScript simulation engine with a fixed timestep, drawn with React Native Skia",
      "Progress saved in SQLite with migrations; level balance checked by bots and menus and battles by Playwright tests",
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Skia", "Reanimated", "Zustand", "SQLite", "Zod", "Jest", "Playwright"],
    githubUrl: "https://github.com/arieljordz/kingdom-guardians-mobile-app",
  },
  {
    name: "Race Game",
    year: "2025 — 2026",
    category: "Frontend",
    description:
      "An arcade-style stickman racing game with a fair, pre-planned race engine, elimination mode, winner celebrations and synthesized sound — installable as a PWA.",
    technologies: ["React", "Vite", "Web Audio API", "Local Storage", "Vitest", "Playwright", "PWA"],
    githubUrl: "https://github.com/arieljordz/kukuys-racing-app",
    // liveUrl: "https://kukuys-race.vercel.app/",
    liveUrl: "https://kukuys-racing-app.onrender.com/",
  },
];
