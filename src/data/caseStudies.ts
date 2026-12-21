/*
 * Case study library.
 *
 * Source: the two PriFab case study documents supplied for the redesign
 * ("_Case_Studies_Portfolio.docx" = portfolio A, "Case_Studies_Full_Stack_Project.docx"
 * = portfolio B), plus two documents supplied in December 2026: an updated
 * portfolio A (adds CS-19 and CS-20; its other eight studies duplicate CS-01 to
 * CS-08 and were not added again) and portfolio C (CS-14 to CS-18).
 * No facts, figures or outcomes have been added.
 *
 * PUBLICATION RULES
 * - Every project here was delivered by an individual PriFab-provided engineer
 *   working inside a client or delivery-partner team. Copy must describe the
 *   engineer's documented contribution, never the whole platform as PriFab's.
 * - End-customer names, delivery-partner names and internal project names are
 *   NOT stored in this file, because everything in /src ships to the browser.
 *   The real names live in the internal approval register (kept outside the
 *   public bundle). Each entry's `ref` links to its register row.
 * - When a name is approved, update `title`, `client` and (optionally) `slug`,
 *   then add a redirect from the old slug.
 */

export type CaseFilter =
  | 'automotive'
  | 'real-estate'
  | 'ecommerce'
  | 'healthcare'
  | 'financial-services'
  | 'media'
  | 'food-hospitality'
  | 'transport'
  | 'ai-data';

export const CASE_FILTERS: { key: CaseFilter | 'all'; label: string }[] = [
  { key: 'all', label: 'All projects' },
  { key: 'automotive', label: 'Automotive' },
  { key: 'real-estate', label: 'Real Estate' },
  { key: 'ecommerce', label: 'E-commerce' },
  { key: 'healthcare', label: 'Healthcare' },
  { key: 'financial-services', label: 'Financial Services' },
  { key: 'media', label: 'Media' },
  { key: 'food-hospitality', label: 'Food & Hospitality' },
  { key: 'transport', label: 'Transport' },
  { key: 'ai-data', label: 'AI and Data' },
];

// Not rendered since PR 5 (owner decision: no drawn interfaces). Kept so an
// approved screenshot can be mapped to a study later.
export type CaseVisualKind =
  | 'property-app'
  | 'rental-app'
  | 'streaming'
  | 'food-ordering'
  | 'dining-membership'
  | 'healthcare-app'
  | 'live-tracking'
  | 'fashion-app'
  | 'analytics-dashboard'
  | 'shopping-agent'
  | 'web-storefront'
  | 'trade-dashboard'
  | 'insurance-api'
  | 'ai-assistant'
  | 'market-assistant'
  | 'bus-tracking';

/**
 * How the work reached PriFab, in public-safe terms.
 * - 'direct': PriFab contracted directly with the named client (none confirmed yet).
 * - 'partner': PriFab engineer worked through a delivery/technology partner named in the source.
 * - 'withheld': individual contribution by a PriFab engineer; contracting route and client
 *   identity not approved for publication.
 */
export type Attribution = 'direct' | 'partner' | 'withheld';

export const ATTRIBUTION_LABELS: Record<Attribution, string> = {
  direct: 'Direct client engagement',
  partner: 'Delivered through a technology partner. End customer not named.',
  withheld: 'Individual engineer contribution. Client identity withheld.',
};

export interface CaseStudy {
  attribution: Attribution;
  /** Row in the internal approval register. */
  ref: string;
  slug: string;
  /** Public, anonymised title. */
  title: string;
  /** Short label used in compact lists. */
  shortTitle: string;
  industry: string;
  filters: CaseFilter[];
  /** Anonymised description of the end customer. */
  client: string;
  solutionType: string;
  role: string;
  /** How the engineer was engaged, in public-safe wording. */
  engagementModel: string;
  /** Delivery partner, when the source names one (anonymised). */
  deliveryPartner?: string;
  platform: string;
  summary: string;
  introduction: string;
  industryContext: string;
  engagementContext: string;
  challenge: string[];
  contribution: string[];
  implementation: string[];
  stack: string[];
  results: string[];
  businessValue: string[];
  metric?: { value: string; label: string };
  statusNote?: string;
  visual: CaseVisualKind;
  featured?: boolean;
  source: 'Portfolio A' | 'Portfolio B' | 'Portfolio C';
}

const DEDICATED_ENGINEER = 'PriFab engineer working within the project team';

