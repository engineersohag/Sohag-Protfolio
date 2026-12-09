import React, { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../../Components/Header/Navbar';
import Footer from '../../Components/Footer/Footer';
import ScrollProgress from '../../Components/ScrollProgress/ScrollProgress';
import WhatsAppButton from '../../Components/WhatsApp/WhatsAppButton';

/**
 * Scrolls to `#hash` targets (including sections that mount lazily) and to the
 * top of the page on route changes.
 */
const useScrollToHash = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return undefined;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 30) {
        clearInterval(timer);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash, key]);
};

const Layout = () => {
  useScrollToHash();
  const { pathname } = useLocation();
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="relative flex-1">
        <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <ScrollProgress />
      <WhatsAppButton />
    </div>
  );
};

export default Layout;
