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
    subtitle: "Fintech Merchant & Admin Dashboard",
    category: "Fintech",
    affiliation: "Limbo Software Solutions",
    status: "Live",
    shortDescription:
      "Production payment-gateway admin portal supporting merchant onboarding, real-time transaction monitoring, and operational reporting.",
    businessProblem:
      "Operations and merchant teams needed a fast, dependable dashboard to review onboarding applications, track live payment flows, and pull accurate settlement reports without UI lag.",
    contribution: [
      "Built core React.js admin portal screens for onboarding, transaction logs, and reporting views.",
      "Integrated real-time RESTful APIs with clean loading, error, and empty states.",
      "Improved dashboard responsiveness and initial load speed via targeted rendering optimizations.",
    ],
    technologies: ["React.js", "JavaScript", "REST APIs", "Material UI", "Responsive UI"],
    visualType: "axipays",
    liveUrl: "https://www.axipays.com/",
    allowIframe: true,
    iframeNote:
      "Live embed is available directly inside this drawer. Switch back to Showcase Preview anytime.",
    accent: "#B7654D",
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
      "Customer-facing payment gateway presence paired with an operational portal for managing payment activity and merchant accounts.",
    businessProblem:
      "Centpays required a cohesive digital experience that communicates gateway trust publicly while giving internal teams an efficient portal for day-to-day transaction workflows.",
    contribution: [
      "Contributed to React.js portal interfaces covering merchant management and transaction tracking.",
      "Connected frontend workflows to RESTful API endpoints for accurate live status updates.",
      "Ensured consistent UI clarity across desktop and tablet screen sizes for operations staff.",
    ],
    technologies: ["React.js", "JavaScript", "REST APIs", "Tailwind CSS", "Git"],
    visualType: "centpays",
    liveUrl: "https://centpays.com/",
    allowIframe: false,
    iframeNote:
      "Live preview is displayed via editorial UI fallback for fast, reliable loading. Use Open Live Website to visit centpays.com in a new tab.",
    accent: "#C07B4B",
  },
  {
    id: "dianapps-site",
    index: "03",
    title: "DianApps Company Website",
    subtitle: "Headless CMS Marketing Platform",
    category: "Marketing & CMS",
    affiliation: "DianApps Technologies",
    status: "Live",
    shortDescription:
      "SEO-friendly company marketing website powered by Next.js, Strapi headless CMS, and GraphQL for rapid content publishing.",
    businessProblem:
      "Marketing and leadership teams needed to publish case studies, service pages, and updates without waiting on engineering code deploys for every copy change.",
    contribution: [
      "Engineered modular Next.js pages backed by Strapi CMS and GraphQL queries.",
      "Shipped reusable UI sections converted cleanly from Figma with 100% on-time sprint delivery.",
      "Supported automated AWS EC2 deployments through CI/CD pipelines.",
    ],
    technologies: ["Next.js", "Strapi CMS", "GraphQL", "TypeScript", "AWS EC2", "CI/CD"],
    visualType: "dianapps",
    liveUrl: "https://dianapps.com/",
    allowIframe: false,
    iframeNote:
      "dianapps.com sends X-Frame-Options: SAMEORIGIN, which prevents inline iframe embedding. Showing editorial preview card instead — open the live site in a new tab anytime.",
    accent: "#9F513B",
  },
  {
    id: "loveya",
    index: "04",
    title: "Loveya — Food Delivery SaaS",
    subtitle: "Full-Stack SaaS Product & Checkout",
    category: "SaaS",
    affiliation: "DianApps Technologies",
    status: "Shipped",
    shortDescription:
      "Full-stack food delivery SaaS platform combining modern Next.js storefronts, MongoDB data modeling, and end-to-end Stripe payment flows.",
    businessProblem:
      "Delivering a frictionless food-ordering SaaS required connecting customer browsing, reliable order persistence, and secure payment checkout in one maintainable stack.",
    contribution: [
      "Implemented full-stack Next.js features paired with Node.js API logic and MongoDB persistence.",
      "Integrated Stripe payment workflows end to end for smooth checkout experiences.",
      "Built reusable frontend components to keep ordering and management screens consistent.",
    ],
    technologies: ["Next.js", "Node.js", "Stripe", "MongoDB", "Tailwind CSS", "REST APIs"],
    visualType: "loveya",
    accent: "#D4955F",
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
    accent: "#B7654D",
  },
];

export const EXTRA_FREELANCE_NOTE = {
  count: "3+ additional freelance projects",
  summary:
    "Alongside GetFitMantra, I've delivered small-business websites and internal tools for independent clients. Happy to walk through relevant examples on request.",
};
