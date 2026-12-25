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
      "Worked across full-stack web products, headless CMS marketing platforms, internal API tooling, and automated cloud deployments for international and domestic teams.",
    responsibilities: [
      "Engineered full-stack features using Next.js, Node.js, Express.js, Strapi CMS, and GraphQL, shipping 10+ reusable frontend components.",
      "Delivered reusable RESTful and GraphQL APIs powering multiple internal applications and client workflows.",
      "Translated Figma designs into responsive, production-ready UI on schedule across agile sprints.",
      "Automated AWS EC2 deployments through CI/CD pipelines to streamline releases and reduce manual deployment effort.",
    ],
    achievements: [
      "Sustained a 100% on-time sprint delivery rate.",
      "Built 10+ reusable component primitives accelerating cross-team feature work.",
      "Significantly reduced manual release overhead via CI/CD automation on AWS EC2.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Node.js",
      "Express.js",
      "Strapi CMS",
      "GraphQL",
      "REST APIs",
      "Stripe",
      "MongoDB",
      "AWS EC2",
      "CI/CD",
    ],
    projects: [
      { id: "dianapps-site", name: "DianApps Company Website", label: "Marketing & CMS" },
      { id: "loveya", name: "Loveya", label: "Food Delivery SaaS" },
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
      "Built core fintech dashboard interfaces and real-time REST API integrations supporting two live payment-gateway platforms — Axipays and Centpays.",
    responsibilities: [
      "Developed React.js admin portals for two production payment-gateway platforms covering merchant onboarding, transaction monitoring, and reporting.",
      "Built and integrated real-time RESTful APIs connecting dashboard workflows with backend payment services.",
      "Improved dashboard load times and responsiveness through targeted React rendering optimizations.",
    ],
    achievements: [
      "Promoted from intern to full-time Software Developer within 3 months based on performance.",
      "Delivered production interfaces for two live fintech payment platforms.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "REST APIs",
      "Tailwind CSS",
      "Material UI",
      "HTML5 & CSS3",
      "Git",
    ],
    projects: [
      { id: "axipays", name: "Axipays", label: "Payment Portal" },
      { id: "centpays", name: "Centpays", label: "Public Site & Portal" },
    ],
  },
];
