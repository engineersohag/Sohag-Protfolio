import React from 'react';
import {
  HiOutlineCodeBracketSquare,
  HiOutlineLightBulb,
  HiOutlineBolt,
  HiOutlineShieldCheck,
  HiOutlineChatBubbleOvalLeftEllipsis,
  HiOutlineCalendarDays,
  HiOutlineLifebuoy,
} from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

const STRENGTHS = [
  {
    icon: HiOutlineCodeBracketSquare,
    title: 'ফুল-স্ট্যাক অভিজ্ঞতা',
    text: 'ফ্রন্টএন্ড, ব্যাকএন্ড, ডাটাবেস, ইন্টিগ্রেশন ও ডিপ্লয়মেন্ট—পুরো সমাধান একজনের দায়িত্বে।',
  },
  {
    icon: HiOutlineLightBulb,
    title: 'ব্যবসা-কেন্দ্রিক সমস্যা সমাধান',
    text: 'আগে যে ফল দরকার, তারপর সেটি পাওয়ার সবচেয়ে সহজ প্রযুক্তি।',
  },
  {
    icon: HiOutlineBolt,
    title: 'আধুনিক ওয়েব প্রযুক্তি',
    text: 'Laravel, React, AI API ও অটোমেশন প্ল্যাটফর্ম—হাইপ নয়, নির্ভরযোগ্যতার জন্য।',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'পরিষ্কার, রক্ষণাবেক্ষণযোগ্য কোড',
    text: 'পড়ার মতো, ডকুমেন্টেড এবং বাড়ানো সহজ—আমি বা ভবিষ্যৎ টিম, যে-ই হোক।',
  },
  {
    icon: HiOutlineChatBubbleOvalLeftEllipsis,
    title: 'সরাসরি যোগাযোগ',
    text: 'মাঝে অ্যাকাউন্ট ম্যানেজার নেই। নিয়মিত, সহজ ভাষায় আপডেট।',
  },
  {
    icon: HiOutlineCalendarDays,
    title: 'নির্ভরযোগ্য ডেলিভারি',
    text: 'ঠিক করা মাইলস্টোন, স্বচ্ছ অগ্রগতি, এবং অগ্রাধিকার বদলালে সৎ কথা।',
  },
  {
    icon: HiOutlineLifebuoy,
    title: 'দীর্ঘমেয়াদি টেকনিক্যাল সাপোর্ট',
    text: 'লঞ্চের পর মেইনটেন্যান্স, উন্নতি ও নতুন ফিচার, ব্যবসা বদলালেও।',
  },
];

const WhyMe = () => (
  <section id="why" aria-labelledby="why-title" className="section">
    <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeader
          id="why-title"
          align="left"
          className="!mb-0"
          eyebrow="কেন আমার সঙ্গে"
          title="যিনি ব্যবসার ফলাফল নিয়ে ভাবেন, এমন টেকনিক্যাল পার্টনার"
          subtitle="কোড এবং তার পেছনের বাণিজ্যিক কারণ—দুটোই বোঝেন এমন কারো কাছ থেকে প্রজেক্টের পুরো দায়িত্ব।"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {STRENGTHS.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.05} className={i === STRENGTHS.length - 1 ? 'sm:col-span-2' : ''}>
              <div className="card-surface flex h-full gap-4 p-5 md:p-6">
                <Icon className="h-6 w-6 flex-none text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-base-content">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-base-content/70">{s.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyMe;
