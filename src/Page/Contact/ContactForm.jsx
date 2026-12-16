import React, { useEffect, useRef, useState } from 'react';
import { HiCheckCircle, HiExclamationTriangle, HiArrowRight } from 'react-icons/hi2';
import {
  BUDGET_RANGES,
  LIMITS,
  PROJECT_TYPES,
  normalizeContact,
  validateContact,
} from '../../../shared/contactValidation';
import { CONTACT } from '../../data/site';
import { whatsappUrl } from '../../lib/whatsapp';
import { PREFILL_EVENT, consumeContactPrefill } from '../../lib/contactPrefill';
import { postBdContact } from '../../lib/siteApi';

const TYPE_LABELS = {
  'Business Website Development': 'বিজনেস ওয়েবসাইট ডেভেলপমেন্ট',
  'Website Redesign & Optimization': 'ওয়েবসাইট রিডিজাইন ও অপটিমাইজেশন',
  'Custom Web Application': 'কাস্টম ওয়েব অ্যাপ্লিকেশন',
  'AI-Powered Web Application': 'AI-চালিত ওয়েব অ্যাপ্লিকেশন',
  'AI Chatbot & Support Automation': 'AI চ্যাটবট ও সাপোর্ট অটোমেশন',
  'WhatsApp Business Automation': 'WhatsApp বিজনেস অটোমেশন',
  'Business Workflow Automation': 'বিজনেস ওয়ার্কফ্লো অটোমেশন',
  'CRM & Lead Management System': 'CRM ও লিড ম্যানেজমেন্ট',
  'E-commerce Development': 'ই-কমার্স ডেভেলপমেন্ট',
  'FinTech / Trading Platform': 'FinTech / ট্রেডিং প্ল্যাটফর্ম',
  'Social / Community Platform': 'সোশ্যাল / কমিউনিটি প্ল্যাটফর্ম',
  'Education Management System': 'এডুকেশন ম্যানেজমেন্ট সিস্টেম',
  'API & Payment Integration': 'API ও পেমেন্ট ইন্টিগ্রেশন',
  'Website Maintenance & Support': 'ওয়েবসাইট মেইনটেন্যান্স ও সাপোর্ট',
  'Other / Not sure yet': 'অন্যান্য / এখনো নিশ্চিত নই',
};

const BUDGET_LABELS = {
  'Under $1,000': '$1,000-এর নিচে',
  '$1,000 – $3,000': '$1,000 – $3,000',
  '$3,000 – $7,500': '$3,000 – $7,500',
  '$7,500 – $15,000': '$7,500 – $15,000',
  '$15,000+': '$15,000+',
  'Not sure yet': 'এখনো নিশ্চিত নই',
};

const EMPTY = { name: '', email: '', company: '', projectType: '', budget: '', message: '' };
const SUCCESS_MESSAGE =
  'ধন্যবাদ। আপনার বার্তা পেয়েছি। জিজ্ঞাসা দেখে যত দ্রুত সম্ভব উত্তর দেব।';

const inputBase =
  'w-full rounded-xl border bg-base-100 px-4 py-3 text-[15px] text-base-content placeholder:text-base-content/40 transition focus:outline-none focus:ring-4';
const inputState = (hasError) =>
  hasError
    ? 'border-error focus:border-error focus:ring-error/15'
    : 'border-base-content/15 hover:border-base-content/30 focus:border-primary focus:ring-primary/15';

const Field = ({ id, label, optional, error, hint, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-base-content">
      <span>
        {label}
        {!optional && <span className="text-error" aria-hidden="true"> *</span>}
      </span>
      {optional && <span className="text-xs font-normal text-base-content/50">ঐচ্ছিক</span>}
    </label>
    {children}
    {error ? (
      <p id={`${id}-error`} className="mt-1.5 text-sm text-error" role="alert">
        {error}
      </p>
    ) : (
      hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-base-content/55">
          {hint}
        </p>
      )
    )}
  </div>
);

