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
  { href: '#products', label: 'Products' },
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

/**
 * Live products built by SohagOps. Images are real screenshots of each live
 * site, stored in landing/public/products.
 */
export const PRODUCT_FILTERS = [
  { id: 'all', label: 'All products' },
  { id: 'commerce', label: 'E-commerce & marketplaces' },
  { id: 'saas', label: 'SaaS & FinTech' },
  { id: 'education', label: 'Education' },
  { id: 'social', label: 'Social & community' },
];

export const PRODUCTS = [
  {
    slug: 'as-above-funding',
    name: 'As Above Funding',
    category: 'FinTech · Trading',
    group: 'saas',
    icon: 'chart',
    url: 'https://asabovefunding.com/',
    image: '/products/as-above-funding.webp',
    summary: 'Futures trading challenges and funded accounts, with KYC, payments, payouts and an AI trade assistant in one platform.',
    tags: ['KYC & payments', 'Trading APIs', 'AI assistant'],
  },
  {
    slug: 'floworaa',
    name: 'Floworaa',
    category: 'SaaS · Social automation',
    group: 'saas',
    icon: 'calendar',
    url: 'https://floworaa.com/',
    image: '/products/floworaa.webp',
    summary: 'Schedule posts for Facebook, Instagram, LinkedIn, TikTok and X, and they publish automatically on the chosen date.',
    tags: ['Post scheduling', 'Auto-publishing', 'AI captions'],
  },
  {
    slug: 'srncon',
    name: 'SRNCON',
    category: 'Social commerce',
    group: 'social',
    icon: 'users',
    url: 'https://srncon.com/',
    image: '/products/srncon.webp',
    summary: 'A social network and multi-vendor marketplace where engagement earns reward points that convert to USD.',
    tags: ['Social feed', 'Multi-vendor shop', 'Rewards & payouts'],
  },
  {
    slug: 'multi-skills-global',
    name: 'Multi Skills Global',
    category: 'Marketplace · Visa & travel',
    group: 'commerce',
    icon: 'globe',
    url: 'https://multiskillsglobal.com/',
    image: '/products/multi-skills-global.webp',
    summary: 'Multi-vendor marketplace selling visa and travel services, with visa scoring, file tracking and partner dashboards.',
    tags: ['Multi-vendor', 'Visa scoring', 'File tracking'],
  },
  {
    slug: 'arozen',
    name: 'Arozen',
    category: 'EdTech · Course platform',
    group: 'education',
    icon: 'play',
    url: 'https://arozen.app/',
    image: '/products/arozen.webp',
    summary: 'Online course platform that sells live and recorded courses, with structured modules, practice and progress tracking.',
    tags: ['Live classes', 'Recorded courses', 'Progress tracking'],
  },
  {
    slug: 'hi-tech-it-institute',
    name: 'Hi-Tech IT Institute',
    category: 'Education · Institute',
    group: 'education',
    icon: 'cap',
    url: 'https://hi-techit.institute/',
    image: '/products/hi-tech-it-institute.webp',
    summary: 'Course catalogue, online admission, certificate verification and separate student and staff portals for an IT institute.',
    tags: ['Admissions', 'Certificate check', 'Student portal'],
  },
  {
    slug: 'athleterated',
    name: 'AthleteRated',
    category: 'Sports · Social network',
    group: 'social',
    icon: 'trophy',
    url: 'https://www.athleterated.com/',
    image: '/products/athleterated.webp',
    summary: 'Sports network for athletes, coaches and teams, with articles, events, clips, real-time chat and paid subscriptions.',
    tags: ['Web & Android', 'Real-time chat', 'Subscriptions'],
  },
  {
    slug: 'nibooy',
    name: 'Nibooy',
    category: 'E-commerce',
    group: 'commerce',
    icon: 'bag',
    url: 'https://nibooy.com/',
    image: '/products/nibooy.webp',
    summary: 'Online store for electronics, fashion, beauty and sports, with categories, hot deals and order tracking.',
    tags: ['Online store', 'Hot deals', 'Order tracking'],
  },
  {
    slug: 'shan',
    name: 'Shan',
    category: 'Multi-vendor e-commerce',
    group: 'commerce',
    icon: 'store',
    url: 'https://shan.com.bd/',
    image: '/products/shan.webp',
    summary: 'Multi-vendor e-commerce platform for SHAN, a Bangladeshi leather goods and footwear brand.',
    tags: ['Multi-vendor', 'Leather & footwear', 'Bangladesh'],
  },
];

