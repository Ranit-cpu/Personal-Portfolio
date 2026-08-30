// All content on this site is sourced directly from Ranit Saha's resume.
// Do not add facts, metrics, or claims that are not present in the source resume.

export const personal = {
  name: "Ranit Saha",
  phone: "+91 9836811178",
  location: "Kolkata, India",
  relocation: "Open to Relocation",
  email: "ranits003@gmail.com",
  linkedin: "https://www.linkedin.com/in/ranit-saha-b58984225/", // Placeholder — resume references a LinkedIn link but no literal URL was extracted from the PDF.
  github: "https://github.com/Ranit-cpu", // Placeholder — resume references a GitHub link but no literal URL was extracted from the PDF.
};

export const skills = {
  Languages: ["Python", "Java 21", "JavaScript", "TypeScript", "C++"],
  Backend: [
    "Spring Boot",
    "Spring MVC",
    "FastAPI",
    "REST APIs",
    "JDBC",
    "Spring Security",
    "JWT",
    "WebClient",
  ],
  Frontend: ["HTML", "CSS", "JavaScript", "React"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB", "SQL", "SQLAlchemy", "Hibernate"],
  Core: ["OOP", "DSA", "Client-Server Architecture", "Database Design", "API Integration"],
  Tools: ["Git", "Docker", "AWS EC2", "Linux", "CI/CD", "Postman"],
};

export const codingProfiles = [
  {
    platform: "LeetCode",
    username: "Rony2003",
    solved: 22,
    breakdown: { easy: 11, medium: 11, hard: 0 },
  },
  {
    platform: "TakeUForward",
    username: "Ranit",
    solved: 101,
    breakdown: { easy: 76, medium: 19, hard: 6 },
  },
];

export const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "Database Management Systems",
  "Computer Networks",
  "Software Engineering",
  "Algorithm Analysis",
];

export const experience = {
  title: "Full Stack Developer (Student)",
  org: "Technothon, Techno India University",
  period: "May 2025 – June 2026",
  context: "Student Technical Organization",
  status: "Live Platform",
  technologies: ["Python", "FastAPI", "React", "MySQL", "REST APIs", "Docker", "AWS EC2"],
  points: [
    "Developed full-stack hackathon software for registration, judging, dashboards, and administration.",
    "Developed REST APIs using Python FastAPI along with MySQL database models to support role-based workflow.",
    "Added integration for payment validation, database synchronization, and API.",
    "Fixed backend bugs and deployed applications with Docker on AWS EC2 using CI/CD.",
  ],
};

export const projects = [
  {
    id: "resume-analyzer",
    name: "AI Resume Analyzer",
    technologies: ["FastAPI", "Spring Boot", "Hibernate", "PostgreSQL", "REST APIs", "JWT", "Ollama"],
    points: [
      "Architected a distributed resume-analysis platform using Spring Boot and FastAPI for PDF parsing, skill extraction and automated evaluation.",
      "Implemented Spring Security, JWT, PostgreSQL and secure REST APIs; integrated services using Spring WebClient for document processing.",
    ],
    flow: ["PDF", "Processing", "Skill Extraction", "Evaluation"],
    github: "https://github.com/Ranit-cpu/resume-ai.git",
  },
  {
    id: "e-challan",
    name: "Blockchain-Based e-Challan System",
    technologies: ["React", "Python", "FastAPI", "SQLAlchemy", "Solidity"],
    points: [
      "Engineered a blockchain-enabled e-Challan platform using React and FastAPI for challans, users, vehicles and digital payments.",
      "Designed REST APIs, SQLAlchemy data models and role-based access workflows for administrators, officers and vehicle owners.",
      "Developed and deployed Solidity smart contracts for tamper-resistant challan evidence and payment verification, integrating on-chain records with the backend.",
    ],
    flow: ["React", "FastAPI", "SQLAlchemy", "Solidity"],
    github: "https://github.com/Ranit-cpu/Blockchain-EChallan.git",
  },
  {
    id: "memory-allocator",
    name: "Custom Memory Allocator",
    technologies: ["C++"],
    points: [
      "Engineered a C++ heap allocator implementing first-fit allocation, free lists, block splitting and coalescing.",
      "Implemented memory-pool management using allocation metadata, pointer arithmetic and memory alignment.",
      "Added memory leak detection, double-free prevention and allocation tracking while applying OS memory-management concepts.",
    ],
    flow: ["Memory Pool", "Blocks", "Allocation", "Free List"],
    github: "https://github.com/Ranit-cpu/IBM-2025.git",
  },
];

export const achievements = [
  {
    title: "Winner — IBM Expert Labs National Hackathon 2025",
    type: "Achievement",
  },
  {
    title: "SAP S/4 HANA Development — SAP University Alliances",
    type: "Certificate",
  },
  {
    title: "Full Stack Java Development — Udemy (Java, Spring Boot, JavaScript, React)",
    type: "Certificate",
  },
];

export const education = {
  degree: "Bachelor of Technology in Computer Science & Engineering",
  institution: "Techno India University, Kolkata",
  period: "2022 – 2026",
  cgpa: "7.68 / 10",
};

export const heroTechNodes = [
  "Java 21",
  "Python",
  "Spring Boot",
  "FastAPI",
  "React",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "AWS EC2",
];
