/**
 * SohagOps wordmark: "Sohag" plus a solid blue "OPS" tag and an underline
 * swoosh. Flat colours only. `light` is for dark backgrounds.
 */
const Logo = ({ light = false, className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <img src="/logo-badge.png" alt="" width="40" height="40" className="h-10 w-10 flex-none rounded-full" />
  <span className="relative inline-flex flex-col leading-none">
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`text-[22px] font-extrabold italic tracking-tight ${light ? 'text-white' : 'text-[#0b1a36]'}`}
      >
        Sohag
      </span>
      <span className="rounded-md bg-[#2563eb] px-1.5 py-1 text-[17px] font-extrabold italic tracking-tight text-white">
        OPS
      </span>
    </span>
    <svg viewBox="0 0 120 8" className="mt-1 h-[6px] w-[86%]" aria-hidden="true">
      <path d="M2 6.5C30 2 80 1 118 3.5" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
    </svg>
  </span>
  </span>
);

export default Logo;
