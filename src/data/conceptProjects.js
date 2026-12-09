/**
 * Concept / demonstration projects.
 *
 * These are solution designs created to show how common business problems
 * can be solved. They are NOT client engagements and contain no real client
 * data, results or metrics. Every project is rendered with a visible
 * "Concept project" label.
 *
 * Existing real projects live separately in /public/projects.json and are
 * never modified by this file.
 */
export const CONCEPT_DISCLAIMER =
  'This is a concept project: an original solution design created to demonstrate approach and technical capability. It is not a client engagement, and the visuals are illustrations rather than screenshots of a live product.';

import { CONCEPT_PROJECTS_EXTRA } from './conceptProjectsExtra.js';

const BASE_CONCEPTS = [
  {
    slug: 'propertypulse-real-estate-leads',
    groups: ['web'],
    name: 'PropertyPulse',
    title: 'Real Estate Lead Generation & Property Enquiry Platform',
    category: 'Real Estate',
    visual: 'listings',
    palette: { primary: '#1d4ed8', secondary: '#f59e0b', surface: '#eff6ff' },
    tagline: 'Turn property browsers into qualified, routed enquiries.',
    problem:
      'Agencies often receive enquiries through portals, phone calls, social media and their own website, with no single place to see them. Enquiries go unanswered, agents duplicate work and it is hard to know which listings attract genuine buyers.',
    solution:
      'A listings website with fast search and map views, combined with a lead inbox that captures every enquiry, qualifies it with a few short questions and routes it to the right agent automatically, with instant confirmations to the buyer by email or WhatsApp.',
    features: [
      'Property search with filters, map view and saved searches',
      'Enquiry and viewing-request forms on every listing',
      'Lead qualification questions (budget, timeline, financing)',
      'Automatic agent assignment by area or property type',
      'Instant email / WhatsApp confirmation to the enquirer',
      'Agent dashboard with lead status, notes and follow-up reminders',
    ],
    tech: ['Laravel', 'React', 'MySQL', 'Google Maps API', 'WhatsApp Business Platform', 'Laravel Queues'],
    value: [
      'Every enquiry is captured in one place instead of scattered inboxes',
      'Buyers get an immediate response, even out of hours',
      'Agents spend less time on admin and more time on viewings',
      'Clear visibility into which listings generate interest',
    ],
    relatedService: 'CRM & Lead Management System',
  },
  {
    slug: 'smiledesk-ai-dental-appointments',
    groups: ['ai'],
    name: 'SmileDesk AI',
    title: 'AI-Powered Dental Clinic Appointment Assistant',
    category: 'Healthcare',
    visual: 'appointments',
    palette: { primary: '#0891b2', secondary: '#14b8a6', surface: '#ecfeff' },
    tagline: 'An always-available front desk for booking, rescheduling and FAQs.',
    problem:
      'Dental clinics lose bookings when phones go unanswered during treatment or after hours. Reception teams spend much of the day answering the same questions and chasing confirmations, and missed appointments leave gaps in the schedule.',
    solution:
      'An AI assistant on the clinic website and WhatsApp that answers common questions from the clinic’s approved information, checks real availability, books or reschedules appointments and sends reminders. Anything clinical or sensitive is handed to staff.',
    features: [
      'Conversational booking linked to the clinic’s real calendar',
      'Answers to FAQs from clinic-approved content only (no medical advice)',
      'Automated reminders and one-tap confirm / reschedule',
      'Waitlist that offers freed slots to waiting patients',
      'Staff hand-off for clinical or complex questions',
      'Reception dashboard showing bookings and conversations',
    ],
    tech: ['Laravel', 'React', 'OpenAI API', 'Google Calendar API', 'WhatsApp Business Platform', 'MySQL'],
    value: [
      'Patients can book at any time, not only during opening hours',
      'Reception staff handle fewer repetitive calls',
      'Reminders help reduce missed appointments',
      'Clear boundaries keep clinical decisions with professionals',
    ],
    relatedService: 'AI Chatbot & Support Automation',
  },
  {
    slug: 'orderflow-ecommerce-automation',
    groups: ['ecommerce'],
    name: 'OrderFlow Commerce',
    title: 'E-commerce Store with Automated Order Management',
    category: 'E-commerce',
    visual: 'orders',
    palette: { primary: '#7c3aed', secondary: '#ec4899', surface: '#f5f3ff' },
    tagline: 'From checkout to doorstep without manual copy-paste.',
    problem:
      'Growing online stores often process orders by hand: checking payments, updating stock, booking couriers and emailing customers. This is slow, error-prone and becomes a bottleneck during busy periods.',
    solution:
      'A modern storefront with secure checkout, connected to an order pipeline that verifies payment, reserves stock, creates shipping labels through a courier API and keeps customers updated automatically at every step.',
    features: [
      'Responsive storefront with product variants and search',
      'Secure checkout with Stripe and local payment options',
      'Automatic stock reservation and low-stock alerts',
      'Courier integration for labels and tracking numbers',
      'Order status emails and WhatsApp updates for customers',
      'Admin dashboard for orders, returns and refunds',
    ],
    tech: ['Laravel', 'React', 'Stripe', 'Courier API', 'MySQL', 'Laravel Queues'],
    value: [
      'Less manual handling for each order',
      'Fewer mistakes in stock and shipping details',
      'Customers always know where their order is',
      'Operations can scale without hiring for admin work',
    ],
    relatedService: 'E-commerce Development',
  },
  {
    slug: 'chatbridge-whatsapp-support',
    groups: ['ai'],
    name: 'ChatBridge',
    title: 'WhatsApp Customer Support Automation System',
    category: 'Automation',
    visual: 'whatsapp',
    palette: { primary: '#15803d', secondary: '#22c55e', surface: '#f0fdf4' },
    tagline: 'Fast, organised customer conversations on WhatsApp.',
    problem:
      'Many businesses handle WhatsApp from a single phone. Messages get lost, response times vary and there is no record of who replied or what was promised.',
    solution:
      'A shared WhatsApp inbox built on the official WhatsApp Business Platform, with automated greetings, menu-based self-service, keyword routing to the right team member and saved replies, all linked to customer records.',
    features: [
      'Shared team inbox with assignment and internal notes',
      'Automated greeting and menu-driven self-service',
      'Keyword and intent routing to the right department',
      'Approved message templates for order and booking updates',
      'Business-hours rules and away messages',
      'Conversation history linked to each customer',
    ],
    tech: ['WhatsApp Business Platform', 'Laravel', 'React', 'Webhooks', 'n8n', 'MySQL'],
    value: [
      'Multiple team members can answer from one number',
      'Customers get faster, more consistent replies',
      'No conversation is lost when staff change shifts',
      'Common requests are resolved without waiting for a person',
    ],
    relatedService: 'WhatsApp Business Automation',
  },
  {
    slug: 'helppilot-ai-support-platform',
    groups: ['ai', 'web'],
    name: 'HelpPilot AI',
    title: 'AI-Powered Business Customer Support Platform',
    category: 'AI Solutions',
    visual: 'support',
    palette: { primary: '#4f46e5', secondary: '#06b6d4', surface: '#eef2ff' },
    tagline: 'AI-drafted answers, human-approved quality.',
    problem:
      'Support teams answer the same questions every day across email and chat, while knowledge is spread across documents, old tickets and people’s heads. New staff take a long time to get up to speed.',
    solution:
      'A help desk that uses the business’s own knowledge base to suggest accurate reply drafts, power a website help widget and summarise long conversations. Agents stay in control and approve or edit every AI suggestion.',
    features: [
      'Unified ticket inbox for email and website chat',
      'AI reply suggestions grounded in the company knowledge base',
      'Website help widget that answers from published articles',
      'Automatic ticket tagging, priority and summaries',
      'Escalation rules and SLA reminders',
      'Knowledge-base editor that highlights missing articles',
    ],
    tech: ['Laravel', 'React', 'OpenAI API', 'PostgreSQL', 'Laravel Queues', 'REST APIs'],
    value: [
      'Faster first responses on routine questions',
      'More consistent answers across the team',
      'Quicker onboarding for new support staff',
      'Insight into which topics generate the most questions',
    ],
    relatedService: 'AI Chatbot & Support Automation',
  },
  {
    slug: 'leadledger-crm',
    groups: ['web'],
    name: 'LeadLedger CRM',
    title: 'CRM & Automated Lead Management Dashboard',
    category: 'CRM',
    visual: 'pipeline',
    palette: { primary: '#0f766e', secondary: '#f97316', surface: '#f0fdfa' },
    tagline: 'See every lead, know the next step, never miss a follow-up.',
    problem:
      'Small sales teams often track leads in spreadsheets and personal inboxes. Follow-ups slip, managers have no view of the pipeline and it is unclear which marketing channels bring good leads.',
    solution:
      'A lightweight CRM that captures leads from website forms, ads and WhatsApp automatically, scores and assigns them, and keeps every deal moving with a visual pipeline and automated follow-up tasks.',
    features: [
      'Automatic lead capture from forms, ads and messaging',
      'Drag-and-drop deal pipeline with custom stages',
      'Lead scoring and round-robin assignment',
      'Automated follow-up reminders and email sequences',
      'Activity timeline for calls, emails and notes',
      'Source and pipeline reports for managers',
    ],
    tech: ['Laravel', 'React', 'MySQL', 'Webhooks', 'Laravel Scheduler', 'Tailwind CSS'],
    value: [
      'No lead falls through the cracks',
      'Sales staff know exactly what to do next',
      'Managers see the pipeline in real time',
      'Better understanding of which channels perform',
    ],
    relatedService: 'CRM & Lead Management System',
  },
  {
    slug: 'subtrack-saas-subscriptions',
    groups: ['web'],
    name: 'SubTrack',
    title: 'SaaS Subscription Management Platform',
    category: 'SaaS',
    visual: 'subscriptions',
    palette: { primary: '#be185d', secondary: '#8b5cf6', surface: '#fdf2f8' },
    tagline: 'Plans, billing and customer accounts handled for you.',
    problem:
      'Software businesses lose time and revenue managing subscriptions manually: handling upgrades, pro-rated charges, failed payments and plan limits across separate tools.',
    solution:
      'A subscription layer for SaaS products with self-service plan management, automated billing through Stripe, failed-payment recovery, usage limits and a customer portal, plus an admin view of subscription health.',
    features: [
      'Pricing plans with trials, coupons and annual billing',
      'Self-service upgrades and downgrades with pro-rating',
      'Automated invoices and failed-payment retries',
      'Feature flags and usage limits per plan',
      'Customer billing portal and team seats',
      'Admin dashboard for subscriptions, churn and renewals',
    ],
    tech: ['Laravel', 'Laravel Cashier', 'Stripe Billing', 'React', 'PostgreSQL', 'Webhooks'],
    value: [
      'Less manual billing administration',
      'Customers manage their own plans without support tickets',
      'Failed payments are followed up automatically',
      'A clear picture of subscription health',
    ],
    relatedService: 'API & Payment Integration',
  },
  {
    slug: 'flowforge-ai-workflow-automation',
    groups: ['ai'],
    name: 'FlowForge Ops',
    title: 'AI-Powered Business Workflow Automation System',
    category: 'Automation',
    visual: 'workflow',
    palette: { primary: '#ea580c', secondary: '#0ea5e9', surface: '#fff7ed' },
    tagline: 'Documents in, structured data and actions out.',
    problem:
      'Operations teams spend hours reading invoices, forms and emails, re-typing data into other systems and chasing approvals. The work is repetitive, slow and prone to mistakes.',
    solution:
      'An automation hub that receives documents and emails, extracts the key information with OCR and AI, validates it against business rules, routes exceptions for human review and pushes approved data into the accounting, CRM or spreadsheet tools already in use.',
    features: [
      'Inbound document capture by email, upload or form',
      'OCR and AI extraction into structured fields',
      'Rule-based validation with human review queue',
      'Approval workflows with notifications',
      'Integrations with spreadsheets, CRM and accounting tools',
      'Audit log of every automated action',
    ],
    tech: ['n8n', 'OpenAI API', 'OCR', 'Laravel', 'Webhooks', 'Google Sheets API'],
    value: [
      'Less manual data entry for routine documents',
      'Fewer transcription errors',
      'Approvals move faster with clear ownership',
      'A full audit trail for every step',
    ],
    relatedService: 'Business Workflow Automation',
  },
  {
    slug: 'advisorsite-professional-services',
    groups: ['web'],
    name: 'AdvisorSite',
    title: 'Professional Service Business Website & Lead Capture System',
    category: 'Business Website',
    visual: 'website',
    palette: { primary: '#1e293b', secondary: '#c2a15a', surface: '#f8fafc' },
    tagline: 'A credible web presence that books consultations.',
    problem:
      'Consultancies, law firms, accountants and agencies often rely on referrals, while their websites do little to build trust or convert visitors. Enquiry forms are generic and booking a first call takes several emails.',
    solution:
      'A fast, content-focused website with clear service pages, expert profiles and insights, plus a guided enquiry form and online consultation booking that sends qualified leads straight into the firm’s CRM.',
    features: [
      'Service and industry pages structured for SEO',
      'Team profiles and insight articles managed by the firm',
      'Guided multi-step enquiry form with qualification',
      'Online consultation booking with calendar sync',
      'Automatic lead notifications and CRM sync',
      'Privacy-friendly analytics and consent handling',
    ],
    tech: ['React', 'Laravel', 'Tailwind CSS', 'Calendar API', 'Technical SEO', 'Schema.org'],
    value: [
      'A website that reflects the firm’s expertise',
      'Visitors can book a first conversation in a few clicks',
      'Better-qualified enquiries reach the team',
      'Strong foundations for search visibility',
    ],
    relatedService: 'Business Website Development',
  },
  {
    slug: 'markethub-multi-vendor',
    groups: ['ecommerce'],
    name: 'MarketHub',
    title: 'Multi-Vendor E-commerce Management Platform',
    category: 'E-commerce',
    visual: 'marketplace',
    palette: { primary: '#b91c1c', secondary: '#f59e0b', surface: '#fef2f2' },
    tagline: 'One marketplace, many sellers, clear operations.',
    problem:
      'Marketplace operators need to onboard sellers, approve products, split payments and handle disputes. Doing this manually or with stretched single-store software quickly becomes unmanageable.',
    solution:
      'A multi-vendor platform with seller onboarding and verification, individual vendor dashboards, product moderation, automated commission splits and payouts, and an operator console for orders, disputes and performance.',
    features: [
      'Seller onboarding with verification and store setup',
      'Vendor dashboards for products, orders and payouts',
      'Product moderation and category management',
      'Automated commission calculation and split payments',
      'Multi-currency pricing and shipping rules per vendor',
      'Operator console for disputes, refunds and reporting',
    ],
    tech: ['Laravel', 'React', 'Stripe Connect', 'MySQL', 'Redis', 'Laravel Queues'],
    value: [
      'Sellers can run their own stores with less operator support',
      'Payments and commissions are calculated consistently',
      'Operators get a clear view of the whole marketplace',
      'Ready to expand into new categories and currencies',
    ],
    relatedService: 'E-commerce Development',
  },
];

export const CONCEPT_PROJECTS = [...BASE_CONCEPTS, ...CONCEPT_PROJECTS_EXTRA];

export const getConceptBySlug = (slug) => CONCEPT_PROJECTS.find((p) => p.slug === slug);
