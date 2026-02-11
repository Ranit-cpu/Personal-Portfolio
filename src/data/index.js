export const navLinks = [
  { num: '01', label: 'About', href: '#about' },
  { num: '02', label: 'Skills', href: '#skills' },
  { num: '03', label: 'Projects', href: '#projects' },
  { num: '04', label: 'Experience', href: '#experience' },
  { num: '05', label: 'Contact', href: '#contact' },
]

export const stats = [
  { num: '0.5', label: 'Years Experience' },
  { num: '10+', label: 'Projects Built' },
  { num: '8+', label: 'Technologies' },
  { num: '100+', label: 'LeetCode Solved' },
]

export const skillGroups = [
  {
    title: '// LANGUAGES',
    tags: ['Java', 'Python', 'JavaScript', 'SQL', 'C++'],
  },
  {
    title: '// BACKEND',
    tags: ['Spring Boot', 'FastAPI', 'Node.js', 'REST APIs', 'GraphQL'],
  },
  {
    title: '// FRONTEND',
    tags: ['React', 'HTML/CSS'],
  },
  {
    title: '// DATABASES',
    tags: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: '// DEVOPS & CLOUD',
    tags: ['Docker', 'AWS', 'CI/CD', 'Linux'],
  },
  {
    title: '// TOOLS',
    tags: ['Git', 'GitHub', 'Postman', 'IntelliJ', 'VS Code'],
  },
]

export const projects = [
  {
    num: '01',
    featured: true,
    title: 'Technothon Web Application',
    desc: 'Full-stack web platform for Technothon, the annual tech fest in TIU. The event requires this for event registration and idea submissions, mentor allotment, announcements, and certificate generation along with QR verification of the same. Developed using React with FastAPI, it comes with JWT-based authentication along with role management. Deployment is handled using Docker.',
    stack: ['React', 'FastAPI', 'Python3', 'MySQL', 'SQLite3', 'Docker'],
    diagram: `
User (Browser)
      ↓
 React Frontend
      ↓
 FastAPI Backend
      ↓
 ├── Auth Service (JWT, Roles)
 ├── Event & Idea Service
 ├── Mentor Assignment
 ├── Announcements & Notifications
 └── Certificate / QR Service
      ↓
 Database Layer
 (MySQL / SQLite)
      ↓
 Dockerized Deployment
`,
    github: 'https://github.com/TECHNOTHON-WEB/Technothon-Website',
    live: 'https://technothontiu.com/about',
  },
  {
    num: '02',
    title: '(Gringlock) JavaFX Password Manager',
    desc: 'A desktop application for secure password management using AES encryption, SQLite storage, and a WebView-based HTML frontend for forms and dashboards.',
    stack: ['Java', 'JavaFX', 'SQLite3','AES Encyption'],
    github: 'https://github.com/Ranit-cpu/Java-01-Techplement.git',
    live: '',
  },
  {
    num: '03',
    title: 'Custom Memory Allocator',
    desc: 'Implemented a custom memory allocator in C/C++ that manages heap memory efficiently using techniques like free lists, block splitting, and coalescing. This project won the IBM Experts Lab National Hackathon 2025, showcasing high performance and low fragmentation in system-level applications.',
    stack: ['C++','Memory Management','Systems Programming'],
    github: 'https://github.com/Ranit-cpu/IBM-2025',
  },
]

export const experiences = [
  {
    date: '',
    role: 'Java Deleoper intern',
    company: 'Techplement',
    type: 'Internship',
    bullets: [
      'Designed and built RESTful microservices handling 2M+ API calls daily using Java Spring Boot',
      'Optimized database queries reducing average response time by 40% through indexing and query analysis',
      'Led migration from monolith to microservices, cutting deployment time from 2 hours to 12 minutes',
      'Mentored 3 junior developers and conducted bi-weekly code reviews',
    ],
  },
]
