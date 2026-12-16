import React from 'react';
import { HiArrowLongRight } from 'react-icons/hi2';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

// Common problems businesses face. These are general patterns, not client case claims.
const CHALLENGES = [
  {
    problem: 'ওয়েবসাইট পুরনো, ধীর বা বিভ্রান্তিকর লাগলে ভিজিটর চলে যান।',
    solution: 'দ্রুত, মোবাইল-ফার্স্ট সাইট, স্পষ্ট বার্তা এবং পরের ধাপ স্পষ্ট।',
  },
  {
    problem: 'ফর্ম ও ইনবক্স ঠিকমতো না দেখলে জিজ্ঞাসা হারিয়ে যায়।',
    solution: 'নির্ভরযোগ্য লিড ক্যাপচার, তাৎক্ষণিক নোটিফিকেশন ও গোছানো ইনবক্স।',
  },
  {
    problem: 'টিম ঘণ্টার পর ঘণ্টা একই ম্যানুয়াল কাজ ও ডেটা এন্ট্রি করে।',
    solution: 'টুলের মধ্যে ডেটা সরায় এবং পরের ধাপ চালায়, এমন ওয়ার্কফ্লো অটোমেশন।',
  },
  {
    problem: 'সহজ প্রশ্নের উত্তর পেতে গ্রাহককে অনেকক্ষণ অপেক্ষা করতে হয়।',
    solution: 'AI চ্যাটবট ও WhatsApp অটোমেশন, যা তাৎক্ষণিক উত্তর দেয় এবং দরকার হলে মানুষের কাছে পাঠায়।',
  },
  {
    problem: 'বিজনেস টুল একে অপরের সঙ্গে কথা বলে না, তাই তথ্য দ্বিগুণ হয়।',
    solution: 'পেমেন্ট, CRM, ক্যালেন্ডার ও অপারেশন জোড়া API ইন্টিগ্রেশন।',
  },
  {
    problem: 'লিড স্প্রেডশিটে থাকে এবং ফলো-আপ বাদ পড়ে।',
    solution: 'স্কোরিং, অ্যাসাইনমেন্ট ও স্বয়ংক্রিয় রিমাইন্ডারসহ CRM পাইপলাইন।',
  },
];

const Challenges = () => (
  <section id="challenges" aria-labelledby="challenges-title" className="section bg-base-200/60">
    <div className="container-x">
      <SectionHeader
        id="challenges-title"
        eyebrow="চ্যালেঞ্জ ও সমাধান"
        title="যে ডিজিটাল সমস্যাগুলো আমি ব্যবসার জন্য সমাধান করি"
        subtitle="প্রবৃদ্ধির বেশিরভাগ সমস্যা প্রযুক্তি দেখানোর জন্য নয়। হারানো জিজ্ঞাসা, নষ্ট সময় ও দেরিতে উত্তর। সঠিক সমাধান কীভাবে প্রতিটি সমস্যা ধরে, তা এখানে।"
      />
      <div className="grid gap-4 md:grid-cols-2">
        {CHALLENGES.map((c, i) => (
          <Reveal key={c.problem} delay={(i % 2) * 0.05}>
            <article className="card-surface flex h-full flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-error/80">চ্যালেঞ্জ</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-base-content/80">{c.problem}</p>
              </div>
              <HiArrowLongRight className="hidden h-6 w-6 flex-none text-base-content/30 sm:block" aria-hidden="true" />
              <div className="flex-1 rounded-xl bg-primary/[0.06] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">সমাধান</p>
                <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-base-content">{c.solution}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Challenges;
