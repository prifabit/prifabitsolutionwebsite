// Technology capability map. `documented` marks technologies that appear in
// the engineering work described in the published case studies, so the site
// does not present every listed technology as equally proven.

export interface TechGroup {
  key: string;
  title: string;
  description: string;
  items: { name: string; documented?: boolean }[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    key: 'frontend',
    title: 'Front-end engineering',
    description: 'Component architecture, state management, performance profiling and data-heavy interfaces.',
    items: [
      { name: 'React.js', documented: true },
      { name: 'TypeScript', documented: true },
      { name: 'Next.js' },
      { name: 'Angular' },
      { name: 'Vue.js' },
      { name: 'Tableau embedding', documented: true },
    ],
  },
  {
    key: 'mobile',
    title: 'Mobile engineering',
    description: 'Cross-platform and native apps with payments, real-time data, testing and release automation.',
    items: [
      { name: 'React Native', documented: true },
      { name: 'Expo', documented: true },
      { name: 'Redux Toolkit', documented: true },
      { name: 'Kotlin / Java (Android)', documented: true },
      { name: 'Swift (iOS)', documented: true },
      { name: 'Flutter' },
    ],
  },
  {
    key: 'backend',
    title: 'Backend and APIs',
    description: 'REST and GraphQL APIs, serverless services and integrations with third-party systems.',
    items: [
      { name: 'Node.js', documented: true },
      { name: 'Express.js', documented: true },
      { name: 'GraphQL', documented: true },
      { name: 'FastAPI (Python)', documented: true },
      { name: 'WebSockets', documented: true },
      { name: 'NestJS' },
      { name: 'Django' },
      { name: 'PHP / Laravel' },
      { name: '.NET' },
    ],
  },
  {
    key: 'data',
    title: 'Data stores',
    description: 'Relational and document databases, caching and data modelling.',
    items: [
      { name: 'PostgreSQL', documented: true },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'Redis' },
    ],
  },
  {
    key: 'cloud',
    title: 'Cloud and DevOps',
    description: 'Automated pipelines, cloud hosting, serverless functions and containers.',
    items: [
      { name: 'AWS (Lambda, S3, EC2)', documented: true },
      { name: 'GitHub Actions', documented: true },
      { name: 'Azure DevOps', documented: true },
      { name: 'Firebase', documented: true },
      { name: 'Azure' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
    ],
  },
  {
    key: 'ai',
    title: 'AI and data',
    description: 'Recommendation logic, conversational assistants, agent workflows, analytics and data preparation.',
    items: [
      { name: 'AI / NLP recommendations', documented: true },
      { name: 'Agentic workflows', documented: true },
      { name: 'Data visualisation', documented: true },
      { name: 'Generative AI integration' },
      { name: 'Machine learning' },
      { name: 'Computer vision' },
      { name: 'Data annotation' },
    ],
  },
  {
    key: 'quality',
    title: 'Quality engineering',
    description: 'Automated testing built into delivery, not left to the end.',
    items: [
      { name: 'Jest', documented: true },
      { name: 'Detox', documented: true },
      { name: 'Manual and exploratory QA' },
    ],
  },
];
