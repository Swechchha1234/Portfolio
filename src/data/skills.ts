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
      "Fast, accessible, component-driven interfaces translated faithfully from Figma to production.",
    accent: "#B7654D",
    items: [
      { name: "React.js", note: "Hooks, state & performance tuning", tag: "Core" },
      { name: "Next.js", note: "App Router, SSR/SSG & SEO", tag: "Core" },
      { name: "TypeScript", note: "Strict typing across UI & APIs", tag: "Production" },
      { name: "JavaScript (ES6+)", note: "Async flows & modern patterns", tag: "Core" },
      { name: "Redux Toolkit", note: "Scalable client state", tag: "Production" },
      { name: "Tailwind CSS", note: "Design systems & responsive UI", tag: "Core" },
      { name: "Material UI (MUI)", note: "Enterprise dashboard kits", tag: "Production" },
      { name: "HTML5 & CSS3", note: "Semantic markup & animations", tag: "Core" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    summary:
      "Reliable server-side services, clean API contracts, and headless CMS integrations.",
    accent: "#9F513B",
    items: [
      { name: "Node.js", note: "Async server architecture", tag: "Core" },
      { name: "Express.js", note: "RESTful services & middleware", tag: "Core" },
      { name: "REST APIs", note: "Versioning, auth & validation", tag: "Core" },
      { name: "GraphQL", note: "Typed queries & CMS schemas", tag: "Production" },
      { name: "Strapi CMS", note: "Headless content modeling", tag: "Production" },
      { name: "Stripe Integration", note: "Payments & checkout flows", tag: "Production" },
      { name: "Python", note: "Scripting & AI backend track", tag: "Exploring" },
      { name: "FastAPI", note: "Typed Python API services", tag: "Exploring" },
    ],
  },
  {
    id: "database",
    label: "Database",
    summary:
      "Practical schema modeling and query design across document and relational databases.",
    accent: "#C07B4B",
    items: [
      { name: "MongoDB", note: "Production document modeling", tag: "Core" },
      { name: "PostgreSQL / pgAdmin", note: "Relational modeling on active build", tag: "Exploring" },
      { name: "MySQL", note: "Structured relational queries", tag: "Exploring" },
    ],
  },
  {
    id: "ai",
    label: "AI & Intelligent Systems",
    summary:
      "Actively expanding full-stack capability into LLM workflows, RAG architectures, and AI-assisted engineering.",
    accent: "#B7654D",
    items: [
      { name: "LLM Concepts", note: "Prompt design & model workflows", tag: "Exploring" },
      { name: "RAG Pipelines", note: "Retrieval-augmented grounding", tag: "Exploring" },
      { name: "Embeddings", note: "Semantic search foundations", tag: "Exploring" },
      { name: "Prompt Engineering", note: "Structured outputs & evaluation", tag: "Production" },
      { name: "AI API Integration", note: "Connecting models to web apps", tag: "Exploring" },
      { name: "AI-Assisted Dev", note: "Daily code review & debugging", tag: "Production" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Cloud",
    summary:
      "Clean shipping workflows from version control and code review through automated EC2 deployments.",
    accent: "#8A5342",
    items: [
      { name: "Git & GitHub", note: "Branching, PRs & collaboration", tag: "Core" },
      { name: "AWS EC2", note: "Cloud hosting & server setup", tag: "Production" },
      { name: "CI/CD Pipelines", note: "Automated release workflows", tag: "Production" },
      { name: "Docker", note: "Containerized local & deploy flow", tag: "Exploring" },
      { name: "Figma to Code", note: "Pixel-accurate UI delivery", tag: "Core" },
    ],
  },
];