/** Extra detail shown in the product popup, keyed by product slug. */
export const PRODUCT_DETAILS = {
  'as-above-funding': {
    gallery: ['/products/as-above-funding.webp', '/products/as-above-funding-2.webp'],
    overview:
      'A trading evaluation and funded-account platform. Traders buy a challenge, get an account on a supported trading platform, and their trading data syncs back into one application that handles progression to funded status and payout requests.',
    features: [
      'Challenge purchase and automatic trading-account provisioning',
      'Rithmic, WealthCharts and Volumetrica Trading integrations',
      'AI-assisted trade review and AIVA, the in-app AI chatbot',
      'Sumsub identity verification and KYC',
      'Kingpay with NMI for payments; Rise and Plaid for payouts',
      'AWS, Docker and S3, deployed automatically with GitHub Actions',
    ],
    stack: ['Laravel', 'React.js', 'MySQL', 'AWS', 'Docker', 'GitHub Actions'],
  },
  floworaa: {
    gallery: ['/products/floworaa.webp', '/products/floworaa-2.webp'],
    overview:
      'A social media automation platform. Teams connect their accounts, write or generate posts, and schedule them on a calendar; each post publishes automatically on its date across every connected network.',
    features: [
      'Multi-platform publishing to Facebook, Instagram, LinkedIn, TikTok and X',
      'Content calendar for planning and scheduling posts',
      'AI caption and hashtag generator',
      'Automation workflows for repetitive tasks',
      'Media library, approval workflow and team collaboration',
      'Analytics dashboard for reach, engagement and growth',
    ],
    stack: [],
  },
  srncon: {
    gallery: ['/products/srncon.webp', '/products/srncon-2.webp'],
    overview:
      'A social network and international multi-vendor marketplace in one. Members post, follow and read articles, earn reward points for genuine engagement, and convert those points to USD, while sellers run their own stores.',
    features: [
      'Social feed with profiles, posts, likes, comments and shares',
      'Reward points for engagement, convertible to USD with a withdrawal workflow',
      'Long-form articles alongside the social stream',
      'Multi-vendor stores with cart and checkout',
      'International selling with multi-currency pricing',
    ],
    stack: [],
  },
  'multi-skills-global': {
    gallery: ['/products/multi-skills-global.webp', '/products/multi-skills-global-2.webp'],
    overview:
      'A multi-vendor marketplace for visa and travel services. Partners and consultants list services; applicants score their visa readiness, buy services and track their file from one account.',
    features: [
      'Partner, consultant and candidate accounts with their own dashboards',
      'Visa scoring and eligibility check before applying',
      'Application and file tracking through each stage',
      'SMS notifications at key milestones',
      'Admin controls for colours, menus, footer and page content without code changes',
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'SMS gateway'],
  },
  arozen: {
    gallery: ['/products/arozen.webp', '/products/arozen-2.webp'],
    overview:
      'An online learning platform that sells live and recorded courses in Bangla, built around a structured learning loop so students keep going after they start.',
    features: [
      'Course catalogue with beginner and intermediate filters',
      'Live classes and workshops alongside recorded courses',
      'Modules, practice tasks and progress tracking',
      'Student login and enrolment',
      'Live counters for active learners and completed courses',
    ],
    stack: [],
  },
  'hi-tech-it-institute': {
    gallery: ['/products/hi-tech-it-institute.webp', '/products/hi-tech-it-institute-2.webp', '/products/hi-tech-it-institute-3.webp'],
    overview:
      'The website and platform for a practical IT training institute in Lakshmipur, replacing phone calls, paper forms and spreadsheets for admissions and certificate requests.',
    features: [
      'Course catalogue with duration, class count, fees, filters and search',
      'Online admission form for a chosen course and batch',
      'Certificate and result verification',
      'Upcoming batch schedule with seat counts',
      'Separate student portal and admin / staff login',
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'Bangla UI'],
  },
  athleterated: {
    gallery: ['/products/athleterated.webp', '/products/athleterated-2.webp'],
    overview:
      'A sports network connecting athletes, coaches, teams and organisations on web and Android, with paid subscriptions. Built and maintained with a four-developer team.',
    features: [
      'Articles, scouting reports, events, clips and athlete profiles',
      'Real-time chat and social feed',
      'Role-based access for athletes, coaches, teams and organisations',
      'Team rosters, leagues, events and game scoring',
      'Badges, certifications and Stripe subscriptions',
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'Firebase', 'Stripe'],
  },
  nibooy: {
    gallery: ['/products/nibooy.webp', '/products/nibooy-2.webp'],
    overview:
      'An online store selling electronics, fashion, beauty and sports products in Bangladesh, with deals, a product search and customer order tracking.',
    features: [
      'Category browsing for beauty, electronics, fashion and sports',
      'Hot deals with discount badges',
      'Product search',
      'Customer login, cart and "My Orders" tracking',
      'Messenger and WhatsApp support buttons',
    ],
    stack: [],
  },
  shan: {
    gallery: ['/products/shan.webp'],
    overview: 'A multi-vendor e-commerce platform for SHAN, a Bangladeshi leather goods and footwear brand.',
    features: ['Multi-vendor e-commerce', 'Brand storefront for leather goods and footwear', 'Customer contact page'],
    stack: [],
  },
};

