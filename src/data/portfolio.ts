/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, projects, skills or experience —
 * the components only render what is defined here.
 */

export const profile = {
  name: "Ariel P. Sueño",
  shortName: "Ariel",
  initials: "APS",
  role: "Senior .NET & Full-Stack Developer",
  tagline:
    "I build production-ready web apps end to end — React interfaces, Node.js and .NET APIs, and the databases behind them.",
  about: [
    "I'm a software developer from South Cotabato, Philippines, with 10+ years of experience. I've built and maintained enterprise platforms in C#, ASP.NET and SQL Server — from a building permit system to a multi-tenant print production platform — and I also ship full-stack products with React, Angular, Node.js and MongoDB.",
    "I care about software that holds up in real use: secure auth, clean APIs, reports people can export, and interfaces that feel fast on any device. Problem solver, well-organised, and detail-oriented.",
    "Outside of code: boxing, the outdoors and video games.",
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
    text: "Responsive React + TypeScript UIs with Tailwind, shadcn/ui and Bootstrap — dashboards, forms, charts and PWAs.",
  },
  {
    title: "Backend & APIs",
    icon: "server",
    text: "REST APIs in Node.js/Express and ASP.NET Core with JWT, OAuth, role-based access, rate limiting and validation.",
  },
  {
    title: "Data & Reporting",
    icon: "database",
    text: "MongoDB, SQL Server and MySQL schemas, plus Excel/PDF exports, audit logs and scheduled backups.",
  },
  {
    title: "Real-time & Cloud",
    icon: "cloud",
    text: "AWS and Azure services, third-party integrations like Salesforce and ShipStation, Socket.io live updates, and deployments on Vercel and Render.",
  },
];

