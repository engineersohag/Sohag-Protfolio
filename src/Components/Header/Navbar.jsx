import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiOutlineMoon, HiOutlineSun, HiBars3, HiXMark } from 'react-icons/hi2';
import { NAV_LINKS, PROFILE } from '../../data/site';
import useActiveSection from '../../hooks/useActiveSection';
import BrandLogo from '../Brand/BrandLogo';

const getInitialTheme = () => {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
};

const Navbar = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const active = useActiveSection(
    NAV_LINKS.map((l) => l.id),
    pathname === '/',
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation or Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass = (id) =>
    `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      active === id ? 'text-base-content bg-base-200' : 'text-base-content/70 hover:text-base-content'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'border-b border-base-content/10 bg-base-100/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-base-100 focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <nav className="container-x flex h-16 items-center justify-between md:h-18" aria-label="Main">
        <Link to="/" className="flex items-center" aria-label={`${PROFILE.name}, home`}>
          <BrandLogo compactTagline />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <Link to={{ pathname: '/', hash: `#${link.id}` }} className={linkClass(link.id)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="grid h-10 w-10 place-items-center rounded-full text-base-content/70 transition hover:bg-base-200 hover:text-base-content"
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? <HiOutlineMoon className="h-5 w-5" /> : <HiOutlineSun className="h-5 w-5" />}
          </button>
          <Link
            to={{ pathname: '/', hash: '#contact' }}
            className="btn-brand hidden !px-5 !py-2.5 sm:inline-flex"
          >
            Discuss Your Project
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-base-content transition hover:bg-base-200 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiXMark className="h-6 w-6" /> : <HiBars3 className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-base-content/10 bg-base-100 lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  to={{ pathname: '/', hash: `#${link.id}` }}
                  className="block rounded-lg px-2 py-3 text-base font-medium text-base-content/85 hover:bg-base-200"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <Link
                to={{ pathname: '/', hash: '#contact' }}
                className="btn-brand w-full"
                onClick={() => setOpen(false)}
              >
                Discuss Your Project
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