/**
 * Client testimonials. Add only real client words, with their permission.
 * { name, role, company, quote, rating (1-5), photo (optional URL), product (optional) }
 * The testimonials section stays hidden while both lists are empty.
 */
export const TESTIMONIALS = [];

/**
 * Video feedback from clients. Use a YouTube video ID, or an mp4 URL in `src`.
 * { name, role, company, youtubeId | src, poster (optional), duration (optional), quote (optional) }
 */
export const VIDEO_TESTIMONIALS = [];

/**
 * Example testimonials for the layout preview only (sohagops.com/?preview=testimonials).
 * Every card is labelled "Example". They are never shown to normal visitors,
 * and real entries in TESTIMONIALS / VIDEO_TESTIMONIALS always take priority.
 */
export const EXAMPLE_TESTIMONIALS = [
  { name: 'Example client', role: 'Founder', company: 'FinTech platform', product: 'As Above Funding', quote: 'Example: how the KYC, payment and payout integrations changed the day-to-day for the team.', rating: 5 },
  { name: 'Example client', role: 'Head of Operations', company: 'Trading platform', product: 'As Above Funding', quote: 'Example: what it was like working with SohagOps on a complex, multi-vendor integration.', rating: 5 },
  { name: 'Example client', role: 'Marketing Lead', company: 'SaaS product', product: 'Floworaa', quote: 'Example: the time saved by scheduling posts across every network from one calendar.', rating: 5 },
  { name: 'Example client', role: 'Social Media Manager', company: 'Agency team', product: 'Floworaa', quote: 'Example: how automatic publishing removed the late-night posting routine.', rating: 5 },
  { name: 'Example client', role: 'Founder', company: 'Social commerce', product: 'SRNCON', quote: 'Example: building a social feed and a multi-vendor shop that work as one product.', rating: 5 },
  { name: 'Example client', role: 'Operations Manager', company: 'Visa services', product: 'Multi Skills Global', quote: 'Example: how visa scoring and file tracking cut down follow-up calls.', rating: 5 },
  { name: 'Example client', role: 'Director', company: 'EdTech', product: 'Arozen', quote: 'Example: launching live and recorded courses on one platform.', rating: 5 },
  { name: 'Example client', role: 'Principal', company: 'IT institute', product: 'Hi-Tech IT Institute', quote: 'Example: online admission and certificate checks replacing phone calls.', rating: 5 },
  { name: 'Example client', role: 'Product Owner', company: 'Sports network', product: 'AthleteRated', quote: 'Example: shipping real-time chat and subscriptions on web and mobile.', rating: 5 },
  { name: 'Example client', role: 'Store Owner', company: 'E-commerce', product: 'Nibooy', quote: 'Example: running categories, deals and order tracking without extra tools.', rating: 5 },
  { name: 'Example client', role: 'Brand Owner', company: 'Leather goods brand', product: 'Shan', quote: 'Example: moving the brand onto its own multi-vendor store.', rating: 5 },
  { name: 'Example client', role: 'Agency Founder', company: 'Marketing agency', product: 'Lead handoff workflow', quote: 'Example: won deals now reach the project tool without anyone retyping them.', rating: 5 },
];

export const EXAMPLE_VIDEO_TESTIMONIALS = [
  { name: 'Example video', role: 'Agency Founder', company: 'Featured work', poster: '/products/floworaa-2.webp', quote: 'Example: a client talks through the lead-to-client handoff workflow.' },
  { name: 'Example video', role: 'Operations Lead', company: 'Featured work', poster: '/products/nibooy-2.webp', quote: 'Example: a client explains how monthly reporting became automatic.' },
];
