// Central content store — edit here to update copy across the whole site.

export const profile = {
  name: "Alvin Ndungu",
  tagline: "Software Engineer · Full-Stack Development · Mobile Applications · AI Integration",
  location: "Nairobi, Kenya",
  phone: "+254 799 328 483",
  email: "alvinndunguk@gmail.com",
  linkedin: "https://linkedin.com/in/alvinndunguk",
  github: "https://github.com/alvnka",
  availability: "Available for new challenges",
  heroTitlePrimary: "Turning ideas into",
  heroTitleSecondary: "software that works.",
  heroSubtitle:
    "I'm Alvin Ndungu, a Software Engineer helping businesses get more out of technology by building digital products, applications and systems that solve real-world problems. I work across the product development journey — from understanding requirements and shaping technical solutions to building, integrating and deploying software. Whether you're looking to establish your business online, strengthen an existing engineering team or bring an entirely new product to life, I can help make it happen.",
  summary:
    "I am a software engineer and digital product builder with practical experience across web and mobile applications, backend systems, cloud infrastructure and integrations. I can work alongside an existing engineering team or take responsibility for delivering a complete software product.",
  philosophy:
    "I build software around real needs, practical constraints and measurable outcomes. My approach combines technical depth with clear communication, so ideas can move from an initial conversation to a dependable working product.",
};

export const stats = [
  { value: "3+", label: "Years Experience", caption: "Building and maintaining software across mobile, web and backend platforms." },
  { value: "18K+", label: "Mobile Downloads", caption: "Combined downloads across mobile applications on Google Play and the App Store." },
  { value: "Full Stack", label: "Product Delivery", caption: "From architecture and integrations to deployment and ongoing maintenance." },
];

export const services = [
  {
    title: "Get your business online",
    description:
      "Establish a professional digital presence with a website that presents your business clearly and makes it easy for people to enquire or get in touch.",
    items: [
      "Business websites and landing pages",
      "Online business profiles and service showcases",
      "Contact, enquiry and booking functionality",
      "Website maintenance and improvements",
    ],
  },
  {
    title: "Build systems that do more",
    description:
      "Improve an existing product or operation through tailored web and mobile applications, backend systems and practical integrations.",
    items: [
      "Web and mobile applications",
      "Business and operational platforms",
      "Backend systems, APIs and integrations",
      "Workflow automation and maintenance",
    ],
  },
  {
    title: "Bring us your idea",
    description:
      "Take a product from an early idea to a working system, with one technical partner coordinating the discovery, build and ongoing improvements.",
    items: [
      "Requirements and solution planning",
      "Architecture, UI/UX and development",
      "Frontend, backend, mobile and infrastructure",
      "Testing, deployment and maintenance",
    ],
  },
];

export const skillGroups = [
  {
    title: "Backend Architecture",
    icon: "storage",
    skills: ["Python (Django)", "Node.js", "MongoDB", "Systems Design", "REST APIs"],
  },
  {
    title: "Full-Stack Interface",
    icon: "devices",
    skills: ["React", "React Native", "TypeScript", "Tauri (Rust)", "Firebase"],
  },
  {
    title: "ML & Research",
    icon: "psychology",
    skills: ["Model Training", "Data Curation", "scikit-learn", "TensorFlow/Keras", "AI Research"],
    featured: ["Model Training", "TensorFlow/Keras"],
  },
];

export const techStack = {
  development: [
    "Python",
    "TypeScript",
    "JavaScript",
    "Rust",
    "Node.js",
    "React",
    "React Native",
    "Django",
  ],
  hosting: [
    "AWS",
    "Google Cloud",
    "Nginx",
    "Gunicorn",
    "pm2",
  ],
  databases: [
    "MongoDB",
    "PostgreSQL",
    "Firebase Realtime DB",
    "Cloud Firestore",
  ],
  storage: [
    "Amazon S3",
    "Google Cloud Storage",
    "Firebase Storage",
  ],
  payments: [
    "Stripe",
    "Google Pay",
    "Apple Pay",
    "M-Pesa",
  ],
  ai: [
    "LLM Integrations",
    "RAG",
    "AI Assistants",
    "Workflow Automation",
  ],
};

