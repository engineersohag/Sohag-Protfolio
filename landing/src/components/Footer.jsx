import { BRAND, TOOL_GROUPS, bookingLink } from '../content';
import { LEGAL_LINKS } from '../legal';
import { GA_MEASUREMENT_ID } from '../analytics';
import { OPEN_COOKIE_SETTINGS } from './CookieConsent';
import Logo from './Logo';

const WHATSAPP_NUMBER = '+880 1750-965595';
const WHATSAPP = `https://wa.me/8801750965595?text=${encodeURIComponent("Hi SohagOps, I'd like to talk about my agency's workflows.")}`;

const COMPANY = [
  { href: '/#services', label: 'Services' },
  { href: '/#process', label: 'How we work' },
  { href: '/#work', label: 'Featured work' },
  { href: '/#products', label: 'Products' },
  { href: '/#about', label: 'About SohagOps' },
  { href: BRAND.portfolioUrl, label: 'Founder portfolio' },
  { href: '/#contact', label: 'Contact us' },
];

const Icon = ({ d, label, viewBox = '0 0 24 24' }) => (
  <svg viewBox={viewBox} className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
    <title>{label}</title>
    <path d={d} />
  </svg>
);

const SOCIALS = [
  {
    href: 'https://www.linkedin.com/in/its-engineer-sohag/',
    label: 'LinkedIn',
    d: 'M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3V9.75zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.12V21h-4v-5.01c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.65V21h-4V9.75z',
  },
  {
    href: 'https://www.facebook.com/programmer.sohaghosen',
    label: 'Facebook',
    d: 'M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.64A20.6 20.6 0 0014.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04z',
  },
  {
    href: 'https://github.com/engineersohag',
    label: 'GitHub',
    d: 'M12 2.25a9.75 9.75 0 00-3.08 19c.49.09.67-.21.67-.47v-1.65c-2.71.59-3.28-1.31-3.28-1.31-.44-1.12-1.08-1.42-1.08-1.42-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.87 1.49 2.29 1.06 2.85.81.09-.63.34-1.06.62-1.3-2.16-.25-4.44-1.08-4.44-4.82 0-1.06.38-1.93 1-2.61-.1-.25-.43-1.24.1-2.58 0 0 .82-.26 2.68 1a9.3 9.3 0 014.88 0c1.86-1.26 2.68-1 2.68-1 .53 1.34.2 2.33.1 2.58.62.68 1 1.55 1 2.61 0 3.75-2.28 4.57-4.46 4.81.35.3.66.9.66 1.82v2.7c0 .26.18.57.68.47A9.75 9.75 0 0012 2.25z',
  },
  {
    href: WHATSAPP,
    label: 'WhatsApp',
    viewBox: '0 0 32 32',
    d: 'M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z',
  },
  {
    href: `mailto:${BRAND.email}`,
    label: 'Email',
    d: 'M3.75 5.25h16.5c.83 0 1.5.67 1.5 1.5v10.5c0 .83-.67 1.5-1.5 1.5H3.75c-.83 0-1.5-.67-1.5-1.5V6.75c0-.83.67-1.5 1.5-1.5zm.62 2.1v.3L12 12.9l7.63-5.25v-.3H4.37zM19.63 10.2L12 15.45 4.37 10.2v6.9h15.26v-6.9z',
  },
];

const ColumnTitle = ({ children }) => (
  <h2 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-white">{children}</h2>
);

const Footer = () => {
  const tools = TOOL_GROUPS.flatMap((group) => group.tools);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink px-3 pb-3 pt-10 sm:px-5 sm:pb-5" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        {BRAND.name} footer
      </h2>
      <div className="footer-card mx-auto max-w-7xl overflow-hidden rounded-[28px]">
        <div className="grid gap-12 px-6 pb-10 pt-14 sm:px-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.35fr] lg:gap-10 lg:px-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/" aria-label={`${BRAND.name}, home`} className="inline-block">
              <Logo light />
            </a>
            <p className="mt-6 text-[13px] font-extrabold uppercase tracking-[0.14em] text-white">Better systems, smarter operations</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/60">
              Integrations, automation and custom software for growing marketing agencies in the UK and USA.
            </p>
            <a {...bookingLink(true)} className="footer-btn mt-6">
              Book a discovery call
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <ul className="mt-7 flex flex-wrap gap-3" aria-label="Social links">
              {SOCIALS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="footer-social"
                    aria-label={item.label}
                  >
                    <Icon d={item.d} label={item.label} viewBox={item.viewBox} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <nav aria-label="Company">
            <ColumnTitle>Company</ColumnTitle>
            <ul className="mt-6 space-y-3.5">
              {COMPANY.map((item) => (
                <li key={item.label}>
                  <a
                    className="footer-link"
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support & legal */}
          <nav aria-label="Support and legal">
            <ColumnTitle>Support &amp; legal</ColumnTitle>
            <ul className="mt-6 space-y-3.5">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a className="footer-link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1 lg:border-l lg:border-white/10 lg:pl-10">
            <ColumnTitle>Get in touch</ColumnTitle>
            <p className="mt-4 text-[15px] text-white/60">Tell us what is slowing your team down.</p>
            <div className="mt-5 grid gap-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="footer-contact">
                <span className="footer-contact-icon bg-[#25d366]">
                  <Icon d={SOCIALS[3].d} viewBox="0 0 32 32" label="WhatsApp" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-white/65">WhatsApp</span>
                  <span className="block font-bold text-white">{WHATSAPP_NUMBER}</span>
                </span>
              </a>
              <a href={`mailto:${BRAND.email}`} className="footer-contact">
                <span className="footer-contact-icon bg-action">
                  <Icon d={SOCIALS[4].d} label="Email" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-white/65">Email</span>
                  <span className="block font-bold text-white">{BRAND.email}</span>
                </span>
              </a>
            </div>
            <address className="mt-5 not-italic">
              <span className="block text-xs font-semibold uppercase tracking-wider text-white/65">Office</span>
              <span className="mt-1.5 block text-[15px] font-bold leading-relaxed text-white">{BRAND.name}</span>
              <span className="block text-[15px] leading-relaxed text-white/60">{BRAND.address.oneLine}</span>
            </address>
            <p className="mt-7 text-[13px] font-extrabold uppercase tracking-[0.14em] text-white">Tools we work with</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li key={tool} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/70">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-6 flex flex-col gap-4 border-t border-white/10 py-7 text-sm sm:mx-10 md:flex-row md:items-center md:justify-between lg:mx-14">
          <p className="font-semibold text-white/80">Based in Dhaka · Working with agencies in the UK &amp; USA</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-white/65">
            {LEGAL_LINKS.slice(1, 4).map((item) => (
              <li key={item.href}>
                <a className="transition hover:text-white" href={item.href}>
                  {item.label.replace(' & Cancellation', '')}
                </a>
              </li>
            ))}
            {GA_MEASUREMENT_ID && (
              <li>
                <button type="button" className="transition hover:text-white" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>
                  Cookie settings
                </button>
              </li>
            )}
          </ul>
          <p className="text-white/60">
            © {year} {BRAND.name} · by <span className="font-bold text-white">{BRAND.founder}</span>
          </p>
        </div>

        <div className="footer-wordmark-wrap" aria-hidden="true">
          <p className="footer-wordmark">
            <span className="footer-dots">Sohag</span>
            <span className="footer-dots footer-dots-blue">Ops</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
