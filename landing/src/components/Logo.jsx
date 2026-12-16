const Logo = ({ light = false, className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <svg viewBox="0 0 32 32" className="h-9 w-9 flex-none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={light ? '#F8FAFC' : '#142B4A'} />
      <path
        d="M21.2 11.1c-.5-2.1-2.7-3.3-5.6-3.3-3.5 0-5.8 1.7-5.8 4 0 2.2 1.8 3.3 5.6 4 4.2.8 6.8 2.1 6.8 4.8 0 2.8-2.8 4.6-6.6 4.6-3.5 0-6-1.5-6.4-3.8"
        fill="none"
        stroke={light ? '#142B4A' : '#F8FAFC'}
        strokeWidth="2.15"
        strokeLinecap="round"
      />
      <circle cx="23.4" cy="23.6" r="2.15" fill="#16A36A" />
    </svg>
    <span className="leading-tight">
      <span className="block text-[15px] font-semibold tracking-tight">SohagOps</span>
      <span className={`block text-[10px] font-medium uppercase tracking-[0.14em] ${light ? 'text-white/70' : 'text-muted'}`}>
        Systems &amp; Automation
      </span>
    </span>
  </span>
);

export default Logo;
