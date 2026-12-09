/**
 * Service offerings. `projectType` maps each service to the matching option
 * in the contact form so "Discuss this service" pre-selects it.
 */
export const SERVICES = [
  {
    id: 'business-websites',
    icon: 'website',
    title: 'Business Website Development',
    summary:
      'A fast, credible website that explains what you do in seconds and turns visitors into enquiries.',
    solves: ['Outdated or slow site that undermines trust', 'Visitors leave without getting in touch'],
    benefits: ['Clear service pages and calls to action', 'Mobile-first, SEO-ready foundations', 'Easy content updates'],
    tech: ['React', 'Laravel', 'Tailwind CSS'],
    projectType: 'Business Website Development',
  },
  {
    id: 'redesign',
    icon: 'redesign',
    title: 'Website Redesign & Optimization',
    summary:
      'Modernise an existing site: faster load times, clearer messaging and a structure built around conversions.',
    solves: ['High bounce rate and poor mobile experience', 'Messaging that does not reflect your business today'],
    benefits: ['Improved Core Web Vitals', 'Cleaner information architecture', 'Better enquiry flow'],
    tech: ['Performance audits', 'Technical SEO', 'Accessibility'],
    projectType: 'Website Redesign & Optimization',
  },
  {
    id: 'web-apps',
    icon: 'app',
    title: 'Custom Web Application Development',
    summary:
      'Portals, dashboards and internal tools designed around how your team actually works.',
    solves: ['Spreadsheets and manual processes that do not scale', 'Off-the-shelf tools that almost fit'],
    benefits: ['Role-based access for staff and customers', 'One source of truth for your data', 'Built to grow with you'],
    tech: ['Laravel', 'React', 'MySQL / PostgreSQL', 'REST APIs'],
    projectType: 'Custom Web Application',
  },
  {
    id: 'ai-apps',
    icon: 'ai',
    title: 'AI-Powered Web Applications',
    summary:
      'Practical AI features (smart search, document extraction, assistants) built into the tools you already use.',
    solves: ['Staff spend hours reading, sorting or re-typing information', 'Customers cannot find answers quickly'],
    benefits: ['Faster processing of routine information', 'Human review where it matters', 'Clear data and privacy boundaries'],
    tech: ['OpenAI API', 'OCR', 'Laravel Queues'],
    projectType: 'AI-Powered Web Application',
  },
  {
    id: 'ai-chatbots',
    icon: 'chat',
    title: 'AI Chatbots & Customer Support Automation',
    summary:
      'An assistant trained on your own content that answers common questions and hands complex cases to your team.',
    solves: ['Repeated questions take up support time', 'Enquiries arrive outside business hours'],
    benefits: ['Instant first response, 24/7', 'Smooth hand-off to a human', 'Conversation history in one place'],
    tech: ['OpenAI API', 'Knowledge base', 'Live chat'],
    projectType: 'AI Chatbot & Support Automation',
  },
  {
    id: 'whatsapp',
    icon: 'whatsapp',
    title: 'WhatsApp Business Automation',
    summary:
      'Automated replies, booking confirmations, reminders and lead capture on the channel your customers already use.',
    solves: ['Slow replies on WhatsApp lose customers', 'Manual reminders and follow-ups get missed'],
    benefits: ['Template-based notifications', 'Shared team inbox and routing', 'Leads saved straight to your CRM'],
    tech: ['WhatsApp Business Platform', 'Webhooks', 'n8n'],
    projectType: 'WhatsApp Business Automation',
  },
  {
    id: 'workflow',
    icon: 'workflow',
    title: 'Business Workflow Automation',
    summary:
      'Connect your forms, email, CRM, spreadsheets and payment tools so routine work happens automatically.',
    solves: ['Copy-pasting data between disconnected tools', 'Tasks depend on someone remembering to do them'],
    benefits: ['Fewer manual errors', 'Automatic notifications and approvals', 'Time back for higher-value work'],
    tech: ['n8n', 'Make.com', 'GoHighLevel', 'APIs & Webhooks'],
    projectType: 'Business Workflow Automation',
  },
  {
    id: 'crm',
    icon: 'crm',
    title: 'CRM & Lead Management Systems',
    summary:
      'Capture every lead, see where it stands and follow up on time, whether you use a custom CRM or a configured platform.',
    solves: ['Leads scattered across inboxes and phones', 'No visibility into the sales pipeline'],
    benefits: ['Visual pipeline with clear next steps', 'Automated follow-up reminders', 'Reporting you can act on'],
    tech: ['Laravel', 'React', 'GoHighLevel'],
    projectType: 'CRM & Lead Management System',
  },
  {
    id: 'ecommerce',
    icon: 'cart',
    title: 'E-commerce Development & Automation',
    summary:
      'Online stores with reliable checkout, inventory and order workflows that run without constant manual work.',
    solves: ['Orders processed by hand', 'Stock levels that drift out of sync'],
    benefits: ['Automated order and shipping updates', 'Multi-currency and multi-vendor ready', 'Clean admin for your team'],
    tech: ['Laravel', 'Stripe', 'Courier APIs'],
    projectType: 'E-commerce Development',
  },
  {
    id: 'integrations',
    icon: 'api',
    title: 'API & Payment Gateway Integration',
    summary:
      'Securely connect payment providers, KYC, shipping, calendars and third-party platforms to your product.',
    solves: ['Systems that cannot talk to each other', 'Fragile or undocumented integrations'],
    benefits: ['Secure, well-documented integrations', 'Webhook handling and retries', 'Subscription billing support'],
    tech: ['Stripe', 'NMI', 'Plaid', 'REST & Webhooks'],
    projectType: 'API & Payment Integration',
  },
  {
    id: 'maintenance',
    icon: 'maintenance',
    title: 'Website Maintenance & Technical Improvements',
    summary:
      'Ongoing care for your website or application: updates, fixes, monitoring and steady improvements.',
    solves: ['Bugs and outdated dependencies pile up', 'No one available when something breaks'],
    benefits: ['Security and dependency updates', 'Performance and SEO improvements', 'A dependable technical contact'],
    tech: ['Docker', 'AWS', 'cPanel', 'CI/CD'],
    projectType: 'Website Maintenance & Support',
  },
];
