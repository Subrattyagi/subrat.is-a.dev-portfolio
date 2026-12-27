export type NavItem = {
  id: string
  label: string
}

export type SocialLink = {
  label: string
  href: string
}

export type Highlight = {
  label: string
  value: string
}

export type ExperienceItem = {
  company: string
  role: string
  period: string
  location: string
  summary: string
  bullets: string[]
  stack: string[]
}

export type ProjectItem = {
  id: string
  index: string
  title: string
  subtitle: string
  period: string
  description: string
  technologies: string[]
  features: string[]
  githubUrl: string
  liveUrl: string
  preview: 'pathshalax' | 'thyrocare'
  category: 'Full-Stack & Web'
  spec: string
}

export type SkillGroup = {
  title: string
  items: string[]
}

export type EducationItem = {
  school: string
  degree: string
  period: string
  location: string
}

export type ActivityItem = {
  title: string
  role: string
  period: string
  location: string
}

export const site = {
  name: 'Subrat Tyagi',
  shortName: 'Subrat',
  initials: 'ST',
  title: 'Full-Stack Software Engineer',
  location: 'Noida, U.P., India',
  email: 'subrattyagi1@gmail.com',
  phone: '+91 8717931489',
  phoneHref: 'tel:+918717931489',
  resumePath: '/Subrat_Tyagi_Resume.pdf',
  resumeFileName: 'Subrat_Tyagi_Resume.pdf',
  currentRole: 'SDE-1 at XGrowth LLC',
  availability: 'Open to conversations about full-stack and backend roles',
}

export const socials: SocialLink[] = [
  { label: 'Email', href: 'mailto:subrattyagi1@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/subrat-tyagi-2a5812254' },
  { label: 'GitHub', href: 'https://github.com/Subrattyagi' },
]

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  kicker: 'Full-Stack Software Engineer, Noida',
  headline: 'Building reliable full-stack systems, APIs, and queue-backed services.',
  summary:
    'I design and ship scalable web applications with Node.js, Express.js, React.js, and SQL/NoSQL databases — from authentication and data models to asynchronous processing with Redis and BullMQ.',
}

export const about = {
  eyebrow: 'About',
  title: 'A full-stack engineer focused on production software.',
  body: [
    'Full-Stack Software Engineer with hands-on experience designing and developing scalable web applications, RESTful APIs, and backend services using Node.js, Express.js, React.js, and SQL/NoSQL databases.',
    'I work across JavaScript, Sequelize ORM, MySQL, MongoDB, Redis, and BullMQ for distributed, queue-based processing, with a foundation in data structures, object-oriented programming, database systems, and system design.',
    'My practice covers the full software development life cycle: Agile collaboration, Git, Jenkins CI/CD, unit and integration testing, code reviews, authentication, database optimization, and debugging.',
  ],
  highlights: [
    {
      label: 'Now',
      value: 'Shipping production features for a live B2B SaaS product at XGrowth LLC',
    },
    {
      label: 'Independent builds',
      value: 'Built and deployed 2 full-stack applications, handling 500+ and 1,000+ users/records',
    },
    {
      label: 'Automation',
      value: 'Automated data pipelines that cut manual effort by 30% at Frostrek AI',
    },
  ] satisfies Highlight[],
}

export const experience: ExperienceItem[] = [
  {
    company: 'XGrowth LLC',
    role: 'Software Development Engineer (SDE-1) — Full-Stack',
    period: 'Apr 2026 – Present',
    location: 'Noida, Uttar Pradesh',
    summary:
      'Backend services, RESTful APIs, and React interfaces for an enterprise B2B SaaS product handling email deliverability workflows.',
    bullets: [
      'Developed and maintained backend services and RESTful APIs using Node.js, Express.js, Sequelize ORM, Redis, and BullMQ, supporting distributed, asynchronous data processing.',
      'Built and shipped React.js frontend components integrated with backend APIs, improving UI responsiveness and reducing repeated UI code through reusable modules.',
      'Designed normalized database schemas and data models, wrote Sequelize migrations, and refactored SQL queries to cut redundant database calls and improve response times.',
      'Implemented authentication, input validation, and role-based authorization to strengthen secure data handling across user-facing endpoints.',
      'Participated in code reviews, unit and integration testing, and defect resolution to ensure high-quality software delivery.',
      'Partnered with frontend developers and QA across sprint cycles using Git, Agile ceremonies, and CI/CD deployments with Jenkins.',
    ],
    stack: ['Node.js', 'Express.js', 'React.js', 'Sequelize', 'Redis', 'BullMQ', 'Jenkins'],
  },
  {
    company: 'Frostrek AI',
    role: 'Software Engineer Intern',
    period: 'Nov 2025 – Jan 2026',
    location: 'Remote',
    summary:
      'Automated data-processing pipelines, reliability work, and delivery support for internal automation systems.',
    bullets: [
      'Engineered automated data-processing pipelines handling 10,000+ records, reducing manual effort by 30%.',
      'Improved application reliability through systematic debugging, validation workflows, and backend performance optimization.',
      'Contributed to technical documentation, test planning, and deployment processes for internal automation systems.',
    ],
    stack: ['Data pipelines', 'Debugging', 'Validation', 'Backend performance'],
  },
  {
    company: 'Goanny Technologies',
    role: 'Software Engineer Intern',
    period: 'Sep 2025 – Nov 2025',
    location: 'Remote',
    summary:
      'Backend services, API integration, and reusable React components for enterprise-level web applications.',
    bullets: [
      'Built backend services and integrated third-party and internal RESTful APIs to support enterprise-level web applications.',
      'Diagnosed and resolved SQL query performance bottlenecks, cutting page load and response times for key workflows.',
      'Partnered on frontend-backend integration and built reusable React.js components within a collaborative Git/GitHub workflow.',
    ],
    stack: ['React.js', 'REST APIs', 'SQL', 'Git', 'GitHub'],
  },
]

