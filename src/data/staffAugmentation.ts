// Staff Augmentation pillar (/services/staff-augmentation). Owner brief,
// December 2026: an engineering capacity partner, not a recruitment agency.
// Not claimed (owner rule): in-house headcount, a ready bench, deployment
// within a set number of days, contract-to-hire or replacement guarantees,
// availability or staffing statistics. Fulfilment is demand-led, from PriFab
// engineers and approved partners. Register: sections B, C, I, J and L.

import type { EnquiryField } from '../components/forms/ServiceEnquiryForm';
import type { Faq } from '../components/ui/FaqList';
import type { Step } from '../components/ui/StepList';

export const SA_MODELS: { id: string; name: string; summary: string; fit: string; control: string; link?: { label: string; to: string } }[] = [
  {
    id: 'individual',
    name: 'Individual developer engagement',
    summary: 'One or more developers join your team and work in your tools, sprints and code review.',
    fit: 'You have technical leadership and need specific skills or more capacity.',
    control: 'You direct the work day to day.',
    link: { label: 'Hire developers', to: '/hire-developers?engagement=individual#enquiry' },
  },
  {
    id: 'dedicated-team',
    name: 'Dedicated development teams',
    summary: 'A stable team built around your product, with QA and a delivery lead where the work needs them.',
    fit: 'You have an ongoing roadmap and want continuity rather than short engagements.',
    control: 'Shared: your product owner sets priorities, a delivery lead runs the team.',
    link: { label: 'How dedicated teams work', to: '/services/dedicated-development-teams' },
  },
  {
    id: 'workstream',
    name: 'Defined engineering workstreams',
    summary: 'PriFab takes on a defined workstream, such as a product module, QA or maintenance, with agreed scope and reporting.',
    fit: 'The scope is clear and you want an agreed outcome rather than managing people.',
    control: 'PriFab plans and delivers against agreed milestones.',
    link: { label: 'How workstream delivery works', to: '/services/it-outsourcing' },
  },
  {
    id: 'long-term',
    name: 'Long-term engineering support',
    summary: 'Ongoing engineering capacity for products that need continuous development, maintenance and improvement.',
    fit: 'You expect the need to last for many months and value continuity and documented knowledge.',
    control: 'Agreed with you: inside your team or as a PriFab-run workstream.',
  },
  {
    id: 'flexible',
    name: 'Flexible engagement',
    summary: 'A mix of the models above, shaped around the project, with changes to size and skills agreed as needs change.',
    fit: 'Your requirements are still taking shape or will change over the project.',
    control: 'Set out in the written engagement terms.',
  },
];

export const SA_CAPABILITIES: { title: string; skills: string }[] = [
  { title: 'React.js and Next.js', skills: 'Component architecture, state management, performance work, dashboards and portals' },
  { title: 'Node.js and backend', skills: 'Node.js, Express.js, NestJS, REST and GraphQL APIs, serverless services' },
  { title: 'Python and Django', skills: 'Python, Django, FastAPI, data processing and AI integrations' },
  { title: 'Full-stack development', skills: 'React or Angular front ends with Node.js, Python or PHP back ends' },
  { title: 'React Native and mobile', skills: 'React Native CLI and Expo, Redux Toolkit, payments, native Android and iOS integrations' },
  { title: 'AI/ML engineering', skills: 'LLM and recommendation integrations, agent workflows, data preparation' },
  { title: 'QA and software testing', skills: 'Manual and automated testing, Jest, Detox, regression suites' },
  { title: 'DevOps and cloud', skills: 'AWS, Azure, Docker, Kubernetes, GitHub Actions, Azure DevOps' },
];

export const SA_PROCESS: Step[] = [
  { title: 'Understand your requirement', body: 'The product, stack, team, time zone and what the role must achieve.' },
  { title: 'Identify skills and experience', body: 'Agree the skills, seniority and engagement model the work needs.' },
  { title: 'Source and assess developers', body: 'Find suitable developers and assess their technical and communication skills.' },
  { title: 'Share relevant profiles', body: 'You receive profiles that match the requirement. If we cannot match it, we say so.' },
  { title: 'Interviews and selection', body: 'We coordinate interviews with your team, and you decide who joins.' },
  { title: 'Onboarding and ongoing support', body: 'Terms agreed in writing, onboarding into your tools, then regular reviews of fit and progress.' },
];

