import React from 'react';
import { FaWhatsapp, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineEnvelope, HiOutlineMapPin } from 'react-icons/hi2';
import ContactForm from './ContactForm';
import { CONTACT, PROFILE, SOCIALS } from '../../data/site';
import { whatsappUrl } from '../../lib/whatsapp';

const linkedin = SOCIALS.find((s) => s.id === 'linkedin');

const METHODS = [
  { icon: HiOutlineEnvelope, label: 'ইমেইল', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: FaWhatsapp, label: 'WhatsApp', value: CONTACT.whatsappDisplay, href: whatsappUrl(), external: true },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: PROFILE.name, href: linkedin.href, external: true },
  { icon: HiOutlineMapPin, label: 'ঠিকানা', value: `${PROFILE.location}। রিমোট কাজের জন্য প্রস্তুত।` },
];

const NEXT_STEPS = [
  'আপনার জিজ্ঞাসা এবং দেওয়া লিংক মনোযোগ দিয়ে পড়ি।',
  'প্রাথমিক ভাবনা ও প্রশ্ন নিয়ে ইমেইলে উত্তর দিই।',
  'মানানসই হলে স্কোপ, সময় ও বাজেট নিয়ে কথা বলার জন্য কল ঠিক করি।',
];

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="section bg-base-200/60">
    <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="eyebrow mb-4">যোগাযোগ</p>
        <h2 id="contact-title" className="heading-lg text-base-content">
          প্রজেক্ট নিয়ে কথা বলি
        </h2>
        <p className="lead mt-4">
          ব্যবসা এবং যে চ্যালেঞ্জ সমাধান করতে চান, তা বলুন। নতুন ওয়েবসাইট, AI অ্যাসিস্ট্যান্ট বা ম্যানুয়াল প্রক্রিয়া অটোমেশন—যেটাই হোক, ব্যবহারিক পথ বের করতে সাহায্য করব।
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
          <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">এরপর কী হয়</h3>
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
            <span className="block font-semibold text-base-content">দ্রুত কথা বলতে চান?</span>
            <span className="block text-sm text-base-content/70">WhatsApp-এ মেসেজ করুন: {CONTACT.whatsappDisplay}</span>
          </span>
          <span className="hidden text-sm font-semibold text-[#128C7E] transition-transform group-hover:translate-x-0.5 dark:text-[#25D366] sm:block">
            চ্যাট খুলুন →
          </span>
        </a>
        <ContactForm />
      </div>
    </div>
  </section>
);

export default Contact;
