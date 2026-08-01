export const site = {
  name: "Madhavan Shah",
  email: "madhavan.a.shah@gmail.com",
  role: "Master of Science in Business Informatics · University of Mannheim",
  location: "Mannheim, Germany",
  workAuthorization:
    "German student visa; residence permit expected soon",
  cvPath: "/Madhavan_AshishShah_CV.pdf",
  cvFileName: "Madhavan_AshishShah_CV.pdf",
  github: "https://github.com/sdvm27",
  linkedin: "https://www.linkedin.com/in/madhavan-shah-5239a61b1/",
} as const;

export const about =
  "Computer and Communication Engineering graduate from MIT, Manipal, with experience in full-stack development, NLP and RAG systems, and automation testing across diverse stacks (C++, Spring, React, Python). Former software engineer at Boeing India; now pursuing a Master of Science in Business Informatics at the University of Mannheim.";

export type ExperienceEntry = {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    title: "Software engineer",
    company: "Boeing India Private Limited",
    period: "Apr 2024 to Jul 2026",
    location: "Bangalore, India",
    bullets: [
      "Supported a commercial aviation program-critical Aircraft Maintenance Training software product used to train aircraft maintenance engineers.",
      "Contributed to development of simulated aircraft training lessons for the Boeing 737 MAX8, Boeing 777X and Boeing 787-9 models using C++, Unity 6 (C#) and Python.",
      "Collaborated with cross-functional teams to ensure reliability and technical accuracy of training modules.",
    ],
  },
  {
    title: "Software engineer intern",
    company: "Boeing India Private Limited",
    period: "Feb 2024 to Jun 2024",
    location: "Bangalore, India",
    bullets: [
      "Landed a return internship owing to previous internship performance.",
      "Worked on the QA/automation team that supported a virtual aircraft training platform for trainee pilots.",
      "Built an automation testing framework, automating 41+ endpoints powering the backend of the training application.",
      "Built a performance testing framework for iPadOS and desktop versions of the application.",
      "Improved test coverage from 45% to 75% across 6 months and improved testing strategy by introducing a performance testing framework to measure key metrics.",
      "Engaged with key stakeholders to discuss test coverage and the status quo for the QA pipeline designed.",
    ],
  },
  {
    title: "Software engineer intern",
    company: "Boeing India Private Limited",
    period: "Jun 2023 to Aug 2023",
    location: "Bangalore, India",
    bullets: [
      "Developed a chatbot for a critical internal analytics platform for trainee pilots, significantly accelerating information retrieval from user manuals and reducing time-intensive document searches.",
      "Built a full-stack landing page for the web-app using Angular, SpringBoot (Java), and Flask (middleware for the chatbot).",
      "Created a context-aware chatbot to assist users in searching for vital information from verbose manuals leveraging Python-based NLP modules, such as NLTK and PyTorch.",
      "Utilised Azure Language Studio to optimise language model performance and enable scalable architecture.",
      "Engaged with key stakeholders for project alignment and delivered a well-received presentation.",
    ],
  },
];

export type ProjectEntry = {
  name: string;
  period: string;
  description: string;
  bullets: string[];
  tech: string[];
  proprietary?: boolean;
};

export const projects: ProjectEntry[] = [
  {
    name: "Instructor grading assistant (POC)",
    period: "Feb 2026 to Jul 2026",
    description:
      "Proprietary proof-of-concept at Boeing: a RAG-based system to help maintenance instructors concord student grades with fair, consistent scoring.",
    proprietary: true,
    bullets: [
      "Mobile app with speech-to-text: transcribed instructor observations, then recommended observable behaviours for the student based on the text.",
      "Saved assessments to the cloud for access via a web app, where instructors could complete a final review of scores assigned to students.",
      "Designed to align scoring with rubrics and reduce bias in practical training evaluation.",
    ],
    tech: [
      "Python",
      "Whisper (React Native)",
      "React Native",
      "Expo",
      "React",
      "Java (Spring)",
      "Azure Cosmos DB",
      "Azure Key Vault",
      "Azure Blob Storage",
      "Azure SAS tokens",
    ],
  },
  {
    name: "Protect App: A Women's Safety Application",
    period: "Mar 2023 to May 2023",
    description:
      "Women's safety mobile app built as part of a two-member team.",
    bullets: [
      "Built a women's safety app using Flutter and Firebase, with features such as a blog section for personal safety and protection, an SOS section, and a full user login/signup framework.",
      "Built an authentication system using Firebase Auth and utilised Firebase Relational Database for storing users' data.",
    ],
    tech: ["Flutter", "Firebase", "Firebase Auth"],
  },
];

export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string[];
  grade?: string;
};

export const education: EducationEntry[] = [
  {
    degree: "Master of Science in Business Informatics",
    institution: "University of Mannheim",
    period: "Aug 2026 to Present",
    location: "Mannheim, Germany",
    details: [],
  },
  {
    degree: "Bachelor of Technology in Computer and Communication Engineering",
    institution: "Manipal Academy of Higher Education",
    period: "Oct 2020 to Aug 2024",
    location: "Manipal, India",
    grade: "8.72/10",
    details: [
      "Coursework: Mathematics, data structures and algorithms, computer networks, software engineering, data mining and predictive analysis, operating systems, DBMS",
    ],
  },
  {
    degree: "Senior School Certificate",
    institution: "Central Board of Secondary Education, New Delhi, India",
    period: "Apr 2019 to Mar 2020",
    location: "Singapore, Singapore",
    grade: "95.2%",
    details: [],
  },
];

export const skillGroups = [
  {
    label: "Languages & runtimes",
    items: ["C++", "Python", "Java", "C#"],
  },
  {
    label: "Platforms & tools",
    items: ["Linux", "PostgreSQL", "Git", "Docker", "Unity 6"],
  },
  {
    label: "Human languages",
    items: ["English (C1)", "Gujarati (native)"],
  },
  {
    label: "Other",
    items: ["GRE 321 (166 Quant, 155 Verbal)", "IELTS Academic 8.0"],
  },
] as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
] as const;
