import React from 'react';

/**
 * Brand mark: an "S" drawn as a circuit trace that ends in an upward arrow
 * (technology + growth). Source of truth for /public/brand/*.svg.
 */
export const BrandMark = ({ className = 'h-9 w-9', title }) => (
  <svg
    viewBox="0 0 64 64"
    className={`${className} rounded-[24%] ring-1 ring-transparent dark:ring-white/15`}
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : 'true'}
    aria-label={title}
  >
    <rect width="64" height="64" rx="15" fill="#0b1220" />
    <g
      transform="translate(3 2)"
      fill="none"
      stroke="#16db65"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 44H35a7 7 0 0 0 0-14h-6a7 7 0 0 1 0-14h13" />
      <path d="M38 11.5 43.5 16 38 20.5" />
    </g>
    <circle cx="21" cy="46" r="4.6" fill="#16db65" />
    <circle cx="21" cy="46" r="1.7" fill="#0b1220" />
  </svg>
);

/** Horizontal logo: mark + wordmark. Text inherits theme colours. */
const BrandLogo = ({ compactTagline = false, className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <BrandMark />
    <span className="leading-tight">
      <span className="block text-[15px] font-extrabold tracking-tight text-base-content">Sohag Hosen</span>
      <span
        className={`block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-base-content/55 ${
          compactTagline ? 'hidden sm:block' : ''
        }`}
      >
        Business Growth &amp; Technology
      </span>
    </span>
  </span>
);

export default BrandLogo;
