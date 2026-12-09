/**
 * Safe SMTP configuration check.
 *
 *   node scripts/smtp-check.mjs              # verify login only, sends NOTHING
 *   node scripts/smtp-check.mjs --send-test  # sends ONE test email to CONTACT_RECEIVER_EMAIL
 *
 * Reads variables from the environment, falling back to a local `.env` file.
 * The password is never printed.
 */
import { existsSync, readFileSync } from 'node:fs';
import nodemailer from 'nodemailer';
import { getSmtpConfig } from '../netlify/functions/contact.mjs';
import { buildEnquiryEmail } from '../netlify/functions/lib/emailTemplate.mjs';

const loadDotEnv = () => {
  const file = new URL('../.env', import.meta.url);
  if (!existsSync(file)) return {};
  return Object.fromEntries(
    readFileSync(file, 'utf8')
      .split(/\r?\n/)
      .filter((line) => line.trim() && !line.trim().startsWith('#') && line.includes('='))
      .map((line) => {
        const i = line.indexOf('=');
        return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^["']|["']$/g, '')];
      }),
  );
};

const env = { ...loadDotEnv(), ...process.env };
const config = getSmtpConfig(env);

if (!config.ok) {
  console.error(`Missing required variables: ${config.missing.join(', ')}`);
  process.exit(1);
}

const masked = config.transport.auth.pass ? `${'•'.repeat(4)} (${config.transport.auth.pass.length} characters)` : '(empty)';
console.log('SMTP configuration');
console.log(`  host:      ${config.transport.host}:${config.transport.port} (${config.transport.secure ? 'SSL/TLS' : 'STARTTLS'})`);
console.log(`  username:  ${config.transport.auth.user}`);
console.log(`  password:  ${masked}`);
console.log(`  from:      "${config.from.name}" <${config.from.address}>`);
console.log(`  receiver:  ${config.to}`);
if (config.transport.auth.pass.length !== 16 && /gmail\.com$/i.test(config.transport.host)) {
  console.warn('  warning:   Gmail App Passwords are 16 characters. Check that you used an App Password.');
}
if (config.from.address.toLowerCase() !== config.transport.auth.user.toLowerCase()) {
  console.warn('  warning:   Gmail only sends as the authenticated account (or a verified alias).');
}

const transporter = nodemailer.createTransport(config.transport);
try {
  await transporter.verify();
  console.log('\n✔ Login succeeded. No email was sent.');
} catch (error) {
  console.error(`\n✖ Login failed (${error.code || 'error'}${error.responseCode ? ` ${error.responseCode}` : ''}).`);
  if (error.responseCode === 535) console.error('  Gmail rejected the credentials: create a new App Password and try again.');
  process.exit(1);
}

if (process.argv.includes('--send-test')) {
  const email = buildEnquiryEmail({
    name: 'Portfolio SMTP test',
    email: config.to,
    company: '',
    projectType: 'Other / Not sure yet',
    budget: '',
    message: 'This is a one-off test email sent by scripts/smtp-check.mjs to confirm contact form delivery.',
  });
  const info = await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: config.to,
    subject: `[Test] ${email.subject}`,
    text: email.text,
    html: email.html,
  });
  console.log(`✔ Test email accepted by the SMTP server (message id ${info.messageId}). Check ${config.to}.`);
}
