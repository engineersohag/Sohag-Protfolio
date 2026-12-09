import React, { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import { whatsappUrl } from '../../lib/whatsapp';

/**
 * Floating WhatsApp contact button (bottom-right). It steps aside while the
 * contact section is on screen so it never covers the form's submit button.
 */
const WhatsAppButton = () => {
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setHidden(false);
    if (typeof IntersectionObserver === 'undefined') return undefined;
    let observer;
    let tries = 0;
    const attach = () => {
      const target = document.getElementById('contact');
      if (!target) {
        if (++tries < 20) timer = setTimeout(attach, 300);
        return;
      }
      observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
        rootMargin: '0px 0px -20% 0px',
      });
      observer.observe(target);
    };
    let timer = setTimeout(attach, 0);
    return () => {
      clearTimeout(timer);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      className={`group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.65)] transition-[transform,opacity,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(37,211,102,0.8)] focus-visible:outline-offset-4 sm:bottom-6 sm:right-6 ${
        hidden ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'
      }`}
      tabIndex={hidden ? -1 : 0}
    >
      <FaWhatsapp className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-[#0b1220] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
      >
        Chat on WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
