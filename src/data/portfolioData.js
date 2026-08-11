import project1Img from "../assets/projects/project-1.png";
import project2Img from "../assets/projects/project-2.png";
import project3Img from "../assets/projects/project-3.png";

export const PERSONAL_INFO = {
  name: "Abdul Samad",
  role: "MERN Stack / Full Stack Developer",
  tagline: "Building scalable, high-performance web applications with modern frontend craft and resilient backend architectures.",
  about: `I am a dedicated MERN Stack & Full Stack Developer with a focus on building responsive, user-centric, and scalable web applications. My journey started with a deep curiosity for how modern digital experiences operate, which quickly evolved into crafting production-grade software using React, Node.js, Express, and MongoDB.

I thrive on solving complex full-stack problems—whether that means architecting role-based authentication systems, optimizing API response times, or refining UI micro-interactions. Outside of code, I continuously explore emerging technologies and build real-world applications that deliver tangible business value.`,
  location: "Coimbatore, Tamil Nadu, India",
  email: "abdulsamadm0101@gmail.com",
  phone: "+91 9361960103",
  github: "https://github.com/AbdulSamadm16",
  linkedin: "https://www.linkedin.com/in/abdulsamad1626/",
  vercel: "https://vercel.com/abdul-samads-projects-c36f8017",
  netlify: "https://app.netlify.com/teams/abdulsamadm0101/projects",
  resumePath: "/Abdul_Samad_Resume.pdf",
};

export const QUICK_STATS = [
  { label: "Full-Stack Projects", value: "3+ Live" },
  { label: "Core Stack", value: "MERN" },
  { label: "Specialty", value: "Scalable Web Apps" },
  { label: "Location", value: "Coimbatore, TN" },
];

export const PROJECTS = [
  {
    id: "educore-lms",
    title: "EduCore LMS",
    subtitle: "Enterprise Role-Based Learning Management System",
    description: "A comprehensive role-based LMS platform supporting course/module management, high-performance video streaming delivery, student progress tracking, and automated completion certificates.",
    solution: "Solved complex authorization challenges by engineering distinct Student, Instructor, and Admin RBAC middleware, integrated Razorpay payment webhooks for instant order fulfillment, and set up Cloudinary media pipelines for secure course video delivery.",
    image: project1Img,
    technologies: ["MERN Stack", "React", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Cloudinary", "Razorpay", "Google OAuth"],
    demoLink: "https://educore-frontend-gamma.vercel.app",
    githubLink: "https://github.com/AbdulSamadm16",
    featured: true,
  },
  {
    id: "wordle-game",
    title: "Wordle Game",
    subtitle: "Interactive Modular Word Puzzle Game",
    description: "A feature-packed, interactive web implementation of the popular Wordle game powered by custom React hooks, featuring real-time guess evaluation and visual state feedback.",
    solution: "Architected a modular state machine to handle letter validation, virtual keyboard interaction, and game status tracking. Focused heavily on software quality with comprehensive unit tests for core game logic.",
    image: project2Img,
    technologies: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "React Hooks", "100% Test Coverage"],
    demoLink: "https://wordle-game-two-wine.vercel.app/",
    githubLink: "https://github.com/AbdulSamadm16",
    featured: true,
  },
  {
    id: "jwt-login-panel",
    title: "JWT Login Panel",
    subtitle: "Production Auth & Access Control System",
    description: "A secure, enterprise-grade authentication system built with Node/Express and MongoDB, featuring access & refresh token management, role permissions, and rate-limiting defense.",
    solution: "Implemented secure HTTP-only cookie token rotation to eliminate XSS vulnerabilities, created admin management endpoints, and integrated rate-limiting middleware to guard against brute-force attacks.",
    image: project3Img,
    technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JWT", "Bcrypt", "REST APIs"],
    demoLink: "https://jwt-frontend-lovat.vercel.app/",
    githubLink: "https://github.com/AbdulSamadm16",
    featured: true,
  },
];

