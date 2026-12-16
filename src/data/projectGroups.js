/**
 * Portfolio filter groups. Real projects from /public/projects.json are mapped
 * here by id so the JSON file itself stays untouched.
 */
export const PROJECT_FILTERS = [
  { id: 'all', label: 'সব প্রজেক্ট' },
  { id: 'web', label: 'ওয়েব অ্যাপ্লিকেশন' },
  { id: 'fintech', label: 'FinTech ও ট্রেডিং' },
  { id: 'ai', label: 'AI ও অটোমেশন' },
  { id: 'social', label: 'সোশ্যাল প্ল্যাটফর্ম' },
  { id: 'ecommerce', label: 'ই-কমার্স' },
  { id: 'education', label: 'শিক্ষা' },
];

export const FILTER_IDS = PROJECT_FILTERS.map((f) => f.id).filter((id) => id !== 'all');

/** Groups for the existing real projects, keyed by their projects.json id. */
export const REAL_PROJECT_GROUPS = {
  1: ['fintech', 'ai', 'web'], // As Above Funding
  2: ['social', 'web'], // AthleteRated
  3: ['web', 'ecommerce'], // Multi Skills Global (multi-vendor marketplace)
  4: ['education', 'ai'], // SG Online Tutor
  5: ['social', 'ecommerce'], // SRNCON
  6: ['education', 'web'], // Write & Raise
  7: ['web'], // Elouisa
  8: ['web'], // TIJARAH admin console
};