export const SA_WHY: { title: string; body: string }[] = [
  { title: 'Requirement-focused sourcing', body: 'We start from what the role must achieve in your product, not from a list of available CVs.' },
  { title: 'Technical and communication screening', body: 'Developers are assessed before their profiles reach you, including how well they communicate with a remote team.' },
  { title: 'Flexible engagement', body: 'Individual developers, a dedicated team or a defined workstream, with changes agreed as your needs change.' },
  { title: 'Interview coordination', body: 'We arrange interviews around your team’s calendar and your preferred format.' },
  { title: 'Engineering experience', body: 'PriFab is an engineering company. Our case studies document the roles our engineers have held in client teams.' },
  { title: 'Ongoing coordination', body: 'We stay involved after onboarding, with regular reviews of fit and progress.' },
  { title: 'Clear, documented engagements', body: 'Scope, roles, responsibilities and notice terms are agreed in writing before work starts.' },
];

export const SA_COLLABORATION: { label: string; value: string }[] = [
  { label: 'Working hours', value: 'Agreed overlap with your core business hours' },
  { label: 'Tools', value: 'Your repositories, ticketing, chat and documentation' },
  { label: 'Ceremonies', value: 'Stand-ups, planning, reviews and retrospectives as part of your team' },
  { label: 'Reporting', value: 'Day to day to your leads, with regular reviews with PriFab' },
  { label: 'Continuity', value: 'Documented handovers and notice periods agreed upfront' },
];

export const SA_FAQS: Faq[] = [
  {
    q: 'Are the developers PriFab employees?',
    a: 'PriFab fulfils requirements through its own engineering resources and an established network of approved technology and resource partners. Every developer is assessed before their profile is shared, and the engagement terms are agreed with PriFab.',
  },
  {
    q: 'How quickly can a developer start?',
    a: 'It depends on the skills, seniority and notice periods involved. We confirm realistic timing once we understand the requirement, rather than promising a fixed number of days.',
  },
  {
    q: 'Do we interview developers before they join?',
    a: 'Yes. We coordinate interviews in the format you prefer, and you decide who joins your team.',
  },
  {
    q: 'How is this different from a recruitment agency?',
    a: 'We do not forward CVs and step away. We assess developers technically, support onboarding and stay involved with regular reviews throughout the engagement, under terms agreed in writing.',
  },
  {
    q: 'Which countries do you work with?',
    a: 'PriFab is based in India and works with clients in India and internationally. Working hours overlap with your time zone is agreed for each engagement.',
  },
];

export const SA_TECH_OPTIONS = [
  'React / Next.js',
  'React Native',
  'Node.js / NestJS',
  'Full stack (React + Node.js)',
  'Angular',
  'Python / Django',
  'PHP / Laravel',
  'Android / iOS',
  'AI/ML engineering',
  'DevOps',
  'QA / test automation',
  'UI/UX design',
  'Other',
];

export const SA_FORM_FIELDS: EnquiryField[] = [
  { id: 'technology', label: 'Required technology', type: 'select', required: true, options: SA_TECH_OPTIONS },
  { id: 'headcount', label: 'Number of developers', type: 'select', required: true, options: ['1', '2–3', '4–6', '7 or more', 'Not sure yet'] },
  { id: 'experience', label: 'Experience level', type: 'select', required: true, options: ['Mid-level', 'Senior', 'Lead', 'A mix', 'Not sure yet'] },
  { id: 'duration', label: 'Engagement duration', type: 'select', required: true, options: ['Less than 3 months', '3–6 months', '6–12 months', '12 months or longer', 'Not sure yet'] },
  { id: 'startDate', label: 'Expected start date', type: 'date', hint: 'An approximate date is fine.' },
  { id: 'requirements', label: 'Additional requirements', type: 'textarea', required: true, rows: 5, maxLength: 3000, placeholder: 'Seniority, key skills, time zone overlap, interview process and anything else we should know.' },
];
