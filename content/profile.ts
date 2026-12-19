// Sources: existing portfolio, owner brief, and public github.com/BishwasGit repositories.
export type Project = {
  slug: string;
  name: string;
  type: string;
  stack: string;
  description?: string;
  repositories?: string[];
};
const projects: Project[] = [
  {
    slug: "mcp-orchestrator",
    name: "MCP Orchestrator",
    type: "AI tools",
    stack: "NestJS · React · PostgreSQL",
    description:
      "Describe a task in plain language. Gemini matches it to an MCP tool and the platform runs it.",
    repositories: ["mcp-orchestrator"],
  },
  {
    slug: "google-sheets-mcp",
    name: "Google Sheets MCP",
    type: "Integration",
    stack: "JavaScript · MCP · Vercel",
    description:
      "Read a range, append a row or update a cell in Google Sheets directly from a Claude conversation.",
    repositories: ["google-sheets-mcp"],
  },
  {
    slug: "buy-sell-tickets",
    name: "Buy / Sell Tickets",
    type: "Marketplace",
    stack: "Laravel · Inertia · Stripe",
    description:
      "An event ticket marketplace with Stripe payments and QR codes for checking tickets at the door.",
    repositories: ["buy-sell-tickets"],
  },
  {
    slug: "wc2026",
    name: "World Cup 2026",
    type: "Sports",
    stack: "Next.js · React · Supabase",
    description:
      "Follow World Cup fixtures, live scores, match results and group standings in one place.",
    repositories: ["wc2026"],
  },
  {
    slug: "online-sessions",
    name: "Online Sessions",
    type: "Web & mobile",
    stack: "React · Expo · NestJS",
    description:
      "Browse psychologist profiles, book a session and exchange messages. The project includes a web dashboard, a mobile client and a shared API.",
    repositories: [
      "public_frontend_vitereact",
      "public_expoapp_eas",
      "public_backend_apis",
    ],
  },
  {
    slug: "youtube-videoautomation-n8n",
    name: "Shorts Automation",
    type: "Workflow",
    stack: "n8n · YouTube Shorts",
    description:
      "A workflow for turning ASMR ideas into short videos, from scripting and sound design to titles and publishing.",
    repositories: ["youtube-videoautomation-n8n"],
  },
];
export const profile = {
  name: "Bishwas Shrestha",
  role: "Full-stack Web Developer",
  email: "workmail.bishwas@gmail.com",
  intro:
    "I build websites and web applications, from the interface to the database.",
  bio: "I have 3+ years of experience in web design, frontend and backend development. At Anoop Innovations Pvt Ltd in Kathmandu, Nepal, I build Laravel and MySQL applications, containerise services with Docker and manage team workflows with Git.",
  study:
    "I’m pursuing a Master of Applied Technologies (Computing) at Unitec Institute of Technology in Auckland, specialising in Cybersecurity & Networking.",
  availability:
    "Open to freelance work, collaborations and full-time opportunities.",
  socials: {
    GitHub: "https://github.com/BishwasGit",
    LinkedIn: "https://www.linkedin.com/in/justbishwas",
    Instagram: "https://instagram.com/_bishwasshrestha",
    YouTube: "https://www.youtube.com/@RavenYT_",
  },
  cv: "TODO_REPLACE",
  jobs: [
    ["Nov 2023 — Present", "Anoop Innovations Pvt Ltd"],
    ["Nov 2022 — Sep 2023", "Bibhuti Solutions"],
  ],
  skills: [
    "React",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "Vite",
    "Node.js",
    "Python",
    "Tailwind CSS",
    "PostgreSQL",
    "MongoDB",
    "Git",
    "Docker",
    "VS Code",
    "Linux",
    "PHP",
    "Laravel",
    "AJAX",
    "Bootstrap",
    "MySQL",
  ],
  projects: projects.concat(
    [
      ["DevBoard", "Full Stack", "React · Node.js · PostgreSQL"],
      ["ShopFlow", "Web App", "Next.js · TypeScript · MongoDB"],
      ["RestForge", "API / Backend", "Node.js · Express · OpenAPI"],
      ["NoteSync", "Mobile App", "React Native · SQLite · Node.js"],
      ["UIKit OS", "Open Source", "React · TailwindCSS · TypeScript"],
      ["AuthLayer", "API / Backend", "Python · FastAPI · PostgreSQL"],
      ["PulseUI", "Web App", "React · WebSocket · Node.js"],
      ["OpenMetrics", "Open Source", "Go · Prometheus · React"],
    ].map(([name, type, stack]) => ({
      name,
      type,
      stack,
      slug: name.toLowerCase().replace(" ", "-"),
    })),
  ),
} as const;
export const sections = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Blog",
  "Contact",
];