export const SKILL_CATEGORIES = [
  {
    category: "Frontend",
    description: "Building responsive, modern, and pixel-perfect user interfaces",
    skills: [
      { name: "React.js", level: "Advanced", icon: "RiReactjsLine", color: "text-cyan-400" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "SiJavascript", color: "text-yellow-400" },
      { name: "HTML5 & CSS3", level: "Advanced", icon: "SiHtml5", color: "text-orange-500" },
      { name: "Tailwind CSS", level: "Advanced", icon: "SiTailwindcss", color: "text-sky-400" },
      { name: "Bootstrap", level: "Advanced", icon: "SiBootstrap", color: "text-violet-500" },
      { name: "Redux / Context API", level: "Intermediate", icon: "SiRedux", color: "text-purple-400" },
    ],
  },
  {
    category: "Backend",
    description: "Architecting resilient APIs, authentication, and micro-services",
    skills: [
      { name: "Node.js", level: "Advanced", icon: "FaNodeJs", color: "text-green-500" },
      { name: "Express.js", level: "Advanced", icon: "SiExpress", color: "text-slate-200" },
      { name: "RESTful APIs", level: "Advanced", icon: "TbApi", color: "text-blue-400" },
      { name: "JWT Auth & OAuth", level: "Advanced", icon: "SiJsonwebtokens", color: "text-pink-500" },
      { name: "Middleware & RBAC", level: "Advanced", icon: "FaShieldAlt", color: "text-emerald-400" },
      { name: "Python", level: "Beginner", icon: "SiPython", color: "text-yellow-300" },
    ],
  },
  {
    category: "Database",
    description: "Data modeling, indexing, and scalable storage solutions",
    skills: [
      { name: "MongoDB", level: "Advanced", icon: "SiMongodb", color: "text-green-500" },
      { name: "Mongoose ORM", level: "Advanced", icon: "SiMongodb", color: "text-emerald-500" },
      { name: "Database Schema Design", level: "Advanced", icon: "FaDatabase", color: "text-indigo-400" },
      { name: "SQL", level: "Beginner", icon: "SiMysql", color: "text-blue-400" },
    ],
  },
  {
    category: "Tools & Workflow",
    description: "Deployment pipelines, version control, and testing environments",
    skills: [
      { name: "Git & GitHub", level: "Advanced", icon: "FaGithub", color: "text-slate-100" },
      { name: "Vite", level: "Advanced", icon: "SiVite", color: "text-purple-400" },
      { name: "Vercel & Netlify", level: "Advanced", icon: "SiVercel", color: "text-slate-100" },
      { name: "Postman API", level: "Advanced", icon: "SiPostman", color: "text-orange-500" },
      { name: "npm & Environment Config", level: "Advanced", icon: "FaNpm", color: "text-red-500" },
    ],
  },
];

export const EXPERIENCES = [
  {
    period: "Feb 2026 – Aug 2026",
    role: "Full Stack Developer Intern",
    company: "Coarasco",
    location: "Tamil Nadu, India",
    type: "Internship",
    description: "Contributed to building and scaling web applications using the MERN stack. Designed responsive user interfaces, integrated RESTful backend services, and optimized database queries.",
    achievements: [
      "Developed modular React components reducing frontend rendering overhead and improving load performance.",
      "Engineered secure API routes and JWT authentication mechanisms for user role authorization.",
      "Collaborated in cross-functional team sprints, managing code via Git workflows and continuous deployments.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS", "Git"],
  },
  {
    period: "Jul 2025 – Dec 2025",
    role: "MERN Stack Development Program",
    company: "KGiSL MicroCollege",
    location: "Coimbatore, TN",
    type: "Professional Certification",
    description: "Intensive, project-driven software engineering program covering full-stack web development, software architecture patterns, and agile methodologies.",
    achievements: [
      "Built multiple production-ready web applications from scratch, including EduCore LMS and JWT authentication systems.",
      "Mastered async JavaScript, React Hooks, custom middleware, database aggregation, and cloud media pipelines.",
      "Maintained 100% test coverage standards and clean code conventions across capstone projects.",
    ],
    technologies: ["JavaScript (ES6+)", "React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Postman"],
  },
];
