export type ProjectCategory = 'all' | 'ai' | 'fullstack';

export interface ProjectScreenshot {
  src: string;
  label: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  date: string;
  summary: string;
  details: string[];
  stack: string[];
  highlightMetric: string;
  featured?: boolean;
  screenshots?: ProjectScreenshot[];
  diagramType?: 'ecommerce' | 'thumbnail' | 'video';
}

export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  stackLine: string;
  turnaround: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  summary: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Atreya Sharma',
  shortName: 'Atreya Sharma',
  role: 'Full-Stack Developer & AI Engineer',
  location: 'Kolkata, West Bengal, India',
  availability: 'Open for freelance projects',
  phoneDisplay: '+91 7980450077',
  phoneRaw: '7980450077',
  phoneTel: '+917980450077',
  whatsappNumber: '917980450077',
  email: 'atreyasharma9@gmail.com',
  resumeUrl: '/assets/aistudio/Atreya_Sharma_18th_October_Resume_2940ce85.pdf',
  bio: 'Full-stack developer building reliable web applications and AI-powered products using React, Next.js, Node.js, Express, and FastAPI. Strong foundation in RESTful API design, authentication, SQL/NoSQL databases, and cloud deployment.',
};

export const PROOF_METRICS = [
  { value: '5', label: 'Shipped Web & AI Apps', context: 'Full-stack production builds' },
  { value: '1,894+', label: 'DSA Problems Solved', context: 'Java & C++ on Coding Ninjas' },
  { value: '8.00', label: 'B.E. CGPA (2023–2027)', context: 'Heritage Institute of Technology' },
  { value: 'AWS', label: 'Cloud Practitioner Essentials', context: 'AWS Training & Certification' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prehire',
    title: 'PreHire',
    category: 'ai',
    categoryLabel: 'AI & GenAI',
    date: 'June 2026',
    summary:
      'AI-powered platform that analyzes candidate resumes to conduct automated, realistic mock interviews with personalized questions and real-time response evaluation.',
    details: [
      'Accepts PDF resumes alongside target job titles and descriptions to generate role-specific interview tracks.',
      'Delivers a split live-interview interface with an AI interviewer prompt card, voice capture microphone ring, skip and end session controls.',
      'Built on a FastAPI and LangChain backend using Google Generative AI, containerized with Docker and deployed on AWS.',
    ],
    stack: ['React', 'Vite', 'Python', 'FastAPI', 'LangChain', 'Google Generative AI', 'Docker', 'AWS'],
    highlightMetric: 'Real-time AI mock interviews',
    featured: true,
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-26_122147_684c9026.png',
        label: 'Live Interview View',
        alt: 'PreHire live AI interviewer interface showing an HTTP methods question, skip and end controls, and user microphone listening ring',
        caption: 'Live mock interview room with real-time AI questioning and voice input.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-26_121858_d11c1b51.png',
        label: 'Setup & Resume Intake',
        alt: 'PreHire AI Interview setup form with job title, job description, and PDF resume upload',
        caption: 'Candidate intake screen parsing PDF resumes against the target role description.',
      },
    ],
  },
  {
    id: 'hirrd',
    title: 'Hirrd',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Web',
    date: 'June 2026',
    summary:
      'Dual-role hiring platform pulling live job listings from the Adzuna API, complete with Clerk-based role authentication and real-time Supabase application tracking.',
    details: [
      'Supports both candidates searching/saving roles and recruiters posting jobs from a unified interface.',
      'Integrates live tech job feeds from the Adzuna API paired with PostgreSQL persistence via Supabase.',
      'Implements secure role-based authentication and protected user profiles using Clerk.',
    ],
    stack: ['React', 'Vite', 'Supabase', 'Clerk', 'Tailwind CSS', 'Adzuna API'],
    highlightMetric: 'Live job feed & role auth',
    featured: true,
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-16_150006_8b73ae5a.png',
        label: 'Portal Landing Screen',
        alt: 'Hirrd dark-themed tech job portal hero screen featuring navigation for Live Jobs, Saved Jobs, My Jobs, and My Profile with Find Jobs and Post a Job actions',
        caption: 'Dual-role job portal landing screen for candidates and hiring teams.',
      },
    ],
  },
  {
    id: 'ai-ecommerce',
    title: 'AI Powered E-commerce App',
    category: 'ai',
    categoryLabel: 'AI & GenAI',
    date: 'June 2026',
    summary:
      'Modern e-commerce platform powered by LangChain and vector search for natural-language product discovery and personalized recommendations.',
    details: [
      'Built on Next.js 16 and React 19 with MongoDB and Mongoose 9 for structured catalog storage.',
      'Executes semantic vector search powered by Google GenAI SDK and LangChain to match buyer intent.',
      'Styled with Tailwind CSS v4 for crisp, responsive browsing across desktop and mobile viewports.',
    ],
    stack: ['Next.js v16', 'React v19', 'MongoDB', 'Mongoose', 'Tailwind CSS v4', 'Google GenAI SDK', 'LangChain'],
    highlightMetric: 'Semantic vector search',
    diagramType: 'ecommerce',
  },
  {
    id: 'thumbnail-generator',
    title: 'Thumbnail Generator',
    category: 'ai',
    categoryLabel: 'AI & GenAI',
    date: 'June 2026',
    summary:
      'AI-powered YouTube thumbnail generation app combining OpenAI generation, a FastAPI backend, ImageKit CDN delivery, and Firebase-authenticated user history.',
    details: [
      'Accepts creative prompts and generates high-contrast YouTube thumbnail concepts via OpenAI.',
      'Serves optimized media reliably through ImageKit CDN with fast global delivery.',
      'Stores per-user generation history in SQLite secured behind Firebase authentication.',
    ],
    stack: ['React', 'Vite', 'FastAPI', 'SQLite', 'OpenAI', 'ImageKit', 'Firebase', 'Claude'],
    highlightMetric: 'CDN delivery & user history',
    diagramType: 'thumbnail',
  },
  {
    id: 'ai-video-uploader',
    title: 'AI Video Uploader',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Web',
    date: 'April 2026',
    summary:
      'Full-stack video upload and management platform with JWT/bcrypt authentication, ImageKit SDK integration, and sub-3s optimistic UI feedback.',
    details: [
      'Separates client and API cleanly using Next.js frontend with Express.js and MongoDB backend.',
      'Handles secure account signup and session protection with JWT tokens and bcrypt password hashing.',
      'Streams uploads via ImageKit SDK while delivering sub-3-second optimistic interface updates.',
    ],
    stack: ['Next.js', 'Express.js', 'ImageKit', 'MongoDB', 'JWT', 'bcrypt'],
    highlightMetric: 'Sub-3s optimistic UI',
    diagramType: 'video',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    id: 'fullstack-web',
    title: 'Full-Stack Web Applications',
    summary:
      'End-to-end web products engineered from clean responsive frontends through structured databases and production APIs.',
    deliverables: [
      'Responsive React or Next.js frontend tailored to your brand',
      'RESTful Node.js, Express, or FastAPI backend architecture',
      'MongoDB, PostgreSQL (Supabase), or SQLite schema setup',
    ],
    stackLine: 'React · Next.js · Node.js · Express · MongoDB · Supabase',
    turnaround: 'Typical delivery: 2–5 weeks',
  },
  {
    index: '02.',
    id: 'ai-integration',
    title: 'AI & LLM Product Integration',
    summary:
      'Practical AI features embedded directly into your product—resume parsers, semantic search, RAG workflows, and automated assistants.',
    deliverables: [
      'LangChain, OpenAI, and Google GenAI API integration',
      'Vector search and retrieval-augmented product workflows',
      'Structured prompt evaluation and reliable fallback handling',
    ],
    stackLine: 'Python · FastAPI · LangChain · RAG · Vector Search · OpenAI',
    turnaround: 'Typical delivery: 1–3 weeks',
  },
  {
    index: '03.',
    id: 'apis-auth-dashboards',
    title: 'APIs, Auth & Admin Dashboards',
    summary:
      'Secure multi-role portals, client dashboards, and payment-ready backends built with clean role separation and data safety.',
    deliverables: [
      'JWT/bcrypt, Clerk, or Firebase role-based authentication',
      'Third-party API & Stripe payment gateway integration',
      'Clean operational dashboards with real-time state updates',
    ],
    stackLine: 'REST APIs · JWT · Clerk · Firebase · Stripe · SQL',
    turnaround: 'Typical delivery: 1–2 weeks',
  },
  {
    index: '04.',
    id: 'deployment-optimization',
    title: 'Cloud Deployment & Media Pipelines',
    summary:
      'Get your application live, fast, and maintainable with containerized builds, CDN asset optimization, and responsive polish.',
    deliverables: [
      'Deployment on AWS, Vercel, or Dockerized hosting',
      'ImageKit CDN integration for fast media and video delivery',
      'Mobile responsiveness and performance audit fixes',
    ],
    stackLine: 'AWS · Docker · Vercel · ImageKit · Tailwind CSS',
    turnaround: 'Typical delivery: 3–7 days',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Scope & Proposal',
    description:
      'Share your goal, timeline, and budget. Within 24 hours you receive a clear technical plan, milestones, and fixed quote.',
  },
  {
    step: '02',
    title: 'Build & Check-ins',
    description:
      'Development runs in focused sprints with working staging links so you can review progress early and request adjustments.',
  },
  {
    step: '03',
    title: 'Launch & Handover',
    description:
      'Production deployment, responsive QA, clean source code handover, and straightforward guidance for running your app.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    organization: 'mjunction services Ltd.',
    role: 'Category Price Forecasting Intern',
    period: 'Aug 2026 – Oct 2026',
    summary:
      'Completed a 2-month internship project certified as aptly designed and meeting the identified requirement; rated hardworking and adept by the mentor.',
  },
  {
    organization: 'Tata iQ · Forage',
    role: 'GenAI Powered Data Analytics Job Simulation',
    period: 'June 2026',
    summary:
      'Completed an end-to-end AI-powered collections risk workflow, delivering stakeholder-facing reports and ML-driven strategy recommendations for a financial services client.',
  },
  {
    organization: 'IIT Guwahati · Coding Ninjas',
    role: 'Software Engineering Fundamentals (STIP)',
    period: 'Jul 2024 – Jul 2025',
    summary:
      'Completed a 1-year government-backed Student Training and Internship Programme under MeiTY, Govt. of India, earning certified credentials in DSA and DBMS.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { category: 'Languages', items: ['C++', 'Java', 'Python', 'JavaScript (ES6+)', 'HTML5', 'CSS3'] },
  { category: 'Frameworks', items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Tailwind CSS', 'Bootstrap'] },
  { category: 'Databases', items: ['MongoDB', 'SQL', 'RDBMS', 'Supabase (PostgreSQL)', 'SQLite'] },
  { category: 'AI & ML', items: ['LangChain', 'RAG', 'Machine Learning', 'OpenAI API', 'Google GenAI SDK', 'Vector Search'] },
  { category: 'Tools & Cloud', items: ['Git & GitHub', 'JWT', 'REST APIs', 'AWS Cloud', 'Docker', 'Vercel', 'ImageKit', 'Stripe', 'Clerk', 'Firebase'] },
  { category: 'Core CS', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Data Analytics', 'System Design Basics'] },
];

export const CERTIFICATIONS = [
  { title: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training & Certification · May 2026' },
  { title: 'DSA Certificate', issuer: 'Coding Ninjas (IIT Guwahati)' },
  { title: 'DBMS Certificate', issuer: 'Coding Ninjas (IIT Guwahati)' },
  { title: 'Data Analytics', issuer: 'Coding Ninjas' },
  { title: 'Career Analysis in Business Analysis', issuer: 'LinkedIn Learning' },
];

export const ACHIEVEMENTS = [
  'Solved 1,894 DSA problems in Java and C++ on Coding Ninjas across core algorithmic topics.',
  'Earned a 4-star HackerRank badge in Java for Data Structures and Algorithms proficiency.',
];
