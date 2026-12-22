import { useEffect, useState } from 'react';
import { BRAND, NAV } from '../content';
import Logo from './Logo';

const Arrow = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

/** Floating pill navigation. The current section gets a solid blue pill. */
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((item) => item.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-navy"
      >
        Skip to content
      </a>
      <div className={`nav-shell mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full px-4 sm:px-5 ${scrolled || open ? 'nav-shell-solid' : ''}`}>
        <a href="#top" aria-label={`${BRAND.name}, home`} onClick={close} className="shrink-0">
          <Logo light />
        </a>

        <nav className="hidden items-center gap-1 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const current = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? 'true' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${current ? 'bg-action text-white' : 'text-white/75 hover:text-white'}`}
              >
                {item.label}
              </a>
            );
          })}
          <a href={BRAND.portfolioPath} className="rounded-full px-4 py-2 text-sm font-medium text-white/75 transition hover:text-white">
            Portfolio
          </a>
        </nav>

        <div className="hidden items-center gap-1.5 lg:flex">
          <a href="#contact" className="rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-navy">
            Let&apos;s talk
          </a>
          <a href="#contact" className="grid h-10 w-10 place-items-center rounded-full bg-action text-white transition hover:rotate-45" aria-label="Book a call">
            <Arrow />
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="mx-auto mt-2 max-w-6xl rounded-3xl bg-ink p-4 ring-1 ring-white/10 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close} className="block rounded-2xl px-4 py-3 text-base font-medium text-white hover:bg-white/5">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={BRAND.portfolioPath} onClick={close} className="block rounded-2xl px-4 py-3 text-base font-medium text-white hover:bg-white/5">
                Founder portfolio
              </a>
            </li>
            <li className="pt-2">
              <a href="#contact" onClick={close} className="btn-white w-full">
                Book a discovery call
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
