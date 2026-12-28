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
  pdfUrl?: string;
  badgeLabel?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  issueDate: string;
  summary: string;
  certificateId: string;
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
    period: "2018 – 2020",
    scoreLabel: "Score",
    score: "84.5%",
    note: "Active participant in Banasthali Seva Dal Parade (2018–2019 to 2019–2020).",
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
  {
    id: "banasthali-seva-dal",
    title: "Banasthali Seva Dal Parade — Certificate of Participation",
    issuer: "Banasthali Vidyapith",
    platform: "Banasthali Seva Dal",
    issueDate: "07 March 2020",
    summary:
      "Awarded to Swechchha Sahu (Senior Secondary School Certificate) for participating in the Banasthali Seva Dal Parade organized by Banasthali Vidyapith during the 2018–2019 to 2019–2020 academic sessions.",
    skills: ["Discipline", "Teamwork", "Leadership", "Civic Service"],
    pdfUrl: "/certificates/banasthali-seva-dal-parade.pdf",
    badgeLabel: "Achievement",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "seva-dal-parade",
    title: "Banasthali Seva Dal Parade",
    organization: "Banasthali Vidyapith, Jaipur",
    period: "2018–2019 to 2019–2020",
    issueDate: "07 March 2020",
    summary:
      "Selected and participated in the annual Banasthali Seva Dal Parade during Senior Secondary School Certificate studies — demonstrating discipline, teamwork, and commitment.",
    certificateId: "banasthali-seva-dal",
  },
];
