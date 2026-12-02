/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, projects, skills or experience —
 * the components only render what is defined here.
 */

export const profile = {
  name: "Ariel P. Sueño",
  shortName: "Ariel",
  initials: "APS",
  role: "Full-Stack Software Engineer",
  tagline:
    "I build production-ready web apps end to end — React interfaces, Node.js and .NET APIs, and the databases behind them.",
  about: [
    "I'm a software engineer from South Cotabato, Philippines, working across the whole stack. I started out building enterprise apps in C# and SQL Server, and today I ship full-stack JavaScript products with React, Node.js and MongoDB.",
    "I care about software that holds up in real use: secure auth, clean APIs, reports people can export, and interfaces that feel fast on any device. Problem solver, well-organised, and detail-oriented.",
    "Outside of code: boxing, the outdoors and video games.",
  ],
  location: "Sto. Niño, South Cotabato, Philippines",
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
  { value: "5", label: "Live deployments" },
  { value: "3", label: "Core stacks" },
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
    text: "Socket.io live updates, Cloudinary media, and deployments on Vercel, Render and MongoDB Atlas.",
  },
];

/**
 * Experience timeline.
 * NOTE: Add employer / company names here if you want them shown —
 * entries are currently written as role + period + what you delivered.
 */
export const experience = [
  {
    period: "2025 — Present",
    role: "Full-Stack Developer · MERN",
    org: "Freelance & personal products",
    summary:
      "Designing, building and deploying full-stack products with React, Node.js, Express and MongoDB.",
    points: [
      "Shipped an inventory & sales platform (170+ commits) with orders, profit tracking, audit logs and Excel/PDF reporting.",
      "Built real-time apps with Socket.io — a live betting platform and a collaborative YouTube queue with QR join.",
      "Hardened APIs with JWT + Google OAuth, Helmet, rate limiting and input validation; media on Cloudinary.",
      "Deployed frontends to Vercel and APIs to Render with MongoDB Atlas.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.io"],
  },
  {
    period: "2024 — 2025",
    role: "Backend Developer · .NET APIs",
    org: "API & architecture work",
    summary:
      "Built secure, testable Web APIs on .NET 8 and explored modern architecture patterns.",
    points: [
      "Implemented JWT bearer auth and ASP.NET Core Identity with Entity Framework Core and SQL Server.",
      "Applied CQRS with MediatR and wrote unit tests with xUnit and Moq.",
      "Built a MongoDB-backed API with AutoMapper; documented endpoints with Swagger.",
      "Developed a POS system: React frontend over an ASP.NET Core API with printable receipts.",
    ],
    stack: [".NET 8", "C#", "EF Core", "SQL Server", "MediatR", "xUnit"],
  },
  {
    period: "2023 — 2024",
    role: "Software Developer · Enterprise .NET",
    org: "Business applications",
    summary:
      "Delivered internal business systems in ASP.NET MVC / Core with SQL Server.",
    points: [
      "Built admin portals and data-heavy web apps with ASP.NET MVC and Entity Framework.",
      "Generated RDLC reports and Excel/PDF/CSV exports (EPPlus, iTextSharp, CsvHelper) with Dapper data access.",
      "Created Windows desktop utilities: an encryption tool, a password manager and a backup manager.",
    ],
    stack: ["ASP.NET MVC", "C#", "SQL Server", "Dapper", "WinForms"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: "layout",
    items: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "shadcn/ui", "Angular"],
  },
  {
    title: "Backend",
    icon: "server",
    items: ["Node.js", "Express", "C#", "ASP.NET Core", "ASP.NET MVC", "REST APIs", "Socket.io", "Entity Framework"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["MongoDB", "Mongoose", "SQL Server", "MySQL", "Dapper"],
  },
  {
    title: "Security & Auth",
    icon: "shield",
    items: ["JWT", "Google OAuth", "ASP.NET Identity", "bcrypt / argon2", "Helmet", "Rate limiting"],
  },
];

export const tools = [
  "Git & GitHub",
  "VS Code",
  "Visual Studio",
  "Vite",
  "Postman",
  "Swagger",
  "Vercel",
  "Render",
  "MongoDB Atlas",
  "Cloudinary",
  "Azure",
  "Vitest",
  "xUnit / Moq",
  "React Query",
  "Zod",
  "Chart.js / Recharts",
  "ExcelJS / jsPDF",
  "Claude Code",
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
    name: "Inventory & Sales System",
    year: "2025 — 2026",
    category: "Full-Stack",
    featured: true,
    description:
      "A complete inventory, sales and reporting platform for a retail business — my largest project, actively developed for over a year.",
    highlights: [
      "Products, stock adjustments, orders, walk-in sales, freebies and profit tracking",
      "Dashboard charts plus Excel & PDF report exports",
      "Audit logs, role-based users and Google sign-in",
      "Scheduled cron backups and Cloudinary image uploads",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "ExcelJS", "jsPDF"],
    githubUrl: "https://github.com/arieljordz/inventory-system",
    liveUrl: "https://inventory-system-brown.vercel.app/",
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
  },
  {
    name: "Online Betting Platform",
    year: "2025",
    category: "Full-Stack",
    featured: true,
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
    name: "E-Commerce Store",
    year: "2026",
    category: "Full-Stack",
    status: "In progress",
    description:
      "A single-store MERN shop with product variants, SKU-level stock, COD and e-wallet payments, built test-first.",
    highlights: [],
    technologies: ["React", "Express", "MongoDB", "Tailwind", "Zod", "Vitest"],
    githubUrl: "https://github.com/arieljordz/e-commerce-app",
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
  },
  {
    name: ".NET Web API Suite",
    year: "2024 — 2025",
    category: ".NET",
    description:
      "A set of .NET 8 APIs exploring JWT auth, ASP.NET Identity, CQRS with MediatR and a MongoDB driver backend — with xUnit tests.",
    highlights: [],
    technologies: [".NET 8", "C#", "EF Core", "SQL Server", "MediatR", "xUnit"],
  },
  {
    name: "Point of Sale System",
    year: "2024",
    category: ".NET",
    description:
      "A POS app with a React frontend, an ASP.NET Core API and printable receipts.",
    highlights: [],
    technologies: ["React", "ASP.NET Core", "SQL Server", "Swagger"],
  },
  {
    name: "Password Manager Extension",
    year: "2025",
    category: "Tools",
    description:
      "A Chrome extension for generating, storing and autofilling credentials, with a companion desktop app in C#.",
    highlights: [],
    technologies: ["JavaScript", "Chrome Extension", "C#", "WinForms"],
    githubUrl: "https://github.com/arieljordz/PasswordManagerExtension",
  },
  {
    name: "JET Encryptool",
    year: "2024",
    category: "Tools",
    description:
      "A Windows desktop utility for encrypting and decrypting text and connection strings, shipped with an installer.",
    highlights: [],
    technologies: ["C#", "WinForms", ".NET Framework", "Cryptography"],
  },
];
