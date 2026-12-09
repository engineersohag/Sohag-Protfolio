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
    title: 'Multi-Branch Education Management Platform',
    category: 'Education',
    groups: ['education', 'web'],
    url: 'https://hi-techit.institute/',
    image: '/project/hitech/home.webp',
    gallery: [
      { src: '/project/hitech/home.webp', alt: 'Hi-Tech IT Institute website homepage' },
      { src: '/project/hitech/courses.webp', alt: 'Hi-Tech IT Institute course catalogue with filters' },
      { src: '/project/hitech/apply.webp', alt: 'Hi-Tech IT Institute online admission form' },
      { src: '/project/hitech/verify.webp', alt: 'Hi-Tech IT Institute certificate verification page' },
    ],
    tagline: 'A live institute website with online admission, certificate verification and student and staff portals.',
    overview:
      'Hi-Tech IT Institute is a practical IT training institute in Lakshmipur, Bangladesh. Its platform brings the public website, course catalogue, admissions and certificate verification together with separate portals for students and administrative staff. The longer-term direction is a multi-branch education management system.',
    problem:
      'Training institutes often run admissions, batch planning, fee follow-up and certificate requests through phone calls, paper forms and spreadsheets. Prospective students struggle to compare courses, and employers have no quick way to confirm that a certificate is genuine.',
    solution:
      'A Bengali-language website and platform where visitors can explore courses, apply online for a specific course and batch, and verify certificates, while enrolled students and staff sign in to dedicated portals.',
    live: [
      'Course catalogue with duration, class count, fees and categories, plus filter and search controls',
      'Individual course detail pages',
      'Online admission form with course and batch selection',
      'Certificate and result verification, with separate lookups for results before and after 2026',
      'Upcoming batch schedule with seat availability',
      'Instructor profiles, plus WhatsApp and click-to-call contact options',
      'Student portal login (mobile number, email or student ID) and a separate admin / staff login',
    ],
    platform: [
      'Student portal described for viewing classes, attendance, payments and certificates',
      'Application flow that emails a login link and temporary password, with the full dashboard activated after the institute confirms admission by phone',
      'Password recovery for student accounts',
    ],
    planned: [
      'Multi-branch management with branch-wise administration',
      'Branch-level reporting for management',
      'Dedicated student and teacher applications',
    ],
    // Role and stack confirmed by Sohag's résumé (Web Developer & Instructor, Mar 2024 – May 2025).
    role: 'Web Developer & Instructor (March 2024 – May 2025). Developed the institute’s internal software with Laravel, automating student profiles and portal management, alongside teaching full-stack web development.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Role-based student and staff portals', 'Bengali-language UI', 'Mobile-responsive design'],
    relatedService: 'Education Management System',
  },
];

export const getRealProjectBySlug = (slug) => REAL_PROJECTS.find((p) => p.slug === slug);
