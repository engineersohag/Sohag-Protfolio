import React from 'react';

const ConceptBadge = ({ className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-[11px] font-semibold text-warning ${className}`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden="true" />
    কনসেপ্ট প্রজেক্ট
  </span>
);

export default ConceptBadge;
