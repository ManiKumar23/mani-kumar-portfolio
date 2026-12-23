export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  icon: 'workflow' | 'webhook' | 'layers' | 'code';
  skills: string[];
}

export interface ProjectItem {
  id: 'jhr-chocolate' | 'servicenow-itsm';
  title: string;
  status: 'Completed' | 'Hands-on Practice';
  category: string;
  description: string;
  scopeNote?: string;
  features: string[];
  stack: string[];
  backdropSrc: string;
  backdropAlt: string;
}

export const PORTFOLIO_CONFIG = {
  /**
   * Set to a verified PDF URL (e.g. "/resume.pdf") to enable the Download Resume button.
   * Keep null to hide the button and prevent fake downloads.
   */
  RESUME_PDF_URL: null as string | null,

  /**
   * Set to a real GitHub profile URL (e.g. "https://github.com/username") to display GitHub links.
   * Keep null to hide GitHub icons cleanly.
   */
  GITHUB_URL: null as string | null,

  /**
   * Set to a real form backend or n8n webhook URL to enable live form submissions.
   * Keep null to display an honest configuration notice with a pre-filled email fallback.
   */
  CONTACT_ENDPOINT: null as string | null,
};

export const PROFILE = {
  name: 'Thiyyala Mani Kumar',
  shortBrand: 'Mani Kumar',
  title: 'AI Automation Engineer | ServiceNow Developer',
  headline: 'Building Intelligent Automation with AI & Workflow Engineering.',
  supportingText:
    "I'm passionate about building practical AI-powered solutions and workflow automations that solve real business problems. I work with n8n, AI agents, RAG-based knowledge retrieval, APIs, and ServiceNow ITSM workflows.",
  availability: 'Open to Opportunities',
  location: 'Eluru, Andhra Pradesh, India',
  phone: '6281263657',
  phoneHref: 'tel:+916281263657',
  email: 'manikumar99851@gmail.com',
  emailHref: 'mailto:manikumar99851@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mani-kumar-thiyyala-985941210',
  heroBackdrop: '/src/assets/images/mk_hero_backdrop_1797999314139.jpg',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS = [
  "I'm a technology enthusiast focused on AI automation and ServiceNow development. I have practical experience in building workflow automations, AI-powered customer support solutions, knowledge retrieval systems, and ITSM workflows.",
  'I enjoy connecting applications through APIs and webhooks, building useful AI agents, and simplifying repetitive business processes through automation.',
  'Alongside my employment experience as an Associate Analyst at GlobalLogic, I have focused on hands-on ServiceNow ITSM development and practical AI workflow automation projects using n8n, AI tools, and APIs.',
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'AI & Workflow Automation',
    description:
      'Connecting n8n workflows, AI agents, webhooks, and RAG knowledge bases to automate customer support and business tasks.',
    icon: 'workflow' as const,
  },
  {
    title: 'ServiceNow ITSM',
    description:
      'Hands-on Personal Developer Instance practice covering Incident, Problem, Change, Service Catalog, Flow Designer, and scripting.',
    icon: 'layers' as const,
  },
  {
    title: 'Practical Project Development',
    description:
      'Building real end-to-end projects cleanly while keeping a clear distinction between professional work and hands-on learning.',
    icon: 'wrench' as const,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    summary: 'Designing automated support flows, knowledge retrieval pipelines, and human-guided agent steps.',
    icon: 'workflow',
    skills: [
      'n8n',
      'AI Agents',
      'RAG (Retrieval-Augmented Generation)',
      'Pinecone Assistant',
      'Workflow Automation',
      'Prompt Engineering',
      'Human-in-the-Loop Workflows',
    ],
  },
  {
    id: 'apis-integrations',
    title: 'APIs & Integrations',
    summary: 'Connecting frontends, automation tools, and spreadsheets through reliable HTTP-based messaging.',
    icon: 'webhook',
    skills: [
      'REST APIs',
      'Webhooks',
      'HTTP Request',
      'JSON',
      'Google Sheets Integration',
      'API Integration',
    ],
  },
  {
    id: 'servicenow',
    title: 'ServiceNow',
    summary: 'Practiced hands-on inside a Personal Developer Instance to understand core ITSM processes.',
    icon: 'layers',
    skills: [
      'Incident Management',
      'Problem Management',
      'Change Management',
      'Service Catalog',
      'Record Producers',
      'Flow Designer',
      'Business Rules',
      'Client Scripts',
      'Script Includes',
      'GlideRecord',
      'REST Integrations',
    ],
  },
  {
    id: 'programming-tools',
    title: 'Programming & Tools',
    summary: 'Foundational coding and version-control skills supporting automation and platform development.',
    icon: 'code',
    skills: [
      'Python Fundamentals',
      'JavaScript Fundamentals',
      'React Fundamentals',
      'Git and GitHub',
    ],
  },
];