export const experience = [
  {
    role: "Freelance Software Engineer",
    company: "Independent Contract Engagements",
    period: "August 2026 — Present",
    summary: "Automation, systems auditing, maintenance and feature delivery",
    bullets: [
      "Engaged on contract to deliver workflow automation and improve operational efficiency across existing systems.",
      "Conducted system audits to identify technical, architectural and maintenance concerns.",
      "Performed debugging and maintenance across production applications.",
      "Delivered new features and enhancements within established codebases.",
      "Worked across both modern applications and legacy systems, preserving existing behavior while introducing improvements.",
    ],
    tags: ["Automation", "System Audits", "Maintenance", "Debugging", "Legacy Systems"],
  },
  {
    role: "Software Engineer & Product Manager",
    company: "iZola Limited",
    period: "August 2023 — August 2026",
    summary: "Technical ownership across mobile, backend systems, integrations and production delivery",
    bullets: [
      "Led engineering work across a React Native and backend product platform from development through production.",
      "Architected and maintained APIs and backend services for subscription and operational workflows.",
      "Integrated payment, authentication, cloud and monitoring capabilities.",
      "Supported generative AI features and retrieval workflows within the product.",
      "Managed release processes and contributed to product decisions, prioritisation and technical architecture.",
      "Worked across AWS and Google Cloud infrastructure to support dependable deployments.",
    ],
    tags: ["React Native", "Django", "Node.js", "AWS", "GCP", "Stripe"],
  },
  {
    role: "ML Research Engineer",
    company: "Vitafluence AI",
    period: "September 2024 — April 2025",
    summary: "Contributed to applied AI research, data preparation and model evaluation",
    bullets: [
      "Sourced, cleaned and curated datasets for model training and evaluation.",
      "Trained and iterated on machine learning models while tracking experiments and performance.",
      "Contributed to applied research on AI compliance and research documentation.",
      "Collaborated with a research team to translate findings into practical engineering recommendations.",
    ],
    tags: ["Model Training", "Data Curation", "AI Compliance", "EU AI Act"],
  },
];

