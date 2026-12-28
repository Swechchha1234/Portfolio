export interface ExperienceProjectLink {
  id: string;
  name: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  initials: string;
  role: string;
  location: string;
  period: string;
  type: "Full-Time" | "Promoted from Intern";
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  projects: ExperienceProjectLink[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "dianapps",
    company: "DianApps Technologies",
    initials: "DA",
    role: "Associate Software Engineer",
    location: "Jaipur, India",
    period: "July 2025 – May 2026",
    type: "Full-Time",
    summary:
      "Built the Loveya food delivery SaaS platform (customer & admin apps with Stripe webhooks) plus the company's SSR Next.js + Strapi CMS website and FastAPI RAG AI content assistant.",
    responsibilities: [
      "Built the Loveya customer app in Next.js & TypeScript and the admin app in React.js, turning Figma designs into reusable components.",
      "Implemented shared-cart group ordering managed with Redux Toolkit, integrated REST APIs, and added Stripe checkout with webhook-based order confirmation.",
      "Built company website pages, blogs, case studies, and landing pages using Next.js SSR for SEO and speed, plus 15–20 Strapi CMS modules on MySQL exposed through GraphQL.",
      "Built FastAPI services for an AI content assistant using a RAG pipeline to ground LLM output in retrieved context.",
      "Automated AWS EC2 deployments through CI/CD pipelines and wrote Jest & React Testing Library tests in Agile sprints.",
    ],
    achievements: [
      "Developed 15–20 custom Strapi CMS modules with Node.js, Express.js, MySQL, and GraphQL.",
      "Built FastAPI + RAG AI content assistant end to end.",
      "Automated AWS EC2 releases via CI/CD, reducing manual deployment effort.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "RAG",
      "Strapi CMS",
      "GraphQL",
      "MySQL",
      "Stripe",
      "AWS EC2",
      "Jest",
      "CI/CD",
    ],
    projects: [
      { id: "loveya", name: "Loveya", label: "Food Delivery SaaS" },
      { id: "dianapps-site", name: "DianApps Website & AI Assistant", label: "CMS + RAG" },
    ],
  },
  {
    id: "limbo",
    company: "Limbo Software Solutions",
    initials: "LS",
    role: "Software Developer",
    location: "Indore, India",
    period: "January 2024 – June 2025",
    type: "Promoted from Intern",
    summary:
      "Built merchant admin portals for two live payment gateways (Axipays & CentPays), real-time SSE dashboards, MongoDB vs Excel reconciliation workflows, and an AI-assisted RAG module.",
    responsibilities: [
      "Built merchant admin portals for two live payment gateways covering onboarding, dashboards, transaction monitoring, and reporting.",
      "Implemented login, signup, and role-based access control (RBAC) for portal users.",
      "Added card, merchant, and payment search and filtering backed by efficient MongoDB queries.",
      "Delivered real-time payment updates using Server-Sent Events (SSE) and REST API integrations while optimizing React rendering.",
      "Built a reconciliation workflow comparing MongoDB transaction records against Excel data and extended it with an AI-assisted module using Python, FastAPI, LLMs, and RAG.",
    ],
    achievements: [
      "Promoted from Intern to full-time Software Developer within 3 months.",
      "Shipped real-time SSE payment monitoring for two production gateways.",
      "Extended transaction reconciliation with a Python/FastAPI LLM + RAG module.",
    ],
    technologies: [
      "React.js",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SSE",
      "REST APIs",
      "RBAC",
      "Python",
      "FastAPI",
      "LLMs",
      "RAG",
    ],
    projects: [
      { id: "axipays", name: "Axipays", label: "Payment Portal" },
      { id: "centpays", name: "Centpays", label: "Payment Portal" },
    ],
  },
];