export const projects: ProjectItem[] = [
  {
    id: 'pathshalax',
    index: '01',
    title: 'PathshalaX',
    subtitle: 'Ed-Tech Platform',
    period: 'Jun 2025 – Jul 2025',
    description:
      'A scalable full-stack ed-tech platform with a modular, responsive architecture, authentication, RESTful APIs, and reusable React.js components.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'REST APIs'],
    features: [
      'Supports 500+ concurrent users with a modular, responsive architecture.',
      'Authentication integrated across the application flow.',
      'RESTful APIs connecting the React.js frontend to backend workflows.',
      'Reusable React.js components used to streamline backend-facing UI work.',
    ],
    githubUrl: '',
    liveUrl: '',
    preview: 'pathshalax',
    category: 'Full-Stack & Web',
    spec: '500+ concurrent users',
  },
  {
    id: 'thyrocare',
    index: '02',
    title: 'Thyrocare Blood Test',
    subtitle: 'Healthcare Web App',
    period: 'Jun 2025 – Jul 2025',
    description:
      'A full-stack healthcare web application built on the MERN stack, with secure frontend-backend integration, scalable REST APIs, and optimized data models.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
    features: [
      'Full-stack healthcare application using the MERN stack.',
      'Secure frontend-backend integration and data modeling.',
      'Scalable RESTful APIs for client-server communication.',
      'Optimized database models for smoother request handling.',
    ],
    githubUrl: '',
    liveUrl: '',
    preview: 'thyrocare',
    category: 'Full-Stack & Web',
    spec: 'MERN stack',
  },
]

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['JavaScript (ES6+)', 'Python', 'C++', 'C', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Responsive Web Design'],
  },
  {
    title: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'RESTful API Design',
      'Microservice-Style Services',
      'Sequelize ORM',
      'MVC Architecture',
      'BullMQ',
    ],
  },
  {
    title: 'Databases',
    items: [
      'MySQL',
      'MongoDB',
      'Redis',
      'Relational & NoSQL Databases',
      'Data Modeling',
      'Database Design & Optimization',
    ],
  },
  {
    title: 'Core CS',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'System Design',
      'SDLC',
      'Distributed Systems',
    ],
  },
  {
    title: 'Tools & Practices',
    items: [
      'Git',
      'GitHub',
      'Jenkins (CI/CD)',
      'Postman',
      'Docker',
      'Agile/SDLC',
      'Unit & Integration Testing',
      'Code Reviews',
      'Debugging',
      'Authentication & Authorization',
    ],
  },
]

export const education: EducationItem[] = [
  {
    school: 'Rustam Ji Institute of Technology',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Oct 2022 – Jun 2026',
    location: 'Gwalior, India',
  },
]

export const activities: ActivityItem[] = [
  {
    title: 'Google Developer Student Clubs (GDSC)',
    role: 'Core Team Volunteer',
    period: '2024',
    location: 'Gwalior, India',
  },
]

export const mindset = {
  title: 'Clean delivery, secure services, and full-stack ownership.',
  eyebrow: 'Engineering Mindset',
  body: 'Full-Stack Software Engineer shipping production features for a live B2B SaaS product at XGrowth LLC, with independent full-stack applications and earlier intern work on APIs, SQL performance, and automated data pipelines.',
  principle:
    'Deliver clean, maintainable, high-performance full-stack solutions across authentication, data models, APIs, and queue-backed services.',
}

export const contact = {
  eyebrow: 'Contact',
  title: 'Let’s talk about the next system to ship.',
  body: 'Reach out for full-stack engineering, backend services, or collaboration. I read every message.',
}

export const sections = {
  experience: {
    eyebrow: 'Experience',
    title: 'Work across product and intern roles.',
    description: 'Production systems, APIs, and full-stack delivery at XGrowth LLC, Frostrek AI, and Goanny Technologies.',
  },
  education: {
    eyebrow: 'Education',
    title: 'Computer science foundation.',
    description: 'B.Tech coursework in computer science, with campus collaboration through GDSC.',
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Independent full-stack builds.',
    description: 'Two shipped applications with the stack, features, and scope described for each build.',
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Tools used in production and academic work.',
    description: 'Languages, frameworks, databases, and delivery practices from the resume.',
  },
}