export const CURRENTLY_LEARNING = [
  {
    name: 'Model Context Protocol (MCP)',
    note: 'Exploring standard patterns for connecting tools and context sources to AI workflows.',
  },
  {
    name: 'Multi-Agent Systems',
    note: 'Studying coordination patterns and guardrails across specialized agent workflows.',
  },
];

export const EXPERIENCE = {
  company: 'GlobalLogic',
  position: 'Associate Analyst',
  duration: 'April 2024 – December 2025',
};

export const SERVICENOW_EXPERIENCE = {
  heading: 'ServiceNow ITSM Experience',
  subtitle: 'Hands-on ServiceNow Development & ITSM Workflow Implementation',
  label: 'Hands-on Development · Personal Developer Instance (Not GlobalLogic Employment)',
  description:
    'Developed practical knowledge and hands-on experience in ServiceNow ITSM by configuring platform features and implementing workflows in a ServiceNow Personal Developer Instance.',
  technicalExperience: [
    'Incident Management and lifecycle configuration.',
    'Problem Management and troubleshooting workflows.',
    'Change Management and approval processes.',
    'Service Catalog and Record Producers.',
    'Employee Onboarding catalog implementation.',
    'Flow Designer automation.',
    'Business Rules and Client Scripts.',
    'Script Includes and GlideRecord.',
    'REST API integration practice.',
    'Approval and notification workflows.',
    'SLA concepts and ITSM process understanding.',
  ],
  onboardingHighlight: {
    title: 'Employee Onboarding Catalog Workflow',
    summary:
      'Built an Employee Onboarding service catalog implementation where catalog submissions trigger automated onboarding tasks routed to HR, IT, and administration teams.',
    teams: [
      {
        name: 'HR Team',
        task: 'Automated onboarding task triggered on catalog submission for employee records and joining readiness.',
      },
      {
        name: 'IT Team',
        task: 'Automated fulfillment task created to coordinate system, account, and technical setup.',
      },
      {
        name: 'Administration',
        task: 'Automated task generated to track workspace and general administrative onboarding steps.',
      },
    ],
  },
  backdropSrc: '/src/assets/images/servicenow_backdrop_1797999313037.jpg',
  backdropAlt: 'Abstract dark slate isometric blueprint grid representing ServiceNow ITSM workflows',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jhr-chocolate',
    title: 'JHR Chocolate – AI-Powered Business Automation',
    status: 'Completed',
    category: 'AI Automation & Web Integration',
    description:
      'Developed a premium business website for JHR Chocolate and integrated AI-powered customer support automation using n8n. Connected an AI agent with Pinecone Assistant to retrieve product and business information from a knowledge base.',
    features: [
      'Premium business website with product catalogue.',
      'AI-powered customer support chatbot.',
      'RAG-based knowledge retrieval using Pinecone Assistant.',
      'n8n workflow automation.',
      'Product and offer information retrieval.',
      'Customer enquiry and contact form automation.',
      'Google Sheets integration for customer information.',
      'Webhook-based communication between website and automation workflows.',
    ],
    stack: [
      'n8n',
      'AI Agents',
      'Pinecone Assistant',
      'RAG',
      'React',
      'Webhooks',
      'Google Sheets',
      'REST APIs',
    ],
    backdropSrc: '/src/assets/images/jhr_workflow_backdrop_1797999312987.jpg',
    backdropAlt: 'Abstract dark navy flowing ribbon texture illustrating automated data workflows',
  },
  {
    id: 'servicenow-itsm',
    title: 'ServiceNow ITSM – Hands-on Practice Project',
    status: 'Hands-on Practice',
    category: 'Personal Developer Instance Practice',
    scopeNote:
      'Hands-on learning and practice project completed in a ServiceNow Personal Developer Instance — not professional employment experience.',
    description:
      'Built and practiced ServiceNow ITSM workflows in a Personal Developer Instance to understand real-world IT service management processes and platform development.',
    features: [
      'Incident Management.',
      'Problem Management.',
      'Change Management.',
      'Employee Onboarding Service Catalog.',
      'Catalog variables and record producer concepts.',
      'Flow Designer automation.',
      'Approval workflows.',
      'Business Rules and Client Scripts.',
      'REST API integration practice.',
    ],
    stack: [
      'ServiceNow',
      'ITSM',
      'Flow Designer',
      'JavaScript',
      'Business Rules',
      'Client Scripts',
      'REST APIs',
    ],
    backdropSrc: '/src/assets/images/servicenow_backdrop_1797999313037.jpg',
    backdropAlt: 'Abstract dark slate isometric blueprint grid representing ServiceNow ITSM architecture',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Mechanical Engineering',
  institution: 'Eluru College of Engineering and Technology',
  graduationYear: '2021',
};
