import {
  AboutData,
  ContactData,
  EducationItem,
  ExperienceItem,
  HeroData,
  NavItem,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from './portfolio.types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA: HeroData = {
  name: 'Hari Prasath',
  role: 'Front-End Architect & UI Engineer',
  availabilityBadge: 'Available for Front-End Architecture',
  headline: 'Engineering resilient interfaces with precision & motion.',
  subheadline:
    'Coimbatore-based Front-End Developer specializing in React, Next.js, Vue.js, interactive data visualization, and scalable design systems.',
  portraitSrc: '/images/Hari.jpeg',
  resumeSrc: '/HARI-RESUME.pdf',
  metrics: [
    { value: '3+ Yrs', label: 'Production Front-End', accent: 'teal' },
    { value: '10+', label: 'Shipped Web Apps', accent: 'purple' },
    { value: '95%', label: 'React & UI Mastery', accent: 'orange' },
    { value: '100%', label: 'Type-Safe Delivery', accent: 'emerald' },
  ],
};

export const ABOUT_DATA: AboutData = {
  eyebrow: 'Engineering Profile',
  title: 'Crafting high-clarity web products from architecture to pixel.',
  bio: 'I design and build modular front-end applications with React, Next.js, and Vue.js—turning complex enterprise workflows, AI dashboards, and geospatial maps into fast, accessible interfaces.',
  secondaryBio:
    'Currently contributing at Montbleu Technologies in Coimbatore, collaborating across product, design, and backend teams using Jira, GitHub CI workflows, and rigorous unit testing.',
  location: 'Coimbatore, India',
  currentCompany: 'Montbleu Technologies',
  focusAreas: [
    'App Router & SSR Performance',
    'Design Systems & Accessibility',
    'Interactive Charts & Maps (D3 / ECharts)',
    'Unit Testing & Clean Architecture',
  ],
  expertise: [
    {
      id: 'frontend',
      title: 'Front-End Architecture',
      summary:
        'Building dynamic, maintainable SPAs and SSR applications with React.js, Next.js, Vue.js, and Redux state orchestration.',
      highlight: 'React · Next.js · Vue.js',
      iconKey: 'code',
    },
    {
      id: 'systems',
      title: 'Data Viz & UI Systems',
      summary:
        'Delivering expressive dashboards and spatial interfaces using Tailwind CSS, Ant Design, Material UI, D3.js, ECharts, and Maps APIs.',
      highlight: 'D3.js · ECharts · Tailwind',
      iconKey: 'layers',
    },
    {
      id: 'workflow',
      title: 'Agile Delivery & Quality',
      summary:
        'Streamlining sprint execution in Jira, maintaining clean pull-request pipelines on GitHub, and enforcing reliability via unit testing.',
      highlight: 'Unit Tests · GitHub · Jira',
      iconKey: 'git',
    },
  ],
  languages: [
    { name: 'Tamil', proficiency: 99, levelLabel: 'Native' },
    { name: 'English', proficiency: 90, levelLabel: 'Professional' },
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'SaaS & AI',
  'Enterprise',
  'E-Commerce & Travel',
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'motivai-app',
    title: 'MotivAI Platform',
    category: 'SaaS & AI',
    summary:
      'AI-powered productivity and motivation SaaS application featuring interactive analytics, responsive dashboards, and streamlined onboarding.',
    impact: 'Delivered modular React components and state flows powering both the core web app and marketing site.',
    role: 'Front-End Developer',
    year: '2023 – 2024',
    featured: true,
    accentColor: 'teal',
    technologies: ['React.js', 'JavaScript', 'REST API', 'Tailwind CSS'],
    highlights: [
      'Engineered reusable dashboard widgets and form workflows',
      'Optimized bundle splitting and responsive breakpoints across viewports',
      'Collaborated on matching product web application and landing experience',
    ],
  },
  {
    id: 'my-hire-cloud',
    title: 'My Hire Cloud',
    category: 'SaaS & AI',
    summary:
      'Cloud recruitment and talent workflow suite enabling hiring teams to screen candidates, manage pipelines, and review structured insights.',
    impact: 'Built high-density recruitment tables, filter panels, and multi-step candidate flows in React.',
    role: 'Front-End Developer',
    year: '2022 – 2023',
    featured: true,
    accentColor: 'purple',
    technologies: ['React.js', 'Redux', 'Ant Design', 'REST API'],
    highlights: [
      'Implemented role-based candidate views and real-time search filters',
      'Standardized UI patterns across hiring pipeline stages',
    ],
  },
  {
    id: 'queglider',
    title: 'QueGlider',
    category: 'SaaS & AI',
    summary:
      'Modern cloud-hosted web application focused on fast queue orchestration and responsive operational status monitoring.',
    impact: 'Shipped clean, low-latency React interfaces deployed on Azure Static Web Apps.',
    role: 'Front-End Developer',
    year: '2023 – 2024',
    featured: false,
    accentColor: 'orange',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'Azure SWA'],
    highlights: [
      'Built responsive queue status views with crisp visual hierarchy',
      'Integrated RESTful status polling and error boundary handling',
    ],
  },
  {
    id: 'firmsanad',
    title: 'FirmSanad Business Setup',
    category: 'Enterprise',
    summary:
      'Enterprise licensing and business incorporation portal streamlining company registration workflows across regulatory steps.',
    impact: 'Simplified multi-stage licensing forms and document verification statuses for business founders.',
    role: 'Front-End Developer',
    year: '2023',
    featured: false,
    accentColor: 'teal',
    technologies: ['React.js', '.NET API', 'Ant Design', 'Tailwind CSS'],
    highlights: [
      'Structured guided multi-step application forms with validation',
      'Designed clear progress tracking across compliance milestones',
    ],
  },
  {
    id: 'erp-software',
    title: 'Enterprise ERP Suite',
    category: 'Enterprise',
    summary:
      'Internal operations and resource planning web platform managing inventory, billing workflows, and departmental reporting.',
    impact: 'Established core React component architecture and interactive reporting views over 15 months.',
    role: 'Front-End Developer',
    year: '2021 – 2022',
    featured: true,
    accentColor: 'purple',
    technologies: ['React.js', 'JavaScript', 'ECharts', 'Bootstrap'],
    highlights: [
      'Built interactive financial and operational data tables',
      'Integrated charting modules for management KPI tracking',
    ],
  },
  {
    id: 'jmm-technologies',
    title: 'JMM Technologies & ALSN',
    category: 'Enterprise',
    summary:
      'Corporate digital services and certified document translation platforms connecting enterprise clients with turnaround tracking.',
    impact: 'Delivered responsive service portals backed by .NET APIs and Ant Design.',
    role: 'Front-End Developer',
    year: '2023',
    featured: false,
    accentColor: 'teal',
    technologies: ['React.js', '.NET', 'Ant Design', 'Tailwind CSS'],
    highlights: [
      'Created clean service showcase and client inquiry flows',
      'Unified typography and spacing across multi-page portals',
    ],
  },
  {
    id: 'tojjar-commerce',
    title: 'Tojjar Multi-Vendor Store',
    category: 'E-Commerce & Travel',
    summary:
      'Server-rendered multi-vendor e-commerce marketplace empowering independent merchants to launch storefronts and manage catalogs.',
    impact: 'Leveraged Next.js SSR for fast storefront rendering and SEO-friendly catalog discovery.',
    role: 'Front-End Developer',
    year: '2023',
    featured: false,
    accentColor: 'orange',
    technologies: ['Next.js SSR', 'Laravel API', 'Ant Design', 'Tailwind CSS'],
    highlights: [
      'Implemented SSR product listing and storefront detail views',
      'Built vendor dashboard tables and responsive cart experiences',
    ],
  },
  {
    id: 'fateh-otawix-spatay',
    title: 'Fateh & Otawix Travel Portals',
    category: 'E-Commerce & Travel',
    summary:
      'End-to-end travel booking, ticketing, hotel reservation, and hospitality discovery experiences built with React, Next.js, and MUI.',
    impact: 'Crafted high-conversion search and itinerary interfaces tailored for global travelers.',
    role: 'Front-End Developer',
    year: '2023',
    featured: false,
    accentColor: 'purple',
    technologies: ['Next.js', 'React.js', 'Material UI', 'Node.js'],
    highlights: [
      'Engineered multi-criteria itinerary filtering and booking cards',
      'Combined MUI data controls with Tailwind utility layouts',
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-queglider',
    companyOrProduct: 'QueGlider',
    role: 'Front-End Developer',
    period: '12/2023 – 01/2024',
    location: 'Coimbatore, India',
    description:
      'Built reactive user interfaces and operational dashboard views using React and modern JavaScript.',
    stack: ['React.js', 'JavaScript', 'Tailwind CSS'],
    status: 'Shipped',
  },
  {
    id: 'exp-motivai-web',
    companyOrProduct: 'MotivAI Website',
    role: 'Front-End Developer',
    period: '02/2023 – 01/2024',
    location: 'Coimbatore, India',
    description:
      'Engineered the public-facing MotivAI web experience with responsive layouts, crisp animations, and modular React sections.',
    stack: ['React.js', 'SCSS', 'Responsive UI'],
    status: 'Production',
  },
  {
    id: 'exp-motivai-app',
    companyOrProduct: 'MotivAI App',
    role: 'Front-End Developer',
    period: '09/2022 – 01/2024',
    location: 'Coimbatore, India',
    description:
      'Architected core web application views, state management, and API integrations for the MotivAI SaaS platform.',
    stack: ['React.js', 'Redux', 'REST API'],
    status: 'Production',
  },
  {
    id: 'exp-hirecloud',
    companyOrProduct: 'My Hire Cloud',
    role: 'Front-End Developer',
    period: '09/2022 – 11/2023',
    location: 'Coimbatore, India',
    description:
      'Developed talent acquisition workflows, candidate tables, and interactive filtering modules in React and JavaScript.',
    stack: ['React.js', 'JavaScript', 'Ant Design'],
    status: 'Production',
  },
  {
    id: 'exp-erp',
    companyOrProduct: 'ERP Software',
    role: 'Front-End Developer',
    period: '06/2021 – 09/2022',
    location: 'Coimbatore, India',
    description:
      'Delivered foundational enterprise modules, data visualization charts, and form workflows using React and JavaScript.',
    stack: ['React.js', 'JavaScript', 'ECharts'],
    status: 'Foundation',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-msc',
    institution: 'KG College of Arts and Science',
    degree: 'M.Sc. Software Systems',
    period: '2016 – 2021',
    score: '6.7 CGPA',
    detail: 'Five-year integrated postgraduate program in Software Systems in Coimbatore, focusing on software engineering and web technologies.',
  },
  {
    id: 'edu-hsc',
    institution: 'Sri Rangaswamy Naidu Higher Secondary School',
    degree: 'Higher Secondary (HSC)',
    period: '2014 – 2016',
    score: '79%',
    detail: 'Completed higher secondary education in Coimbatore with strong foundations in mathematics and computer science.',
  },
  {
    id: 'edu-sslc',
    institution: 'Swathanthra Higher Secondary School',
    degree: 'Secondary School (SSLC)',
    period: '2013 – 2014',
    score: '89%',
    detail: 'Completed secondary schooling in Coimbatore with academic distinction.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Core Stack',
  'UI & Design Systems',
  'Data Viz & Maps',
  'Engineering',
];

export const SKILLS_DATA: SkillItem[] = [
  { name: 'React.js', level: 95, category: 'Core Stack' },
  { name: 'Vue.js', level: 90, category: 'Core Stack' },
  { name: 'Next.js (App & SSR)', level: 84, category: 'Core Stack' },
  { name: 'Redux', level: 88, category: 'Core Stack' },
  { name: 'JavaScript (ES6+)', level: 94, category: 'Core Stack' },
  { name: 'Tailwind CSS', level: 92, category: 'UI & Design Systems' },
  { name: 'Ant Design', level: 90, category: 'UI & Design Systems' },
  { name: 'Material UI', level: 86, category: 'UI & Design Systems' },
  { name: 'HTML5 / CSS3 / SCSS', level: 95, category: 'UI & Design Systems' },
  { name: 'Bootstrap', level: 88, category: 'UI & Design Systems' },
  { name: 'D3.js', level: 82, category: 'Data Viz & Maps' },
  { name: 'ECharts', level: 88, category: 'Data Viz & Maps' },
  { name: 'ApexCharts & Google Charts', level: 85, category: 'Data Viz & Maps' },
  { name: 'Google Maps & HERE Maps API', level: 84, category: 'Data Viz & Maps' },
  { name: 'Unit Testing', level: 90, category: 'Engineering' },
  { name: 'REST API Integration', level: 92, category: 'Engineering' },
  { name: 'Git & GitHub', level: 90, category: 'Engineering' },
  { name: 'Jira & Agile Workflows', level: 88, category: 'Engineering' },
];

export const CONTACT_DATA: ContactData = {
  eyebrow: 'Start a Conversation',
  title: 'Let’s architect your next front-end experience.',
  subtitle:
    'Open to front-end engineering roles, architecture consulting, and collaborative product builds. Copy any direct channel or send a message below.',
  location: 'Coimbatore, India',
  company: 'Montbleu Technologies',
  availability: 'Open for select projects & roles',
  channels: [
    {
      key: 'email',
      label: 'Direct Email',
      value: 'hariprasathbest10@gmail.com',
      copyable: true,
    },
    {
      key: 'phone',
      label: 'Phone / WhatsApp',
      value: '+91 98426 66947',
      copyable: true,
    },
    {
      key: 'github',
      label: 'GitHub Handle',
      value: '@hariprasath7799',
      copyable: true,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn Profile',
      value: 'Hari Prasath (Coimbatore)',
      copyable: true,
    },
  ],
};
