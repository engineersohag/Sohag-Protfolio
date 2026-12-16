import React from 'react';
import SectionHeader from '../../Components/SectionHeader/SectionHeader';
import Reveal from '../../Components/Reveal/Reveal';

const STEPS = [
  {
    title: 'ব্যবসা বোঝা',
    text: 'লক্ষ্য, গ্রাহক, বর্তমান টুল এবং আপনার কাছে সফলতা কী, তা নিয়ে কথা হয়।',
  },
  {
    title: 'সমস্যা চিহ্নিত করা',
    text: 'কোথায় সময়, জিজ্ঞাসা বা আয় হারাচ্ছে তা দেখি এবং লক্ষণ থেকে আসল কারণ আলাদা করি।',
  },
  {
    title: 'সঠিক সমাধানের পরিকল্পনা',
    text: 'স্পষ্ট স্কোপ, সময়রেখা ও সুপারিশ—যে সহজ পথ কাজ করে, সেটি।',
  },
  {
    title: 'ডিজাইন ও ডেভেলপমেন্ট',
    text: 'ছোট, দেখা যায় এমন মাইলস্টোনে কাজ, যাতে অগ্রগতি দেখা যায় এবং আগে মতামত দেওয়া যায়।',
  },
  {
    title: 'টেস্ট ও অপটিমাইজ',
    text: 'ডিভাইস ও আসল পরিস্থিতিতে পরীক্ষা, তারপর গতি, নিরাপত্তা ও ব্যবহারযোগ্যতা ঠিক করা।',
  },
  {
    title: 'লঞ্চ ও সাপোর্ট',
    text: 'যত্নসহ লঞ্চ, যা দরকার তার হ্যান্ডওভার, এবং ব্যবসা বাড়লে চলমান সাপোর্ট।',
  },
];

const Process = () => (
  <section id="process" aria-labelledby="process-title" className="section bg-base-200/60">
    <div className="container-x">
      <SectionHeader
        id="process-title"
        eyebrow="কাজের ধরন"
        title="আইডিয়া থেকে লঞ্চ পর্যন্ত স্পষ্ট, যৌথ প্রক্রিয়া"
        subtitle="কঠিন পরিভাষা নয়, চমক নয়। কী তৈরি হচ্ছে, কেন, এবং এরপর কী—সব সময় জানা থাকে।"
      />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((step, i) => (
          <Reveal as="li" key={step.title} delay={(i % 3) * 0.06} className="card-surface relative p-6 md:p-7">
            <span className="text-sm font-bold text-primary" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-lg font-bold text-base-content">
              <span className="sr-only">ধাপ {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
