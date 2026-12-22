/**
 * Bundled SohagOps content. The landing page renders this immediately, and
 * replaces services, projects, and skills when VITE_API_URL answers.
 * Shapes match docs/API_CONTRACT.md.
 */

export const BRAND = {
  name: 'SohagOps',
  tagline: 'Better Systems. Smarter Operations.',
  founder: 'Sohag Hosen',
  role: 'Business Systems & Automation Partner',
  email: 'hello@sohagops.com',
  website: 'https://sohagops.com',
  portfolioUrl: 'https://sohag.sohagops.com/',
  heroLead:
    'Helping growing marketing agencies streamline operations through integrations, automation and custom software.',
  positioning:
    'SohagOps helps growing digital marketing agencies fix disconnected workflows, streamline client operations, and make their existing business systems work together through reliable integrations, automation, and custom software.',
};

export const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
];

export const PROBLEMS = [
  {
    title: 'The handoff falls through the cracks',
    text: 'A lead is captured in the CRM, then delivery starts in chat. Status lives in someone’s head instead of in the system the team already uses.',
  },
  {
    title: 'Reporting is rebuilt every month',
    text: 'Numbers are pulled from ad platforms, the CRM, and spreadsheets, then pasted into a deck. The same job happens again next month.',
  },
  {
    title: 'Onboarding depends on memory',
    text: 'A new client waits on a checklist that only one person knows how to run. Steps get skipped when that person is in delivery.',
  },
  {
    title: 'Automations fail quietly',
    text: 'A scenario that worked in the first month now drops form submissions. Nobody is alerted, and the agency finds out from the client.',
  },
];

export const CLIENT_PROFILE = {
  title: 'Growing B2B marketing agencies',
  points: [
    'About 3–25 people, usually a few years into growth',
    'SEO and search, PPC and paid ads, social, and performance marketing',
    'Decisions made by a founder, CEO, COO, or head of operations',
  ],
  offers: ['SEO & Search', 'PPC / Paid Ads', 'Social Media', 'Performance Marketing'],
  offerNotes: [
    'Audits, content and ranking reports',
    'Google & Meta campaigns, budgets and leads',
    'Content calendars, approvals and posting',
    'Tracking, attribution and client dashboards',
  ],
};

export const SERVICES = [
  {
    slug: 'workflow-integration',
    number: '01',
    title: 'Workflow Integration',
    summary:
      'Connect the CRM, project tools, forms, and inboxes your agency already uses, so client work moves without retyping.',
    items: [
      { label: 'CRM and project management integration' },
      { label: 'Lead-to-client handoff' },
      { label: 'Forms, email, and business tools data synchronization' },
    ],
  },
  {
    slug: 'business-process-automation',
    number: '02',
    title: 'Business Process Automation',
    summary:
      'Take repetitive delivery, reporting, and onboarding work off the team, with automations that are easy to trust.',
    items: [
      { label: 'Repetitive task automation' },
      { label: 'Reporting automation' },
      { label: 'Approval and feedback management' },
      { label: 'Client onboarding and internal operations' },
    ],
  },
  {
    slug: 'systems-optimization',
    number: '03',
    title: 'Systems Optimization & Maintenance',
    summary:
      'Repair what is already breaking, then tighten the workflow so failures are visible and the system stays reliable.',
    items: [
      { label: 'Existing automation repair' },
      { label: 'Error handling and monitoring' },
      { label: 'Workflow optimization' },
      { label: 'System reliability' },
    ],
  },
  {
    slug: 'custom-business-solutions',
    number: '04',
    title: 'Custom Business Solutions',
    summary:
      'When a connector is not enough, build the internal tool, API, or software that fits how your agency actually works.',
    items: [
      { label: 'Custom API integration' },
      { label: 'Internal business tools' },
      { label: 'Business-specific software' },
      { label: 'Custom AI business agents', future: true },
    ],
  },
];

export const PROCESS = [
  {
    number: '01',
    title: 'Diagnose',
    text: 'Walk the real workflow: where a client enters, who touches the work, and which tools hold the data.',
  },
  {
    number: '02',
    title: 'Plan the smallest fix',
    text: 'Keep the stack you already pay for. Change the connections, not the whole company.',
  },
  {
    number: '03',
    title: 'Build',
    text: 'Integrations, automations, or custom software, with error handling included from the start.',
  },
  {
    number: '04',
    title: 'Stay reliable',
    text: 'Monitoring, repairs, and a handover your team can run without calling the person who built it.',
  },
];

export const TOOL_GROUPS = [
  { label: 'CRM', tools: ['HubSpot', 'GoHighLevel'] },
  { label: 'Automation', tools: ['Zapier', 'Make', 'n8n'] },
  { label: 'Delivery', tools: ['ClickUp', 'Asana'] },
  { label: 'Workspace', tools: ['Google Workspace'] },
];

export const PROJECTS = [
  {
    slug: 'hi-tech-it-institute',
    title: 'Hi-Tech IT Institute',
    summary:
      'Admissions, certificate verification, and separate student and staff portals for a training institute, replacing phone calls and spreadsheets.',
    tags: ['Custom software', 'Operations'],
    href: 'https://sohag.sohagops.com/projects/hi-tech-it-institute',
  },
  {
    slug: 'sg-online-tutor',
    title: 'SG Online Tutor',
    summary:
      'Tuition operations that create sessions, Zoom meetings, and student notifications from one workflow, with WhatsApp-based admin controls.',
    tags: ['Automation', 'Integrations'],
    href: 'https://sohag.sohagops.com/projects/sg-online-tutor',
  },
  {
    slug: 'as-above-funding',
    title: 'As Above Funding',
    summary:
      'A trading platform connecting identity checks, payments, payouts, and multiple trading systems inside one application.',
    tags: ['Systems integration', 'Payments'],
    href: 'https://sohag.sohagops.com/projects/as-above-funding',
  },
  {
    slug: 'write-and-raise',
    title: 'Write & Raise',
    summary:
      'School fundraising operations with role-based dashboards, Stripe donations, and FedEx fulfillment in the same system.',
    tags: ['Internal tools', 'APIs'],
    href: 'https://sohag.sohagops.com/projects/write-and-raise',
  },
];

export const SKILLS = [
  {
    slug: 'crm-integration',
    name: 'CRM integration',
    summary: 'HubSpot and GoHighLevel connected to the rest of the client journey, without a second copy of the same data.',
  },
  {
    slug: 'automation-platforms',
    name: 'Automation platforms',
    summary: 'Zapier, Make, and n8n scenarios built for the volume an agency actually runs, with failures that surface.',
  },
  {
    slug: 'project-systems',
    name: 'Project systems',
    summary: 'ClickUp and Asana workflows that match how delivery already works, instead of a process invented for the tool.',
  },
  {
    slug: 'google-workspace',
    name: 'Google Workspace',
    summary: 'Forms, email, and documents synchronized with the CRM and the project system around them.',
  },
  {
    slug: 'custom-software',
    name: 'Custom APIs and internal tools',
    summary: 'Laravel and React software where an off-the-shelf connector cannot carry the workflow.',
  },
  {
    slug: 'reliability',
    name: 'Monitoring and repair',
    summary: 'Error handling, alerts, and fixes for automations that have started failing quietly.',
  },
];

export const ROLES = [
  'Founder / Co-founder',
  'CEO / Managing Director',
  'COO',
  'Head of Operations',
  'Other',
];