export const allProjects = [
  {
    number: "01",
    title: "Xaidi",
    category: "Mobile Application · Backend Engineering · AI Integration",
    description:
      "A digital wellbeing companion designed to support caregivers and families of neurodivergent individuals, particularly those supporting children with autism spectrum disorder (ASD) and ADHD.",
    overview:
      "Xaidi brings together resources, tools and intelligent assistance to help caregivers navigate their caregiving journey and access relevant information.",
    highlightsLabel: "What it does",
    highlights: [
      "Provides an AI-powered conversational assistant for relevant information and guidance.",
      "Uses retrieval-augmented generation (RAG) for context-aware responses from curated sources.",
      "Helps users organise activities, tasks and schedules.",
      "Supports natural-language interactions for creating and managing tasks and calendar events.",
      "Provides reporting assistance and other tools for caregiving workflows.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I was involved in taking the platform from development through production, contributing across application architecture, mobile development, backend engineering, infrastructure and product delivery.",
    contributionHighlights: [
      "Developing and maintaining the mobile application.",
      "Building and integrating backend APIs and services.",
      "Implementing AI-powered assistants and retrieval workflows.",
      "Integrating payment services and subscription management.",
      "Working on authentication, cloud infrastructure and application monitoring.",
      "Managing application builds, deployment and release processes.",
      "Contributing to technical architecture and product decisions.",
    ],
    impactLabel: "Impact",
    impact:
      "The mobile applications reached over 18,000 combined downloads across Google Play and the Apple App Store.",
    tags: [
      "React Native",
      "TypeScript",
      "Python",
      "Django",
      "Node.js",
      "MongoDB",
      "Firebase",
      "AWS",
      "Google Cloud",
      "ChromaDB",
      "Stripe",
      "RevenueCat",
    ],
  },
  {
    number: "02",
    title: "iZola",
    category: "Product Engineering · Mobile · Backend · Service Integrations",
    description:
      "A digital platform designed to make therapy services more accessible to families of neurodivergent children.",
    overview:
      "It supports therapy through virtual sessions, home-based services and in-person therapy centres, enabling interactions between clients, therapists, administrators and service providers.",
    highlightsLabel: "What it does",
    highlights: [
      "Supports access to therapy services.",
      "Facilitates the management of clients and therapy-related activities.",
      "Provides operational tools for therapists and administrators.",
      "Supports branch-level and service-level management.",
      "Provides administrative visibility into reporting and financial operations.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I contributed to engineering and development across application functionality, backend services, integrations and operational tools.",
    contributionHighlights: [
      "Built application features and developed APIs.",
      "Implemented integrations and supported platform infrastructure.",
    ],
    impactLabel: undefined,
    impact: undefined,
    tags: [
      "React Native",
      "React",
      "Python",
      "Django",
      "Node.js",
      "MongoDB",
      "Firebase",
      "AWS",
      "Google Cloud",
    ],
  },
  {
    number: "03",
    title: "Nauli",
    category: "Product Development · Web Application · Financial Workflows",
    description:
      "A transport revenue management system designed for matatu SACCOs.",
    overview:
      "Nauli improves visibility and accountability across vehicle revenue, owner and staff management, and fleet financial activity through structured relationships between SACCOs, owners, drivers and conductors.",
    highlightsLabel: "What it does",
    highlights: [
      "Enables SACCO administrators to onboard vehicle owners and staff.",
      "Allows owners to manage multiple vehicles under a SACCO.",
      "Provides SACCO-wide visibility into revenue collected across vehicles.",
      "Gives vehicle owners access to revenue information for their vehicles.",
      "Supports fare collection through SACCO-managed M-Pesa payment channels.",
      "Implements configurable revenue thresholds for operating expenses.",
      "Introduces approval workflows for payments to drivers and conductors.",
      "Provides transaction records and financial reporting.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I co-developed Nauli, working on frontend architecture, application workflows, authentication and overall system design.",
    contributionHighlights: [
      "Translates real-world transport operations into structured application functionality.",
      "Designs permissions, financial records and interactions across different user roles.",
    ],
    impactLabel: "The problem it addresses",
    impact:
      "SACCOs need better visibility and accountability around vehicle revenue. Nauli centralises processes that owners can currently only monitor through manual reporting.",
    tags: [
      "React",
      "TypeScript",
      "Material UI",
      "Firebase",
      "PostgreSQL",
      "Progressive Web Apps",
    ],
  },
  {
    number: "04",
    title: "ReturnTrip",
    category: "Backend Engineering · System Architecture · Logistics",
    description:
      "A marketplace for unused transport capacity on return journeys.",
    overview:
      "ReturnTrip connects businesses and individuals who need to transport cargo with transport providers who have available capacity after deliveries.",
    highlightsLabel: "What it does",
    highlights: [
      "Allows providers to publish available vehicle capacity.",
      "Enables customers to submit cargo transportation requests.",
      "Supports organisation and membership management.",
      "Provides role-based permissions for platform users.",
      "Allows customers to specify cargo requirements and budgets.",
      "Supports availability and vehicle management.",
      "Facilitates matching cargo requests with available transport capacity.",
      "Provides structured transport briefs when requests are accepted.",
    ],
    contributionLabel: "My contribution",
    contribution:
      "I am responsible for the technical design and development, with particular focus on backend architecture, data modelling, authentication, authorisation and API development.",
    contributionHighlights: [
      "Designs clear separation between organisations, users, permissions, vehicles, availability and cargo requests.",
    ],
    impactLabel: "The problem it addresses",
    impact:
      "Transport providers lose potential revenue when vehicles return without cargo, while customers struggle to find affordable transport for smaller or unconventional cargo requirements.",
    tags: [
      "Go",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Firebase Authentication",
    ],
  },
];

export const projects = [
  "Nauli",
  "ReturnTrip",
  "Xaidi",
  "iZola",
].map((title, index) => {
  const project = allProjects.find((item) => item.title === title);

  if (!project) {
    throw new Error(`Missing project data for ${title}`);
  }

  return {
    ...project,
    number: String(index + 1).padStart(2, "0"),
  };
});

export const certifications = [
  {
    title: "EU AI Act Essentials",
    issuer: "KI-Campus (Stifterverband)",
    date: "April 2025",
    description:
      "Covers EU AI Act fundamentals, risk classification, stakeholder obligations, implementation timelines, and practical compliance scenarios.",
  },
  {
    title: "ICDL Certificate",
    issuer: "Daystar University",
    date: "August 2019",
    description:
      "Covered Microsoft Office suite, desktop publishing principles, and introductory .NET development for desktop applications.",
  },
];

export const education = [
  {
    period: "Sep 2019 — Dec 2023",
    title: "B.Sc. Computer Science",
    institution: "Kabarak University",
    description: "Second Class",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
