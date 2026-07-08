export const SERVICES = [
  {
    slug: 'ai-chatbots',
    title: 'AI Chatbots',
    category: 'AI',
    description: 'Intelligent conversational agents that automate support, capture leads, and deliver seamless customer experiences with natural language understanding.',
    hero: {
      subtitle: 'Conversational AI',
      title: 'AI Chatbots for high-conversion customer journeys',
      summary: 'Build chat experiences that understand user intent, resolve complex questions, and scale customer support with enterprise-grade accuracy.',
      banner: 'from-blue-700 via-cyan-600 to-slate-900'
    },
    details: {
      fullDescription: 'AI Chatbots are designed to reduce friction, improve engagement, and automate customer interactions across web, mobile, and messaging platforms. We integrate LLMs, intent models, and custom knowledge bases to deliver intelligent conversations that feel naturally human.',
      technologies: ['OpenAI', 'LangChain', 'Node.js', 'React', 'Next.js', 'AWS Lambda'],
      process: [
        'Discovery and requirement mapping',
        'Conversation design and intent modeling',
        'LLM integration and custom prompt engineering',
        'Platform delivery across web and mobile channels',
        'Security validation and compliance review',
        'Launch, monitoring and continuous optimization'
      ],
      benefits: [
        '24/7 automated customer engagement',
        'Instant lead qualification and handoff',
        'Reduced support overhead and response time',
        'Consistent brand voice across touchpoints',
        'Scalable deployment for global audiences'
      ],
      timeline: [
        { phase: 'Week 1', detail: 'Discovery, user flows, and chatbot personality definition' },
        { phase: 'Week 2-3', detail: 'Data conditioning, intent framework, and backend integration' },
        { phase: 'Week 4', detail: 'Testing, optimization, and multi-channel deployment' }
      ],
      industries: ['FinTech', 'Healthcare', 'E-Commerce', 'SaaS', 'Logistics'],
      faqs: [
        { question: 'Can you integrate with my existing CRM?', answer: 'Yes. We connect chatbots to Salesforce, HubSpot, Zendesk, and custom CRMs through secure APIs.' },
        { question: 'What languages do the chatbots support?', answer: 'We support multi-language deployments with translation and localization tailored to your market.' },
        { question: 'How do you safeguard user data?', answer: 'We implement encryption, access controls, and data minimization to keep conversations secure and compliant.' }
      ]
    }
  },
  {
    slug: 'custom-software',
    title: 'Custom Software',
    category: 'Software',
    description: 'Bespoke enterprise-grade applications built to solve mission-critical business challenges with modern architecture and secure infrastructure.',
    hero: {
      subtitle: 'Tailored Engineering',
      title: 'Custom software designed for ambitious growth',
      summary: 'Deliver custom systems that scale, integrate, and evolve with your company. We focus on speed, resilience, and exceptional user experiences.',
      banner: 'from-violet-700 via-fuchsia-600 to-slate-900'
    },
    details: {
      fullDescription: 'From SaaS platforms to internal workflow automation, our custom software practice builds systems engineered for reliability, extensibility, and performance. We blend product strategy, design, and code to create software that drives measurable outcomes.',
      technologies: ['React', 'Node.js', 'Python', 'Django', 'PostgreSQL', 'Kubernetes'],
      process: [
        'Business model and user research',
        'System architecture and technical roadmap',
        'Design systems and interactive prototypes',
        'Agile development and iterative delivery',
        'Quality engineering and security testing',
        'Deployment, support, and product growth coaching'
      ],
      benefits: [
        'Fully aligned application strategy',
        'Clean, maintainable architecture',
        'Secure and scalable infrastructure',
        'High-performance user experience',
        'Clear handover and documentation'
      ],
      timeline: [
        { phase: 'Week 1-2', detail: 'Strategy, architecture, and prototype mapping' },
        { phase: 'Week 3-6', detail: 'Core development, API design, and integrations' },
        { phase: 'Week 7-8', detail: 'Testing, optimization, and production launch' }
      ],
      industries: ['Enterprise', 'Education', 'Logistics', 'Healthcare', 'Media'],
      faqs: [
        { question: 'How do you estimate project scope?', answer: 'We start with a discovery phase to understand your goals, then provide a transparent delivery roadmap and cost estimate.' },
        { question: 'Will I receive source code ownership?', answer: 'Yes. You retain full ownership and we hand over complete source code, documentation, and deployment access.' },
        { question: 'Do you provide post-launch support?', answer: 'We include support options for maintenance, monitoring, and iterative feature delivery after launch.' }
      ]
    }
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    category: 'Web',
    description: 'Modern web platforms with elite design, rapid performance, and seamless scalability for global digital experiences.',
    hero: {
      subtitle: 'Modern Web',
      title: 'High-performance web experiences for enterprise brands',
      summary: 'Create web applications that are fast, accessible, and built for conversion. We deliver polished interfaces backed by modern architecture and cloud-ready infrastructure.',
      banner: 'from-cyan-700 via-slate-900 to-indigo-800'
    },
    details: {
      fullDescription: 'We build web platforms that blend premium UI/UX with efficient engineering. From responsive marketing sites to complex dashboards, every project is optimized for speed, SEO, and exceptional usability.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel', 'AWS'],
      process: [
        'Visual strategy and interactive design',
        'Component-based development',
        'Performance tuning and SEO optimization',
        'Accessibility and cross-device validation',
        'Cloud deployment and monitoring',
        'Continuous enhancement and analytics review'
      ],
      benefits: [
        'Pixel-perfect brand expression',
        'Lightning fast performance',
        'Search-friendly architecture',
        'Device-agnostic user experience',
        'Easy future expansion'
      ],
      timeline: [
        { phase: 'Week 1', detail: 'Design system and landing experience definition' },
        { phase: 'Week 2-4', detail: 'Responsive build, animations, and CMS integration' },
        { phase: 'Week 5', detail: 'Launch readiness and analytics setup' }
      ],
      industries: ['SaaS', 'Finance', 'Retail', 'Professional Services', 'HealthTech'],
      faqs: [
        { question: 'Do you build mobile-first layouts?', answer: 'Yes. Every web experience is designed for mobile, tablet, and desktop with consistent speed and clarity.' },
        { question: 'Can you support global content?', answer: 'Absolutely. We build platforms that support localization, internationalization, and multi-region delivery.' },
        { question: 'What about SEO and performance?', answer: 'Performance and SEO are built into every layer, from server rendering to structured data and optimized assets.' }
      ]
    }
  }
];

