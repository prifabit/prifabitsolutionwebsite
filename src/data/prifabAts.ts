// PriFab ATS product page content (/products/prifab-ats).
//
// Source: the owner-supplied product pack "prifab-ats-website-assets.zip"
// (facts.md, facts.json, screens.md, open-questions.md, December 2026) and
// the owner's brief for this page. Every capability below is listed as "Live"
// in facts.md. Items the pack lists under "Do not claim" are not used:
// no SSO, 2FA, forgot-password or public self-registration; no offline
// operation; no automated WhatsApp Business API; no Google or Outlook
// calendar sync; no ERP, payment or SMS integrations; no shared multi-tenant
// SaaS; no metrics, customer counts or certifications. AI providers are not
// named (open-questions.md, item 4). See register section L in
// docs/CONTENT_VERIFICATION_REGISTER.md.

export const ATS_PATH = '/products/prifab-ats';
export const ATS_ENQUIRY = 'product-prifab-ats';
export const ATS_DEMO_LABEL = 'Request a PriFab ATS demo';

export const ATS_SEO = {
  title: 'PriFab ATS – Applicant Tracking & IT Staffing Software',
  description:
    'Manage IT recruitment, staffing vendors, candidate submissions, interviews and AI-assisted screening with PriFab ATS. Request a personalised demo.',
};

export const ATS_INTRO = {
  category: 'IT staffing and recruitment management software',
  tagline: 'One platform. Complete control over your recruitment pipeline.',
  description:
    'PriFab ATS is an integrated applicant tracking and recruitment operations platform for IT staffing companies, recruitment agencies and staff augmentation businesses. It connects administrators, managers, sales teams, HR screeners and external staffing vendors in one recruitment workflow.',
  facts: ['A separate instance for your organisation', 'Web application with mobile companion apps', 'Pricing on discussion'],
};

export const ATS_CUSTOMERS = [
  'IT staffing companies',
  'Recruitment agencies',
  'Staff augmentation businesses',
  'Recruitment outsourcing companies',
  'Businesses managing external staffing vendors',
];

/** Problems from facts.md section 1, each paired with the live feature that addresses it. */
export const ATS_PROBLEMS: { problem: string; solution: string }[] = [
  {
    problem: 'Requirements, vendor resumes and client updates are spread across email threads and spreadsheets.',
    solution: 'Requirements, submissions, interviews and client sharing are kept in one workspace, with a history for every submission.',
  },
  {
    problem: 'The same candidate arrives from more than one vendor, and nobody notices until the client does.',
    solution: 'Duplicate candidate submissions are flagged, so the team can resolve them before a profile is shared.',
  },
  {
    problem: 'Screening slots are arranged by message, and interviews are missed or double-booked.',
    solution: 'HR publishes availability that splits into bookable screening slots. Vendors can book a slot when they submit a candidate.',
  },
  {
    problem: 'Commercial rates leak when job descriptions are forwarded to vendors, and progress is unclear.',
    solution: 'Smart-paste autofill strips budget lines from pasted job descriptions, vendors see only their own submissions, and SLA ageing shows what has stalled.',
  },
];

export interface FeatureGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export const ATS_FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'requirements',
    title: 'Job requirements and approvals',
    summary: 'Capture each client requirement once, approve it, then release it to vendors.',
    items: [
      'Create and edit requirements with remote, hybrid or onsite work modes and budgets',
      'Manager or admin approval before vendors can see a requirement',
      'Smart-paste job description autofill that removes commercial and budget lines',
    ],
  },
  {
    id: 'candidates',
    title: 'Candidates and talent pool',
    summary: 'One candidate directory instead of resumes in inboxes.',
    items: [
      'Candidate master directory with sources, tags and experience',
      'Resume preview for PDF and DOCX files in the browser',
      'Talent pool and in-house rejection log, so declined profiles stay searchable',
    ],
  },
  {
    id: 'vendors',
    title: 'Vendor portal and submissions',
    summary: 'External staffing vendors work in their own portal, not by email.',
    items: [
      'Vendors browse approved open requirements and submit candidates',
      'Mandatory job description acceptance on every vendor submission',
      'Duplicate candidate detection and a multi-stage, validated hiring pipeline',
    ],
  },
  {
    id: 'interviews',
    title: 'Screening and interviews',
    summary: 'Screening slots and interview rounds managed in the same record.',
    items: [
      'HR availability blocks that split into bookable screening slots, with a calendar view',
      'Customisable interview rounds: client screening, HR, L1 to L3 and final',
      'Revision requests to vendors when a submission needs changes',
    ],
  },
  {
    id: 'client-sharing',
    title: 'Client candidate sharing',
    summary: 'Share shortlisted candidates with clients and keep a record of what was sent.',
    items: [
      'Email sharing with the resume attached',
      'WhatsApp share links and manual copy, prepared from the candidate record',
      'A share log for each candidate and client',
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting, governance and branding',
    summary: 'See where the pipeline stands and control who can do what.',
    items: [
      'Operations dashboard, hiring funnel, source effectiveness and SLA ageing',
      'Role-based access, per-module permissions and exportable activity logs',
      'Your organisation name and logo across the application',
    ],
  },
];

