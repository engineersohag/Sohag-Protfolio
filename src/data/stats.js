/**
 * Headline numbers shown in the hero. Every value must be derivable from
 * real portfolio data; tests/portfolio-data.test.mjs verifies them.
 */
export const STATS = [
  { value: 2, suffix: '+', label: 'Years building production web apps' },
  { value: 9, suffix: '', label: 'Real projects & platforms in this portfolio' }, // 8 in projects.json + realProjects.js
  { value: 6, suffix: '', label: 'Industries delivered for' }, // = INDUSTRIES in src/data/stats.js
  { value: 28, suffix: '', label: 'Concept solutions documented' }, // CONCEPT_PROJECTS.length
];

// Industries taken from the real, live projects in the portfolio.
export const INDUSTRIES = ['FinTech', 'EdTech', 'Sports', 'E-commerce', 'Immigration services', 'Media'];
