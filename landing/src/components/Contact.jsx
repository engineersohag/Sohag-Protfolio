import { useRef, useState } from 'react';
import { submitContact } from '../api';
import { BRAND, ROLES } from '../content';
import { firstFieldError } from '../contract';

const EMPTY = { name: '', email: '', company: '', role: '', service: '', message: '' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values) => {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!EMAIL.test(values.email.trim())) errors.email = 'Enter a valid email address.';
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
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {children}
    </p>
  ) : null;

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

  return (
    <section id="contact" className="scroll-mt-20 bg-navy py-20 text-white md:py-28" aria-labelledby="contact-title">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Contact</p>
          <h2 id="contact-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Book a call
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Tell us which workflow is breaking. We reply from {BRAND.email}.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-white/50">Email</dt>
              <dd className="mt-1">
                <a className="font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white" href={`mailto:${BRAND.email}`}>
                  {BRAND.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/50">Website</dt>
              <dd className="mt-1 font-medium">sohagops.com</dd>
            </div>
            <div>
              <dt className="text-white/50">Founder portfolio</dt>
              <dd className="mt-1">
                <a className="font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white" href={BRAND.portfolioPath}>
                  sohagops.com/bd
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {status === 'success' ? (
          <div ref={successRef} tabIndex={-1} role="status" className="rounded-3xl bg-white p-8 text-navy outline-none">
            <p className="text-sm font-semibold text-signal">Message received</p>
            <h3 className="mt-2 text-2xl font-semibold">Thanks. We’ll be in touch.</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{serverMessage || 'Your note is with SohagOps.'}</p>
          </div>
        ) : (
          <form className="relative rounded-3xl bg-white p-6 text-navy sm:p-8" onSubmit={onSubmit} noValidate aria-busy={status === 'submitting'}>
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="fax_number">Fax</label>
              <input id="fax_number" ref={honeypot} name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={setField}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className="field"
                  required
                />
                <FieldError id="name-error">{errors.name}</FieldError>
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={setField}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="field"
                  required
                />
                <FieldError id="email-error">{errors.email}</FieldError>
              </div>
              <div>
                <label htmlFor="company" className="text-sm font-medium">
                  Agency
                </label>
                <input id="company" name="company" autoComplete="organization" value={values.company} onChange={setField} className="field" />
                <FieldError id="company-error">{errors.company}</FieldError>
              </div>
              <div>
                <label htmlFor="role" className="text-sm font-medium">
                  Role
                </label>
                <select id="role" name="role" value={values.role} onChange={setField} className="field">
                  <option value="">Select a role</option>
                  {ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                <FieldError id="role-error">{errors.role}</FieldError>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="service" className="text-sm font-medium">
                What do you need help with?
              </label>
              <select id="service" name="service" value={values.service} onChange={setField} className="field">
                <option value="">Not sure yet</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
              <FieldError id="service-error">{errors.service}</FieldError>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="text-sm font-medium">
                What is breaking in the workflow?
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={setField}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className="field resize-y"
                required
              />
              <FieldError id="message-error">{errors.message}</FieldError>
            </div>

            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
