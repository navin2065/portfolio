export const PROJECT_CATEGORIES = [
  'All Projects',
  'Enterprise Applications',
  'AI & SaaS',
  'ERP & HRM',
  'Web Applications',
  'B2B Platforms',
];

export const PROJECTS = [
  {
    slug: 'taskpulse-ai',
    number: '01',
    name: 'TaskPulse AI',
    title: 'TaskPulse AI – AI-Powered Enterprise Agile Task & Workload Analytics System',
    shortDesc:
      'An AI-powered enterprise SaaS platform supporting agile task management, workload analytics, and sprint risk prediction across 6 role-based dashboards.',
    category: 'AI & SaaS',
    categories: ['AI & SaaS', 'Enterprise Applications', 'Web Applications'],
    role: 'Team Lead & Full Stack Developer',
    status: 'Company Project',
    coverImage: 'images/project-taskpulse.jpg',
    techStack: ['Java', 'Spring Boot', 'React.js', 'FastAPI', 'PostgreSQL', 'JWT', 'XGBoost', 'Scikit-Learn'],
    overview:
      'TaskPulse AI pairs a Spring Boot core API and React.js multi-dashboard interface with a dedicated Python FastAPI microservice for sprint risk analysis and workload scoring.',
    features: [
      '6 role-based dashboards tailored to distinct organizational responsibilities.',
      'Sprint Risk Prediction powered by the FastAPI ML service.',
      'Workload Scoring for balanced team assignment visibility.',
      'JWT Authentication paired with Role-Based Access Control (RBAC).',
      'Team, sprint, and task management workflows.',
      'AI microservice integration backed by PostgreSQL.',
    ],
    contribution:
      'Led the development team in building the AI-powered SaaS platform using Spring Boot, React.js, and FastAPI, managing task assignments and sprint progress while contributing to role-based dashboards and AI-driven features.',
    architecture: [
      { step: '01', title: 'React.js Client', desc: '6 role-based dashboards for task tracking and analytics.' },
      { step: '02', title: 'Spring Boot API', desc: 'JWT auth, RBAC, team/task orchestration.' },
      { step: '03', title: 'FastAPI AI Service', desc: 'XGBoost & Scikit-Learn sprint risk and workload scoring.' },
      { step: '04', title: 'PostgreSQL', desc: 'Relational storage for sprints, tasks, and scores.' },
    ],
    repos: [
      { label: 'Frontend', url: 'https://github.com/navin2065/Taskpulse-Frontend' },
      { label: 'Java Backend', url: 'https://github.com/navin2065/Taskpulse-Java-Backend' },
      { label: 'AI Backend', url: 'https://github.com/navin2065/Taskpulse-Prediction-Backend' },
    ],
  },
  {
    slug: 'hrm-portal',
    number: '02',
    name: 'Enterprise HRM Portal',
    title: 'Enterprise HRM Portal – Multi-Role Human Resource Management Platform',
    shortDesc:
      'A multi-role HRM platform handling employee management, leave approvals, attendance tracking, and Excel-based biometric processing.',
    category: 'ERP & HRM',
    categories: ['ERP & HRM', 'Enterprise Applications', 'Web Applications'],
    role: 'Full Stack Developer',
    status: 'Company Project',
    coverImage: 'images/project-hrm.jpg',
    techStack: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'Spring Security', 'Apache POI'],
    overview:
      'Centralizes employee records, attendance workflows, and leave governance behind role-based Spring Security controls and automated Excel biometric sheet processing.',
    features: [
      'Authentication and Role-Based Access Control (RBAC).',
      'Employee directory and profile management.',
      'Leave management and multi-stage approval workflow.',
      'Attendance tracking across daily logs.',
      'Excel-based biometric processing using Apache POI.',
    ],
    contribution:
      'Developed backend modules, integrated APIs, and implemented employee management and HR workflows.',
    architecture: [
      { step: '01', title: 'React.js Portal', desc: 'Role-based HR and employee interfaces.' },
      { step: '02', title: 'Spring Security', desc: 'Protected REST endpoints with RBAC.' },
      { step: '03', title: 'Apache POI', desc: 'Excel biometric sheet ingestion.' },
      { step: '04', title: 'PostgreSQL', desc: 'Employees, leaves, and attendance records.' },
    ],
    repos: [
      { label: 'Frontend', url: 'https://github.com/navin2065/HRM-Frontend' },
      { label: 'Backend', url: 'https://github.com/navin2065/HRM-Backend' },
    ],
  },
  {
    slug: 'nexbill-erp',
    number: '03',
    name: 'NexBill ERP',
    title: 'NexBill ERP – Corporate POS & Retail Billing System',
    shortDesc:
      'A corporate POS and retail billing platform designed for real-time billing, inventory synchronization, low-stock alerts, and customer ledgers.',
    category: 'ERP & HRM',
    categories: ['ERP & HRM', 'Enterprise Applications', 'Web Applications'],
    role: 'Full Stack Developer',
    status: 'Company Project',
    coverImage: 'images/project-nexbill.jpg',
    techStack: ['Spring Boot', 'MySQL', 'React.js', 'JPA', 'Hibernate'],
    overview:
      'Manages corporate point-of-sale billing operations while keeping inventory counts, low-stock alerts, and customer account ledgers synchronized in real time.',
    features: [
      'Real-time billing operations.',
      'Automated inventory synchronization.',
      'Low-stock alert tracking.',
      'Customer ledger management.',
      'Database-driven billing powered by JPA and Hibernate.',
    ],
    contribution:
      'Built and integrated billing, inventory synchronization, low-stock alerting, and customer ledger modules across Spring Boot, JPA/Hibernate, MySQL, and React.js.',
    architecture: [
      { step: '01', title: 'React.js POS', desc: 'Billing screens, inventory, and ledgers.' },
      { step: '02', title: 'Spring Boot', desc: 'Transactional billing and stock services.' },
      { step: '03', title: 'JPA / Hibernate', desc: 'Relational entity mapping and persistence.' },
      { step: '04', title: 'MySQL', desc: 'Invoices, stock, alerts, and ledger records.' },
    ],
    repos: [
      { label: 'Frontend', url: 'https://github.com/navin2065/ERP-Frontend' },
      { label: 'Backend', url: 'https://github.com/navin2065/ERP-Backend' },
    ],
  },
  {
    slug: 'saral-x',
    number: '04',
    name: 'Saral-X',
    title: 'Saral-X – Agri-Tech B2B E-Commerce Platform',
    shortDesc:
      'An agriculture-focused B2B e-commerce platform built with React.js, Node.js, Express.js, MongoDB, and JWT authentication.',
    category: 'B2B Platforms',
    categories: ['B2B Platforms', 'Web Applications'],
    role: 'Frontend Lead & Deployment',
    status: 'Company Project',
    coverImage: 'images/project-saralx.jpg',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Netlify', 'Render', 'Hostinger'],
    overview:
      'An agriculture-focused B2B e-commerce platform connecting agricultural supply workflows with JWT-secured APIs and cloud deployment across Netlify, Render, and a custom Hostinger domain.',
    features: [
      'Agri-tech B2B web platform built with React.js.',
      'Node.js and Express.js backend API integration.',
      'JWT authentication and MongoDB persistence.',
      'Production deployment via Netlify and Render with custom Hostinger domain.',
    ],
    contribution:
      'Led frontend development, supported backend integration, implemented frontend-backend communication, managed deployment using Netlify and Render, and configured a custom Hostinger domain.',
    architecture: [
      { step: '01', title: 'React.js (Netlify)', desc: 'B2B frontend with custom Hostinger domain.' },
      { step: '02', title: 'Express API (Render)', desc: 'REST APIs with JWT authentication.' },
      { step: '03', title: 'MongoDB', desc: 'Document storage for catalog and orders.' },
      { step: '04', title: 'DNS & Hosting', desc: 'Domain setup across Hostinger and Netlify.' },
    ],
    repos: [],
  },
  {
    slug: 'buildtwin360',
    number: '05',
    name: 'BuildTwin360',
    title: 'BuildTwin360 – Construction Progress Intelligence & Digital Site Control Platform',
    shortDesc:
      'A construction progress intelligence platform focused on project coordination, site progress visibility, and digital site management — currently in development.',
    category: 'Enterprise Applications',
    categories: ['Enterprise Applications', 'Web Applications'],
    role: 'Project Lead / Development Team Lead',
    status: 'In Development',
    coverImage: 'images/project-buildtwin.jpg',
    techStack: ['React', 'Vite', 'React Router', 'Lucide React'],
    overview:
      'BuildTwin360 is focused on project coordination, site progress visibility, and digital site management. Only verified leadership contributions and the confirmed frontend setup are documented here.',
    features: [
      'Team coordination and sprint planning across development tracks.',
      'Task allocation, progress discussions, and phased delivery planning.',
      'Verified React, Vite, and React Router frontend scaffold.',
    ],
    contribution:
      'Led team coordination, sprint planning, task allocation, technical discussions, development planning, and ongoing project execution.',
    contributionBullets: [
      'Team coordination',
      'Sprint planning',
      'Task allocation',
      'Technical discussions',
      'Development planning',
      'Project execution',
    ],
    statusNote:
      'Status: Under active development. No unconfirmed backend modules or completed production deliverables are claimed here.',
    architecture: [
      { step: '01', title: 'Coordination', desc: 'Sprint goals and team task allocation.' },
      { step: '02', title: 'Planning', desc: 'Technical discussions and phased milestones.' },
      { step: '03', title: 'Frontend Setup', desc: 'Confirmed React + Vite + React Router structure.' },
      { step: '04', title: 'Execution', desc: 'Iterative review during active development.' },
    ],
    repos: [],
  },
];