/** facts.md section 5. */
export const ATS_WORKFLOW: { title: string; body: string }[] = [
  {
    title: 'Create and approve the requirement',
    body: 'Sales or an administrator creates the requirement, by hand or with smart-paste autofill. A manager or administrator approves it before vendors see it.',
  },
  {
    title: 'Vendors submit candidates',
    body: 'Vendors browse approved open roles, upload a resume, confirm the job description and can book an available HR screening slot.',
  },
  {
    title: 'HR screens internally',
    body: 'HR runs the screening and records feedback, with optional AI match scoring, interview questions and feedback summaries.',
  },
  {
    title: 'Share with the client and run rounds',
    body: 'Sales shares shortlisted profiles by email, WhatsApp share link or manual copy, then tracks client screening and L1 to L3 rounds.',
  },
  {
    title: 'Select and onboard',
    body: 'Selected candidates move to selected and onboarded, and the requirement is marked filled. Declined profiles stay in the talent pool or the rejections log.',
  },
];

/** facts.md section 3. */
export const ATS_PORTALS: { role: string; summary: string; items: string[] }[] = [
  {
    role: 'Admin',
    summary: 'Runs the platform and sees every part of it.',
    items: ['Users, roles and module permissions', 'Clients, vendors, requirements and candidates', 'Reports, executive dashboard and activity logs', 'Email templates, AI settings and branding'],
  },
  {
    role: 'Manager',
    summary: 'Keeps requirements and submissions moving.',
    items: ['Approves requirements', 'Reviews vendor submissions', 'Monitors SLA ageing', 'Moves candidates through the pipeline'],
  },
  {
    role: 'Sales',
    summary: 'Owns client relationships and requirements.',
    items: ['Manages assigned clients', 'Creates requirements with smart-paste autofill', 'Shares shortlisted candidates with clients', 'Tracks client interview rounds'],
  },
  {
    role: 'HR',
    summary: 'Screens candidates and manages availability.',
    items: ['Creates availability that splits into screening slots', 'Views the booked slot calendar', 'Reviews assigned requirements and submissions', 'Logs in-house rejections'],
  },
  {
    role: 'Vendor',
    summary: 'External staffing partners, with access limited to their own work.',
    items: ['Browses approved open requirements', 'Submits candidates and accepts the job description', 'Books an HR screening slot when one is available', 'Responds to revision requests and tracks own submissions'],
  },
];

/** facts.md section 8. */
export const ATS_AI: { title: string; body: string }[] = [
  {
    title: 'Job description autofill',
    body: 'Turns a pasted job description into structured requirement fields and strips commercial and budget lines.',
  },
  {
    title: 'Candidate match and gap summary',
    body: 'Compares a candidate’s skills, experience and availability with the requirement and summarises the gaps.',
  },
  {
    title: 'Interview question generation',
    body: 'Suggests round-specific interview questions for the focus areas you choose.',
  },
  {
    title: 'Feedback summarisation',
    body: 'Condenses evaluator notes into a structured summary and recommendation for the team to review.',
  },
];

export interface AtsScreen {
  id: string;
  label: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
}

/** Real screenshots from the product pack (screens.md), fictional demo data. */
export const ATS_SCREENS: AtsScreen[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Operations dashboard',
    caption: 'Open requirements, active candidates, interviews today, SLA alerts, the hiring pipeline by stage and a vendor summary.',
    alt: 'PriFab ATS operations dashboard with alerts for requirements awaiting approval, stalled submissions and a duplicate submission, summary tiles and a hiring pipeline chart.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'requirements',
    label: 'Requirements',
    title: 'Job requisitions',
    caption: 'Client requirements with status filters, work mode, approval state and submission counts.',
    alt: 'PriFab ATS job requisitions list showing roles, work mode, status and submission counts, with search and status filters.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'submissions',
    label: 'Submissions',
    title: 'All submissions',
    caption: 'Submissions across pipeline stages, with ageing filters, duplicate flags, interview slots and AI screening actions.',
    alt: 'PriFab ATS submissions table with candidate, role, vendor, pipeline status, screening slot and AI screening actions, and filters for duplicates and ageing.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'candidates',
    label: 'Candidates',
    title: 'Candidate master directory',
    caption: 'Registered candidates with source, experience and linked vendor.',
    alt: 'PriFab ATS candidate directory listing candidates with email, source, experience and vendor.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'vendors',
    label: 'Vendors',
    title: 'Vendors directory',
    caption: 'Staffing partner companies with candidate and submission counts, account status and chat access.',
    alt: 'PriFab ATS vendors directory showing vendor companies, candidate and submission counts, status and chat access.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'clients',
    label: 'Clients',
    title: 'Clients directory',
    caption: 'Client organisations with creation dates, assigned sales agents, bulk import and account status.',
    alt: 'PriFab ATS clients directory listing client organisations, creation dates and status, with bulk add and add client buttons.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'reports',
    label: 'Reports',
    title: 'Reports and analytics',
    caption: 'Hiring funnel stages, overall conversion, source effectiveness and SLA ageing.',
    alt: 'PriFab ATS reports page with overview figures, a hiring funnel from submission to onboarding and a source effectiveness table.',
    width: 1600,
    height: 1000,
  },
  {
    id: 'branding',
    label: 'Branding',
    title: 'Organisation branding',
    caption: 'Set your organisation name and logo, used throughout the application.',
    alt: 'PriFab ATS settings panel for application branding, with a logo preview and an organisation name field.',
    width: 1600,
    height: 587,
  },
];

