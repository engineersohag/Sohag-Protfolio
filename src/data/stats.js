/**
 * Headline numbers shown in the hero. Every value must be derivable from
 * real portfolio data; tests/portfolio-data.test.mjs verifies them.
 */
export const STATS = [
  { value: 2, suffix: '+', label: 'বছর প্রোডাকশন ওয়েব অ্যাপ তৈরি' },
  { value: 9, suffix: '', label: 'এই পোর্টফোলিওর বাস্তব প্রজেক্ট ও প্ল্যাটফর্ম' }, // 8 in projects.json + realProjects.js
  { value: 6, suffix: '', label: 'যেসব ইন্ডাস্ট্রিতে কাজ' }, // = INDUSTRIES in src/data/stats.js
  { value: 28, suffix: '', label: 'ডকুমেন্টেড কনসেপ্ট সমাধান' }, // CONCEPT_PROJECTS.length
];

// Industries taken from the real, live projects in the portfolio.
export const INDUSTRIES = ['FinTech', 'EdTech', 'স্পোর্টস', 'ই-কমার্স', 'ইমিগ্রেশন সেবা', 'মিডিয়া'];
