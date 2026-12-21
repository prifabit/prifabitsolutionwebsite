// Content for the Hire a Developer page (/hire-developers).
// Claims here are logged in docs/CONTENT_VERIFICATION_REGISTER.md (sections I and J).
// No guarantees, start-date promises, replacement promises or certifications,
// and no promise that a developer is available: availability is confirmed
// with each client after the discovery call (V3.2.2).

export type EngagementId = 'individual' | 'team' | 'project';

export interface EngagementOption {
  id: EngagementId;
  name: string;
  /** Value written to the enquiry message. */
  formValue: string;
  summary: string;
  bestFor: string;
  manages: string;
  cta: string;
  more?: { label: string; to: string };
}

export const ENGAGEMENT_OPTIONS: EngagementOption[] = [
  {
    id: 'individual',
    name: 'Hire Individual Developers',
    formValue: 'Individual developers',
    summary: 'One or more developers join your existing team and work in your tools, sprints and code review.',
    bestFor: 'You have technical leadership in place and need specific skills or more capacity.',
    manages: 'You direct the work day to day. PriFab looks after the engagement and reviews fit and progress with you regularly.',
    cta: 'Request individual developers',
  },
  {
    id: 'team',
    name: 'Dedicated Development Teams',
    formValue: 'Dedicated development team',
    summary: 'A stable team built around your product: developers, with QA and a delivery lead where the work needs them.',
    bestFor: 'You have an ongoing roadmap and want continuity over months rather than weeks.',
    manages: 'Shared. Your product owner sets priorities and a delivery lead runs the team’s day-to-day work.',
    cta: 'Request a dedicated team',
    more: { label: 'How dedicated teams work', to: '/services/dedicated-development-teams' },
  },
  {
    id: 'project',
    name: 'Project-Based Engagement',
    formValue: 'Project-based engagement',
    summary: 'PriFab takes on a defined project or workstream and delivers it against an agreed scope, milestones and reporting.',
    bestFor: 'The scope is clear and you would rather agree an outcome than manage developers yourself.',
    manages: 'PriFab plans, builds and tests the work, and reports to you against the agreed milestones.',
    cta: 'Discuss a project',
    more: { label: 'How project delivery works', to: '/services/it-outsourcing' },
  },
];

/**
 * The owner's tech stack (December 2026), in the owner's own order. Shown in
 * the hero and as the form's skill options, as technologies a client can
 * request, not as a promise of available developers.
 */
export const HIRE_TECHNOLOGIES = [
  'React',
  'Angular',
  'Next.js',
  'NestJS',
  'Node.js',
  'Python',
  '.NET',
  'Salesforce',
  'AI/ML',
  'ServiceNow',
  'Oracle',
  'SAP',
  'Data Engineering',
  'DevOps',
  'Laravel',
  'PHP',
  'Magento',
  'Shopify',
  'React Native',
  'Flutter',
  'Android',
  'iOS',
];

/** The same technologies grouped by the kind of work. Every item appears in HIRE_TECHNOLOGIES. */
export const HIRE_TECH_GROUPS: { title: string; work: string; items: string[] }[] = [
  { title: 'Front end', work: 'Web applications, dashboards and customer portals', items: ['React', 'Angular', 'Next.js'] },
  { title: 'Back end and APIs', work: 'APIs, integrations and business logic', items: ['Node.js', 'NestJS', 'Python', '.NET', 'PHP', 'Laravel'] },
  { title: 'Mobile', work: 'iOS and Android apps, native or cross-platform', items: ['React Native', 'Flutter', 'Android', 'iOS'] },
  { title: 'AI, data and DevOps', work: 'Machine learning, data pipelines, cloud delivery and automation', items: ['AI/ML', 'Data Engineering', 'DevOps'] },
  { title: 'Enterprise platforms', work: 'CRM, ERP and IT service management platforms', items: ['Salesforce', 'ServiceNow', 'Oracle', 'SAP'] },
  { title: 'E-commerce', work: 'Online stores, catalogues and checkout', items: ['Magento', 'Shopify'] },
];

/** Hiring intent by technology (four-pillar brief). Requests are sourced per role; no availability is implied. */
export const HIRE_ROLE_CARDS: { title: string; body: string }[] = [
  { title: 'Hire React developers', body: 'React and Next.js developers for web applications, dashboards and customer portals, including performance work on existing front ends.' },
  { title: 'Hire Node.js developers', body: 'Node.js developers for APIs, integrations and serverless services, with Express.js or NestJS.' },
  { title: 'Hire Python developers', body: 'Python and Django developers for back ends, data processing and AI integrations.' },
  { title: 'Hire full-stack developers', body: 'Developers who work across a React or Angular front end and a Node.js, Python or PHP back end.' },
  { title: 'Hire React Native developers', body: 'Mobile developers for iOS and Android apps from one codebase, including payments and release automation.' },
  { title: 'Hire a dedicated development team', body: 'A stable team around your product, with QA and a delivery lead where the work needs them.' },
];

export const HIRE_PROCESS: { title: string; body: string }[] = [
  { title: 'Share your requirements', body: 'Use the form on this page to tell us the role, skills, experience, number of developers, duration and when you would like to start.' },
  { title: 'Discovery call', body: 'We talk through your product, team, time zone and ways of working, and confirm which engagement option fits.' },
  { title: 'Developer selection', body: 'Where we can match the role, PriFab screens developers technically and shares profiles with relevant experience. If we cannot, we tell you.' },
  { title: 'Your interviews', body: 'You interview the shortlisted developers in the way you prefer and decide who joins.' },
  { title: 'Onboarding', body: 'Terms are agreed in writing, access is set up, and developers are walked through your codebase and processes.' },
  { title: 'Delivery and reviews', body: 'Work starts in your sprints or against agreed milestones. We review fit and progress with you and adjust the team as your needs change.' },
];

export const HIRE_APPROACH: { title: string; points: string[] }[] = [
  {
    title: 'Developer selection',
    points: [
      'Matched to your stack, seniority and the kind of product you are building',
      'Technical screening by PriFab before a profile reaches you',
      'You interview the developers and make the final decision',
    ],
  },
  {
    title: 'Onboarding',
    points: [
      'Access to your repositories, ticketing and documentation',
      'A walkthrough of the codebase, conventions and release process',
      'Working hours and overlap with your time zone agreed upfront',
    ],
  },
  {
    title: 'Communication',
    points: [
      'Your tools: chat, video calls, ticketing and code review',
      'Stand-ups, planning and reviews alongside your own team',
      'Regular reviews with PriFab on fit and progress',
    ],
  },
  {
    title: 'Delivery approach',
    points: [
      'Individual developers follow your sprint process and code review',
      'Dedicated teams work to your priorities, with a delivery lead where agreed',
      'Project engagements report against agreed milestones, with working software shown at regular intervals',
    ],
  },
];

// Form options.
export const HIRE_ROLES = [
  'Front-end developer',
  'Back-end developer',
  'Full stack developer',
  'Mobile app developer',
  'DevOps engineer',
  'QA engineer',
  'UI/UX designer',
  'A mix of roles (team)',
  'Other',
];
export const HIRE_HEADCOUNT = ['1', '2–3', '4–6', '7 or more', 'Not sure yet'];
export const HIRE_EXPERIENCE = ['Mid-level', 'Senior', 'A mix of mid-level and senior', 'Not sure yet'];
export const HIRE_DURATION = ['Less than 3 months', '3–6 months', '6–12 months', '12 months or longer', 'Not sure yet'];