const ContactForm = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState('');
  const [mock, setMock] = useState(false);
  const startedAt = useRef(Date.now());
  const honeypot = useRef(null);
  const inFlight = useRef(false);
  const formRef = useRef(null);
  const statusRef = useRef(null);

  // Pre-select a project type when arriving from a "Discuss this…" link.
  useEffect(() => {
    const apply = (type) => {
      if (type && PROJECT_TYPES.includes(type)) {
        setValues((v) => ({ ...v, projectType: type }));
        setStatus((s) => (s === 'success' ? 'idle' : s));
      }
    };
    apply(consumeContactPrefill());
    const onPrefill = (e) => {
      consumeContactPrefill();
      apply(e.detail?.projectType);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  useEffect(() => {
    if (status === 'success' || status === 'error') statusRef.current?.focus();
  }, [status]);

  const runValidation = (next) => validateContact(normalizeContact(next));

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      const all = runValidation(next);
      setErrors((prev) => ({ ...prev, [name]: all[name] }));
    }
  };

  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    const all = runValidation(values);
    setErrors((prev) => ({ ...prev, [name]: all[name] }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return; // prevent double submission

    const allErrors = runValidation(values);
    setTouched({ name: true, email: true, company: true, projectType: true, budget: true, message: true });
    setErrors(allErrors);
    if (Object.keys(allErrors).length) {
      const first = Object.keys(EMPTY).find((k) => allErrors[k]);
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    inFlight.current = true;
    setStatus('submitting');
    setServerMessage('');

    const payload = {
      ...normalizeContact(values),
      website: honeypot.current?.value || '',
      startedAt: startedAt.current,
      site: 'bd',
    };

    const openMail = () => {
      const subject = encodeURIComponent(`পোর্টফোলিও থেকে বার্তা: ${payload.name || 'সোহাগ'}`);
      const body = encodeURIComponent(
        [`নাম: ${payload.name}`, `ইমেইল: ${payload.email}`, `প্রতিষ্ঠান: ${payload.company || '—'}`, `প্রজেক্ট: ${payload.projectType || '—'}`, `বাজেট: ${payload.budget || '—'}`, '', payload.message].join('\n'),
      );
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    };

    try {
      let res;
      let data = {};
      const remote = await postBdContact(payload);
      if (remote) {
        res = remote.response;
        data = remote.body || {};
      } else {
        res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        try {
          data = await res.json();
        } catch {
          data = {};
        }
      }

      if (res.ok && data.ok) {
        setMock(Boolean(data.mock));
        setStatus('success');
        setValues(EMPTY);
        setTouched({});
        setErrors({});
        startedAt.current = Date.now();
        return;
      }

      if (data.fieldErrors || data.errors) setErrors(data.fieldErrors || data.errors);
      if (!remote || res.status === 404 || res.status >= 500) openMail();
      setServerMessage(
        data.error ||
          data.message ||
          (res.status === 404
            ? 'যোগাযোগ সেবা এখন নেই। ইমেইল অ্যাপ খুললে সেখান থেকে পাঠান।'
            : 'বার্তা পাঠানো যায়নি। ইমেইল বা WhatsApp ব্যবহার করুন।'),
      );
      setStatus('error');
    } catch {
      openMail();
      setServerMessage('বার্তা পাঠানো যায়নি। ইমেইল অ্যাপ খোলা হয়েছে, না খুললে নিচের ঠিকানা ব্যবহার করুন।');
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="card-surface flex flex-col items-start gap-4 p-8 outline-none md:p-10"
      >
        <HiCheckCircle className="h-12 w-12 text-primary" aria-hidden="true" />
        <h3 className="text-2xl font-bold text-base-content">বার্তা পৌঁছেছে</h3>
        <p className="leading-relaxed text-base-content/75">{SUCCESS_MESSAGE}</p>
        {mock && (
          <p className="rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-sm text-base-content/80">
            টেস্ট মোড চালু: ইমেইল তৈরি ও যাচাই হয়েছে, কিন্তু পাঠানো হয়নি।
          </p>
        )}
        <button type="button" className="btn-ghost-brand mt-2" onClick={() => setStatus('idle')}>
          আরেকটি বার্তা পাঠান
        </button>
      </div>
    );
  }

  const submitting = status === 'submitting';
  const describedBy = (id, hasHint) => (errors[id] ? `${id}-error` : hasHint ? `${id}-hint` : undefined);

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="card-surface space-y-5 p-6 md:p-8"
      aria-describedby="form-required-note"
    >
      <p id="form-required-note" className="text-sm text-base-content/60">
        <span className="text-error">*</span> চিহ্নিত ঘর অবশ্যই পূরণ করতে হবে।
      </p>

      {status === 'error' && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="flex gap-3 rounded-xl border border-error/30 bg-error/10 p-4 text-sm text-base-content outline-none"
        >
          <HiExclamationTriangle className="mt-0.5 h-5 w-5 flex-none text-error" aria-hidden="true" />
          <div>
            <p className="font-medium">{serverMessage}</p>
            <p className="mt-1 text-base-content/70">
              সরাসরি ইমেইল করতে পারেন{' '}
              <a className="font-semibold underline" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>{' '}
              অথবা মেসেজ করুন{' '}
              <a className="font-semibold underline" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="আপনার নাম" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.nameMax}
            value={values.name}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            aria-required="true"
            className={`${inputBase} ${inputState(errors.name)}`}
            placeholder="আপনার নাম"
          />
        </Field>
        <Field id="email" label="ইমেইল" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={LIMITS.emailMax}
            value={values.email}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            aria-required="true"
            className={`${inputBase} ${inputState(errors.email)}`}
            placeholder="jane@company.com"
          />
        </Field>
      </div>

      <Field id="company" label="প্রতিষ্ঠানের নাম" optional error={errors.company}>
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={LIMITS.companyMax}
          value={values.company}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(errors.company)}
          aria-describedby={describedBy('company')}
          className={`${inputBase} ${inputState(errors.company)}`}
          placeholder="প্রতিষ্ঠানের নাম"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="projectType" label="প্রজেক্টের ধরন" error={errors.projectType}>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={describedBy('projectType')}
            aria-required="true"
            className={`${inputBase} ${inputState(errors.projectType)} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2364748b'%3E%3Cpath d='M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">প্রজেক্টের ধরন বেছে নিন</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {TYPE_LABELS[t] || t}
              </option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="আনুমানিক বাজেট" optional error={errors.budget}>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={describedBy('budget')}
            className={`${inputBase} ${inputState(errors.budget)} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2364748b'%3E%3Cpath d='M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">বলতে না চাইলে খালি রাখুন</option>
            {BUDGET_RANGES.map((b) => (
              <option key={b} value={b}>
                {BUDGET_LABELS[b] || b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        id="message"
        label="প্রজেক্টের বিবরণ"
        error={errors.message}
        hint={`কী অর্জন করতে চান? লক্ষ্য, সময় ও বর্তমান টুল লিখুন। ${values.message.length}/${LIMITS.messageMax}`}
      >
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={LIMITS.messageMax}
          value={values.message}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message', true)}
          aria-required="true"
          className={`${inputBase} ${inputState(errors.message)} resize-y`}
          placeholder="ব্যবসা, যে চ্যালেঞ্জ আছে এবং সফল ফল কেমন হবে—তা লিখুন।"
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input ref={honeypot} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-base-content/55 sm:max-w-xs">
          আপনার তথ্য শুধু এই জিজ্ঞাসার উত্তর দিতে ব্যবহৃত হয়, অন্য কারো সঙ্গে শেয়ার হয় না।
        </p>
        <button type="submit" className="btn-brand !px-7 !py-3.5" disabled={submitting} aria-busy={submitting}>
          {submitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden="true" />
              পাঠানো হচ্ছে…
            </>
          ) : (
            <>
              জিজ্ঞাসা পাঠান <HiArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