export const CASE_STUDIES: CaseStudy[] = [
  // ------------------------------------------------------------------ B1
  {
    ref: 'CS-09',
    attribution: 'withheld',
    slug: 'enterprise-analytics-performance',
    title: 'Recovering performance on an enterprise analytics platform',
    shortTitle: 'Enterprise analytics performance',
    industry: 'Automotive',
    filters: ['automotive', 'ai-data'],
    client: 'Global automotive manufacturer',
    solutionType: 'Data visualisation and analytics web platform',
    role: 'Front-End Lead',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Web application with embedded Tableau analytics',
    summary:
      'An internal analytics platform where embedded Tableau dashboards took up to 40 seconds to load. The PriFab front-end lead profiled the application, reworked rendering and data loading, and brought load time down to around 5 seconds.',
    introduction:
      'The platform gives internal stakeholders at a global automotive manufacturer data visualisation, analysis and data preparation tools. Its front end had been set up by a different team and handed over without documentation.',
    industryContext:
      'Large automotive manufacturers rely on internal analytics to support business decisions across the organisation. When dashboards are slow, people stop using them and decisions fall back on spreadsheets and email.',
    engagementContext:
      'PriFab provided a front-end lead. The engineer worked inside the wider project team alongside backend and data teams, and was responsible for front-end performance and stability across the data visualisation, analysis and preparation modules.',
    challenge: [
      'Tableau dashboards in the data visualisation module took up to 40 seconds to load.',
      'Performance bottlenecks in the data analysis and data preparation modules.',
      'A high number of UI bugs affecting usability.',
      'No knowledge transfer or documentation, because the project had been set up by a different team.',
      'Slow performance was reducing productivity and trust in the platform.',
    ],
    contribution: [
      'Analysed the existing front-end architecture and identified the main performance bottlenecks without prior documentation.',
      'Optimised front-end rendering and API consumption.',
      'Improved how Tableau dashboards were embedded and how their data was loaded.',
      'Refactored inefficient components and removed unnecessary re-renders.',
      'Fixed critical UI and functional bugs across several modules.',
    ],
    implementation: [
      'Ran detailed performance audits to find slow-loading components.',
      'Optimised state management and component lifecycle handling.',
      'Improved data-fetching strategies and introduced lazy loading where applicable.',
      'Refactored legacy code for maintainability.',
      'Worked closely with backend and data teams so improvements were aligned end to end.',
    ],
    stack: ['JavaScript', 'TypeScript', 'React.js', 'Tableau (embedded analytics)', 'REST APIs', 'Performance profiling tools'],
    results: [
      'Tableau dashboard load time reduced from about 40 seconds to about 5 seconds.',
      'Noticeably more responsive application overall.',
      'Data analysis and data preparation modules stabilised.',
      'Multiple critical bugs fixed, improving reliability.',
    ],
    businessValue: [
      'Faster access to insights for internal decision-makers.',
      'Greater user confidence in, and adoption of, the platform.',
      'Less day-to-day friction for internal teams.',
      'A maintainable front-end foundation for future work.',
    ],
    metric: { value: '40s → 5s', label: 'Dashboard load time' },
    visual: 'analytics-dashboard',
    featured: true,
    source: 'Portfolio B',
  },
  // ------------------------------------------------------------------ A1
  {
    ref: 'CS-01',
    attribution: 'withheld',
    slug: 'real-estate-property-platform',
    title: 'Property owner app for a UAE real estate developer',
    shortTitle: 'Real estate property platform',
    industry: 'Real Estate',
    filters: ['real-estate'],
    client: 'Real estate developer, UAE',
    solutionType: 'Property management mobile application',
    role: 'Senior Mobile Consultant',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'iOS and Android (React Native)',
    summary:
      'A single mobile app for property owners to manage ownership, payments, documents, appointments, NOC requests and amenities. A PriFab senior mobile consultant worked on the app architecture, GraphQL integration, payments and CI/CD.',
    introduction:
      'The developer offers premium residential and commercial property. Its mobile app is the main digital channel for owners to manage their assets, payments, documents and service requests.',
    industryContext:
      'Property owners deal with payments, paperwork and service requests over many years of ownership. When those processes are spread across separate systems, owners lose visibility and the developer carries the support load.',
    engagementContext:
      'PriFab provided a senior mobile consultant. The consultant worked within the wider mobile delivery team on application architecture, integrations, security-sensitive flows and build automation.',
    challenge: [
      'Property management workflows were fragmented across multiple systems.',
      'No real-time view of property status and transactions.',
      'Payments, appointments and NOC requests were complex and largely manual.',
      'Important documents and services were hard to reach.',
      'The app needed to be secure, scalable and easy to use.',
    ],
    contribution: [
      'Contributed to a modular, scalable architecture designed for long-term maintenance.',
      'Integrated GraphQL APIs for real-time synchronisation of property data and transactions.',
      'Implemented secure payment workflows and token handling.',
      'Built reusable UI components for consistency and faster development.',
      'Set up deep linking across modules and configured CI/CD pipelines.',
    ],
    implementation: [
      'Features covered the property lifecycle: ownership, payments with real-time account statements, appointments, NOC and modification requests, document access, amenities booking and new launch discovery.',
      'Performance optimised with lazy loading and memoisation.',
      'Secure storage and token-based authentication.',
      'Automated testing with Jest and Detox.',
      'Automated builds and deployments with GitHub Actions, EAS builds and OTA updates.',
    ],
    stack: [
      'React Native CLI',
      'TypeScript',
      'JavaScript',
      'Redux Toolkit',
      'GraphQL (Apollo Client)',
      'REST APIs',
      'FastAPI (backend integration)',
      'Jest',
      'Detox',
      'GitHub Actions',
      'EAS Builds',
    ],
    results: [
      'A stable, well-performing property management application.',
      'Real-time synchronisation of property data and transactions.',
      'Faster navigation and a more responsive UI.',
      'Less manual effort through automation of key workflows.',
      'Better reliability through automated testing and CI/CD.',
    ],
    businessValue: [
      'Property management operations brought together in one platform.',
      'A clearer, more responsive experience for owners.',
      'Less reliance on manual processes and support teams.',
      'A scalable base for future digital real estate services.',
    ],
    visual: 'property-app',
    featured: true,
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ B2
  {
    ref: 'CS-10',
    attribution: 'partner',
    slug: 'ai-shopping-platform',
    title: 'AI shopping assistant with agentic purchasing',
    shortTitle: 'AI shopping assistant',
    industry: 'E-commerce',
    filters: ['ecommerce', 'ai-data'],
    client: 'Not disclosed',
    solutionType: 'Conversational commerce and AI recommendations',
    role: 'Module Leader',
    engagementModel: 'Dedicated engineer, via a technology services partner',
    deliveryPartner: 'Global technology services company',
    platform: 'Web chatbot integrated with e-commerce APIs',
    summary:
      'A shopping chatbot that recommends products and can act on instructions such as "buy this when the price drops to a set amount". A PriFab engineer led the module: the interaction flow, recommendation integration and the automated purchasing workflows.',
    introduction:
      'The project set out to make online shopping less manual by combining AI-driven recommendations with an assistant that could act on the shopper\'s intent, including watching prices and placing orders automatically.',
    industryContext:
      'Most e-commerce journeys still depend on the shopper returning to check prices and complete purchases. Conversational and agent-based commerce aims to remove those repeated steps.',
    engagementContext:
      'PriFab provided a module leader through a technology services partner that was delivering the programme. The engineer led module-level architecture and development for the chatbot within the partner\'s wider delivery team.',
    challenge: [
      'Conventional e-commerce flows need constant user involvement.',
      'Product recommendations needed to be smarter and based on user intent.',
      'The assistant had to monitor prices and place orders automatically when user-defined conditions were met.',
    ],
    contribution: [
      'Led development of the AI shopping chatbot module.',
      'Designed and built the chatbot interaction flow.',
      'Integrated AI-based recommendation logic.',
      'Implemented agentic workflows for price monitoring and automatic purchasing.',
      'Made module-level architecture and development decisions.',
    ],
    implementation: [
      'Conversational interface built in React.js with TypeScript.',
      'AI/NLP-based recommendation logic connected to the chatbot.',
      'Backend APIs for pricing, inventory and order placement.',
      'Event-driven workflows trigger orders once price conditions are met, without further user action.',
    ],
    stack: ['JavaScript', 'TypeScript', 'React.js', 'AI/NLP recommendation logic', 'Backend APIs (pricing, inventory, orders)', 'Event-driven workflows'],
    results: [
      'A fully functional AI-powered shopping chatbot.',
      'Recommendations based on user behaviour and intent.',
      'Automated ordering based on price conditions, working as designed.',
      'More engaging conversational shopping journeys.',
    ],
    businessValue: [
      'Less manual effort for shoppers.',
      'Greater conversion potential through automated purchases.',
      'A foundation for further AI-driven commerce features.',
    ],
    visual: 'shopping-agent',
    featured: true,
    source: 'Portfolio B',
  },
  // ------------------------------------------------------------------ B5
  {
    ref: 'CS-13',
    attribution: 'withheld',
    slug: 'vehicle-insurance-platform',
    title: 'Backend services for a B2C vehicle insurance platform',
    shortTitle: 'Vehicle insurance platform',
    industry: 'Insurance',
    filters: ['financial-services'],
    client: 'International insurance and risk management provider',
    solutionType: 'Serverless backend for policy, claims and payouts',
    role: 'Backend Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Node.js services on AWS Lambda',
    summary:
      'A digital platform covering the vehicle insurance lifecycle, from buying a policy to receiving a claim payout. A PriFab backend developer built REST APIs and serverless services for policy onboarding, claims and payouts.',
    introduction:
      'The insurer provides risk management and insurance products in the US and Europe. The platform let its customers handle the full vehicle insurance lifecycle online.',
    industryContext:
      'Insurance journeys are traditionally slow and paperwork-heavy. Moving purchase, claims and payouts into one digital system reduces manual handling for both customers and operations teams.',
    engagementContext:
      'PriFab provided a backend developer. The developer built backend services within the wider team and worked closely with front-end and business teams to match real insurance processes.',
    challenge: [
      'Buying a new vehicle policy needed to be simpler.',
      'Customers needed an easy way to apply for claims.',
      'Claim payouts needed to be transparent and efficient.',
      'The whole lifecycle had to be handled in a single system.',
    ],
    contribution: [
      'Designed and implemented RESTful APIs for policy management.',
      'Built serverless backend services using Express.js on AWS Lambda.',
      'Implemented workflows for insurance applications and claims processing.',
      'Integrated policy, claim and payout logic.',
      'Worked with front-end and business teams to align system behaviour with real insurance flows.',
    ],
    implementation: [
      'Serverless architecture on AWS Lambda for B2C traffic.',
      'Express.js services exposing REST APIs.',
      'Cloud-based authentication and data services.',
      'Attention to scalability, security and fault tolerance.',
    ],
    stack: ['Node.js', 'Express.js', 'AWS Lambda', 'REST APIs', 'Cloud authentication and data services'],
    results: [
      'A fully functional B2C insurance platform.',
      'Customers could buy policies and submit claims online.',
      'A streamlined claims process with less manual effort.',
      'A dependable system for distributing insurance benefits.',
    ],
    businessValue: [
      'Simpler digital journeys for policyholders.',
      'Lower operational overhead for insurance management.',
      'Faster claim processing and payouts.',
      'A backend foundation for future insurance products.',
    ],
    visual: 'insurance-api',
    featured: true,
    source: 'Portfolio B',
  },
  // ------------------------------------------------------------------ B3
  {
    ref: 'CS-11',
    attribution: 'partner',
    slug: 'ai-ecommerce-platform',
    title: 'AI-enabled fashion e-commerce storefront',
    shortTitle: 'AI e-commerce storefront',
    industry: 'E-commerce',
    filters: ['ecommerce', 'ai-data'],
    client: 'Not disclosed',
    solutionType: 'E-commerce web application with AI recommendations',
    role: 'Front-End Developer',
    engagementModel: 'Dedicated engineer, via a technology services partner',
    deliveryPartner: 'Global technology services company',
    platform: 'Responsive web application (React.js)',
    summary:
      'A clothing e-commerce platform combining standard shopping flows with AI recommendations and agent-based buying. A PriFab front-end developer built the front-end application from the ground up and connected the shopping assistant.',
    introduction:
      'The platform was planned as a modern clothing retail storefront that combined familiar e-commerce flows with AI-based recommendations and smart buying features, including the AI shopping assistant described in a related case study.',
    industryContext:
      'Fashion e-commerce competes on relevance. Personalised recommendations and fewer steps to purchase are the main levers for engagement and conversion.',
    engagementContext:
      'PriFab provided a front-end developer through a technology services partner. The developer was responsible for the front-end application, working with the partner\'s backend and AI teams.',
    challenge: [
      'An end-to-end e-commerce solution was needed for clothing retail.',
      'AI-based recommendations had to be part of the core journey.',
      'Smart and agent-based buying had to be supported, including the shopping chatbot.',
      'The front-end architecture had to be scalable and easy to use.',
    ],
    contribution: [
      'Built the complete front-end architecture from the ground up.',
      'Implemented product listing, product detail, cart and checkout flows.',
      'Integrated AI recommendation components across the user journey.',
      'Connected the shopping chatbot for smart and agent-based buying.',
      'Ensured performance, responsiveness and cross-browser compatibility.',
    ],
    implementation: [
      'React.js and TypeScript front end with a modular, reusable UI.',
      'Integration with catalogue, pricing, cart and checkout APIs.',
      'AI recommendation services surfaced throughout browsing and purchase.',
      'Responsive layouts for mobile and desktop shoppers.',
    ],
    stack: ['JavaScript', 'TypeScript', 'React.js', 'E-commerce APIs (catalogue, pricing, cart, checkout)', 'AI recommendation services', 'Responsive UI frameworks'],
    results: [
      'A full-featured AI-powered e-commerce application delivered.',
      'Personalised recommendations and smart buying in place.',
      'Conversational and agent-based shopping integrated into the storefront.',
      'A scalable front-end foundation for future enhancements.',
    ],
    businessValue: [
      'Better engagement through personalisation.',
      'Intelligent purchasing workflows with greater conversion potential.',
      'Lower future development effort thanks to a modular UI.',
    ],
    visual: 'web-storefront',
    source: 'Portfolio B',
  },
  // ------------------------------------------------------------------ B4
  {
    ref: 'CS-12',
    attribution: 'withheld',
    slug: 'trade-management-dashboard',
    title: 'Simplified trade management dashboard for a pension fund',
    shortTitle: 'Trade management dashboard',
    industry: 'Financial Services',
    filters: ['financial-services', 'ai-data'],
    client: 'North American pension fund',
    solutionType: 'Internal data dashboard',
    role: 'Front-End Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Internal web dashboard (React.js)',
    summary:
      'An internal dashboard that turned complex, infrastructure-level trade data into views non-technical staff could use. A PriFab front-end developer built the dashboard from scratch. The client later discontinued the project after a change in priorities.',
    introduction:
      'The pension fund manages large-scale financial operations and trade data. It wanted an internal dashboard so that non-technical users could view and manage trade information without needing to understand the underlying cloud infrastructure.',
    industryContext:
      'In institutional finance, trade and infrastructure data is often only readable by technical teams. Making it accessible to business users reduces bottlenecks and dependency on engineers.',
    engagementContext:
      'PriFab provided a front-end developer. The developer built the dashboard UI and worked with stakeholders to align it with business needs.',
    challenge: [
      'Trade and infrastructure data was complex and technical, comparable to a data-centre-level setup.',
      'Non-technical users found it difficult to understand and operate.',
      'The dashboard needed to be intuitive without exposing the underlying complexity.',
    ],
    contribution: [
      'Developed the entire dashboard from scratch.',
      'Designed the dashboard UI with a strong focus on usability.',
      'Simplified complex data structures into user-friendly views.',
      'Built reusable components for trade and data management.',
      'Worked with stakeholders to align the interface with business needs.',
    ],
    implementation: [
      'React.js and TypeScript with UI component libraries.',
      'Data visualisation libraries for trade information.',
      'REST API integration.',
      'Responsive layouts and a clear visual hierarchy.',
    ],
    stack: ['JavaScript', 'TypeScript', 'React.js', 'Data visualisation libraries', 'REST APIs', 'UI component libraries'],
    results: [
      'The dashboard was developed in full, from scratch.',
      'Complex technical data was translated into an intuitive interface.',
      'Access improved for non-technical internal users.',
      'The project was later discontinued because client priorities changed.',
    ],
    businessValue: [
      'Showed how reliance on technical teams for day-to-day trade views could be reduced.',
      'Faster understanding of trade data for business users during the project.',
      'A reusable approach to simplifying complex systems.',
    ],
    statusNote:
      'This project was discontinued by the client after a change in priorities. It is included to show the engineering work, not as a launched production product.',
    visual: 'trade-dashboard',
    source: 'Portfolio B',
  },
  // ------------------------------------------------------------------ A8
  {
    ref: 'CS-08',
    attribution: 'withheld',
    slug: 'fashion-ecommerce-mobile-app',
    title: 'High-traffic fashion e-commerce app for a retail group',
    shortTitle: 'Fashion e-commerce app',
    industry: 'E-commerce and Retail',
    filters: ['ecommerce'],
    client: 'Large fashion and lifestyle retail group',
    solutionType: 'E-commerce mobile application',
    role: 'React Native Developer / Senior Mobile Consultant',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'iOS and Android (React Native)',
    summary:
      'A large-scale shopping app for fashion and lifestyle products with a complex catalogue and high traffic. A PriFab mobile consultant worked on the app\'s modular architecture, performance and secure payments.',
    introduction:
      'The retail group runs a large e-commerce platform for fashion and lifestyle products. The mobile app needed to handle a complex catalogue and high traffic securely.',
    industryContext:
      'Fashion e-commerce sees heavy traffic peaks and very large catalogues. App performance and checkout reliability have a direct effect on sales.',
    engagementContext:
      'PriFab provided a React Native developer, later working as senior mobile consultant, within the retailer\'s mobile delivery team.',
    challenge: ['Scalability under high traffic.', 'A complex product catalogue.', 'Secure payments and a secure mobile platform.'],
    contribution: [
      'Worked on a modular application architecture.',
      'Carried out performance optimisation across the app.',
      'Implemented secure payment flows.',
    ],
    implementation: [
      'React Native and TypeScript with Redux Toolkit.',
      'GraphQL and REST API integration.',
      'AWS S3 and EC2 infrastructure.',
      'CI/CD with GitHub Actions.',
    ],
    stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'GraphQL', 'REST APIs', 'AWS S3', 'AWS EC2', 'GitHub Actions'],
    results: ['Improved app performance.', 'A system that scales with demand.', 'A smoother shopping experience.'],
    businessValue: ['Support for conversion and engagement goals.', 'Enterprise-level scalability.'],
    visual: 'fashion-app',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ A2
  {
    ref: 'CS-02',
    attribution: 'withheld',
    slug: 'rental-management-platform',
    title: 'Multi-role rental management app',
    shortTitle: 'Rental management app',
    industry: 'Real Estate / PropTech',
    filters: ['real-estate'],
    client: 'Property rental platform',
    solutionType: 'Cross-platform rental management application',
    role: 'React Native Developer / Lead React Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'iOS and Android (React Native)',
    summary:
      'A rental platform for owners, tenants and brokers covering payments, documents and communication. A PriFab React Native lead worked on the cross-platform app, and load time improved by 30%.',
    introduction:
      'The platform connects property owners, tenants and brokers. It needed to replace manual rent tracking and scattered communication with one app.',
    industryContext:
      'Rental management involves many parties and recurring transactions. Without a shared system, rent tracking and documents are handled by hand and disputes are harder to resolve.',
    engagementContext:
      'PriFab provided a React Native developer, working as lead React developer, within the platform\'s delivery team.',
    challenge: ['Rent was tracked manually.', 'No central place for communication.', 'Document management problems.', 'App performance issues.'],
    contribution: [
      'Developed the cross-platform app with payments, documents and multi-role support.',
      'Built reusable components and structured state management.',
      'Introduced lazy loading to improve performance.',
      'Added multi-language support.',
    ],
    implementation: [
      'React Native front end with Redux Toolkit.',
      'GraphQL APIs backed by Node.js and FastAPI services.',
      'CI/CD with GitHub Actions.',
    ],
    stack: ['React Native', 'Node.js', 'GraphQL', 'Redux Toolkit', 'FastAPI', 'GitHub Actions'],
    results: ['30% faster load time.', 'Better overall performance.', 'Simpler workflows for owners, tenants and brokers.'],
    businessValue: ['Rental operations automated.', 'More transparency between parties.', 'A platform that can scale.'],
    metric: { value: '30%', label: 'Faster load time' },
    visual: 'rental-app',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ A6
  {
    ref: 'CS-06',
    attribution: 'withheld',
    slug: 'healthcare-appointment-platform',
    title: 'Appointment and patient management app',
    shortTitle: 'Healthcare appointments',
    industry: 'Healthcare',
    filters: ['healthcare'],
    client: 'Healthcare provider',
    solutionType: 'Patient and appointment management (mobile and dashboard)',
    role: 'React Native Developer / Lead React Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Mobile app with synchronised web dashboard',
    summary:
      'A healthcare app for managing appointments and patient records, with a dashboard kept in sync with mobile. A PriFab React Native lead built the mobile app, the patient records module and the sync with the dashboard.',
    introduction:
      'The healthcare provider needed one platform to manage appointments and patient records instead of manual booking and fragmented data.',
    industryContext:
      'Clinics lose time to manual scheduling and records held in separate places. Real-time sync between staff dashboards and patient-facing apps keeps everyone working from the same information.',
    engagementContext:
      'PriFab provided a React Native developer, working as lead React developer, within the provider\'s delivery team.',
    challenge: ['Appointments were handled manually.', 'Patient data was fragmented.', 'No real-time synchronisation.'],
    contribution: [
      'Built the healthcare app with dashboard and mobile synchronisation.',
      'Developed the patient records module.',
      'Integrated secure APIs.',
    ],
    implementation: ['React Native with Redux Toolkit.', 'GraphQL APIs with Node.js and FastAPI services.', 'CI/CD pipeline.'],
    stack: ['React Native', 'Node.js', 'GraphQL', 'Redux Toolkit', 'FastAPI', 'CI/CD'],
    results: ['Faster appointment booking.', 'Real-time synchronisation between dashboard and mobile.', 'Improved efficiency for staff.'],
    businessValue: ['Better patient management.', 'Less manual work.', 'A system that can scale.'],
    visual: 'healthcare-app',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ A3
  {
    ref: 'CS-03',
    attribution: 'withheld',
    slug: 'ott-streaming-android-app',
    title: 'OTT video streaming app for Android',
    shortTitle: 'OTT streaming app',
    industry: 'Media and Entertainment',
    filters: ['media'],
    client: 'Media streaming platform',
    solutionType: 'Video streaming application',
    role: 'Android Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Android (Java, Kotlin)',
    summary:
      'A streaming app for movies and shows with offline playback and analytics. A PriFab Android developer built the app on an MVVM architecture with ExoPlayer, caching and CI/CD.',
    introduction:
      'The platform streams movies and shows. Its Android app needed to stream reliably, handle a large content library and keep viewers engaged.',
    industryContext:
      'Streaming apps are judged on start-up time and buffering. Viewers drop off quickly when playback stalls, so player performance and caching matter commercially.',
    engagementContext:
      'PriFab provided an Android developer within the platform\'s app team.',
    challenge: ['Streaming performance.', 'Handling a large content library.', 'User engagement.', 'App stability.'],
    contribution: [
      'Built the OTT app with ExoPlayer, offline playback and analytics.',
      'Implemented an MVVM architecture.',
      'Optimised video playback and caching.',
      'Set up CI/CD.',
    ],
    implementation: ['Java and Kotlin on the Android SDK.', 'MVVM architecture.', 'ExoPlayer with caching and offline playback.', 'Firebase services.', 'CI/CD with Azure DevOps.'],
    stack: ['Java', 'Kotlin', 'Android SDK', 'MVVM', 'Firebase', 'ExoPlayer', 'Azure DevOps'],
    results: ['Reduced buffering.', 'Better stability.', 'Higher engagement reported.'],
    businessValue: ['A scalable OTT app.', 'Support for viewer retention.', 'A reliable system.'],
    visual: 'streaming',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ A4
  {
    ref: 'CS-04',
    attribution: 'withheld',
    slug: 'food-ordering-delivery-app',
    title: 'Food ordering app with multiple delivery modes',
    shortTitle: 'Food ordering app',
    industry: 'Food and Hospitality',
    filters: ['food-hospitality'],
    client: 'Food delivery platform',
    solutionType: 'Ordering and delivery mobile application',
    role: 'React Native Developer / Lead React Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'iOS and Android (React Native)',
    summary:
      'A food delivery app with real-time tracking, multiple delivery modes and secure payments. A PriFab React Native lead built the ordering flow, tracking and payment integration.',
    introduction:
      'The platform offers food ordering with real-time tracking. Its app had to handle a complex ordering process, several delivery modes and secure payment.',
    industryContext:
      'Food delivery customers expect quick ordering and accurate tracking. Each extra step or unclear status update costs orders.',
    engagementContext:
      'PriFab provided a React Native developer, working as lead React developer, within the platform\'s app team.',
    challenge: ['Complex ordering.', 'Multiple delivery modes.', 'Secure payments.', 'A tracking system.'],
    contribution: [
      'Developed the full ordering app with tracking and payment integration.',
      'Built reusable UI components.',
      'Integrated tracking with Google Maps.',
      'Optimised performance and handled sensitive data securely.',
    ],
    implementation: ['React Native with Redux Toolkit.', 'REST APIs.', 'Google Maps.', 'Push notifications.'],
    stack: ['React Native', 'Redux Toolkit', 'REST APIs', 'Google Maps', 'Push notifications'],
    results: ['Faster load.', 'Smooth user experience.', 'Reliable tracking.'],
    businessValue: ['A better customer experience.', 'Support for conversion goals.', 'A scalable solution.'],
    visual: 'food-ordering',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ A5
  {
    ref: 'CS-05',
    attribution: 'partner',
    slug: 'membership-dining-rewards-app',
    title: 'Membership-based dining and rewards app',
    shortTitle: 'Dining membership app',
    industry: 'Food and Hospitality',
    filters: ['food-hospitality'],
    client: 'Dining membership platform',
    solutionType: 'Membership and offers mobile application',
    role: 'React Native Developer',
    engagementModel: 'Dedicated engineer, via a software services partner',
    deliveryPartner: 'Software services company, India',
    platform: 'iOS and Android (React Native, with Swift integration)',
    summary:
      'A membership dining app giving members curated restaurant deals and discounts. A PriFab React Native developer built the cross-platform app, its API integrations and the iOS native integration.',
    introduction:
      'The platform offers members curated dining deals and discounts across partner restaurants. Its app had to manage membership access and many restaurant partnerships.',
    industryContext:
      'Dining membership programmes depend on members finding and using offers easily. The app is the product, so reliability and ease of use drive renewals.',
    engagementContext:
      'PriFab provided a React Native developer through a software services partner that was delivering the app. The developer worked within the partner\'s team on the mobile application.',
    challenge: ['Managing membership-based access.', 'Many restaurant partnerships.', 'A smooth user experience.', 'Secure backend integration.'],
    contribution: [
      'Developed the cross-platform app with offers and memberships.',
      'Built reusable UI components.',
      'Integrated GraphQL and REST APIs.',
      'Handled iOS integration in Swift.',
      'Optimised performance and data handling.',
    ],
    implementation: ['React Native CLI with Redux.', 'GraphQL and REST APIs.', 'PostgreSQL-backed services.', 'Swift for iOS integration.'],
    stack: ['React Native CLI', 'JavaScript', 'Redux', 'GraphQL', 'REST APIs', 'PostgreSQL', 'Swift'],
    results: ['A stable application.', 'Improved engagement reported.', 'Smooth performance.'],
    businessValue: ['Support for member retention.', 'More visibility for partner restaurants.', 'A scalable platform.'],
    visual: 'dining-membership',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ A7
  {
    ref: 'CS-07',
    attribution: 'withheld',
    slug: 'live-delivery-tracking-app',
    title: 'Live order tracking for food delivery',
    shortTitle: 'Live delivery tracking',
    industry: 'Food and Logistics',
    filters: ['food-hospitality'],
    client: 'Food delivery platform',
    solutionType: 'Real-time GPS tracking',
    role: 'React Native Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'iOS and Android (React Native, Expo)',
    summary:
      'A real-time tracking system for a food delivery platform that previously had no live order visibility. A PriFab React Native developer built live GPS tracking with WebSocket updates.',
    introduction:
      'The food delivery platform had no real-time tracking, so customers had poor visibility of their orders and updates arrived late.',
    industryContext:
      'Live tracking has become a baseline expectation in food delivery. It reduces "where is my order" contacts and helps operations see delivery performance.',
    engagementContext:
      'PriFab provided a React Native developer within the platform\'s app team.',
    challenge: ['No real-time tracking.', 'Poor visibility for customers.', 'Delayed status updates.'],
    contribution: ['Built the real-time tracking system.', 'Implemented live GPS tracking.', 'Delivered real-time updates over WebSockets.', 'Optimised the tracking UI.'],
    implementation: ['React Native (Expo) with Redux Toolkit.', 'Node.js with WebSockets for live updates.', 'Google Maps API.'],
    stack: ['React Native (Expo)', 'Redux Toolkit', 'Node.js', 'WebSockets', 'Google Maps API'],
    results: ['Real-time tracking in place.', 'Better user experience.', 'Improved delivery efficiency reported.'],
    businessValue: ['Higher customer satisfaction.', 'More transparency.', 'Tracking that scales.'],
    visual: 'live-tracking',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ C1
  {
    ref: 'CS-14',
    attribution: 'withheld',
    slug: 'trading-order-management-platform',
    title: 'Order management and portfolio tracking for a trading platform',
    shortTitle: 'Trading and portfolio platform',
    industry: 'Financial Services',
    filters: ['financial-services'],
    client: 'Broking and trading platform',
    solutionType: 'Full stack trading and portfolio platform',
    role: 'Full Stack Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Web dashboards with a Python backend on AWS',
    summary:
      'A trading platform where investors place orders, track positions and holdings, and follow their portfolios in real time. A PriFab full stack developer built the order APIs, live quote streaming, end-of-day background jobs and the React dashboards.',
    introduction:
      'The platform lets investors place orders, monitor positions and holdings, and manage funds. It combines a backend that has to cope with market-hours traffic with dashboards for portfolio, order and fund management.',
    industryContext:
      'Trading platforms see their heaviest load in a few hours each day. Orders must be handled quickly and reliably, prices and profit and loss must update live, and sensitive financial data must be protected.',
    engagementContext:
      'PriFab provided a full stack developer within the platform\'s delivery team, working across the backend services and the web dashboards.',
    challenge: [
      'High-volume traffic during market hours that needed fast, reliable order handling.',
      'A need for live quotes, watchlists and real-time profit and loss.',
      'Manual, time-consuming end-of-day reconciliation and reporting.',
      'Secure, role-based access to sensitive financial data.',
      'Orders, positions, holdings and funds shown in separate, fragmented views.',
    ],
    contribution: [
      'Built REST APIs for order placement, the order book, positions and holdings.',
      'Streamed live quotes, watchlists and profit and loss updates with Redis and WebSockets.',
      'Automated end-of-day reconciliation and report generation with Celery background jobs.',
      'Built React and TypeScript dashboards for portfolio overview, order history and fund management.',
      'Implemented JWT authentication with role-based access control.',
    ],
    implementation: [
      'Designed the REST APIs to handle high-volume order traffic during market hours.',
      'Python and FastAPI services with PostgreSQL for transactional data.',
      'Redis and WebSockets for real-time quotes and portfolio updates.',
      'Services containerised with Docker and deployed on AWS.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'WebSockets', 'Celery', 'React', 'TypeScript', 'JWT', 'Docker', 'AWS'],
    results: [
      'A stable trading backend that handled high-volume market-hours traffic.',
      'Real-time portfolio tracking with live quotes and profit and loss.',
      'End-of-day reconciliation and reports generated automatically.',
      'A secure, role-aware experience across portfolio, orders and funds.',
    ],
    businessValue: [
      'Investors see their positions and performance in real time.',
      'Less manual effort in reconciliation and reporting.',
      'Stronger security through authenticated, role-based access.',
      'A foundation that can take further trading features.',
    ],
    visual: 'trade-dashboard',
    source: 'Portfolio C',
  },
  // ------------------------------------------------------------------ C2
  {
    ref: 'CS-15',
    attribution: 'withheld',
    slug: 'multi-model-ai-chatbot-platform',
    title: 'Reliability and observability for a multi-model AI chatbot platform',
    shortTitle: 'Multi-model AI chatbot platform',
    industry: 'Enterprise Software / AI',
    filters: ['ai-data'],
    client: 'Enterprise AI chatbot platform',
    solutionType: 'Agentic AI chat, question answering and retrieval platform',
    role: 'AI Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Cloud platform on AWS (Amazon Bedrock, Kubernetes)',
    summary:
      'An agentic chatbot platform that serves chat, question answering and retrieval-augmented generation across several large language models. A PriFab AI developer built inference pipelines, agent tool-calling, CI/CD and tracing, and production failures fell by 40%.',
    introduction:
      'The platform brings several large language models (Gemini, GPT and Claude) into one product for chat, question answering and retrieval-augmented generation (RAG), running on AWS for scalable inference.',
    industryContext:
      'Companies building on large language models need to switch between providers, run inference reliably at scale and see what is happening when an AI workflow fails. Without tracing and systematic evaluation, problems are slow to find and prompt changes are risky.',
    engagementContext:
      'PriFab provided an AI developer within the platform\'s engineering team, working on the inference pipelines, agent architecture, deployment and observability.',
    challenge: [
      'Supporting several large language models within a single platform.',
      'Scalable, reliable inference for production workloads.',
      'Frequent production failures and limited visibility when debugging.',
      'Agents that had to call external APIs and internal tools dynamically.',
      'No systematic evaluation or regression testing of prompts and responses.',
    ],
    contribution: [
      'Deployed LLM pipelines on Amazon Bedrock for scalable inference.',
      'Designed an MCP-style tool-calling architecture for planner-router agents.',
      'Built conversational APIs with metadata-driven response schemas.',
      'Added OpenTelemetry tracing and structured audit logging for debugging distributed workflows.',
      'Set up prompt experimentation, regression testing and benchmarking with LangSmith and PromptFoo.',
    ],
    implementation: [
      'Async Python pipelines (asyncio, httpx) for concurrent inference and tool execution.',
      'Backend services containerised with Docker and run on Kubernetes (EKS).',
      'CI/CD with Jenkins and GitLab for automated testing and zero-downtime deployments.',
      'Monitoring with CloudWatch and access control with IAM.',
    ],
    stack: ['Python', 'FastAPI', 'Amazon Bedrock', 'AWS Lambda', 'Amazon S3', 'DynamoDB', 'LangChain', 'RAG', 'React', 'TypeScript', 'Docker', 'Kubernetes (EKS)', 'Jenkins', 'GitLab CI/CD', 'OpenTelemetry', 'CloudWatch', 'LangSmith', 'PromptFoo', 'Pytest'],
    results: [
      'System failures reduced by 40% through monitoring and production debugging workflows.',
      'Scalable multi-model inference on AWS.',
      'Zero-downtime deployments through automated CI/CD.',
      'Better observability and easier debugging of distributed AI workflows.',
    ],
    businessValue: [
      'A more reliable platform that users can trust.',
      'An architecture that supports several LLM providers.',
      'Faster iteration through automated testing and prompt evaluation.',
      'A foundation for further agentic AI capabilities.',
    ],
    metric: { value: '40%', label: 'Fewer system failures' },
    visual: 'ai-assistant',
    source: 'Portfolio C',
  },
  // ------------------------------------------------------------------ C3
  {
    ref: 'CS-16',
    attribution: 'withheld',
    slug: 'ai-healthcare-assistant',
    title: 'AI patient assistant grounded in verified medical documents',
    shortTitle: 'AI healthcare assistant',
    industry: 'Healthcare',
    filters: ['healthcare', 'ai-data'],
    client: 'Healthcare technology platform',
    solutionType: 'Agentic AI chat and voice assistant',
    role: 'AI Engineer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Serverless backend on AWS',
    summary:
      'An AI assistant that helps patients resolve queries and get appointment guidance by chat and voice, with answers grounded in verified medical documents. A PriFab AI engineer built the retrieval pipeline, voice and entity recognition, patient intake workflows and policy-based access control.',
    introduction:
      'The assistant answers patient questions and guides them towards appointments through chat and voice. Every answer has to come from verified medical documents and cite its source.',
    industryContext:
      'In healthcare an AI assistant is only useful if its answers can be traced to approved material and sensitive documents are only seen by the right people. Intake is often a manual, multi-step process that slows patients down.',
    engagementContext:
      'PriFab provided an AI engineer within the platform\'s team, working on retrieval, conversational workflows and the serverless backend.',
    challenge: [
      'Answers had to be accurate and grounded in medical documents.',
      'Patient intake was a manual, multi-step process.',
      'Voice interaction and medical entity understanding were needed.',
      'Strict access control and compliance requirements for healthcare data.',
      'Reliable retrieval across a large volume of clinical documents.',
    ],
    contribution: [
      'Built patient query resolution and appointment guidance with Amazon Bedrock and LangChain.',
      'Implemented RAG with Bedrock Knowledge Bases and OpenSearch for citation-backed answers.',
      'Designed hybrid search combining BM25 and vector similarity, measured with Recall@K, MRR and NDCG.',
      'Added voice-to-text with Amazon Transcribe and medical entity recognition with Amazon Comprehend.',
      'Orchestrated multi-step patient intake with AWS Step Functions.',
      'Enforced policy-based access to healthcare documents with OPA/Rego and IAM roles.',
    ],
    implementation: [
      'Serverless backend on AWS Lambda and API Gateway, monitored with CloudWatch.',
      'DynamoDB for session state.',
      'Metadata-driven API generation for dynamic healthcare forms and workflow schemas.',
    ],
    stack: ['Python', 'FastAPI', 'Amazon Bedrock', 'LangChain', 'RAG', 'OpenSearch', 'Elasticsearch', 'Amazon Transcribe', 'Amazon Comprehend', 'AWS Lambda', 'API Gateway', 'Step Functions', 'DynamoDB', 'CloudWatch', 'IAM', 'OPA / Rego'],
    results: [
      'Citation-backed answers drawn from medical documents.',
      'Better document retrieval accuracy through hybrid search.',
      'Multi-step patient intake automated.',
      'Voice interaction with entity recognition and sentiment analysis.',
    ],
    businessValue: [
      'Faster answers and appointment guidance for patients.',
      'More trust through answers that cite their sources.',
      'Compliance-aware handling of sensitive healthcare documents.',
      'A serverless foundation for further healthcare workflows.',
    ],
    visual: 'ai-assistant',
    source: 'Portfolio C',
  },
  // ------------------------------------------------------------------ C4
  {
    ref: 'CS-17',
    attribution: 'withheld',
    slug: 'ai-stock-analysis-assistant',
    title: 'AI stock analysis assistant with sentiment and trend prediction',
    shortTitle: 'AI stock analysis assistant',
    industry: 'Financial Services',
    filters: ['financial-services', 'ai-data'],
    client: 'Stock analysis platform',
    solutionType: 'Generative AI and machine learning stock assistant',
    role: 'AI Full Stack Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Python services with serverless ingestion on AWS',
    summary:
      'An AI stock assistant that combines generative AI, machine learning and real-time market and sentiment data. A PriFab AI full stack developer built the agentic analysis pipeline, data ingestion and prediction models, and stock analysis time fell by 90%.',
    introduction:
      'The assistant helps users analyse stocks quickly by bringing market data, social sentiment and model predictions together in one place.',
    industryContext:
      'Manual stock research means reading prices, news and social commentary from many sources. Combining that data automatically, and checking the quality of AI-generated answers, saves time and gives a more rounded view.',
    engagementContext:
      'PriFab provided an AI full stack developer within the platform\'s team, working on the analysis pipeline, data ingestion and models.',
    challenge: [
      'Manual stock research and analysis took a long time.',
      'Real-time financial and sentiment data was needed from several sources.',
      'Stock trend prediction needed reliable machine learning models.',
      'Large, continuous data streams had to be ingested at scale.',
      'The quality of AI-generated answers had to be validated.',
    ],
    contribution: [
      'Built an agentic analysis pipeline using generative AI.',
      'Extracted financial and sentiment signals from Twitter, Reddit and market APIs.',
      'Trained and deployed Random Forest, regression and KNN prediction models on AWS.',
      'Implemented serverless data ingestion with AWS Lambda.',
      'Evaluated the RAG pipelines with RAGAS metrics such as faithfulness and answer relevancy.',
    ],
    implementation: [
      'Python and FastAPI services.',
      'Amazon Bedrock and LangChain with RAG.',
      'Scikit-learn models trained and deployed on AWS.',
      'AWS Lambda for scalable ingestion.',
    ],
    stack: ['Python', 'FastAPI', 'Amazon Bedrock', 'LangChain', 'RAG', 'AWS Lambda', 'Amazon Transcribe', 'Amazon Comprehend', 'Scikit-learn', 'RAGAS'],
    results: [
      'Stock analysis time reduced by 90%.',
      'Real-time data and insights delivered to users.',
      'Higher prediction accuracy reported from the trained models.',
      'Answer quality validated with RAGAS-based evaluation.',
    ],
    businessValue: [
      'Faster, better-informed investment decisions.',
      'Quantitative predictions combined with market sentiment.',
      'Scalable, serverless data processing.',
      'A reusable foundation for AI-driven financial analysis.',
    ],
    metric: { value: '90%', label: 'Less stock analysis time' },
    visual: 'market-assistant',
    source: 'Portfolio C',
  },
  // ------------------------------------------------------------------ C5
  {
    ref: 'CS-18',
    attribution: 'withheld',
    slug: 'ai-trading-research-assistant',
    title: 'AI research assistant for equity analysis and options strategies',
    shortTitle: 'AI trading research assistant',
    industry: 'Financial Services',
    filters: ['financial-services', 'ai-data'],
    client: 'Trading research platform',
    solutionType: 'Agentic AI research and reporting assistant',
    role: 'AI Engineer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Serverless APIs on AWS',
    summary:
      'An AI assistant for equity analysis, futures and options (F&O) strategy generation and financial report summarisation, with citation-backed insights. A PriFab AI engineer built the retrieval pipeline, the strategy engine, report generation and graph-based market relationship mapping.',
    introduction:
      'The assistant supports traders and investors with equity research, options strategy suggestions and summaries of financial reports. Its insights have to be grounded in source documents and auditable.',
    industryContext:
      'Research teams read large volumes of earnings reports, balance sheets, news and filings. Choosing an options strategy depends on market conditions, volatility and risk appetite, and any AI used in that process has to be transparent and auditable.',
    engagementContext:
      'PriFab provided an AI engineer within the platform\'s team, working on retrieval, strategy logic, reporting and the backend services.',
    challenge: [
      'Large volumes of earnings reports, balance sheets, news and filings to analyse.',
      'Choosing options strategies to suit market conditions, volatility and risk profile.',
      'Turning raw stock data into structured, usable insights.',
      'Understanding relationships between stocks, sectors, institutions and market events.',
      'Auditability and compliance in AI-driven financial workflows.',
    ],
    contribution: [
      'Implemented RAG over financial documents with Pinecone and OpenSearch for citation-backed insights.',
      'Designed an F&O strategy engine covering straddles, strangles and spreads, driven by market conditions, volatility and risk profile.',
      'Built LLM-based report generation with buy/sell signals, risk analysis and trend summaries.',
      'Mapped relationships between stocks, sectors, institutions and events with Neo4j and Cypher.',
      'Implemented semantic financial search with hybrid ranking.',
      'Added LLM evaluation with LangSmith, PromptFoo and RAGAS.',
    ],
    implementation: [
      'FastAPI services on AWS Lambda and API Gateway, with Step Functions for orchestration.',
      'LangChain orchestration with OpenAI and Amazon Bedrock models.',
      'DynamoDB, PostgreSQL and Redis for data and caching.',
      'Structured logging, traceability and policy-aware controls for audit-compliant workflows.',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'OpenAI', 'Amazon Bedrock', 'RAG', 'Pinecone', 'OpenSearch', 'Elasticsearch', 'Neo4j', 'DynamoDB', 'PostgreSQL', 'Redis', 'AWS Lambda', 'API Gateway', 'Step Functions', 'LangSmith', 'PromptFoo', 'RAGAS', 'yFinance'],
    results: [
      'Citation-backed investment insights.',
      'Equity research, F&O strategy generation and report summarisation in one workflow.',
      'Low-latency, highly available backend services.',
      'Better answer quality through automated LLM evaluation.',
    ],
    businessValue: [
      'Faster, data-driven research for traders and investors.',
      'Strategy suggestions matched to market conditions and risk profile.',
      'Transparent, auditable AI workflows for financial use.',
      'A platform that can take further AI-driven trading features.',
    ],
    visual: 'market-assistant',
    source: 'Portfolio C',
  },
  // ------------------------------------------------------------------ A9
  {
    ref: 'CS-19',
    attribution: 'withheld',
    slug: 'enterprise-knowledge-assistant',
    title: 'AI knowledge assistant for enterprise employee support',
    shortTitle: 'Enterprise knowledge assistant',
    industry: 'Enterprise Software / AI',
    filters: ['ai-data'],
    client: 'Enterprise knowledge management platform',
    solutionType: 'AI-powered enterprise search and question answering',
    role: 'Senior Mobile Consultant / Lead React Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'Web and mobile (React, React Native)',
    summary:
      'A conversational assistant that helps employees search internal documents and get answers in context. A PriFab lead React developer built the chat and search interfaces and integrated LLM, RAG and semantic search capabilities with role-based access.',
    introduction:
      'The platform gives employees one conversational interface to search internal documents, find contextual information and get answers drawn from organisational knowledge.',
    industryContext:
      'In large organisations knowledge is spread across many systems, and finding the right document takes time. An assistant that searches by meaning and answers from internal sources only works if it respects who is allowed to see what.',
    engagementContext:
      'PriFab provided a senior mobile consultant, working as lead React developer, within the platform\'s delivery team.',
    challenge: [
      'Enterprise knowledge spread across several systems.',
      'Slow, manual document search and information retrieval.',
      'Difficulty finding accurate, contextual business information.',
      'No central knowledge management.',
      'A need for secure, scalable enterprise support.',
    ],
    contribution: [
      'Designed a modular application architecture.',
      'Integrated LLM-powered conversational AI.',
      'Implemented RAG pipelines for context-aware document retrieval.',
      'Enabled semantic search and vector-based knowledge discovery.',
      'Built reusable UI components for the chat and search interfaces.',
      'Integrated secure APIs and role-based access control.',
    ],
    implementation: [
      'React and React Native front ends in TypeScript with Redux Toolkit.',
      'Python FastAPI and Node.js services with REST and GraphQL APIs.',
      'OpenAI / Azure OpenAI with a vector database for semantic search.',
      'JWT authentication and role-based access control on cloud infrastructure.',
    ],
    stack: ['React', 'React Native', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'FastAPI', 'Node.js', 'OpenAI / Azure OpenAI', 'RAG', 'Vector database', 'REST APIs', 'GraphQL', 'AWS', 'JWT'],
    results: [
      'Simpler knowledge discovery for employees.',
      'Contextual answers through AI-powered search.',
      'Organisational information easier to reach.',
      'Less reliance on manual document searches.',
    ],
    businessValue: [
      'One place to reach enterprise knowledge.',
      'Better employee productivity and information discovery.',
      'Decisions supported by contextual information.',
      'A foundation for further AI-enabled enterprise tools.',
    ],
    visual: 'ai-assistant',
    source: 'Portfolio A',
  },
  // ------------------------------------------------------------------ A10
  {
    ref: 'CS-20',
    attribution: 'withheld',
    slug: 'bus-tracking-mobility-app',
    title: 'Real-time bus tracking app for daily commuters',
    shortTitle: 'Bus tracking app',
    industry: 'Transport and Mobility',
    filters: ['transport'],
    client: 'Public transport and mobility platform',
    solutionType: 'Real-time vehicle tracking and passenger information app',
    role: 'Senior Mobile Consultant / Lead React Developer',
    engagementModel: DEDICATED_ENGINEER,
    platform: 'iOS and Android (React Native) with web',
    summary:
      'A mobility app that lets passengers track buses live, see routes and stops, and check estimated arrival times. A PriFab lead React developer built GPS tracking, interactive route maps, arrival estimates and push alerts.',
    introduction:
      'The platform simplifies daily commuting with real-time bus tracking, route discovery, schedules and digital passenger services in one mobile app.',
    industryContext:
      'Passengers who cannot see where their bus is, or when it will arrive, wait longer and trust public transport less. Live location and clear arrival times make journeys easier to plan.',
    engagementContext:
      'PriFab provided a senior mobile consultant, working as lead React developer, within the platform\'s delivery team.',
    challenge: [
      'No real-time visibility of bus locations and arrival times.',
      'Accurate routes and schedules were hard to find.',
      'Uncertainty about delays and estimated arrival times.',
      'Limited communication between passengers and transport operators.',
      'A need for a scalable, reliable digital transport service.',
    ],
    contribution: [
      'Designed a modular mobile application architecture.',
      'Integrated GPS-based real-time bus tracking.',
      'Built interactive maps with route lines and location markers.',
      'Developed estimated arrival time and bus schedule features.',
      'Integrated backend APIs for routes, stops and vehicle information.',
      'Added real-time updates and push notifications for passenger alerts.',
    ],
    implementation: [
      'React Native and React in TypeScript with Redux Toolkit.',
      'Node.js and Python FastAPI services with REST and GraphQL APIs.',
      'Google Maps API / Mapbox with WebSocket location updates.',
      'Firebase Cloud Messaging for push notifications, JWT authentication and role-based access.',
    ],
    stack: ['React Native', 'React', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Node.js', 'FastAPI', 'Google Maps API', 'Mapbox', 'WebSockets', 'REST APIs', 'GraphQL', 'Firebase Cloud Messaging', 'JWT'],
    results: [
      'Passengers can see bus locations in real time.',
      'Clearer routes, stops and estimated arrival times.',
      'Simpler daily commuting and journey planning.',
      'Easier access to transport information.',
    ],
    businessValue: [
      'A better passenger experience.',
      'More transparency in public transport operations.',
      'Less uncertainty about arrivals and journey planning.',
      'Support for the digital transformation of transport services.',
    ],
    visual: 'bus-tracking',
    source: 'Portfolio A',
  },
];

export function getCaseStudy(slug: string | undefined) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function getRelatedCaseStudies(study: CaseStudy, count = 3) {
  const scored = CASE_STUDIES.filter((c) => c.slug !== study.slug).map((c) => {
    const sharedFilters = c.filters.filter((f) => study.filters.includes(f)).length;
    const sharedStack = c.stack.filter((s) => study.stack.includes(s)).length;
    return { c, score: sharedFilters * 3 + sharedStack };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, count).map((s) => s.c);
}

export function getCaseStudiesBySlugs(slugs: string[]) {
  return slugs.map((s) => getCaseStudy(s)).filter((c): c is CaseStudy => Boolean(c));
}

export const FEATURED_CASE_STUDIES = CASE_STUDIES.filter((c) => c.featured);

export const ATTRIBUTION_NOTE =
  'These case studies describe the work of PriFab-provided engineers working within client and technology partner delivery teams. Some projects were delivered through indirect engagements, where another company held the client relationship. Client and project names are withheld unless publication has been approved.';
