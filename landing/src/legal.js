/**
 * Support and legal pages for sohagops.com. Each page is served by the landing
 * SPA at its own path (the root .htaccess already falls back to index.html).
 * Sections are plain text; `list` items render as bullets.
 */

export const LEGAL_UPDATED = '23 December 2026';

export const LEGAL_LINKS = [
  { href: '/support', label: 'Help & Support' },
  { href: '/terms', label: 'Terms & Conditions' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/refund-policy', label: 'Refund & Cancellation' },
  { href: '/#contact', label: 'Contact us' },
];

export const LEGAL_PAGES = {
  support: {
    kicker: 'Help & Support',
    title: 'How can we help?',
    intro:
      'Whether you are a current client with a broken automation or an agency weighing up a new project, here is the quickest way to reach us and what to send so we can help first time.',
    sections: [
      {
        heading: 'Ways to reach us',
        list: [
          'WhatsApp: +880 1750-965595 — fastest for quick questions and urgent issues.',
          'Email: hello@sohagops.com — best for detailed requests, files and screenshots.',
          'Contact form on the home page — for new projects and discovery calls.',
        ],
      },
      {
        heading: 'Reporting an issue with a system we built',
        text: 'To help us find the problem quickly, please include:',
        list: [
          'The workflow, automation or app that is affected.',
          'What you expected to happen and what happened instead.',
          'When it started, and roughly how many records or clients are affected.',
          'Screenshots or error messages, if you have them.',
        ],
      },
      {
        heading: 'Support for active clients',
        text: 'Clients on a maintenance or support plan get the response times and coverage written in their agreement. If you are not sure what your plan covers, send us a message and we will confirm it.',
      },
      {
        heading: 'Frequently asked questions',
        faq: [
          {
            q: 'Which tools do you work with?',
            a: 'Mostly HubSpot, GoHighLevel, Zapier, Make, n8n, ClickUp, Asana and Google Workspace, plus custom software when off-the-shelf tools are not enough.',
          },
          {
            q: 'Do I need to change the tools my team already uses?',
            a: 'Usually not. Our work is about making the systems you already pay for work together, not replacing them.',
          },
          {
            q: 'How does a project start?',
            a: 'With a short discovery call. We map the workflow, agree on scope and price in writing, and only then start building.',
          },
          {
            q: 'Who owns the work when the project is finished?',
            a: 'Once the project is paid for, you own the deliverables and the accounts they run in. See our Terms & Conditions for details.',
          },
        ],
      },
    ],
  },

  terms: {
    kicker: 'Legal',
    title: 'Terms & Conditions',
    intro:
      'These terms apply when you use sohagops.com or work with SohagOps. By using the site or engaging our services, you agree to them. If a signed proposal or agreement says something different, that document takes priority for that project.',
    sections: [
      {
        heading: '1. Who we are',
        text: 'SohagOps is a business systems and automation service founded by Sohag Hosen and based in Dhaka, Bangladesh. You can reach us at hello@sohagops.com.',
      },
      {
        heading: '2. Our services',
        text: 'We provide workflow integration, business process automation, systems maintenance and custom software. The exact scope, deliverables, timeline and price of each project are set out in a written proposal or agreement that both sides accept before work starts.',
      },
      {
        heading: '3. Your responsibilities',
        list: [
          'Give us timely access to the tools, accounts and information the project needs.',
          'Make sure you have the right to share any data and accounts you give us.',
          'Review and give feedback on work within a reasonable time so the project can keep moving.',
          'Keep paid subscriptions for third-party tools (CRMs, automation platforms, hosting) active in your own name.',
        ],
      },
      {
        heading: '4. Fees and payment',
        text: 'Fees, payment schedule and currency are stated in the proposal. Unless agreed otherwise, invoices are due on the date shown on the invoice. We may pause work on a project while an invoice is overdue.',
      },
      {
        heading: '5. Changes to scope',
        text: 'Requests outside the agreed scope are treated as change requests. We will tell you the effect on price and timeline and only go ahead once you approve it.',
      },
      {
        heading: '6. Ownership of work',
        text: 'Once the project is paid in full, you own the deliverables built for you, including automations, configurations and custom code. We keep the right to reuse general know-how, techniques and non-confidential components that are not specific to your business.',
      },
      {
        heading: '7. Confidentiality',
        text: 'We keep your business information, client data and account access confidential and use it only to deliver the work. We remove our access when you ask or when the engagement ends.',
      },
      {
        heading: '8. Third-party tools',
        text: 'Many of our solutions run on platforms we do not control. We are not responsible for outages, pricing changes or changes to features or APIs made by those providers, but we will help you respond to them under any support plan you have with us.',
      },
      {
        heading: '9. Limitation of liability',
        text: 'We work carefully and test what we build, but we cannot guarantee that any system will run without interruption. To the extent the law allows, our total liability for any project is limited to the fees you paid for that project, and we are not liable for indirect losses such as lost profit or lost data.',
      },
      {
        heading: '10. Ending an engagement',
        text: 'Either side may end an engagement in writing as set out in the proposal. You pay for work completed up to that point, and we hand over everything built so far. See our Refund & Cancellation policy.',
      },
      {
        heading: '11. Use of this website',
        text: 'Content on sohagops.com is provided for general information. You may not copy the site, misuse its forms or try to interfere with how it works.',
      },
      {
        heading: '12. Changes to these terms',
        text: 'We may update these terms from time to time. The date at the top of this page shows when they last changed. Projects already under way follow the terms in their agreement.',
      },
    ],
  },

  privacy: {
    kicker: 'Legal',
    title: 'Privacy Policy',
    intro:
      'This policy explains what personal information SohagOps collects through sohagops.com and our services, why we collect it, and the choices you have.',
    sections: [
      {
        heading: 'Information we collect',
        list: [
          'Details you send us through the contact form, email or WhatsApp, such as your name, email address, company and message.',
          'Information about your business and systems that you share during a project.',
          'Basic technical data such as browser type and pages visited, collected by our hosting provider for security and performance.',
          'If you accept analytics cookies: usage data from Google Analytics 4, such as pages viewed, approximate location (country or city), device and how you reached the site.',
        ],
      },
      {
        heading: 'How we use it',
        list: [
          'To reply to your enquiry and arrange calls.',
          'To plan, deliver and support the work you ask us to do.',
          'To send invoices and keep business records.',
          'To keep the website secure and working properly.',
          'With your consent, to measure how many people visit the site and which pages help them, so we can improve it.',
        ],
      },
      {
        heading: 'Client data inside your systems',
        text: 'When we work inside your CRM, automation platform or other tools, we only access the data needed for the task, we do not copy it for our own use, and we do not sell or share it. You remain the owner and controller of that data.',
      },
      {
        heading: 'Sharing',
        text: 'We do not sell personal information. We share it only with service providers we rely on to run our business (such as email, hosting and, if you accept analytics cookies, Google Analytics), when the law requires it, or with your permission.',
      },
      {
        heading: 'Cookies',
        text: 'sohagops.com does not use advertising cookies. With your consent, we use Google Analytics 4 to measure visits; its cookies (such as _ga) are set only after you choose “Accept” in the cookie banner, and Google Analytics is not loaded at all if you choose “Decline”. Your choice is stored in your browser. You can change it at any time with “Cookie settings” at the bottom of every page. Your browser may also store small preferences needed for the site to work.',
      },
      {
        heading: 'How long we keep it',
        text: 'We keep enquiry and project records only as long as needed for the purposes above and for our legal and accounting obligations, then delete them.',
      },
      {
        heading: 'Your rights',
        text: 'You can ask us to show you, correct or delete the personal information we hold about you, or to stop contacting you. Email hello@sohagops.com and we will respond as soon as we can. If you are in the UK or EU you may also complain to your local data protection authority.',
      },
      {
        heading: 'Changes',
        text: 'We may update this policy. The date at the top of this page shows when it last changed.',
      },
    ],
  },

  'refund-policy': {
    kicker: 'Legal',
    title: 'Refund & Cancellation',
    intro:
      'We want every project to start with clear expectations. This policy explains how cancellations and refunds work. The terms in your signed proposal take priority where they differ.',
    sections: [
      {
        heading: 'Before work starts',
        text: 'If you cancel before we have started any work, we will refund the amount you have paid, less any third-party costs we have already paid on your behalf.',
      },
      {
        heading: 'After work has started',
        text: 'If a project is cancelled part-way through, you pay for the work completed up to the cancellation date. Any amount you paid beyond that is refunded, and we hand over everything built so far.',
      },
      {
        heading: 'Completed work',
        text: 'Once a deliverable has been delivered and accepted, its fee is not refundable. If something does not work as agreed, tell us and we will fix it as part of the project.',
      },
      {
        heading: 'Monthly support and maintenance plans',
        text: 'Plans can be cancelled with written notice as set out in your agreement. Cancellation stops future billing; the current paid period is not refunded and support continues until it ends.',
      },
      {
        heading: 'Third-party subscriptions',
        text: 'Subscriptions to tools such as CRMs, automation platforms or hosting are billed by those providers. Refunds for them follow each provider’s own policy.',
      },
      {
        heading: 'How to request a refund or cancellation',
        text: 'Email hello@sohagops.com with your name, company and project. We will confirm the amount and how it will be paid back. Approved refunds are returned using the original payment method where possible.',
      },
    ],
  },
};
