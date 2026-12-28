export type ProjectVisualType =
  | "axipays"
  | "centpays"
  | "dianapps"
  | "loveya"
  | "getfitmantra";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: "Fintech" | "Marketing & CMS" | "SaaS" | "Freelance E-commerce";
  affiliation: string;
  status: "Live" | "In Progress" | "Shipped";
  shortDescription: string;
  businessProblem: string;
  contribution: string[];
  technologies: string[];
  visualType: ProjectVisualType;
  liveUrl?: string;
  githubUrl?: string;
  allowIframe?: boolean;
  iframeNote?: string;
  accent: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "axipays",
    index: "01",
    title: "Axipays — Payment Portal",
    subtitle: "Fintech Merchant Portal & AI Reconciliation",
    category: "Fintech",
    affiliation: "Limbo Software Solutions",
    status: "Live",
    shortDescription:
      "Live payment-gateway merchant portal with RBAC, real-time Server-Sent Events monitoring, MongoDB/Excel reconciliation, and a Python/FastAPI RAG module.",
    businessProblem:
      "Operations and merchant teams needed real-time payment visibility, fast search across cards and transactions, and automated mismatch detection against Excel settlement records.",
    contribution: [
      "Built merchant admin portal screens for onboarding, dashboards, transaction monitoring, and reporting with login, signup, and RBAC.",
      "Implemented card, merchant, and payment search/filtering backed by MongoDB queries and real-time updates via Server-Sent Events (SSE).",
      "Built a MongoDB-vs-Excel reconciliation workflow and extended it with an AI-assisted module using Python, FastAPI, LLMs, and RAG.",
    ],
    technologies: ["React.js", "Redux", "Node.js", "MongoDB", "SSE", "Python", "FastAPI", "RAG"],
    visualType: "axipays",
    liveUrl: "https://www.axipays.com/",
    allowIframe: true,
    iframeNote:
      "Live embed is available directly inside this drawer. Switch back to Overview anytime.",
    accent: "#E8FF3B",
  },
  {
    id: "centpays",
    index: "02",
    title: "Centpays — Public Site & Portal",
    subtitle: "Payment Platform & Merchant Operations",
    category: "Fintech",
    affiliation: "Limbo Software Solutions",
    status: "Live",
    shortDescription:
      "Production payment-gateway portal supporting merchant onboarding, role-based access control, real-time payment streams, and reporting.",
    businessProblem:
      "Centpays required a cohesive public presence paired with a responsive internal operations portal capable of monitoring live transactions reliably.",
    contribution: [
      "Developed React.js & Redux merchant admin interfaces with authentication and RBAC.",
      "Connected dashboards to real-time SSE and REST API streams while optimizing React rendering speed.",
      "Contributed to transaction search, filtering, and reporting backed by MongoDB.",
    ],
    technologies: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    visualType: "centpays",
    liveUrl: "https://centpays.com/",
    allowIframe: false,
    iframeNote:
      "Preview card shown for fast loading. Click Open Live Website to explore centpays.com in a new tab.",
    accent: "#10E88A",
  },
  {
    id: "dianapps-site",
    index: "03",
    title: "DianApps Website & AI Content Assistant",
    subtitle: "SSR Next.js, 15–20 Strapi CMS Modules & RAG",
    category: "Marketing & CMS",
    affiliation: "DianApps Technologies",
    status: "Live",
    shortDescription:
      "SEO-focused SSR Next.js website backed by 15–20 custom Strapi CMS modules (MySQL + GraphQL) and a FastAPI RAG AI content assistant.",
    businessProblem:
      "Content and engineering teams needed flexible publishing without deploys plus grounded AI assistance for generating accurate context-aware content.",
    contribution: [
      "Built SSR pages, blogs, case studies, and landing pages in Next.js and TypeScript for SEO and speed.",
      "Developed 15–20 Strapi CMS modules with custom Node.js/Express logic on MySQL exposed through GraphQL.",
      "Built FastAPI services for an AI content assistant using a RAG pipeline to ground LLM output, deployed via AWS EC2 CI/CD pipelines.",
    ],
    technologies: ["Next.js", "TypeScript", "Strapi CMS", "GraphQL", "MySQL", "Python", "FastAPI", "RAG"],
    visualType: "dianapps",
    liveUrl: "https://dianapps.com/",
    allowIframe: false,
    iframeNote:
      "dianapps.com sends X-Frame-Options: SAMEORIGIN, which prevents inline iframe embedding. Click Open Live Website to view it in a new tab.",
    accent: "#10E88A",
  },
  {
    id: "loveya",
    index: "04",
    title: "Loveya — Food Delivery SaaS",
    subtitle: "Customer & Admin Apps with Shared Cart & Stripe",
    category: "SaaS",
    affiliation: "DianApps Technologies",
    status: "Shipped",
    shortDescription:
      "Full-stack food delivery SaaS featuring Next.js customer app, React admin app, shared-cart group ordering (Redux Toolkit), and Stripe webhooks.",
    businessProblem:
      "Groups needed to collaborate on a single live order while ensuring reliable, webhook-verified payment confirmation.",
    contribution: [
      "Built the customer app in Next.js & TypeScript and the admin app in React.js from Figma designs.",
      "Implemented shared-cart group ordering managed with Redux Toolkit so multiple users build one order together.",
      "Integrated REST APIs and Stripe checkout with webhook-based order confirmation.",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Redux Toolkit", "Node.js", "Stripe"],
    visualType: "loveya",
    accent: "#E8FF3B",
  },
  {
    id: "getfitmantra",
    index: "05",
    title: "GetFitMantra",
    subtitle: "Freelance Fitness E-commerce Build",
    category: "Freelance E-commerce",
    affiliation: "Freelance Client Project",
    status: "In Progress",
    shortDescription:
      "End-to-end freelance e-commerce storefront for a fitness brand built on React.js — currently in active development.",
    businessProblem:
      "An independent fitness brand needed a modern, mobile-ready online storefront to showcase products clearly and streamline customer shopping flows.",
    contribution: [
      "Designing and building the React.js storefront architecture end to end for the client.",
      "Crafting responsive product browsing, category layouts, and smooth shopping interactions.",
      "Collaborating directly with the client on requirements, milestones, and iterative delivery.",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "E-commerce", "Responsive UI"],
    visualType: "getfitmantra",
    accent: "#E8FF3B",
  },
];

export const EXTRA_FREELANCE_NOTE = {
  count: "3+ additional freelance projects",
  summary:
    "Alongside GetFitMantra, I've delivered small-business websites and internal tools for independent clients. Happy to walk through relevant examples on request.",
};
