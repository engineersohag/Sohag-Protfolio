import React from 'react';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/site';
import { publicUrl } from '../../lib/publicUrl';
import { EXPERIENCE, EDUCATION } from '../../data/experience';

// Facts below are taken from the existing portfolio content and résumé.
const FACTS = [
  { label: 'থাকেন', value: 'ঢাকা, বাংলাদেশ; ক্লায়েন্টের সঙ্গে রিমোট' },
  { label: 'অভিজ্ঞতা', value: '২+ বছর প্রোডাকশন ওয়েব অ্যাপ্লিকেশন' },
  { label: 'মূল স্ট্যাক', value: 'PHP, Laravel, CodeIgniter, React.js, JavaScript, TypeScript, MySQL, PostgreSQL' },
  { label: 'AI ও অটোমেশন', value: 'OpenAI API, OCR, n8n, Make.com, GoHighLevel, webhook' },
  { label: 'ডিপ্লয়মেন্ট', value: 'Docker, AWS, cPanel, Git ও GitHub, CI/CD' },
  { label: 'শিক্ষা', value: `${EDUCATION.title}, ${EDUCATION.school} (${EDUCATION.period})` },
  { label: 'সনদ', value: 'NSDA লেভেল-৩, ওয়েব ডিজাইন ও ডেভেলপমেন্ট (বাংলাদেশ সরকার)' },
];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="section">
    <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <SectionHeader
          id="about-title"
          align="left"
          eyebrow="আমার সম্পর্কে"
          title="যিনি ব্যবসার ফল দিয়ে ভাবেন, এমন ইঞ্জিনিয়ার"
          className="!mb-8"
        />
        <div className="space-y-5 text-base leading-relaxed text-base-content/80 sm:text-[17px]">
          <p>
            আমি সোহাগ হোসেন, ফুল-স্ট্যাক সফটওয়্যার ইঞ্জিনিয়ার। দুই বছরের বেশি সময় ধরে স্কেলেবল ওয়েব অ্যাপ্লিকেশন ও ডিজিটাল প্রোডাক্ট তৈরি করছি। মূল দক্ষতা PHP ও Laravel, সাথে React.js, নিরাপদ REST API ও রিলেশনাল ডাটাবেস।
          </p>
          <p>
            একটি প্রোডাক্টের পুরো জীবনচক্র দেখি—রিকোয়ারমেন্ট ও UI থেকে ব্যাকএন্ড, ডাটাবেস, AI ইন্টিগ্রেশন, টেস্টিং, ডিপ্লয়মেন্ট ও মেইনটেন্যান্স। আইডিয়া থেকে শুরু হোক বা বিদ্যমান কোডবেস থেকে, লাইভ করা এবং সুস্থ রাখা আমার দায়িত্ব।
          </p>
          <p>
            মূল ডেভেলপমেন্টের বাইরে n8n, Make.com ও GoHighLevel দিয়ে বিজনেস প্রসেস অটোমেশন করি, OpenAI API ও OCR সহ, যাতে বারবার করা কাজ কমে। AI কোডিং টুল ব্যবহার করি, কিন্তু মান রাখি ইঞ্জিনিয়ারিং বেসিক, পরিষ্কার কোড ও SOLID নীতিতে।
          </p>
          <p>
            ট্রেডিং ও FinTech, শিক্ষা, স্পোর্টস নেটওয়ার্ক, ইমিগ্রেশন, মিডিয়া ও ই-কমার্সের প্রোডাকশন প্ল্যাটফর্মে কাজ করেছি—একা এবং ইঞ্জিনিয়ারিং টিমের অংশ হিসেবে। প্রযুক্তি দিয়ে সমাধান হয় এমন ব্যবসায়িক চ্যালেঞ্জ থাকলে জানাতে পারেন।
          </p>
        </div>
        <a
          href={publicUrl(PROFILE.resume)}
          download="Resume_of_Sohag_Hosen.pdf"
          className="btn-ghost-brand mt-8"
        >
          <HiOutlineArrowDownTray className="h-4 w-4" /> রেজ্যুমে ডাউনলোড
        </a>
      </div>

      <aside aria-label="At a glance" className="card-surface h-fit p-6 md:p-7 lg:sticky lg:top-28">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">এক নজরে</h3>
        <dl className="mt-5 divide-y divide-base-content/10">
          {FACTS.map((f) => (
            <div key={f.label} className="grid gap-1 py-3.5 first:pt-0 last:pb-0">
              <dt className="text-xs font-semibold text-primary">{f.label}</dt>
              <dd className="text-sm leading-relaxed text-base-content/85">{f.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>

    <div className="container-x mt-16">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/55">অভিজ্ঞতা</h3>
      <ol className="mt-6 grid gap-4 md:grid-cols-2">
        {EXPERIENCE.map((job) => (
          <li key={job.company} className="card-surface relative p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="font-bold text-base-content">{job.role}</p>
              <p className="text-xs font-semibold text-base-content/55">{job.period}</p>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-primary">
              {job.company} <span className="font-medium text-base-content/50">· {job.mode}</span>
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-base-content/75">{job.summary}</p>
            {job.link && (
              <Link to={job.link} className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                কেস স্টাডি পড়ুন
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default About;