export const PROJECTS = [
  {
    slug: 'nexus-automl-platform',
    title: 'Nexus AutoML Platform',
    category: 'AI',
    description: 'A no-code platform for training and deploying custom machine learning models with enterprise governance.',
    gradient: 'from-blue-600 to-indigo-700',
    details: {
      problem: 'Organizations struggled with siloed model development, slow deployment, and inconsistent performance across teams.',
      solution: 'We built a unified AutoML platform that standardizes training, validation, deployment, and monitoring across the enterprise.',
      features: ['Auto feature engineering', 'Model versioning', 'Governance dashboard', 'One-click deployment', 'Real-time performance metrics'],
      architecture: 'Serverless orchestration with Python microservices, model registry, and a React-based analytics workspace on AWS.',
      technologies: ['Python', 'TensorFlow', 'AWS SageMaker', 'React', 'PostgreSQL', 'Docker'],
      challenges: 'Balancing automated model generation with strong governance, audit trails, and production-grade reliability.',
      results: 'Delivered a 60% reduction in model delivery time and improved prediction accuracy through standardized workflows.',
      gallery: [
        { title: 'Model Overview', caption: 'Real-time performance dashboard with drift alerts.' },
        { title: 'Deployment Pipeline', caption: 'One-click production deployment and rollback controls.' },
        { title: 'Governance Workflow', caption: 'Automated approvals, audit logs, and security checks.' }
      ],
      github: 'https://github.com/muhammadumer611',
      demo: 'https://github.com/muhammadumer611'
    }
  },
  {
    slug: 'fintech-analytics-dashboard',
    title: 'FinTech Analytics Dashboard',
    category: 'Dashboard',
    description: 'A secure analytics platform delivering predictive insights, portfolio analysis, and compliance monitoring.',
    gradient: 'from-emerald-500 to-teal-600',
    details: {
      problem: 'Finance leaders needed a single source of truth for trading, risk, and compliance data across global markets.',
      solution: 'We delivered a modular dashboard with live data streams, alerts, and embedded forecasting powered by AI models.',
      features: ['Real-time dashboards', 'Predictive alerts', 'Compliance scorecards', 'Custom reporting', 'Secure access control'],
      architecture: 'Micro-frontend dashboard with secure APIs, WebSocket feeds, and a centralized analytics engine.',
      technologies: ['Vue', 'D3.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
      challenges: 'Ensuring real-time performance while meeting strict financial security and audit requirements.',
      results: 'Reduced reporting latency by 85% and improved decision speed for trading teams.',
      gallery: [
        { title: 'Market Feed', caption: 'Live trading indicators and predictive alerts.' },
        { title: 'Risk Score', caption: 'Compliance monitoring with real-time risk analytics.' },
        { title: 'Executive Brief', caption: 'Quick view of portfolio health and trends.' }
      ],
      github: 'https://github.com/muhammadumer611',
      demo: 'https://github.com/muhammadumer611'
    }
  },
  {
    slug: 'healthcare-ai-assistant',
    title: 'HealthCare AI Assistant',
    category: 'Mobile',
    description: 'A mobile assistant that helps patients triage symptoms, book appointments, and access personalized care guidance.',
    gradient: 'from-purple-500 to-pink-600',
    details: {
      problem: 'Patients lacked fast access to reliable pre-diagnosis insights and digital care coordination tools.',
      solution: 'We launched a mobile AI assistant that guides users through symptom analysis and connects them with clinical resources.',
      features: ['Symptom triage', 'Appointment booking', 'Care pathway guidance', 'Secure records sync', 'AI-driven recommendations'],
      architecture: 'React Native mobile app with secure API backend, clinical integration layer, and analytics pipeline.',
      technologies: ['React Native', 'OpenAI', 'Go', 'MongoDB', 'Firebase'],
      challenges: 'Designing a secure healthcare experience while keeping the user flow fast and empathetic.',
      results: 'Improved patient engagement and reduced administrative effort for care teams.',
      gallery: [
        { title: 'Patient Journey', caption: 'Intuitive symptom entry and next-step guidance.' },
        { title: 'Care Coordination', caption: 'Secure communication between user and provider.' },
        { title: 'Analytics', caption: 'Usage trends and engagement insights.' }
      ],
      github: 'https://github.com/muhammadumer611',
      demo: 'https://github.com/muhammadumer611'
    }
  }
];

export const PLANS = [
  {
    slug: 'starter',
    title: 'Starter',
    price: '$5,000',
    description: 'Ideal for startups and early-stage products seeking a polished MVP or AI prototype.',
    features: ['Custom UI/UX design', 'Frontend development', 'Core backend APIs', 'Basic AI integration', '1 month support'],
    timeline: '4-6 weeks',
    support: 'Email support with bi-weekly status updates.',
    technology: 'React, Node.js, Python, PostgreSQL',
    maintenance: 'Optional maintenance packages available.',
    faqs: [
      { question: 'What is included in the starter plan?', answer: 'A focused MVP package with essential product features, polished design, and initial AI integration.' },
      { question: 'Can this plan scale later?', answer: 'Yes. The platform is built with extensible architecture to support future growth.' }
    ]
  },
  {
    slug: 'professional',
    title: 'Professional',
    price: '$15,000',
    description: 'For growing businesses that require scalable architecture, advanced AI, and premium user experiences.',
    features: ['Premium UI/UX', 'Full-stack web or mobile app', 'ML model integration', 'Cloud deployment', '6 months support'],
    timeline: '8-12 weeks',
    support: '24/7 support and proactive performance monitoring.',
    technology: 'React, Next.js, Django, AWS, Docker',
    maintenance: 'Maintenance and feature iteration plans included.',
    faqs: [
      { question: 'What does professional support cover?', answer: 'Fast issue resolution, performance checks, and monthly architecture reviews.' },
      { question: 'Can you integrate with existing systems?', answer: 'Yes. We connect to CRMs, payment gateways, analytics platforms, and more.' }
    ]
  },
  {
    slug: 'enterprise',
    title: 'Enterprise',
    price: 'Custom',
    description: 'Dedicated enterprise delivery for large-scale digital transformation, private cloud, and mission-critical systems.',
    features: ['Dedicated engineering team', 'LLM development', 'Complex API ecosystems', 'Private cloud/on-premise', 'Lifetime SLA'],
    timeline: 'Custom delivery schedule',
    support: 'Enterprise-grade support with dedicated account management.',
    technology: 'Microservices, Kubernetes, ML Ops, Private Cloud',
    maintenance: 'Comprehensive long-term maintenance and DevOps support.',
    faqs: [
      { question: 'Is the enterprise plan customizable?', answer: 'Yes, it is tailored to your organization’s technology, compliance, and business goals.' },
      { question: 'Do you support private cloud deployments?', answer: 'We support private cloud, hybrid cloud, and on-premise infrastructure.' }
    ]
  }
];
