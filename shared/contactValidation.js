/**
 * Contact form validation shared by the browser form and the serverless
 * function, so both sides enforce exactly the same rules.
 * Plain JavaScript with no dependencies: safe to import from Vite and Node.
 */

export const PROJECT_TYPES = [
  'Business Website Development',
  'Website Redesign & Optimization',
  'Custom Web Application',
  'AI-Powered Web Application',
  'AI Chatbot & Support Automation',
  'WhatsApp Business Automation',
  'Business Workflow Automation',
  'CRM & Lead Management System',
  'E-commerce Development',
  'FinTech / Trading Platform',
  'Social / Community Platform',
  'Education Management System',
  'API & Payment Integration',
  'Website Maintenance & Support',
  'Other / Not sure yet',
];

export const BUDGET_RANGES = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500 – $15,000',
  '$15,000+',
  'Not sure yet',
];

export const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  companyMax: 120,
  messageMin: 20,
  messageMax: 5000,
};

// Pragmatic email check: one @, no spaces, a dot in the domain, sane TLD.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Strip ASCII control characters except newline/tab (kept for the message).
// eslint-disable-next-line no-control-regex -- intentionally stripping control characters
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const clean = (value, { multiline = false } = {}) => {
  if (typeof value !== 'string') return '';
  let out = value.replace(CONTROL_CHARS, '');
  if (!multiline) out = out.replace(/[\r\n\t]+/g, ' ');
  return out.trim();
};

/** Normalise raw input into the exact shape the server will use. */
export const normalizeContact = (raw = {}) => ({
  name: clean(raw.name),
  email: clean(raw.email).toLowerCase(),
  company: clean(raw.company),
  projectType: clean(raw.projectType),
  budget: clean(raw.budget),
  message: clean(raw.message, { multiline: true }),
});

/**
 * Validate normalised contact data.
 * @returns {Record<string,string>} map of field -> human readable error (empty when valid)
 */
export const validateContact = (data) => {
  const errors = {};
  const { name, email, company, projectType, budget, message } = data;

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < LIMITS.nameMin) errors.name = 'Your name looks too short.';
  else if (name.length > LIMITS.nameMax) errors.name = `Please keep your name under ${LIMITS.nameMax} characters.`;

  if (!email) errors.email = 'Please enter your email address.';
  else if (email.length > LIMITS.emailMax || !EMAIL_PATTERN.test(email))
    errors.email = 'Please enter a valid email address, e.g. name@company.com.';

  if (company.length > LIMITS.companyMax)
    errors.company = `Please keep the company name under ${LIMITS.companyMax} characters.`;

  if (!projectType) errors.projectType = 'Please choose the type of project.';
  else if (!PROJECT_TYPES.includes(projectType)) errors.projectType = 'Please choose a project type from the list.';

  if (budget && !BUDGET_RANGES.includes(budget)) errors.budget = 'Please choose a budget range from the list.';

  if (!message) errors.message = 'Please tell me a little about your project.';
  else if (message.length < LIMITS.messageMin)
    errors.message = `Please add a bit more detail (at least ${LIMITS.messageMin} characters).`;
  else if (message.length > LIMITS.messageMax)
    errors.message = `Please keep your message under ${LIMITS.messageMax} characters.`;

  return errors;
};
