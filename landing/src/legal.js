/**
 * Support and legal pages for sohagops.com. Each page is served by the landing
 * SPA at its own path. Netlify serves each route from the per-route HTML that
 * scripts/finalize-dist.mjs writes, with a /* -> /index.html fallback in
 * netlify.toml; deploy/root.htaccess does the same on Apache.
 * Sections are plain text; `list` items render as bullets.
 */

export const LEGAL_UPDATED = '23 December 2026';

/** Pages that changed on their own date override LEGAL_UPDATED via `updated`. */
export const PRIVACY_UPDATED = '30 December 2026';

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
    updated: PRIVACY_UPDATED,
    intro:
      'This policy explains what personal information SohagOps collects through sohagops.com and our services, why we collect it, how long we keep it, and the choices you have. We have written it to describe what this website and our business actually do, not what a template says they might.',
    sections: [
      {
        heading: '1. Who we are and what this policy covers',
        text: 'SohagOps is a business systems and automation service founded by Sohag Hosen and based in Dhaka, Bangladesh. This policy covers the sohagops.com website, including the founder portfolio and the legal and support pages, the contact form and the email and WhatsApp channels we publish, and the personal information we handle while delivering projects for clients. It does not cover the separate platforms our clients run (such as their CRM or automation tools), which have their own policies, or other websites we link to.',
      },
      {
        heading: '2. Information we collect',
        list: [
          'Details you send us through the contact form, email or WhatsApp, such as your name, email address, company and message.',
          'Information about your business and systems that you share during a project.',
          'Basic technical data such as IP address, browser type and pages requested. This is recorded by Netlify, our hosting provider, in its own server logs for security and performance; the logs belong to the provider and we see only summary information.',
          'If you accept analytics cookies: usage data from Google Analytics 4, such as pages viewed, approximate location (country or city), device and how you reached the site.',
          'Business contact details of people at marketing agencies, collected from public sources (see section 4).',
          'Your cookie choice itself, stored in your own browser (see section 6).',
        ],
      },
      {
        heading: '3. What you send us through the form or by email',
        text: 'The contact form on the home page asks for your full name and work email, which are required, and optionally your agency name, your role, the kind of help you need and a description of what is breaking in your workflow. It also includes a hidden anti-spam field that real visitors never see or fill in. We do not ask for a phone number, a payment detail or any special category of personal data, and you should not send any through the form.',
        list: [
          'When the form submits to our contact service, your details are checked and then emailed to us; the email is sent over an authenticated connection to our business inbox.',
          'If the contact service is not available, the form instead opens a message in your own email app with the details filled in, and nothing reaches us until you send it yourself.',
          'Our contact service records only operational information in the hosting provider\u2019s logs, such as whether a send succeeded; it does not log the content of your message.',
          'To block spam and accidental double sends it briefly keeps, in memory and for about ten minutes, an identifier derived from your network address together with a short fingerprint of your email and message.',
          'Email and WhatsApp messages you send us are held in the relevant mailbox or account, which is run by that provider under its own privacy policy.',
        ],
      },
      {
        heading: '4. Business contacts we approach',
        text: 'We may collect the name, role, company and business contact details of people at marketing agencies from company websites, LinkedIn, Apollo and public registers. We use them to contact those people about our services, relying on our legitimate interests. You can ask us where we found your details, or to delete them and stop contacting you, at any time: hello@sohagops.com.',
      },
      {
        heading: '5. How we use it',
        list: [
          'To reply to your enquiry and arrange calls.',
          'To plan, deliver and support the work you ask us to do.',
          'To send invoices and keep business records.',
          'To keep the website secure and working properly, and to prevent spam and abuse of our forms.',
          'With your consent, to measure how many people visit the site and which pages help them, so we can improve it.',
        ],
      },
      {
        heading: '6. Cookies and analytics',
        text: 'sohagops.com does not use advertising cookies, social media pixels, chat widgets or error-tracking services. We load fonts from our own server, not from a font network. The only optional, non-essential technology on the site is Google Analytics 4, and it is off until you turn it on.',
        list: [
          'Google Analytics 4 is loaded only after you choose \u201cAccept\u201d in the cookie banner. Its cookies, such as _ga and _ga_*, are set at that point and not before.',
          'If you choose \u201cDecline\u201d, the Google Analytics script is never loaded on your visit and any _ga cookies already on this domain are deleted.',
          'When analytics is running we ask Google to anonymise your IP address.',
          'Your choice is stored in your browser\u2019s local storage under the key \u201csohagops-analytics-consent\u201d. It is a setting in your own browser, not a tracking cookie, and clearing site data removes it.',
          'You can change your mind at any time with \u201cCookie settings\u201d in the footer, which appears at the bottom of every page on this site.',
          'Your browser may also store small preferences needed for the site to work.',
        ],
      },
      {
        heading: '7. Booking and embedded content',
        text: 'The booking page embeds Google Calendar\u2019s appointment scheduling so you can pick a time. Opening that page, or choosing a time, involves Google and is covered by Google\u2019s privacy policy. On the home page, client video feedback uses YouTube\u2019s privacy-enhanced player, which loads only after you press play; the still preview images are served from Google\u2019s image host when the page loads. We do not embed maps, social feeds or advertising frames anywhere on the site.',
      },
      {
        heading: '8. Data sharing and the services we rely on',
        text: 'We do not sell personal information and we do not share it for advertising. We share it only with the providers we need to run the business, when the law requires it, or with your permission. The providers behind this site and our enquiry handling are:',
        list: [
          'Netlify \u2014 website hosting and the serverless function behind the contact form.',
          'Our email provider \u2014 delivery and storage of the enquiry emails and our replies.',
          'Google \u2014 Google Analytics 4 only if you accept analytics cookies, Google Calendar for booking, and YouTube for client video feedback.',
          'WhatsApp (Meta) \u2014 only if you choose to message us on WhatsApp.',
        ],
      },
      {
        heading: '9. Client data inside your systems',
        text: 'When we work inside your CRM, automation platform or other tools, we only access the data needed for the task, we do not copy it for our own use, and we do not sell or share it. You remain the owner and controller of that data.',
      },
      {
        heading: '10. How long we keep it',
        text: 'We keep enquiry and project records only as long as needed for the purposes above and for our legal and accounting obligations, then delete them. In practice, enquiries that do not become projects are removed once they are clearly no longer active; project and billing records are kept for as long as accounting rules require. The spam and duplicate checks described in section 3 hold their short-lived records for about ten minutes. Google Analytics data is retained on Google\u2019s systems under the retention period set in our Analytics property. We are happy to confirm the current period for your own records on request.',
      },
      {
        heading: '11. How we protect information',
        list: [
          'The site is served over HTTPS and sends security headers that block content sniffing, framing by other sites and access to your camera, microphone and location.',
          'Credentials for sending enquiry email are held as server-side environment variables and are never included in the code sent to your browser.',
          'Access to mailboxes and client systems is limited to the people who need it for the work, and we remove our access when an engagement ends or when you ask.',
          'We do not hold a formal security certification, and no website or service can be completely secure. If a breach affects your personal information we will tell you and the relevant authority where we are required to.',
        ],
      },
      {
        heading: '12. Your privacy rights and how to ask',
        text: 'You can ask us to show you, correct or delete the personal information we hold about you, to give you a copy of what you sent us, or to stop contacting you. Email hello@sohagops.com with enough detail for us to find your records and we will respond as soon as we can, normally within 30 days. We may ask you to confirm your identity before we act, so that we do not disclose someone else\u2019s information. There is no charge for a reasonable request. We have not appointed a Data Protection Officer; Sohag Hosen handles these requests directly. If you are in the UK or EU you may also complain to your local data protection authority.',
      },
      {
        heading: '13. Where your information is handled',
        text: 'SohagOps works from Dhaka, Bangladesh, so information you send us is handled there. The providers listed in section 8 run servers in other countries, including the United States and in Europe, so your information may be processed outside the country you are in. We keep the information we transfer to the minimum the work needs, and we rely on the terms and safeguards each provider publishes for international transfers.',
      },
      {
        heading: '14. Children\u2019s privacy',
        text: 'Our services are sold to businesses and this site is not directed at children. We do not knowingly collect personal information from anyone under 16. If you believe a child has sent us personal information, email hello@sohagops.com and we will delete it.',
      },
      {
        heading: '15. The legal background',
        text: 'Privacy of correspondence and other means of communication is protected under Article 43 of the Constitution of Bangladesh. Bangladesh does not at present have a single comprehensive data protection statute of the kind some other countries have, so the standards set out in this policy are the ones we hold ourselves to. Where you are in the UK or the EU, we handle requests about your personal information in line with UK GDPR and the GDPR so far as they apply to us. Nothing in this policy is a claim of certification or of formal compliance with any particular regime.',
      },
      {
        heading: '16. Changes to this policy',
        text: 'We may update this policy as our services and the tools behind this site change. The date at the top of this page shows when it last changed. If a change materially affects how we use information you have already sent us, we will say so on this page.',
      },
      {
        heading: '17. Contact us',
        text: 'For anything about this policy or your personal information, reach us at:',
        list: [
          'SohagOps, House 44, Road 04, Block B, Mirpur 13, Dhaka - 1216, Bangladesh',
          'Email: hello@sohagops.com',
          'Website: https://sohagops.com/',
        ],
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
