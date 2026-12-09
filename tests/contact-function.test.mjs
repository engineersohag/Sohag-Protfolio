import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import handler, { __resetState, getSmtpConfig } from '../netlify/functions/contact.mjs';
import { buildEnquiryEmail } from '../netlify/functions/lib/emailTemplate.mjs';
import { normalizeContact, validateContact } from '../shared/contactValidation.js';

const SMTP_KEYS = [
  'SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USERNAME', 'SMTP_PASSWORD',
  'MAIL_FROM_NAME', 'MAIL_FROM_ADDRESS', 'CONTACT_RECEIVER_EMAIL', 'CONTACT_MOCK_MODE',
];

const valid = () => ({
  name: 'Jane Smith',
  email: 'jane@example.com',
  company: 'Example Ltd',
  projectType: 'Business Website Development',
  budget: '$3,000 – $7,500',
  message: 'We need a new website that generates more enquiries for our clinic.',
  website: '',
  startedAt: Date.now() - 60_000,
});

let ipCounter = 0;
const post = (body, { ip, contentType = 'application/json' } = {}) =>
  handler(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': contentType },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
    { ip: ip || `10.0.0.${++ipCounter}` },
  );

// Silence the function's structured logs during tests.
console.info = () => {};
console.warn = () => {};
console.error = () => {};

beforeEach(() => {
  __resetState();
  for (const k of SMTP_KEYS) delete process.env[k];
});

test('rejects non-POST methods', async () => {
  const res = await handler(new Request('http://localhost/api/contact'), {});
  assert.equal(res.status, 405);
});

test('rejects non-JSON content types and malformed JSON', async () => {
  assert.equal((await post('name=x', { contentType: 'application/x-www-form-urlencoded' })).status, 415);
  assert.equal((await post('{not json')).status, 400);
});

test('returns field errors for invalid input (server-side validation)', async () => {
  process.env.CONTACT_MOCK_MODE = 'true';
  const res = await post({ ...valid(), name: '', email: 'not-an-email', projectType: 'Hacking', message: 'short' });
  assert.equal(res.status, 422);
  const data = await res.json();
  assert.equal(data.ok, false);
  assert.deepEqual(Object.keys(data.fieldErrors).sort(), ['email', 'message', 'name', 'projectType']);
});

test('honeypot submissions are silently dropped', async () => {
  const res = await post({ ...valid(), website: 'http://spam.example' });
  assert.equal(res.status, 200);
  // No SMTP configured and not mock mode: a real send would have returned 503.
  assert.deepEqual(await res.json(), { ok: true });
});

test('rejects submissions made faster than a human could type', async () => {
  process.env.CONTACT_MOCK_MODE = 'true';
  const res = await post({ ...valid(), startedAt: Date.now() - 500 });
  assert.equal(res.status, 400);
});

test('fails safely with 503 when SMTP is not configured (no fake success)', async () => {
  const res = await post(valid());
  assert.equal(res.status, 503);
  const data = await res.json();
  assert.equal(data.ok, false);
  assert.doesNotMatch(JSON.stringify(data), /SMTP_|password/i, 'does not leak config details');
});

test('mock mode renders the email without sending and says so', async () => {
  process.env.CONTACT_MOCK_MODE = 'true';
  const res = await post(valid());
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, mock: true });
});

test('duplicate submissions within the window are only processed once', async () => {
  process.env.CONTACT_MOCK_MODE = 'true';
  const first = await (await post(valid(), { ip: '1.1.1.1' })).json();
  const second = await (await post(valid(), { ip: '1.1.1.1' })).json();
  assert.equal(first.duplicate, undefined);
  assert.equal(second.duplicate, true);
});

test('rate limits bursts from a single client', async () => {
  process.env.CONTACT_MOCK_MODE = 'true';
  const statuses = [];
  for (let i = 0; i < 7; i++) {
    const res = await post({ ...valid(), message: `Distinct message number ${i} about our new website.` }, { ip: '2.2.2.2' });
    statuses.push(res.status);
  }
  assert.deepEqual(statuses.slice(0, 5), [200, 200, 200, 200, 200]);
  assert.equal(statuses[5], 429);
});

test('returns an error (not success) when SMTP delivery fails', async () => {
  Object.assign(process.env, {
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: '9', // nothing listens here: connection refused
    SMTP_SECURE: 'false',
    SMTP_USERNAME: 'user@example.com',
    SMTP_PASSWORD: 'secret',
    CONTACT_RECEIVER_EMAIL: 'sohag.devmail@gmail.com',
  });
  const res = await post(valid());
  assert.equal(res.status, 502);
  const data = await res.json();
  assert.equal(data.ok, false);
  assert.doesNotMatch(JSON.stringify(data), /secret|user@example\.com/);
});

test('SMTP config: Gmail App Password spaces are removed and TLS is inferred', () => {
  const cfg = getSmtpConfig({
    SMTP_HOST: 'smtp.gmail.com',
    SMTP_PORT: '465',
    SMTP_USERNAME: 'me@gmail.com',
    SMTP_PASSWORD: 'abcd efgh ijkl mnop',
    CONTACT_RECEIVER_EMAIL: 'sohag.devmail@gmail.com',
  });
  assert.equal(cfg.ok, true);
  assert.equal(cfg.transport.secure, true);
  assert.equal(cfg.transport.auth.pass, 'abcdefghijklmnop');
  assert.equal(cfg.from.address, 'me@gmail.com', 'defaults sender to the authenticated account');
  const starttls = getSmtpConfig({ ...cfg, SMTP_HOST: 'smtp.gmail.com', SMTP_PORT: '587', SMTP_SECURE: 'false', SMTP_USERNAME: 'a@b.co', SMTP_PASSWORD: 'x', CONTACT_RECEIVER_EMAIL: 'c@d.co' });
  assert.equal(starttls.transport.secure, false);
  assert.equal(starttls.transport.requireTLS, true);
  assert.deepEqual(getSmtpConfig({}).missing.length, 5);
});

test('email template escapes visitor HTML and prevents header injection', () => {
  const data = normalizeContact({
    ...valid(),
    name: 'Eve\r\nBcc: victim@example.com <script>',
    message: '<img src=x onerror=alert(1)>\nSecond line',
  });
  assert.deepEqual(validateContact(data), {});
  const email = buildEnquiryEmail(data, new Date('2026-01-01T10:00:00Z'));
  assert.doesNotMatch(email.subject, /[\r\n]/);
  assert.match(email.subject, /^New Project Enquiry — Eve/);
  assert.doesNotMatch(email.html, /<script>|<img src=x/);
  assert.match(email.html, /&lt;img src=x onerror=alert\(1\)&gt;<br>Second line/);
  for (const field of ['jane@example.com', 'Example Ltd', 'Business Website Development', '$3,000 – $7,500']) {
    assert.ok(email.html.includes(field) && email.text.includes(field), field);
  }
});
