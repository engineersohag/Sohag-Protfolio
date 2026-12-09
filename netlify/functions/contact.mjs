/**
 * POST /api/contact
 *
 * Netlify Function (v2 runtime) that validates a contact-form submission and
 * forwards it to CONTACT_RECEIVER_EMAIL via authenticated SMTP (e.g. Gmail with
 * an App Password). All credentials are read from server-side environment
 * variables only. Nothing here is ever bundled into the browser build.
 */
import nodemailer from 'nodemailer';
import { normalizeContact, validateContact } from '../../shared/contactValidation.js';
import { buildEnquiryEmail } from './lib/emailTemplate.mjs';

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_TIME_MS = 3_000; // humans need more than 3s to fill the form
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

// Best-effort, per-instance memory. Serverless instances are recycled, so this
// throttles bursts from a single client rather than providing a global quota.
const hitsByClient = new Map();
const recentSubmissions = new Map();

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

const log = (level, message, meta = {}) => {
  // Never log credentials or message bodies; only operational metadata.
  console[level](JSON.stringify({ scope: 'contact', level, message, ...meta }));
};

const pruneOld = (map, maxAge, now) => {
  for (const [key, value] of map) {
    const time = Array.isArray(value) ? value[value.length - 1] : value;
    if (now - time > maxAge) map.delete(key);
  }
};

const isRateLimited = (clientId, now) => {
  pruneOld(hitsByClient, RATE_LIMIT.windowMs, now);
  const hits = (hitsByClient.get(clientId) || []).filter((t) => now - t < RATE_LIMIT.windowMs);
  hits.push(now);
  hitsByClient.set(clientId, hits);
  return hits.length > RATE_LIMIT.max;
};

const fingerprint = (data) => `${data.email}|${data.message.slice(0, 500)}`;

export const getSmtpConfig = (env = process.env) => {
  const required = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USERNAME', 'SMTP_PASSWORD', 'CONTACT_RECEIVER_EMAIL'];
  const missing = required.filter((key) => !env[key] || !String(env[key]).trim());
  if (missing.length) return { ok: false, missing };

  const port = Number(env.SMTP_PORT);
  const secure = env.SMTP_SECURE ? String(env.SMTP_SECURE).toLowerCase() === 'true' : port === 465;
  const fromAddress = (env.MAIL_FROM_ADDRESS || env.SMTP_USERNAME).trim();

  return {
    ok: true,
    transport: {
      host: env.SMTP_HOST.trim(),
      port,
      secure,
      requireTLS: !secure, // force STARTTLS on 587
      auth: { user: env.SMTP_USERNAME.trim(), pass: String(env.SMTP_PASSWORD).replace(/\s+/g, '') },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    },
    from: { name: (env.MAIL_FROM_NAME || 'Portfolio Contact Form').trim(), address: fromAddress },
    to: env.CONTACT_RECEIVER_EMAIL.trim(),
  };
};

/** Exposed for tests so they can reset module state between cases. */
export const __resetState = () => {
  hitsByClient.clear();
  recentSubmissions.clear();
};

export default async function handler(request, context = {}) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
  if (request.method !== 'POST') return json(405, { ok: false, error: 'Method not allowed.' });

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return json(415, { ok: false, error: 'Unsupported content type.' });
  }

  let raw;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json(413, { ok: false, error: 'Your message is too long.' });
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: 'The request could not be read. Please try again.' });
  }
  if (!raw || typeof raw !== 'object') return json(400, { ok: false, error: 'Invalid request.' });

  const now = Date.now();
  const clientId =
    context.ip ||
    request.headers.get('x-nf-client-connection-ip') ||
    (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    'unknown';

  // Honeypot: real visitors never see or fill this field. Pretend success so bots move on.
  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    log('warn', 'honeypot triggered');
    return json(200, { ok: true });
  }

  // Submissions faster than a human could type are treated as automated.
  const startedAt = Number(raw.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0 && now - startedAt < MIN_FILL_TIME_MS) {
    log('warn', 'submitted too quickly');
    return json(400, { ok: false, error: 'That was quick! Please review your message and submit again.' });
  }

  if (isRateLimited(clientId, now)) {
    log('warn', 'rate limited');
    return json(429, {
      ok: false,
      error: 'Too many messages were sent from your connection. Please wait a few minutes and try again.',
    });
  }

  const data = normalizeContact(raw);
  const errors = validateContact(data);
  if (Object.keys(errors).length) {
    return json(422, { ok: false, error: 'Please correct the highlighted fields.', fieldErrors: errors });
  }

  // Duplicate guard: the same sender + message within the window is accepted once.
  pruneOld(recentSubmissions, DUPLICATE_WINDOW_MS, now);
  const key = fingerprint(data);
  if (recentSubmissions.has(key)) {
    return json(200, { ok: true, duplicate: true });
  }

  const mockMode = String(process.env.CONTACT_MOCK_MODE || '').toLowerCase() === 'true';
  const config = getSmtpConfig();

  if (!config.ok && !mockMode) {
    log('error', 'smtp not configured', { missing: config.missing });
    return json(503, {
      ok: false,
      error: 'The contact form is temporarily unavailable. Please reach out by email or WhatsApp instead.',
    });
  }

  const email = buildEnquiryEmail(data, new Date(now));

  try {
    const transporter = mockMode
      ? nodemailer.createTransport({ jsonTransport: true })
      : nodemailer.createTransport(config.transport);

    const info = await transporter.sendMail({
      from: mockMode ? { name: 'Portfolio Contact Form (test)', address: 'test@localhost' } : config.from,
      to: mockMode ? 'test@localhost' : config.to,
      replyTo: { name: data.name, address: data.email },
      subject: email.subject,
      text: email.text,
      html: email.html,
    });

    recentSubmissions.set(key, now);
    log('info', mockMode ? 'mock email rendered (not sent)' : 'email sent', {
      messageId: info.messageId,
    });
    return json(200, mockMode ? { ok: true, mock: true } : { ok: true });
  } catch (error) {
    // Log the error class/code only; SMTP errors can echo usernames.
    log('error', 'email delivery failed', { code: error?.code, responseCode: error?.responseCode });
    return json(502, {
      ok: false,
      error: 'Sorry, your message could not be delivered right now. Please try again shortly or reach out by email.',
    });
  }
}

export const config = {
  path: '/api/contact',
};
