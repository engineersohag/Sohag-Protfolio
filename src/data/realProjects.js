/**
 * Real projects with full case-study pages (in addition to the original
 * real projects in /public/projects.json, which remain unchanged).
 *
 * Content rule: only list as "live" what can be seen on the public website.
 * Portal features that sit behind a login are listed separately as
 * "described by the platform", and roadmap items are clearly marked planned.
 */
export const REAL_PROJECTS = [
  {
    slug: 'hi-tech-it-institute',
    name: 'Hi-Tech IT Institute',
    title: 'মাল্টি-ব্রাঞ্চ এডুকেশন ম্যানেজমেন্ট প্ল্যাটফর্ম',
    category: 'শিক্ষা',
    groups: ['education', 'web'],
    url: 'https://hi-techit.institute/',
    image: '/project/hitech/home.webp',
    gallery: [
      { src: '/project/hitech/home.webp', alt: 'Hi-Tech IT Institute ওয়েবসাইটের হোমপেজ' },
      { src: '/project/hitech/courses.webp', alt: 'ফিল্টারসহ কোর্স ক্যাটালগ' },
      { src: '/project/hitech/apply.webp', alt: 'অনলাইন ভর্তি ফর্ম' },
      { src: '/project/hitech/verify.webp', alt: 'সার্টিফিকেট যাচাইয়ের পাতা' },
    ],
    tagline: 'অনলাইন ভর্তি, সার্টিফিকেট যাচাই এবং শিক্ষার্থী ও স্টাফ পোর্টালসহ একটি লাইভ ইনস্টিটিউট ওয়েবসাইট।',
    overview:
      'Hi-Tech IT Institute লক্ষ্মীপুরের একটি ব্যবহারিক আইটি প্রশিক্ষণ ইনস্টিটিউট। প্ল্যাটফর্মটি পাবলিক ওয়েবসাইট, কোর্স ক্যাটালগ, ভর্তি ও সার্টিফিকেট যাচাইকে শিক্ষার্থী ও প্রশাসনিক স্টাফের আলাদা পোর্টালের সঙ্গে জুড়েছে। দীর্ঘমেয়াদি দিক হলো একটি multi-branch এডুকেশন ম্যানেজমেন্ট সিস্টেম।',
    problem:
      'প্রশিক্ষণ ইনস্টিটিউট প্রায়ই ভর্তি, ব্যাচ পরিকল্পনা, ফি ফলো-আপ ও সার্টিফিকেট অনুরোধ ফোন, কাগজের ফর্ম ও স্প্রেডশিটে চালায়। ভর্তিচ্ছু শিক্ষার্থী কোর্স তুলনা করতে হিমশিম খায়, নিয়োগকর্তার কাছে সার্টিফিকেট আসল কি না দ্রুত দেখার উপায় থাকে না।',
    solution:
      'বাংলা ওয়েবসাইট ও প্ল্যাটফর্ম, যেখানে ভিজিটর কোর্স দেখেন, নির্দিষ্ট কোর্স ও ব্যাচে অনলাইনে আবেদন করেন এবং সার্টিফিকেট যাচাই করেন। ভর্তি হওয়া শিক্ষার্থী ও স্টাফ আলাদা পোর্টালে প্রবেশ করেন।',
    live: [
      'সময়, ক্লাস সংখ্যা, ফি ও ক্যাটাগরিসহ কোর্স ক্যাটালগ, ফিল্টার ও সার্চ',
      'আলাদা কোর্স ডিটেইল পেজ',
      'কোর্স ও ব্যাচ বেছে অনলাইন ভর্তি ফর্ম',
      'সার্টিফিকেট ও রেজাল্ট যাচাই, ২০২৬-এর আগে ও পরে আলাদা খোঁজ',
      'আসনসংখ্যাসহ আসন্ন ব্যাচের সময়সূচি',
      'ইনস্ট্রাক্টর প্রোফাইল, WhatsApp ও কল করার অপশন',
      'শিক্ষার্থী পোর্টাল লগইন (মোবাইল, ইমেইল বা স্টুডেন্ট আইডি) এবং আলাদা অ্যাডমিন / স্টাফ লগইন',
    ],
    platform: [
      'ক্লাস, উপস্থিতি, পেমেন্ট ও সার্টিফিকেট দেখার জন্য বর্ণিত শিক্ষার্থী পোর্টাল',
      'আবেদনের পর ইমেইলে লগইন লিংক ও অস্থায়ী পাসওয়ার্ড; ইনস্টিটিউট ফোনে ভর্তি নিশ্চিত করলে পূর্ণ ড্যাশবোর্ড',
      'শিক্ষার্থী অ্যাকাউন্টের পাসওয়ার্ড রিকভারি',
    ],
    planned: [
      'শাখাভিত্তিক প্রশাসনসহ multi-branch ব্যবস্থাপনা',
      'ম্যানেজমেন্টের জন্য শাখাভিত্তিক রিপোর্টিং',
      'শিক্ষার্থী ও শিক্ষকের জন্য আলাদা অ্যাপ্লিকেশন',
    ],
    // Role and stack confirmed by Sohag's résumé (Web Developer & Instructor, Mar 2024 – May 2025).
    role: 'ওয়েব ডেভেলপার ও ইনস্ট্রাক্টর (মার্চ ২০২৪ – মে ২০২৫)। Laravel দিয়ে ইনস্টিটিউটের ইন্টারনাল সফটওয়্যার, শিক্ষার্থী প্রোফাইল ও পোর্টাল অটোমেশন, এবং ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট পড়ানো।',
    tech: ['PHP', 'Laravel', 'MySQL', 'রোল-ভিত্তিক শিক্ষার্থী ও স্টাফ পোর্টাল', 'বাংলা UI', 'মোবাইল-রেসপন্সিভ ডিজাইন'],
    relatedService: 'Education Management System',
  },
];

export const getRealProjectBySlug = (slug) => REAL_PROJECTS.find((p) => p.slug === slug);
