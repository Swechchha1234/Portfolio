export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  institution: string;
  period?: string;
  scoreLabel: string;
  score: string;
  note?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  issueDate?: string;
  credentialId?: string;
  summary: string;
  skills: string[];
  verifyUrl?: string;
  image?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "btech",
    level: "B.Tech",
    degree: "Computer Science (AI & ML)",
    institution: "Acropolis Institute of Technology and Research, Indore",
    period: "2020 – 2024",
    scoreLabel: "CGPA",
    score: "8.17",
    note: "Undergraduate specialization in Artificial Intelligence & Machine Learning.",
  },
  {
    id: "twelfth",
    level: "12th",
    degree: "Senior Secondary (PCM)",
    institution: "Banasthali Vidyapith, Jaipur",
    scoreLabel: "Score",
    score: "84.5%",
  },
  {
    id: "tenth",
    level: "10th",
    degree: "Secondary School",
    institution: "MP Board",
    scoreLabel: "Score",
    score: "86.5%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ibm-git",
    title: "Git & GitHub Fundamentals",
    issuer: "IBM",
    platform: "Coursera",
    summary:
      "Covers distributed version control, branching strategies, pull requests, collaborative workflows, and repository management.",
    skills: ["Git", "GitHub", "Version Control", "Branching & PRs"],
  },
  {
    id: "infosys-react",
    title: "Building Interactive UIs with React.js",
    issuer: "Infosys Springboard",
    platform: "Infosys Springboard",
    summary:
      "Focuses on component-based UI engineering, React state management, lifecycle hooks, and interactive frontend patterns.",
    skills: ["React.js", "Component Design", "State & Hooks", "Interactive UIs"],
  },
];
