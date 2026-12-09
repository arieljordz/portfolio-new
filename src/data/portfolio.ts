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
    "I use AI-assisted development every day (Claude Code, Claude AI and GitHub Copilot) for code analysis, debugging, refactoring, SQL authoring and documentation, and I built a Model Context Protocol (MCP) server and API that exposes fulfillment workflows to AI agents. I'm at home troubleshooting complex application and database issues, third-party integrations and data migrations, within structured development, QA and release workflows.",
    "On my own time I build full-stack side projects with React, Node.js and MongoDB. You'll find several of them below.",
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
  { value: "10", label: "Live deployments" },
  { value: "10+", label: "Years experience" },
];

export const focusAreas = [
  {
    title: "Frontend",
    icon: "layout",
    text: "Angular 19/20 and React 19 UIs in TypeScript with Tailwind CSS and Bootstrap: dashboards, forms, search and validation.",
  },
  {
    title: "Backend & APIs",
    icon: "server",
    text: "ASP.NET Core, Web Forms, SOAP/ASMX and REST APIs on AWS and Azure, with integrations like Salesforce, Acumatica and ShipStation.",
  },
  {
    title: "Data & Reporting",
    icon: "database",
    text: "SQL Server stored procedures, views, triggers and release scripts, plus MongoDB and MySQL, data migration and Stimulsoft/Crystal reports.",
  },
  {
    title: "AI-Augmented Engineering",
    icon: "sparkles",
    text: "Daily Claude Code and GitHub Copilot workflows for analysis, debugging and refactoring, plus an MCP server that exposes fulfillment workflows to AI agents.",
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
    stack: ["C#", ".NET Framework 4.8", "ASP.NET Web Forms", "SQL Server", "Angular 19/20", "React 19", "AWS", "Redis", "Claude Code"],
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
    items: ["React 19", "Angular 19/20", "AngularJS", "Redux", "Vite", "Tailwind CSS", "Bootstrap", "shadcn/ui", "DevExpress", "Ext.NET / ExtJS", "AjaxControlToolkit"],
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

export type ProjectCategory = "Full-Stack" | "Frontend" | ".NET" | "Tools";

export type Project = {
  name: string;
  year: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  status?: string;
};

export const projects: Project[] = [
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
      "Shopping cart, wishlist and checkout with COD and GCash/Maya via PayMongo",
      "Admin management for products, orders, inventory, vouchers and customer reviews",
      "Manual shipping fee configuration and admin-managed order fulfillment",
      "Installable PWA with offline page, light/dark themes and responsive storefront & admin",
      ],
    technologies: ["React", "React Query", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Zod", "PayMongo", "Nodemailer", "PWA", "Vitest", "Supertest", "GitHub Actions"],
    githubUrl: "https://github.com/arieljordz/e-commerce-app",
    // liveUrl: "https://e-commerce-app-gules-alpha.vercel.app/",
    liveUrl: "https://e-commerce-app-ok55.onrender.com/",
  },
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
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Bootstrap", "Sass", "Chart.js", "ExcelJS", "jsPDF", "Cloudinary", "Google Sign-In", "Playwright", "PWA"],
    githubUrl: "https://github.com/arieljordz/inventory-system",
    // liveUrl: "https://inventory-system-brown.vercel.app/",
    liveUrl: "https://inventory-system-app-wip1.onrender.com/",
  },
  {
    name: "Gym Membership System",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A gym membership platform with member self-service, front-desk operations and live QR-based entry, installable as an offline-capable app.",
    highlights: [
      "Plans, promotions, renewals and membership freezes with proof-of-payment approval",
      "Live QR passes or check-in by name, with real-time occupancy and attendance insights",
      "Front-desk sales with receipts, email verification and scheduled expiry notifications",
      "Dashboard analytics plus PDF & Excel reports; hardened auth, tests and CI",
    ],
    technologies: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Chart.js", "Bootstrap", "Cloudinary", "PDFKit", "ExcelJS", "node-cron", "PWA", "GitHub Actions"],
    githubUrl: "https://github.com/arieljordz/gym-membership-system",
    // liveUrl: "https://gym-membership-system-delta.vercel.app/",
    liveUrl: "https://gym-membership-system-app.onrender.com/",
  },
  {
    name: "Visitor Management Pro",
    year: "2025 — 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A rebuilt, TypeScript-first visitor and appointment system for multi-site front desks, with a hardened API and a responsive dashboard.",
    highlights: [
      "Appointment booking with host approval, QR codes and email confirmations",
      "Front desk check-in/out, walk-ins, on-site list and printable badges",
      "Multi-site with per-site time zones, role-based invites and password reset",
      "Dashboard, visit history and CSV reports; API tested with Vitest and Supertest",
    ],
    technologies: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS", "shadcn/ui", "React Query", "Zod", "Resend", "Vitest", "Supertest"],
    githubUrl: "https://github.com/arieljordz/visitor-management-pro",
    // liveUrl: "https://visitor-management-pro.vercel.app/",
    liveUrl: "https://visitor-management-pro-app.onrender.com/",
  },
  {
    name: "YouTube Queue App",
    year: "2025 — 2026",
    category: "Full-Stack",
    // featured: true,
    description:
      "A shared video queue for parties and groups — guests join a room by QR code and add songs while one screen plays them in order.",
    highlights: [
      "Rooms with drag-and-drop queue, favorites and remote control from any phone",
      "YouTube playlist imports into a fast, searchable library cached in IndexedDB",
      "Installable PWA with embedded player, lock-screen controls and playback resume",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Bootstrap", "YouTube API", "IndexedDB", "PWA"],
    githubUrl: "https://github.com/arieljordz/yt-queue-app",
    // liveUrl: "https://youtube-queueing-app.vercel.app/",
    liveUrl: "https://yt-queue-app-zrvc.onrender.com/",
  },
  {
    name: "Online Betting Platform",
    year: "2025 — 2026",
    category: "Full-Stack",
    description:
      "A real-time betting platform with match management, live odds and wallet balances.",
    highlights: [
      "Live odds and match updates over WebSockets",
      "Deposits, withdrawals and transaction history",
      "Google OAuth login, notifications and receipt uploads",
      "Mobile-first redesign of player and admin screens; installable as a PWA",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Cloudinary", "Bootstrap", "PWA"],
    githubUrl: "https://github.com/arieljordz/kukuys-x-bet-app",
    // liveUrl: "https://kukuysxbet.vercel.app/",
    liveUrl: "https://kukuys-x-bet-app.onrender.com/",
  },
  {
    name: "Visitor Management System",
    year: "2025",
    category: "Full-Stack",
    description:
      "The original visitor check-in system with image uploads, real-time updates and an admin dashboard.",
    highlights: [],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com/arieljordz/visitor-management-system",
    // liveUrl: "https://visitor-management-system-six.vercel.app/",
    liveUrl: "https://visitor-management-system-jws5.onrender.com/",
  },
  {
    name: "E-Learning Exercises",
    year: "2025",
    category: "Full-Stack",
    description:
      "An online exercise platform where teachers manage students, subjects and question banks with video references, and students answer exercises and track their progress.",
    highlights: [],
    technologies: ["React", "Node.js", "MongoDB", "Bootstrap", "Google Sign-In"],
    liveUrl: "https://e-learning-dun-phi.vercel.app/",
  },
  {
    name: "Race Game",
    year: "2025 — 2026",
    category: "Frontend",
    description:
      "An arcade-style stickman racing game with a fair, pre-planned race engine, elimination mode, winner celebrations and synthesized sound — installable as a PWA.",
    highlights: [],
    technologies: ["React", "Vite", "Web Audio API", "Local Storage", "Vitest", "PWA"],
    githubUrl: "https://github.com/arieljordz/kukuys-racing-app",
    // liveUrl: "https://kukuys-race.vercel.app/",
    liveUrl: "https://kukuys-racing-app.onrender.com/",
  },
  {
    name: "YouTube Shorts Viewer",
    year: "2025",
    category: "Frontend",
    description: "A lightweight React client for browsing and playing YouTube Shorts.",
    highlights: [],
    technologies: ["React", "Bootstrap", "YouTube API"],
    githubUrl: "https://github.com/arieljordz/yt-shorts-app",
    // liveUrl: "https://youtube-shorts-app-iota.vercel.app/",
    liveUrl: "https://yt-shorts-app.onrender.com/",
  },
  // {
  //   name: ".NET Web API Suite",
  //   year: "2024 — 2025",
  //   category: ".NET",
  //   description:
  //     "A set of .NET 8 APIs exploring JWT auth, ASP.NET Identity, CQRS with MediatR and a MongoDB driver backend — with xUnit tests.",
  //   highlights: [],
  //   technologies: [".NET 8", "C#", "EF Core", "SQL Server", "MediatR", "xUnit"],
  // },
  // {
  //   name: "Point of Sale System",
  //   year: "2024",
  //   category: ".NET",
  //   description:
  //     "A POS app with a React frontend, an ASP.NET Core API and printable receipts.",
  //   highlights: [],
  //   technologies: ["React", "ASP.NET Core", "SQL Server", "Swagger"],
  // },
  // {
  //   name: "Password Manager Extension",
  //   year: "2025",
  //   category: "Tools",
  //   description:
  //     "A Chrome extension for generating, storing and autofilling credentials, with a companion desktop app in C#.",
  //   highlights: [],
  //   technologies: ["JavaScript", "Chrome Extension", "C#", "WinForms"],
  //   githubUrl: "https://github.com/arieljordz/PasswordManagerExtension",
  // },
  // {
  //   name: "JET Encryptool",
  //   year: "2024",
  //   category: "Tools",
  //   description:
  //     "A Windows desktop utility for encrypting and decrypting text and connection strings, shipped with an installer.",
  //   highlights: [],
  //   technologies: ["C#", "WinForms", ".NET Framework", "Cryptography"],
  // },
];
