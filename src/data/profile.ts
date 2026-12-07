export interface ProjectItem {
  id: string;
  title: string;
  event: string;
  achievement: string;
  date: string;
  summary: string;
  contribution: string;
  collaborators?: string;
  highlights?: string[];
  technologies: string[];
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: 'Hackathon' | 'Simulation' | 'Workshop';
  description: string;
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  institution: string;
  connections: string;
  followers: string;
  linkedinUrl: string;
  typingRoles: string[];
  motto: string;
  aboutParagraphs: string[];
  stats: Array<{ value: string; label: string }>;
  marqueeItems: string[];
  highlights: Array<{ kicker: string; title: string; detail: string }>;
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  connectedApps: string[];
}

export const PROFILE_DATA: ProfileData = {
  name: 'Deeksha S',
  headline: 'Student at PSN Engineering College',
  location: 'Tirunelveli, Tamil Nadu, India',
  institution: 'PSN Engineering College',
  connections: '142 connections',
  followers: '147 followers',
  linkedinUrl: 'https://www.linkedin.com/in/deeksha-s-05359b438/',
  typingRoles: [
    'Computer Science Student',
    'Full-Stack Developer',
    'Python & Cloud Explorer',
    'AI Hackathon Builder',
  ],
  motto: 'Learn. Explore. Create.',
  aboutParagraphs: [
    "I'm a Computer Science and Engineering student who enjoys turning curiosity into practical learning and ideas into something I can build.",
    "I'm currently exploring Full Stack Development and Python, while gradually expanding my understanding of cloud technologies and modern software development. Through hands-on Google Cloud labs and challenge environments, I've had the opportunity to explore cloud services beyond just theoretical concepts.",
    "For me, learning technology is not simply about collecting skills — it's about understanding how things work, experimenting with them, and using that knowledge to create something meaningful. I'm continuously working on strengthening my technical foundation, problem-solving approach, and ability to learn independently.",
    "I'm open to opportunities that allow me to learn from real-world challenges, collaborate with others, and grow through practical experience as I build my path in software development.",
  ],
  stats: [
    { value: '33rd / 329', label: 'Neural Storm 2026 Rank' },
    { value: 'Top 25', label: 'RevHack 2026 Project' },
    { value: '4', label: 'Licenses & Certifications' },
    { value: '142', label: 'LinkedIn Connections' },
  ],
  marqueeItems: [
    'PSN Engineering College',
    'Neural Storm 2026 · JNTUH',
    'RevHack 2026 · Top 25',
    'Google Agent Development Kit',
    'Google Cloud Platform',
    'StartupTN Vibe Coding 2026',
    'Scaler Data Science Masterclass',
    'Tata GenAI Data Analytics',
    'Deloitte Data Analytics',
    'Python',
    'Full-Stack Development',
    'Microsoft Power BI',
  ],
  highlights: [
    {
      kicker: 'Neural Storm 2026 · JNTUH',
      title: '33rd of 329 Projects',
      detail:
        'Ranked 33rd on the official leaderboard at the National-Level Python AI/ML Hackathon with SensorTrust AI.',
    },
    {
      kicker: 'RevHack 2026 · Polygnan Foundation',
      title: 'Top 25 Project · Team Zenvora',
      detail:
        'Selected among the Top 25 Projects for EdgeGuard AI, an AI-powered PC monitoring and troubleshooting platform.',
    },
    {
      kicker: 'Google Credential',
      title: 'Engineer AI Agents with ADK',
      detail:
        'Issued Aug 2026 (Credential ID: 27097784) alongside hands-on Google Cloud Platform challenge labs.',
    },
  ],
  skillGroups: [
    {
      category: 'Core & Top Skills',
      description:
        'Primary focus areas highlighted on LinkedIn across software engineering, cloud, and analytics.',
      items: [
        'Python (Programming Language)',
        'Full-Stack Development',
        'Google Cloud Platform (GCP)',
        'Microsoft Power BI',
        'Data Analysis',
      ],
    },
    {
      category: 'Backend, Web & Databases',
      description:
        'Hands-on web engineering capabilities built across hackathons and full-stack deployments.',
      items: [
        'Flask',
        'MongoDB',
        'REST APIs',
        'Authentication & Risk Detection',
        'Frontend & Backend Integration',
        'Testing, Debugging & Deployment',
      ],
    },
    {
      category: 'AI, ML & Data Analytics',
      description:
        'Applied AI agent engineering, anomaly detection, and business analytics simulations.',
      items: [
        'Artificial Intelligence & Machine Learning',
        'Agent Development Kit (ADK)',
        'Generative AI',
        'Anomaly Detection',
        'Exploratory Data Analysis (EDA)',
        'Forensic Technology',
        'Business Reporting & Data Storytelling',
      ],
    },
    {
      category: 'Connected Tools',
      description: 'Development and creative tools linked to the LinkedIn profile.',
      items: [
        'GitHub Copilot',
        'Replit Agent',
        'Adobe Express',
        'Wispr Flow',
      ],
    },
  ],
  projects: [
    {
      id: 'edgeguard-ai',
      title: 'EdgeGuard AI',
      event: 'RevHack 2026 · Polygnan Foundation (Team Zenvora)',
      achievement: 'Top 25 Project',
      date: 'Nov 2026',
      summary:
        "An AI-powered PC monitoring and troubleshooting platform that helps users monitor their computer's health and performance in real time, identify unusual system behavior, and understand potential performance issues.",
      contribution:
        'Primarily worked on backend development, database integration, testing, debugging, and deployment of the application.',
      collaborators: 'Sanjana Nandhakumar, Shruti Khanduja (Team Zenvora)',
      highlights: [
        'CPU and memory usage tracking',
        'Disk utilization and network activity',
        'System performance and health monitoring',
        'Anomaly detection and alerts',
        'Diagnosis and recovery history',
      ],
      technologies: ['Python', 'Flask', 'MongoDB', 'AI / ML', 'Web Development'],
      liveUrl: 'https://lnkd.in/gFFyFq_F',
    },
    {
      id: 'sensortrust-ai',
      title: 'SensorTrust AI',
      event: 'Neural Storm 2026 · JNTUH National-Level Python AI/ML Hackathon',
      achievement: '33rd Place among 329 Projects',
      date: 'Nov 2026',
      summary:
        'Focused on improving sensor reliability through intelligent monitoring, anomaly detection, and AI-powered analysis.',
      contribution:
        'Gained hands-on experience across frontend and backend development, database integration, testing, and deployment.',
      collaborators: 'Sanjana Nandakumar',
      highlights: [
        'Intelligent sensor monitoring',
        'Anomaly detection',
        'AI-powered reliability analysis',
      ],
      technologies: [
        'Python',
        'AI / ML',
        'Frontend & Backend',
        'Database Integration',
        'Deployment',
      ],
      liveUrl: 'https://lnkd.in/gwkJY8Gd',
    },
    {
      id: 'bankguard',
      title: 'BankGuard',
      event: '24-Hour Inter-College Hackathon',
      achievement: 'Functional 24-Hour MVP',
      date: 'Oct 2026',
      summary:
        'A web-based banking security solution designed to identify suspicious transactions and strengthen financial security.',
      contribution:
        'Built backend services and REST APIs under a 24-hour deadline, focusing on authentication, databases, real-time debugging, and risk detection.',
      highlights: [
        'Suspicious transaction identification',
        'REST API architecture & authentication',
        'Database integration & risk detection',
      ],
      technologies: [
        'Backend Development',
        'REST APIs',
        'Authentication',
        'Databases',
        'Risk Detection',
      ],
    },
  ],
  experiences: [
    {
      id: 'neural-storm',
      title: 'Hackathon Participant & Developer — SensorTrust AI',
      organization: 'Neural Storm 2026 · JNTUH',
      date: 'Nov 2026',
      category: 'Hackathon',
      description:
        'Participated in the National-Level Python AI/ML Hackathon organised by students of Jawaharlal Nehru Technological University Hyderabad (JNTUH), placing 33rd among 329 projects on the official leaderboard.',
      highlights: [
        'Frontend & backend development',
        'Database integration, testing & deployment',
      ],
    },
    {
      id: 'revhack',
      title: 'Backend Developer — EdgeGuard AI (Team Zenvora)',
      organization: 'RevHack 2026 · Polygnan Foundation',
      date: 'Oct – Nov 2026',
      category: 'Hackathon',
      description:
        'Developed EdgeGuard AI, an AI-powered PC monitoring and troubleshooting platform selected among the Top 25 Projects at RevHack 2026.',
      highlights: [
        'Backend development with Python, Flask & MongoDB',
        'Database integration, debugging & deployment',
      ],
    },
    {
      id: 'scaler-ds',
      title: 'Transition from Non-Data Science to Data Science Roles',
      organization: 'Scaler Masterclass',
      date: 'Nov 5, 2026',
      category: 'Workshop',
      description:
        'Participated in the Scaler Masterclass exploring Data Science transition pathways, evolving domain opportunities, and required foundational skills.',
    },
    {
      id: 'vibe-coding',
      title: 'Vibe Coding Workshop 2026',
      organization: 'StartupTN & Google for Developers · NICHE, Kumaracoil',
      date: 'Oct 30, 2026',
      category: 'Workshop',
      description:
        'Explored AI-powered coding and transforming innovative ideas into digital products, with insights from Mr. M. Senthil Kumar, Google Developer Expert at Google for Developers.',
    },
    {
      id: 'bankguard-hack',
      title: '24-Hour Inter-College Hackathon — BankGuard',
      organization: 'Inter-College Hackathon',
      date: 'Oct 2026',
      category: 'Hackathon',
      description:
        'Collaborated for 24 hours to build BankGuard, a functional web-based banking security MVP for detecting suspicious transactions.',
      highlights: [
        'Backend development & REST APIs',
        'Authentication, databases & risk detection',
      ],
    },
    {
      id: 'tata-forage',
      title: 'GenAI Powered Data Analytics Job Simulation',
      organization: 'Tata · Forage',
      date: 'Sep 2026',
      category: 'Simulation',
      description:
        'Completed practical data analytics and Generative AI tasks focused on business decision-making and responsible AI.',
      highlights: [
        'Exploratory Data Analysis & risk profiling',
        'Predicting customer delinquency using AI',
        'Business reporting & data storytelling',
        'Designing an AI-driven collections strategy',
      ],
    },
    {
      id: 'deloitte-forage',
      title: 'Data Analytics Job Simulation',
      organization: 'Deloitte · Forage',
      date: '2026',
      category: 'Simulation',
      description:
        'Completed practical tasks in Data Analysis and Forensic Technology, applying analytical thinking to real-world business scenarios.',
    },
  ],
  education: [
    {
      id: 'psn-be',
      institution: 'PSN Engineering College',
      degree: 'Bachelor of Engineering, Computer Science',
      period: '2024 – 2028',
    },
    {
      id: 'psn-cse',
      institution: 'PSN Engineering College',
      degree: 'Computer Science and Engineering',
      period: '2024 – Present',
    },
  ],
  certifications: [
    {
      id: 'google-adk',
      title: 'Engineer AI Agents with Agent Development Kit (ADK)',
      issuer: 'Google',
      issuedDate: 'Issued Aug 2026',
      credentialId: '27097784',
    },
    {
      id: 'eyfi-revhack',
      title: 'REVHACK',
      issuer: 'EYFI',
      issuedDate: 'Issued Nov 2026',
      credentialId: '95a4175e-55f9-412a-abe6-ed375805fd9a',
    },
    {
      id: 'forage-tata',
      title: 'Tata - GenAI Powered Data Analytics Job Simulation',
      issuer: 'Forage',
      issuedDate: 'Sep 2026',
    },
    {
      id: 'forage-deloitte',
      title: 'Deloitte Data Analytics Job Simulation',
      issuer: 'Forage',
      issuedDate: '2026',
    },
  ],
  connectedApps: ['Adobe Express', 'Wispr Flow', 'GitHub Copilot', 'Replit Agent'],
};