/**
 * Image folder. Deliberately not under /products/prifab-ats: a real folder at
 * a route's path would stop the .htaccess SPA fallback (it skips existing
 * directories) and break the page on Apache hosting.
 */
export const ATS_IMG_DIR = '/images/prifab-ats';
export const screenSrc = (id: string, w: 960 | 1600) => `${ATS_IMG_DIR}/${id}-${w}.webp`;
export const screenSrcSet = (id: string) => `${screenSrc(id, 960)} 960w, ${screenSrc(id, 1600)} 1600w`;

/** facts.md sections 2, 6 and 9. */
export const ATS_MOBILE = {
  intro:
    'Companion apps for iOS and Android keep your team in touch with recruitment activity away from the desk. They work alongside the web application.',
  items: [
    'Push notifications for updates that need attention',
    'Interviews, submissions and booked screening slots, always loaded live',
    'Messaging with your team',
    'Light and dark themes',
  ],
  note: 'The apps need a network connection. They are distributed through the app stores or privately to your organisation.',
};

export const ATS_BENEFITS: { title: string; body: string }[] = [
  {
    title: 'Built around staffing vendors',
    body: 'A dedicated vendor portal, mandatory job description acceptance and duplicate detection reflect how staffing and staff augmentation businesses actually work.',
  },
  {
    title: 'Commercial details stay internal',
    body: 'Budget lines are removed from pasted job descriptions, and each vendor sees only its own candidates and submissions.',
  },
  {
    title: 'Your own deployment',
    body: 'Each customer organisation gets a separate instance, and you can manage many client and vendor organisations inside it.',
  },
  {
    title: 'One record from requirement to onboarding',
    body: 'Approvals, submissions, screening, client sharing and interview rounds are recorded in one place, with a history for each submission.',
  },
  {
    title: 'AI you configure',
    body: 'AI-assisted features use the AI provider you choose in settings, with a built-in parser as a fallback.',
  },
  {
    title: 'Clear accountability',
    body: 'Role-based access, per-module permissions and exportable activity logs show who did what.',
  },
];

export const ATS_FAQS: { q: string; a: string }[] = [
  {
    q: 'Who is PriFab ATS for?',
    a: 'IT staffing companies, recruitment agencies, staff augmentation businesses, recruitment outsourcing companies and any business that works with external staffing vendors.',
  },
  {
    q: 'How is PriFab ATS deployed?',
    a: 'Each customer organisation gets its own separate instance. It is not a shared multi-tenant service. Within your instance you can manage multiple client and vendor organisations.',
  },
  {
    q: 'How much does it cost?',
    a: 'Pricing is available on discussion, based on your requirements. Request a demo and we will talk through your team and process.',
  },
  {
    q: 'Which AI provider does it use?',
    a: 'The AI-assisted capabilities are configurable. Your administrator chooses the AI provider and model in the application settings, and a built-in parser is available as a fallback.',
  },
  {
    q: 'How do users get access?',
    a: 'Your administrator creates accounts and assigns roles and module permissions. There is no public sign-up.',
  },
  {
    q: 'Can we share candidates with clients on WhatsApp?',
    a: 'Yes, through WhatsApp share links prepared from the candidate record, sent by your team. Candidates can also be shared by email with the resume attached, or copied manually. Sharing is not automated through the WhatsApp Business API.',
  },
  {
    q: 'Does it connect to Google or Outlook calendars?',
    a: 'No. HR availability, screening slots and interview rounds are managed inside PriFab ATS, with its own calendar view.',
  },
  {
    q: 'Is there a mobile app, and does it work offline?',
    a: 'There are companion apps for iOS and Android. Both the web application and the mobile apps need a network connection.',
  },
  {
    q: 'Can it show our own branding?',
    a: 'Yes. Administrators can set the organisation name and upload a logo, which are used throughout the application.',
  },
];
