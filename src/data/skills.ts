export interface SkillItem {
  name: string;
  note?: string;
  tag?: "Core" | "Production" | "Exploring";
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  accent: string;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    summary:
      "Responsive, SSR/SSG-optimized, component-driven interfaces translated faithfully from Figma to production.",
    accent: "#E8FF3B",
    items: [
      { name: "React.js", note: "Hooks, state & render optimization", tag: "Core" },
      { name: "Next.js", note: "SSR/SSG, SEO & performance", tag: "Core" },
      { name: "TypeScript", note: "Type-safe full-stack development", tag: "Core" },
      { name: "JavaScript (ES6+)", note: "Async flows & modern patterns", tag: "Core" },
      { name: "Redux Toolkit", note: "Shared-cart & scalable state", tag: "Core" },
      { name: "Context API", note: "Lightweight app state", tag: "Production" },
      { name: "Tailwind CSS", note: "Responsive UI systems", tag: "Core" },
      { name: "Material UI (MUI)", note: "Admin dashboard kits", tag: "Production" },
      { name: "HTML5 & CSS3", note: "Semantic markup & layouts", tag: "Core" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    summary:
      "Production Node.js, Express, and Python FastAPI services with secure auth, webhooks, and CMS APIs.",
    accent: "#10E88A",
    items: [
      { name: "Node.js", note: "Server-side JS runtime", tag: "Core" },
      { name: "Express.js", note: "RESTful services & middleware", tag: "Core" },
      { name: "Python", note: "Backend & GenAI services", tag: "Core" },
      { name: "FastAPI", note: "AI assistant & RAG APIs", tag: "Core" },
      { name: "REST APIs", note: "Real-time & SSE integrations", tag: "Core" },
      { name: "GraphQL", note: "Typed Strapi CMS schemas", tag: "Production" },
      { name: "Strapi CMS", note: "15–20 custom CMS modules", tag: "Production" },
      { name: "JWT Auth & RBAC", note: "Login, signup & role access", tag: "Production" },
    ],
  },
  {
    id: "genai",
    label: "GenAI & RAG",
    summary:
      "Applied AI engineering grounding LLM outputs with Retrieval-Augmented Generation and Python APIs.",
    accent: "#E8FF3B",
    items: [
      { name: "LLMs", note: "Content & reconciliation assistants", tag: "Production" },
      { name: "RAG Pipelines", note: "Context-grounded responses", tag: "Production" },
      { name: "LLM-Powered APIs", note: "FastAPI integration workflows", tag: "Production" },
      { name: "AI Coding Tools", note: "Claude, Codex, Copilot, Antigravity", tag: "Core" },
    ],
  },
  {
    id: "database",
    label: "Databases & Cloud",
    summary:
      "Relational and document data modeling paired with automated AWS EC2 deployment pipelines.",
    accent: "#10E88A",
    items: [
      { name: "MongoDB", note: "Efficient search & reconciliation", tag: "Core" },
      { name: "MySQL", note: "Relational CMS backing store", tag: "Core" },
      { name: "SQL", note: "Queries & schema design", tag: "Production" },
      { name: "AWS EC2", note: "Cloud server deployments", tag: "Production" },
      { name: "CI/CD Pipelines", note: "Automated release delivery", tag: "Production" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Testing",
    summary:
      "Collaborative engineering workflows with automated testing, API verification, and payment integrations.",
    accent: "#E8FF3B",
    items: [
      { name: "Git, GitHub & Bitbucket", note: "Code reviews & branching", tag: "Core" },
      { name: "Jest", note: "Unit & logic testing", tag: "Production" },
      { name: "React Testing Library", note: "Component behavior tests", tag: "Production" },
      { name: "Postman", note: "API testing & specs", tag: "Core" },
      { name: "Stripe", note: "Checkout & webhook orders", tag: "Production" },
      { name: "Agile / Scrum", note: "Sprint delivery & reviews", tag: "Core" },
    ],
  },
];
