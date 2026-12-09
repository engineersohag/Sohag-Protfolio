import React from 'react';
import { FaWhatsapp, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineEnvelope, HiOutlineMapPin } from 'react-icons/hi2';
import ContactForm from './ContactForm';
import { CONTACT, PROFILE, SOCIALS } from '../../data/site';
import { whatsappUrl } from '../../lib/whatsapp';

const linkedin = SOCIALS.find((s) => s.id === 'linkedin');

const METHODS = [
  { icon: HiOutlineEnvelope, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: FaWhatsapp, label: 'WhatsApp', value: CONTACT.whatsappDisplay, href: whatsappUrl(), external: true },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: PROFILE.name, href: linkedin.href, external: true },
  { icon: HiOutlineMapPin, label: 'Location', value: `${PROFILE.location}. Available for remote work.` },
];

const NEXT_STEPS = [
  'I read your enquiry carefully and review any links you share.',
  'I reply by email with initial thoughts and any questions.',
  'If it is a good fit, we schedule a call to discuss scope, timeline and budget.',
];

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="section bg-base-200/60">
    <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="eyebrow mb-4">Contact</p>
        <h2 id="contact-title" className="heading-lg text-base-content">
          Let&apos;s discuss your project
        </h2>
        <p className="lead mt-4">
          Tell me about your business and the challenge you want to solve. Whether it is a new website, an AI
          assistant or automating a manual process, I will help you find a practical way forward.
        </p>

        <ul className="mt-8 space-y-3">
          {METHODS.map((m) => {
            const Icon = m.icon;
            const content = (
              <>
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-base-100 text-primary ring-1 ring-base-content/10">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-base-content/55">{m.label}</span>
                  <span className="block break-words text-[15px] font-medium text-base-content">{m.value}</span>
                </span>
              </>
            );
            return (
              <li key={m.label}>
                {m.href ? (
                  <a
                    href={m.href}
                    {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex items-center gap-4 rounded-xl p-2 -m-2 transition hover:bg-base-100"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-2 -m-2">{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 border-t border-base-content/10 pt-8">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">What happens next</h3>
          <ol className="mt-4 space-y-3">
            {NEXT_STEPS.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm leading-relaxed text-base-content/80">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="space-y-4">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/[0.07] p-4 transition hover:border-[#25D366]/60 md:p-5"
        >
          <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#25D366] text-white">
            <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-base-content">Prefer a quick chat?</span>
            <span className="block text-sm text-base-content/70">Message me on WhatsApp at {CONTACT.whatsappDisplay}</span>
          </span>
          <span className="hidden text-sm font-semibold text-[#128C7E] transition-transform group-hover:translate-x-0.5 dark:text-[#25D366] sm:block">
            Open chat →
          </span>
        </a>
        <ContactForm />
      </div>
    </div>
  </section>
);

export default Contact;
