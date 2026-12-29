import { useRef, useState } from 'react';
import { submitContact } from '../api';
import { track } from '../analytics';
import { BRAND, ROLES } from '../content';
import { firstFieldError } from '../contract';

const EMPTY = { name: '', email: '', company: '', role: '', service: '', message: '' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!values.email.trim()) errors.email = 'Email is required so we can reply.';
  else if (!EMAIL.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (values.message.trim().length < 20) errors.message = 'Add a short note, at least a sentence.';
  return errors;
};

const mailtoHref = (values) => {
  const subject = encodeURIComponent(`SohagOps enquiry from ${values.name.trim() || 'website'}`);
  const body = encodeURIComponent(
    [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Company: ${values.company.trim() || '—'}`,
      `Role: ${values.role || '—'}`,
      `Service: ${values.service || '—'}`,
      '',
      values.message.trim(),
    ].join('\n'),
  );
  return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
};

const FieldError = ({ id, children }) =>
  children ? (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600">
      <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 8v5M12 16v.01" />
      </svg>
      {children}
    </p>
  ) : null;

const WHATSAPP = `https://wa.me/8801750965595?text=${encodeURIComponent("Hi SohagOps, I just sent a message through your website.")}`;
const WA_ICON =
  'M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z';

const ICONS = {
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  building: 'M4 21V5l8-2v18M12 21h8V9l-8-2M8 8v.01M8 12v.01M8 16v.01M16 12v.01M16 16v.01',
  briefcase: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
  chat: 'M5 5h14a1 1 0 011 1v10a1 1 0 01-1 1H9l-4 3v-3H5a1 1 0 01-1-1V6a1 1 0 011-1zM8 10h8M8 13h5',
  send: 'M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 118 0v3',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  pin: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
};

const CONTACT_CARDS = [
  { label: 'WhatsApp', value: '+880 1750-965595', href: WHATSAPP, external: true, icon: WA_ICON, viewBox: '0 0 32 32', fill: true, iconClass: 'bg-[#25d366]' },
  { label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}`, icon: ICONS.mail, iconClass: 'bg-action' },
  { label: 'Founder portfolio', value: 'sohagops.com/founder', href: BRAND.portfolioUrl, icon: ICONS.globe, iconClass: 'bg-white/15' },
];

const Icon = ({ d, className = 'h-5 w-5', viewBox = '0 0 24 24', fill = false, strokeWidth = 1.9 }) => (
  <svg
    viewBox={viewBox}
    className={className}
    fill={fill ? 'currentColor' : 'none'}
    stroke={fill ? 'none' : 'currentColor'}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const Field = ({ label, htmlFor, required, icon, error, select, textarea, children }) => (
  <div>
    <label htmlFor={htmlFor} className="text-sm font-semibold text-navy">
      {label} {required && <span className="text-action">*</span>}
    </label>
    <div className={`field-wrap ${error ? 'field-wrap-error' : ''} ${textarea ? 'field-wrap-area' : ''}`}>
      <span className="field-icon">
        <Icon d={icon} className="h-[18px] w-[18px]" />
      </span>
      {children}
      {select && (
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
          <Icon d="M6 9l6 6 6-6" className="h-4 w-4" />
        </span>
      )}
    </div>
    <FieldError id={`${htmlFor}-error`}>{error}</FieldError>
  </div>
);

const Contact = ({ services }) => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [mailHref, setMailHref] = useState('');
  const honeypot = useRef(null);
  const successRef = useRef(null);

  const setField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0];
      event.currentTarget.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    if (honeypot.current?.value) {
      setStatus('success');
      queueMicrotask(() => successRef.current?.focus());
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      role: values.role,
      service: values.service,
      message: values.message.trim(),
      fax_number: '',
      site: 'main',
    };

    setStatus('submitting');
    setServerMessage('');
    const result = await submitContact(payload);

    if (result.ok) {
      setValues(EMPTY);
      setErrors({});
      setServerMessage(result.message);
      setStatus('success');
      track('generate_lead', { form: 'contact' });
      queueMicrotask(() => successRef.current?.focus());
      return;
    }

    if (result.errors) {
      const mapped = {};
      for (const field of Object.keys(EMPTY)) {
        const message = firstFieldError(result.errors, field);
        if (message) mapped[field] = message;
      }
      setErrors(mapped);
      setServerMessage(result.message || 'Please check the form and try again.');
      setStatus('idle');
      return;
    }

    if (result.fallback) {
      const href = mailtoHref(values);
      setMailHref(href);
      setStatus('mailto');
      window.location.href = href;
      return;
    }

    setServerMessage(result.message || 'Your message could not be sent. Email hello@sohagops.com and it will still get through.');
    setStatus('idle');
  };

  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: setField,
    'aria-invalid': Boolean(errors[name]) || undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section id="contact" className="scroll-mt-20 bg-navy py-20 text-white md:py-28" aria-labelledby="contact-title">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="kicker-slash kicker-slash-dark">Contact</p>
          <h2 id="contact-title" className="mt-4 text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl">
            Book a <span className="text-[#60a5fa]">call</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
            Tell us which workflow is breaking. Every message reaches Sohag directly, and you get a reply from {BRAND.email}.
          </p>

          <ul className="mt-8 grid gap-3">
            {CONTACT_CARDS.map((card) => (
              <li key={card.label}>
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noopener noreferrer' : undefined}
                  className="contact-card group"
                >
                  <span className={`contact-card-icon ${card.iconClass}`}>
                    <Icon d={card.icon} viewBox={card.viewBox} fill={card.fill} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-white/50">{card.label}</span>
                    <span className="block truncate font-bold text-white">{card.value}</span>
                  </span>
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-white/10 text-white transition group-hover:rotate-45 group-hover:bg-action">
                    <Icon d="M7 17L17 7M9 7h8v8" className="h-3.5 w-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <address className="mt-3 flex items-start gap-[0.9rem] rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-[0.85rem] not-italic">
            <span className="contact-card-icon bg-white/15">
              <Icon d={ICONS.pin} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold uppercase tracking-wider text-white/50">Office</span>
              <span className="block font-bold text-white">{BRAND.name}</span>
              <span className="block text-sm leading-relaxed text-white/65">{BRAND.address.oneLine}</span>
            </span>
          </address>

          <ul className="mt-8 space-y-2.5 text-sm text-white/65">
            {['A short discovery call, no obligation', 'Scope and price agreed in writing first', 'You keep ownership of everything built'].map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-action text-white">
                  <Icon d="M5 12l5 5L20 7" className="h-3 w-3" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {status === 'success' ? (
          <div ref={successRef} tabIndex={-1} role="status" className="rounded-[28px] bg-white p-8 text-navy outline-none sm:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#22c55e] text-white">
              <Icon d="M5 12l5 5L20 7" className="h-7 w-7" strokeWidth={2.6} />
            </span>
            <p className="mt-6 text-sm font-semibold text-action">Message received</p>
            <h3 className="mt-2 text-2xl font-extrabold">Thanks. We’ll be in touch.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{serverMessage || 'Your note is with SohagOps.'}</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#15803d] px-5 py-3 text-sm font-bold text-white">
              <Icon d={WA_ICON} viewBox="0 0 32 32" fill className="h-4 w-4" /> Need it faster? Chat on WhatsApp
            </a>
          </div>
        ) : (
          <form className="contact-form relative rounded-[28px] bg-white p-6 text-navy sm:p-9" onSubmit={onSubmit} noValidate aria-busy={status === 'submitting'}>
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="fax_number">Fax</label>
              <input id="fax_number" ref={honeypot} name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-lg font-extrabold">Start a conversation</p>
                <p className="mt-0.5 text-sm text-muted">
                  Fields marked <span className="text-action">*</span> are required.
                </p>
              </div>
              <span className="hidden h-12 w-12 place-items-center rounded-2xl bg-action/10 text-action sm:grid">
                <Icon d={ICONS.send} className="h-6 w-6" />
              </span>
            </div>

            {status === 'mailto' && (
              <p role="status" className="mb-5 rounded-xl bg-paper px-4 py-3 text-sm leading-relaxed text-navy">
                The contact service is not available yet, so your email app should open with this message ready to send.
                If it does not,{' '}
                <a className="font-medium text-action underline" href={mailHref}>
                  email {BRAND.email}
                </a>
                .
              </p>
            )}
            {serverMessage && status !== 'mailto' && (
              <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                {serverMessage}
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" htmlFor="name" required icon={ICONS.user} error={errors.name}>
                <input {...field('name')} autoComplete="name" placeholder="e.g. Jane Smith" className="field-input" required />
              </Field>
              <Field label="Work email" htmlFor="email" required icon={ICONS.mail} error={errors.email}>
                <input {...field('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@youragency.com" className="field-input" required />
              </Field>
              <Field label="Agency" htmlFor="company" icon={ICONS.building} error={errors.company}>
                <input {...field('company')} autoComplete="organization" placeholder="Your agency name" className="field-input" />
              </Field>
              <Field label="Your role" htmlFor="role" icon={ICONS.briefcase} error={errors.role} select>
                <select {...field('role')} className={`field-input field-select ${values.role ? '' : 'field-empty'}`}>
                  <option value="">Select your role</option>
                  {ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <Field label="What do you need help with?" htmlFor="service" icon={ICONS.layers} error={errors.service} select>
                <select {...field('service')} className={`field-input field-select ${values.service ? '' : 'field-empty'}`}>
                  <option value="">Not sure yet, help me decide</option>
                  {services.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <Field label="What is breaking in the workflow?" htmlFor="message" required icon={ICONS.chat} error={errors.message} textarea>
                <textarea
                  {...field('message')}
                  rows={5}
                  placeholder="e.g. Leads from HubSpot never reach ClickUp, so the team retypes every new client by hand…"
                  className="field-input resize-y"
                  required
                />
              </Field>
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-muted">
                <Icon d={ICONS.lock} className="h-4 w-4 flex-none text-action" />
                <span>
                  Your details stay private. See our{' '}
                  <a href="/privacy" className="font-semibold text-action underline-offset-2 hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </p>
              <button type="submit" className="contact-submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Icon d={ICONS.send} className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
