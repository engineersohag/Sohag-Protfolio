import { useEffect, useState } from 'react';
import { BRAND, NAV } from '../content';
import Logo from './Logo';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-navy"
      >
        Skip to content
      </a>
      <div className={solid ? 'border-b border-line bg-paper/95 text-navy backdrop-blur' : 'text-white'}>
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <a href="#top" aria-label={`${BRAND.name}, home`} onClick={close}>
            <Logo light={!solid} />
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium hover:opacity-80">
                {item.label}
              </a>
            ))}
            <a href={BRAND.portfolioPath} className="text-sm font-medium hover:opacity-80">
              Portfolio
            </a>
            <a href="#contact" className="btn-primary">
              Book a call
            </a>
          </nav>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-current/20 lg:hidden"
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
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper px-5 py-6 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close} className="block py-3 text-base font-medium text-navy">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={BRAND.portfolioPath} onClick={close} className="block py-3 text-base font-medium text-navy">
                Founder portfolio
              </a>
            </li>
            <li className="pt-3">
              <a href="#contact" onClick={close} className="btn-primary w-full">
                Book a call
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