/** Professional experience — taken from CV (2026). Most recent first. */
export const experience = [
  {
    period: "Jan 2025 — Dec 2026",
    role: "Senior .NET Developer",
    org: "Intelegencia",
    summary:
      "Full-stack work on Midnight, a multi-tenant print production management platform covering estimating, order entry, scheduling, CRM, purchasing, warehouse, invoicing and a customer StoreFront.",
    points: [
      "Delivered enhancements and fixes across inventory transactions, order versions, estimating, Digital Job Board, CRM, authentication, reporting and StoreFront workflows.",
      "Built SOAP/ASMX and REST API features — order-version retrieval and validation, inventory transaction processing, order filtering and ShipStation integrations.",
      "Designed and packaged SQL Server changes: stored procedures, functions, views, triggers, schema updates and per-ticket release scripts.",
      "Built Midnight Inventory front-end features in Angular 19/20, TypeScript and Tailwind CSS.",
      "Maintained ShopFloor data collection, a Windows-based PageDNA import service and an MCP server/API for fulfillment workflows.",
      "Worked with AWS (S3, Secrets Manager, SES, STS, CloudWatch) and integrations with Salesforce, Acumatica, OneSource Tax, ReachPay and ShipStation.",
      "Used Claude AI and GitHub Copilot for code analysis, debugging, refactoring and SQL authoring within code review and QA standards.",
    ],
    stack: ["C#", ".NET Framework 4.8", "ASP.NET Web Forms", "SQL Server", "Angular 19/20", "React 19", "AWS", "Redis", "Docker"],
  },
  {
    period: "Jul 2024 — Oct 2024",
    role: "Backend .NET Developer",
    org: "Deployed Philippines Inc.",
    summary: "Enhanced and maintained The Adviser Platform system and its APIs.",
    points: [
      "Maintained and supported the platform's system APIs.",
      "Maintained Azure Functions, Azure Storage, Azure App Configuration and application logs.",
      "Performed data migration using Microsoft Azure and managed Azure Portal resources and configuration.",
      "Investigated and resolved system issues through analysis and troubleshooting.",
    ],
    stack: ["C#", ".NET", "Azure Functions", "Azure Storage", "SQL Server"],
  },
  {
    period: "Sep 2022 — Jul 2024",
    role: "Software Engineer",
    org: "Concentrix",
    summary: "Enhanced and maintained the Journal Entry Tool system supporting business operations.",
    points: [
      "Designed and built database structures and tables to support application requirements.",
      "Performed system investigation, analysis, troubleshooting and issue resolution.",
      "Managed project activities, prepared project plans and monitored implementation progress.",
      "Provided front-line technical support to end users.",
    ],
    stack: ["C#", "ASP.NET", "SQL Server"],
  },
  {
    period: "Apr 2017 — Sep 2022",
    role: "Full Stack Software Developer",
    org: "Geodata Solutions Inc.",
    summary: "Developed and implemented the online Building Permit Administration System.",
    points: [
      "Designed and maintained database structures and performed data migration with Microsoft SQL Server.",
      "Interviewed stakeholders and end users to gather and document business and system requirements.",
      "Ran user acceptance testing and supported project implementation.",
      "Managed project activities, developed project plans and monitored performance.",
      "Trained end users and provided front-line technical support.",
    ],
    stack: ["C#", "ASP.NET", "SQL Server", "JavaScript"],
  },
  {
    period: "Jun 2015 — Mar 2017",
    role: "College IT Instructor",
    org: "Korbel Foundation College, Inc.",
    summary: "Taught programming and IT fundamentals, and supported the school's enrollment system.",
    points: [
      "Taught basic programming using VB.NET and Java.",
      "Delivered instruction on IT fundamentals and Microsoft Office applications.",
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
  "Claude AI / Claude Code",
  "GitHub Copilot",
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
    status: "Staging",
    description:
      "A single-store online shop for the Philippine market: product variants with SKU-level stock, cart and wishlist, checkout with COD or GCash/Maya via PayMongo, and an admin back office for orders, inventory, vouchers and reviews. Installable as a PWA with light/dark themes and tested with Vitest and Supertest.",
    highlights: [
      "Product catalog with size, color and custom variants, SKU-level inventory tracking, cart and wishlist management",
      "Checkout with Cash on Delivery (COD) and GCash/Maya payments through PayMongo integration",
      "Admin dashboard for managing products, orders, inventory, vouchers, customer reviews and fulfillment",
      "Order tracking, manual shipping fee configuration and admin-managed order processing",
      "Progressive Web App (PWA) support with installable experience and light/dark themes",
      "Input validation and automated testing using Zod, Vitest and Supertest",
      ],
    technologies: ["React", "React Query", "Express", "MongoDB", "Tailwind", "Zod", "PayMongo", "Vitest"],
    githubUrl: "https://github.com/arieljordz/e-commerce-app",
    liveUrl: "https://e-commerce-app-gules-alpha.vercel.app/",
  },
  {
    name: "Gym Membership System",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A gym membership platform with member self-service, admin management and QR-based entry at the front desk.",
    highlights: [
      "Plans, promotions and subscriptions with proof-of-payment approval",
      "Signed QR membership passes scanned by staff to log attendance",
      "Email verification, password reset and expiry notifications",
      "Dashboard analytics plus PDF & Excel reports",
    ],
    technologies: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Chart.js", "Bootstrap"],
    githubUrl: "https://github.com/arieljordz/gym-membership-system",
    liveUrl: "https://gym-membership-system-delta.vercel.app/",
  },
  {
    name: "YouTube Queue App",
    year: "2025 — 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A shared video queue for parties and groups — guests join by QR code and add songs while one screen plays them in order.",
    highlights: [
      "Drag-and-drop queue reordering",
      "QR code join flow for guests on their phones",
      "Installable PWA with embedded YouTube player",
    ],
    technologies: ["React", "Node.js", "MongoDB", "PWA", "Bootstrap"],
    githubUrl: "https://github.com/arieljordz/YT_QUEUE_APP",
    liveUrl: "https://youtube-queueing-app.vercel.app/",
  },
  {
    name: "Visitor Management Pro",
    year: "2025",
    category: "Full-Stack",
    featured: true,
    description:
      "A rebuilt, TypeScript-first visitor and appointment system with a hardened API and a modern dashboard.",
    highlights: [
      "Visitor check-in/out, appointments and user management",
      "TypeScript Express API with JWT, Helmet, rate limiting and validation",
      "React + shadcn/ui dashboard with charts",
    ],
    technologies: ["React", "TypeScript", "Express", "MongoDB", "Tailwind", "shadcn/ui"],
    githubUrl: "https://github.com/arieljordz/visitor-management-pro",
    liveUrl: "https://visitor-management-pro.vercel.app/",
  },
  {
    name: "Online Betting Platform",
    year: "2025",
    category: "Full-Stack",
    description:
      "A real-time betting platform with match management, live odds and wallet balances.",
    highlights: [
      "Live odds and match updates over WebSockets",
      "Deposits, withdrawals and transaction history",
      "Google OAuth login, notifications and receipt uploads",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Cloudinary"],
    githubUrl: "https://github.com/arieljordz/kukuysXbet",
    liveUrl: "https://kukuysxbet.vercel.app/",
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
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "ExcelJS", "jsPDF", "PWA"],
    githubUrl: "https://github.com/arieljordz/inventory-system",
    liveUrl: "https://inventory-system-brown.vercel.app/",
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
    liveUrl: "https://visitor-management-system-six.vercel.app/",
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
    year: "2025",
    category: "Frontend",
    description:
      "A browser racing game with saved progress and a responsive, game-like interface.",
    highlights: [],
    technologies: ["React", "Bootstrap", "Local Storage"],
    githubUrl: "https://github.com/arieljordz/KukuysRace",
    liveUrl: "https://kukuys-race.vercel.app/",
  },
  {
    name: "YouTube Shorts Viewer",
    year: "2025",
    category: "Frontend",
    description: "A lightweight React client for browsing and playing YouTube Shorts.",
    highlights: [],
    technologies: ["React", "Bootstrap", "YouTube API"],
    githubUrl: "https://github.com/arieljordz/YT_SHORTS_APP",
    liveUrl: "https://youtube-shorts-app-iota.vercel.app/",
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
