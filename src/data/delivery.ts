// Delivery stages named by the owner in the V3.1 brief (register B12).
// Shown on /about#approach and the Software Engineering page.
export const DELIVERY_STAGES: { title: string; body: string }[] = [
  { title: 'Requirement discovery', body: 'We learn the business goal, the users, the systems involved and the constraints.' },
  { title: 'Solution planning', body: 'Scope, priorities, team, milestones and commercial terms, agreed in writing.' },
  { title: 'UI/UX and architecture', body: 'Workflows, interface designs and technical architecture, reviewed before the main build.' },
  { title: 'Development', body: 'Iterative delivery, with working software demonstrated at regular intervals.' },
  { title: 'Quality assurance', body: 'Functional, regression and performance testing alongside development.' },
  { title: 'Deployment', body: 'Release, environment set-up, data migration and handover, planned in advance.' },
  { title: 'Maintenance and continuous improvement', body: 'Monitoring, fixes, updates and improvements after go-live.' },
];
