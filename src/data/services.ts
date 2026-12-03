// Service catalogue. Descriptions are written from PriFab's stated service
// lines. Related case studies only reference projects in caseStudies.ts.

export interface Service {
  slug: string;
  /** Route for the service page. Staff augmentation has its own landing page. */
  href: string;
  name: string;
  shortName: string;
  /** build = software delivery; modernise = AI, data and modernisation; support = maintenance and engineering capacity. */
  group: 'build' | 'modernise' | 'support';
  summary: string;
  /**
   * Set on specialist pages that sit under a principal service. Only principal
   * services (no parent) appear on the Services page, home page and menus;
   * child pages stay reachable from their parent.
   */
  parent?: string;
  /** Typical deliverables, shown on the Services page (principal services only). */
  deliverables?: string[];
  /** Call to action on the Services page; links to the contact form with this service preselected. */
  cta?: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  whatWeDo: { title: string; body: string }[];
  howItWorks: string[];
  technologies: string[];
  goodFitFor: string[];
  relatedCaseStudies: string[];
}

export const SERVICES: Service[] = [
  {
    slug: 'custom-software-development',
    href: '/services/custom-software-development',
    name: 'Custom Software Development',
    shortName: 'Custom software',
    group: 'build',
    deliverables: ['Internal platforms and back-office tools', 'Customer and partner portals', 'Integrations between existing systems', 'Workflow automation'],
    cta: 'Discuss a custom build',
    summary:
      'Software designed around how your business works: internal platforms, customer portals, integrations and workflow automation.',
    seoTitle: 'Custom Software Development Company',
    seoDescription:
      'Custom software development for businesses that have outgrown off-the-shelf tools: internal platforms, portals, integrations and automation.',
    intro:
      'Off-the-shelf software works until your processes stop fitting it. We build custom systems for operations, customer service and data, and we integrate them with the tools you already rely on.',
    whatWeDo: [
      { title: 'Requirements and scoping', body: 'We map the workflow you need to support and agree a scope you can budget for, before writing code.' },
      { title: 'Architecture', body: 'We choose a stack your team can maintain, and design for the scale you expect rather than for an imagined one.' },
      { title: 'Build and test', body: 'Iterative delivery with working software every sprint, automated tests and code review on every change.' },
      { title: 'Integration', body: 'REST and GraphQL APIs, payment providers, ERPs, CRMs and identity providers.' },
    ],
    howItWorks: [
      'Workshop to map requirements and constraints.',
      'Written proposal with scope, milestones and team.',
      'Sprint-based delivery with regular demos.',
      'User acceptance testing and launch support.',
      'Optional ongoing maintenance or team handover.',
    ],
    technologies: ['React', 'Angular', 'Node.js', 'NestJS', 'Python', 'Django', 'PHP', 'Laravel', '.NET', 'PostgreSQL', 'MySQL'],
    goodFitFor: ['Businesses replacing spreadsheets or legacy tools', 'Operations teams with unique workflows', 'Companies integrating several systems'],
    relatedCaseStudies: ['vehicle-insurance-platform', 'trade-management-dashboard', 'healthcare-appointment-platform'],
  },
  {
    slug: 'web-application-development',
    href: '/services/web-application-development',
    name: 'Web Application Development',
    shortName: 'Web applications',
    group: 'build',
    deliverables: ['Dashboards and admin portals', 'Customer-facing web applications', 'Backend services and APIs', 'Performance improvements to existing front ends'],
    cta: 'Plan a web application',
    summary:
      'Fast, maintainable web applications in React, Next.js and Angular, from dashboards and portals to customer-facing storefronts.',
    seoTitle: 'Web Application Development Services',
    seoDescription:
      'React, Next.js and Angular web application development: dashboards, portals, SaaS products and e-commerce front ends.',
    intro:
      'Most of the engineering work documented in our case studies is web front end: analytics dashboards, internal tools and storefronts. We build interfaces that stay fast as data and features grow.',
    whatWeDo: [
      { title: 'Front-end architecture', body: 'Component systems, state management and data-fetching patterns that keep large applications predictable.' },
      { title: 'Performance work', body: 'Profiling, removing unnecessary re-renders, lazy loading and smarter data loading. In one engagement, dashboard load time fell from about 40 seconds to about 5.' },
      { title: 'Data-heavy interfaces', body: 'Dashboards and embedded analytics that make complex data usable for non-technical staff.' },
      { title: 'Backend and APIs', body: 'Node.js, NestJS, Python or PHP services behind the interface, with REST or GraphQL APIs.' },
    ],
    howItWorks: [
      'Review of goals, users and existing systems.',
      'UX and technical design.',
      'Iterative build with staging releases.',
      'Performance, accessibility and browser testing.',
      'Launch and handover or ongoing support.',
    ],
    technologies: ['React', 'Next.js', 'Angular', 'Vue.js', 'TypeScript', 'Node.js', 'GraphQL', 'Tableau embedding'],
    goodFitFor: ['Enterprise dashboards and internal tools', 'SaaS products', 'Customer portals and storefronts'],
    relatedCaseStudies: ['enterprise-analytics-performance', 'ai-ecommerce-platform', 'trade-management-dashboard'],
  },
  {
    slug: 'mobile-app-development',
    href: '/services/mobile-app-development',
    name: 'Mobile Application Development',
    shortName: 'Mobile applications',
    group: 'build',
    deliverables: ['iOS and Android apps, cross-platform or native', 'Secure payments and transactions', 'Offline support', 'Release pipelines and automated testing'],
    cta: 'Discuss a mobile app',
    summary:
      'Cross-platform and native apps for iOS and Android, with secure payments, offline support, CI/CD and automated testing.',
    seoTitle: 'React Native and Mobile App Development',
    seoDescription:
      'React Native, Flutter and native Android/iOS app development for real estate, retail, healthcare, media and food delivery.',
    intro:
      'Mobile is where most of our documented project experience sits: property platforms, e-commerce, healthcare, streaming and food delivery. Our engineers have worked on architecture, payments, real-time data and release automation.',
    whatWeDo: [
      { title: 'Cross-platform apps', body: 'React Native (CLI and Expo) with TypeScript and Redux Toolkit, sharing one codebase across iOS and Android.' },
      { title: 'Native Android and iOS', body: 'Kotlin and Java for Android, with Swift for iOS-specific integrations.' },
      { title: 'Secure transactions', body: 'Payment flows, token-based authentication and secure storage for apps that handle money and personal data.' },
      { title: 'Release engineering', body: 'Automated testing with Jest and Detox, CI/CD with GitHub Actions or Azure DevOps, and over-the-air updates.' },
    ],
    howItWorks: [
      'Product and platform requirements review.',
      'Architecture and UX design.',
      'Sprint-based build with test builds for stakeholders.',
      'Device testing, store submission and release.',
      'Post-launch monitoring and iteration.',
    ],
    technologies: ['React Native', 'Expo', 'Flutter', 'Kotlin', 'Java', 'Swift', 'Redux Toolkit', 'GraphQL', 'Firebase'],
    goodFitFor: ['Consumer apps with payments', 'Field and operations apps', 'Businesses moving from web to mobile'],
    relatedCaseStudies: ['real-estate-property-platform', 'ott-streaming-android-app', 'live-delivery-tracking-app'],
  },
  {
    slug: 'ai-and-machine-learning',
    href: '/services/ai-and-machine-learning',
    name: 'AI and Data Solutions',
    shortName: 'AI and data',
    group: 'modernise',
    deliverables: ['AI features inside existing products', 'Conversational assistants and agent workflows', 'Data pipelines, analytics and dashboards', 'Data annotation for machine learning'],
    cta: 'Discuss an AI or data project',
    summary:
      'Practical AI features inside real products, and the data work behind them: recommendations, conversational assistants, agent workflows, pipelines and dashboards.',
    seoTitle: 'AI and Data Solutions: AI Integration and Machine Learning',
    seoDescription:
      'AI integration and machine learning development: recommendation engines, conversational assistants, agentic workflows and generative AI features.',
    intro:
      'We focus on AI that does a specific job inside a product. Our engineers have built AI recommendation features and a shopping assistant that monitors prices and places orders when the shopper\'s conditions are met.',
    whatWeDo: [
      { title: 'AI feature integration', body: 'Connecting language models and recommendation services to your product, with sensible guardrails and fallbacks.' },
      { title: 'Conversational interfaces', body: 'Chat-based assistants that understand intent and hand off to real system actions.' },
      { title: 'Agentic workflows', body: 'Event-driven automation that acts on behalf of users, such as price monitoring and conditional ordering.' },
      { title: 'Machine learning and computer vision', body: 'Model development and deployment where the data supports it, scoped with you before any build.' },
    ],
    howItWorks: [
      'Use-case review: what decision or task the AI should support.',
      'Data and feasibility assessment.',
      'Prototype against real data.',
      'Production integration and monitoring.',
      'Evaluation and iteration.',
    ],
    technologies: ['Python', 'Generative AI APIs', 'NLP', 'Recommendation systems', 'Computer vision', 'React', 'Node.js'],
    goodFitFor: ['E-commerce personalisation', 'Customer support automation', 'Products adding AI features to existing workflows'],
    relatedCaseStudies: ['ai-shopping-platform', 'ai-ecommerce-platform', 'enterprise-analytics-performance'],
  },
  {
    slug: 'data-engineering-and-annotation',
    href: '/services/data-engineering-and-annotation',
    name: 'Data Engineering and Data Annotation',
    shortName: 'Data engineering',
    group: 'modernise',
    parent: 'ai-and-machine-learning',
    summary:
      'Pipelines, analytics and labelled datasets: the groundwork that dashboards, reporting and machine learning depend on.',
    seoTitle: 'Data Engineering and Data Annotation Services',
    seoDescription: 'Data pipelines, analytics dashboards and data annotation services to support reporting and machine learning projects.',
    intro:
      'Good analytics and machine learning depend on clean, well-structured data. We help with the pipelines that move it, the dashboards that present it, and the labelled datasets that train models.',
    whatWeDo: [
      { title: 'Data pipelines', body: 'Extracting, transforming and loading data from operational systems into a form analysts can use.' },
      { title: 'Analytics and dashboards', body: 'Reporting interfaces and embedded analytics, including Tableau integration.' },
      { title: 'Data annotation', body: 'Labelling of images, text and other data to an agreed specification, with quality checks.' },
      { title: 'Data quality', body: 'Validation rules and monitoring so problems surface before they reach a report or model.' },
    ],
    howItWorks: [
      'Review of data sources and target use.',
      'Specification of schemas, labels or metrics.',
      'Pilot batch or pipeline for review.',
      'Scaled delivery with quality checks.',
      'Ongoing support as requirements change.',
    ],
    technologies: ['Python', 'PostgreSQL', 'MongoDB', 'Redis', 'Tableau', 'Data analytics', 'Data annotation tooling'],
    goodFitFor: ['Teams preparing data for machine learning', 'Businesses consolidating reporting', 'Analytics platforms with slow dashboards'],
    relatedCaseStudies: ['enterprise-analytics-performance', 'trade-management-dashboard'],
  },
  {
    slug: 'enterprise-application-development',
    href: '/services/enterprise-application-development',
    name: 'Enterprise Application Development',
    shortName: 'Enterprise applications',
    group: 'build',
    deliverables: ['Internal platforms for large organisations', 'Backend services', 'Integrations that respect existing security and governance', 'Stabilisation of systems that have become hard to change'],
    cta: 'Plan an enterprise application',
    summary:
      'Systems for large organisations: internal platforms, integrations and modernisation work that has to fit existing security and governance.',
    seoTitle: 'Enterprise Application Development',
    seoDescription:
      'Enterprise application development and support: internal platforms, dashboards, integrations and backend services for large organisations.',
    intro:
      'Enterprise work comes with existing systems, security reviews and many stakeholders. Our engineers have contributed to platforms for organisations in automotive, financial services and insurance, often inside larger delivery teams.',
    whatWeDo: [
      { title: 'Internal platforms', body: 'Dashboards and tools that turn complex data into something business users can act on.' },
      { title: 'Backend services', body: 'APIs and serverless services for high-volume, business-critical processes.' },
      { title: 'Stabilisation', body: 'Taking over under-documented systems, finding bottlenecks and fixing them.' },
      { title: 'Integration', body: 'Connecting new services to existing identity, data and reporting systems.' },
    ],
    howItWorks: [
      'Stakeholder and system landscape review.',
      'Agreement on security, access and compliance requirements.',
      'Delivery inside your governance and release process.',
      'Documentation and knowledge transfer throughout.',
    ],
    technologies: ['React', 'Angular', 'TypeScript', 'Node.js', '.NET', 'AWS Lambda', 'Azure', 'REST APIs'],
    goodFitFor: ['Large organisations extending internal teams', 'Platforms inherited without documentation', 'Programmes run through a systems integrator'],
    relatedCaseStudies: ['enterprise-analytics-performance', 'vehicle-insurance-platform', 'trade-management-dashboard'],
  },
  {
    slug: 'ecommerce-development',
    href: '/services/ecommerce-development',
    name: 'E-commerce Development',
    shortName: 'E-commerce',
    group: 'build',
    deliverables: ['Storefronts and shopping apps', 'Secure checkout and payments', 'Personalisation', 'Performance for large catalogues and traffic peaks'],
    cta: 'Discuss an e-commerce project',
    summary:
      'Storefronts and shopping apps built for traffic peaks, large catalogues, secure checkout and personalisation.',
    seoTitle: 'E-commerce Development Services',
    seoDescription:
      'E-commerce web and mobile development: storefronts, shopping apps, checkout, payment integration and AI-driven personalisation.',
    intro:
      'Our engineers have worked on high-traffic fashion shopping apps, AI-enabled storefronts and conversational commerce. We focus on the parts that affect revenue: speed, catalogue handling, checkout and relevance.',
    whatWeDo: [
      { title: 'Storefronts', body: 'Product listing, product detail, cart and checkout flows on web and mobile.' },
      { title: 'Performance at scale', body: 'Modular architecture and performance work for large catalogues and traffic peaks.' },
      { title: 'Payments', body: 'Secure payment integrations and checkout flows.' },
      { title: 'Personalisation', body: 'AI recommendation services and assisted shopping.' },
    ],
    howItWorks: [
      'Review of catalogue, traffic and platform constraints.',
      'Architecture and UX for the key journeys.',
      'Build with staging environments.',
      'Load, payment and device testing.',
      'Launch and optimisation.',
    ],
    technologies: ['React', 'Next.js', 'React Native', 'GraphQL', 'Node.js', 'AWS'],
    goodFitFor: ['Retailers launching or rebuilding apps', 'Marketplaces', 'Brands adding personalisation'],
    relatedCaseStudies: ['fashion-ecommerce-mobile-app', 'ai-ecommerce-platform', 'ai-shopping-platform'],
  },
  {
    slug: 'ui-ux-product-engineering',
    href: '/services/ui-ux-product-engineering',
    name: 'UI/UX and Product Engineering',
    shortName: 'UI/UX and product engineering',
    group: 'build',
    deliverables: ['Discovery and user research', 'Interface designs and prototypes', 'Design systems', 'Front-end engineering to ship the designs'],
    cta: 'Talk about your product',
    summary:
      'Turning a product idea into something people can use: user research, interface design, prototypes and the engineering to ship them.',
    seoTitle: 'UI/UX Design and Product Engineering',
    seoDescription:
      'UI/UX design and product engineering: user flows, interface design, prototypes, design systems and the front-end engineering to build them.',
    intro:
      'Good products start with a clear picture of who uses them and what they need to get done. We help shape that picture, design the interface, and build it with engineers who care about the details users notice.',
    whatWeDo: [
      { title: 'Discovery', body: 'Short workshops to agree the users, the core journeys and what the first release must do.' },
      { title: 'Interface design', body: 'Wireframes, visual design and clickable prototypes in Figma, reviewed with you before development starts.' },
      { title: 'Design systems', body: 'Reusable components and tokens so the product stays consistent as it grows.' },
      { title: 'Front-end engineering', body: 'React and React Native implementation that matches the design, with accessibility and performance built in.' },
    ],
    howItWorks: [
      'Discovery workshop and user journey mapping.',
      'Wireframes and prototype for review.',
      'Visual design and component library.',
      'Iterative build with design review in each sprint.',
      'Usability fixes after launch.',
    ],
    technologies: ['Figma', 'React', 'Next.js', 'React Native', 'TypeScript', 'Storybook'],
    goodFitFor: ['New products and MVPs', 'Products with usability problems', 'Teams without in-house design'],
    relatedCaseStudies: ['ai-shopping-platform', 'trade-management-dashboard', 'membership-dining-rewards-app'],
  },
  {
    slug: 'application-maintenance-support',
    href: '/services/application-maintenance-support',
    name: 'Application Maintenance and Support',
    shortName: 'Maintenance and support',
    group: 'support',
    deliverables: ['Bug fixes', 'Dependency and security updates', 'Monitoring', 'Small enhancements'],
    cta: 'Ask about application support',
    summary:
      'Keeping existing web and mobile applications healthy: bug fixes, dependency and security updates, monitoring and small enhancements.',
    seoTitle: 'Application Maintenance and Support Services',
    seoDescription:
      'Application maintenance and support for web and mobile software: bug fixing, security and dependency updates, monitoring and enhancements.',
    intro:
      'Software keeps needing attention after launch. Libraries age, platforms change and users find edge cases. We take care of that work so your applications stay secure and your team can focus on what comes next.',
    whatWeDo: [
      { title: 'Corrective maintenance', body: 'Investigating and fixing defects, with a clear record of what changed and why.' },
      { title: 'Updates', body: 'Framework, dependency and operating-system updates, including security patches.' },
      { title: 'Monitoring', body: 'Error tracking and performance checks so problems are spotted before users report them.' },
      { title: 'Small enhancements', body: 'Planned improvements delivered alongside maintenance, within an agreed monthly scope.' },
    ],
    howItWorks: [
      'Code and infrastructure review to understand the current state.',
      'Agreed scope, priorities and escalation contacts.',
      'Regular maintenance cycle with release notes.',
      'Periodic review of priorities and technical risks.',
    ],
    technologies: ['React', 'React Native', 'Node.js', 'PHP', 'Laravel', 'Python', 'AWS', 'Azure'],
    goodFitFor: ['Applications without an in-house team', 'Products inherited from another vendor', 'Teams that want to focus on new features'],
    relatedCaseStudies: ['enterprise-analytics-performance', 'rental-management-platform'],
  },
  {
    slug: 'it-outsourcing',
    href: '/services/it-outsourcing',
    name: 'Project and Workstream Delivery',
    shortName: 'Workstream delivery',
    group: 'support',
    parent: 'staff-augmentation',
    summary:
      'Hand over a defined project or workstream, such as a product module, QA or maintenance, with agreed scope, reporting and accountability.',
    seoTitle: 'IT Outsourcing: Project and Workstream Delivery',
    seoDescription:
      'IT outsourcing for software development, application maintenance, QA and support, with clear scope, reporting and accountability.',
    intro:
      'Outsourcing works when the scope is clear and someone is accountable for it. We take on defined workstreams, report against agreed measures, and keep your team informed without needing to manage individual tasks.',
    whatWeDo: [
      { title: 'Application maintenance', body: 'Bug fixing, dependency updates, small enhancements and monitoring for existing applications.' },
      { title: 'Module delivery', body: 'Ownership of a defined product module, delivered to your standards and integrated with your main codebase.' },
      { title: 'Quality assurance', body: 'Manual and automated testing run as its own workstream.' },
      { title: 'Support', body: 'Agreed response times and escalation paths for production issues.' },
    ],
    howItWorks: [
      'Scope and service levels agreed in writing.',
      'Transition and knowledge capture.',
      'Steady-state delivery with regular reporting.',
      'Quarterly review of scope and performance.',
    ],
    technologies: ['React', 'Node.js', 'PHP', 'Laravel', 'Python', 'QA automation', 'AWS', 'Azure'],
    goodFitFor: ['Companies without capacity for maintenance work', 'Teams that want to focus on new features', 'Businesses consolidating vendors'],
    relatedCaseStudies: ['ai-shopping-platform', 'membership-dining-rewards-app'],
  },
  {
    slug: 'digital-transformation',
    href: '/services/digital-transformation',
    name: 'Digital Transformation',
    shortName: 'Digital transformation',
    group: 'modernise',
    parent: 'custom-software-development',
    summary:
      'Replacing manual, paper-based or fragmented processes with connected digital systems, one workflow at a time.',
    seoTitle: 'Digital Transformation Services',
    seoDescription:
      'Digital transformation services that replace manual and fragmented processes with connected web and mobile systems.',
    intro:
      'In practice, digital transformation usually means taking a process that runs on paper, email or disconnected tools and putting it into software people actually use. Several of our case studies began exactly there.',
    whatWeDo: [
      { title: 'Process mapping', body: 'Documenting how work happens today and where it breaks down.' },
      { title: 'Prioritisation', body: 'Choosing the workflows where digitising saves the most time or risk first.' },
      { title: 'Delivery', body: 'Building the web, mobile and integration pieces in manageable phases.' },
      { title: 'Adoption', body: 'Rolling out with training material and feedback loops so the new system is used.' },
    ],
    howItWorks: [
      'Current-state review with the people who do the work.',
      'Phased roadmap with measurable goals.',
      'Delivery of the first workflow.',
      'Review, then extend to the next.',
    ],
    technologies: ['React', 'React Native', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Azure'],
    goodFitFor: ['Organisations with manual back-office processes', 'Service businesses moving customers online', 'Teams consolidating legacy tools'],
    relatedCaseStudies: ['real-estate-property-platform', 'vehicle-insurance-platform', 'healthcare-appointment-platform'],
  },
  {
    slug: 'cloud-devops-modernisation',
    href: '/services/cloud-devops-modernisation',
    name: 'Cloud and Application Modernisation',
    shortName: 'Cloud and modernisation',
    group: 'modernise',
    deliverables: ['CI/CD pipelines', 'Cloud infrastructure on AWS or Azure', 'Containerisation', 'Step-by-step modernisation of ageing applications'],
    cta: 'Discuss a modernisation',
    summary:
      'CI/CD pipelines, containerisation, cloud infrastructure and the gradual modernisation of applications that have become hard to change.',
    seoTitle: 'Cloud, DevOps and Application Modernisation',
    seoDescription:
      'Cloud and DevOps services on AWS and Azure: CI/CD with GitHub Actions, Docker, Kubernetes, serverless and legacy application modernisation.',
    intro:
      'Reliable delivery depends on automated builds, repeatable environments and infrastructure that can be changed safely. We set these up for new products and introduce them gradually to older ones.',
    whatWeDo: [
      { title: 'CI/CD', body: 'Automated build, test and release pipelines with GitHub Actions or Azure DevOps.' },
      { title: 'Cloud infrastructure', body: 'AWS and Azure environments, including serverless services such as AWS Lambda.' },
      { title: 'Containers', body: 'Docker images and Kubernetes deployments where they make operations simpler.' },
      { title: 'Modernisation', body: 'Refactoring legacy front ends and services step by step, without a risky full rewrite.' },
    ],
    howItWorks: [
      'Review of current build, release and hosting setup.',
      'Target architecture and migration plan.',
      'Incremental implementation.',
      'Documentation and team enablement.',
    ],
    technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Azure DevOps', 'CI/CD'],
    goodFitFor: ['Teams with manual release processes', 'Applications hard to change safely', 'Products moving to the cloud'],
    relatedCaseStudies: ['vehicle-insurance-platform', 'real-estate-property-platform', 'ott-streaming-android-app'],
  },
  {
    slug: 'staff-augmentation',
    href: '/staff-augmentation',
    name: 'Engineering Support and Flexible Engagements',
    shortName: 'Engineering support',
    group: 'support',
    deliverables: ['Individual engineering support within your team', 'Project or workstream delivery', 'Long-term dedicated development teams'],
    cta: 'Tell us what you need',
    summary:
      'Flexible ways to add engineering capacity when your own team needs it: individual engineers, a defined project or workstream, or a long-term dedicated team.',
    seoTitle: 'Engineering Support, Staff Augmentation and Dedicated Teams',
    seoDescription: 'Add experienced React, Node.js, React Native and full stack engineers who work as part of your team.',
    intro: '',
    whatWeDo: [],
    howItWorks: [],
    technologies: ['React', 'React Native', 'Node.js', 'Python', 'PHP', 'DevOps', 'QA'],
    goodFitFor: [],
    relatedCaseStudies: [],
  },
  {
    slug: 'dedicated-development-teams',
    href: '/services/dedicated-development-teams',
    name: 'Dedicated Development Teams',
    shortName: 'Dedicated teams',
    group: 'support',
    parent: 'staff-augmentation',
    summary:
      'A stable, long-term team built around your product: engineers, QA and a delivery lead, working to your roadmap and priorities.',
    seoTitle: 'Dedicated Development Teams',
    seoDescription:
      'Build a dedicated remote development team with PriFab: engineers, QA and delivery leadership working on your product over the long term.',
    intro:
      'A dedicated team suits companies that have more product work than their in-house team can handle and want continuity rather than a rotating cast of contractors. We put together a team around your stack and roadmap, and it stays with your product.',
    whatWeDo: [
      { title: 'Team design', body: 'We agree the roles, seniority mix and ramp-up plan with you, starting from what the roadmap actually needs.' },
      { title: 'Stable allocation', body: 'You meet team members before they start. Allocation and any changes of personnel are agreed with you in the contract.' },
      { title: 'Delivery leadership', body: 'Where useful, a delivery lead handles sprint planning, reporting and day-to-day coordination with your product owner.' },
      { title: 'Continuity planning', body: 'We document knowledge as the team works and plan handovers early, so a change of personnel does not set the product back.' },
    ],
    howItWorks: [
      'Discovery call to understand the product, stack and current team.',
      'Proposed team composition, with profiles for your review.',
      'Interviews with your technical leads.',
      'Onboarding into your repositories, tools and ceremonies.',
      'Monthly review of capacity, quality and priorities.',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'NestJS', 'React Native', 'Python', 'PostgreSQL', 'AWS'],
    goodFitFor: ['Product companies with a long-term roadmap', 'Teams replacing a fragmented contractor model', 'Businesses opening a second engineering stream'],
    relatedCaseStudies: ['real-estate-property-platform', 'fashion-ecommerce-mobile-app', 'rental-management-platform'],
  },
];

export function getService(slug: string | undefined) {
  return SERVICES.find((s) => s.slug === slug);
}

export const SERVICE_DETAIL_PAGES = SERVICES.filter((s) => s.href.startsWith('/services/'));

/** Services shown on the Services page, home page and menus. */
export const PRINCIPAL_SERVICES = SERVICES.filter((s) => !s.parent);

/** Specialist pages that sit under a principal service. */
export const childServices = (slug: string) => SERVICES.filter((s) => s.parent === slug);
