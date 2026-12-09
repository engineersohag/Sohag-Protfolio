/**
 * Portfolio filter groups. Real projects from /public/projects.json are mapped
 * here by id so the JSON file itself stays untouched.
 */
export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Applications' },
  { id: 'fintech', label: 'FinTech & Trading' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'social', label: 'Social Platforms' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'education', label: 'Education' },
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
