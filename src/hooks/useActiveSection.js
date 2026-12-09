import { useEffect, useState } from 'react';

/** Returns the id of the section currently in view (for nav highlighting). */
const useActiveSection = (ids, enabled = true) => {
  const [active, setActive] = useState(null);
  const key = ids.join('|');

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') {
      setActive(null);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    // Sections may mount lazily; retry briefly until all are found.
    const observed = new Set();
    const attach = () => {
      key.split('|').forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observed.has(id)) {
          observer.observe(el);
          observed.add(id);
        }
      });
    };
    attach();
    const timer = setInterval(attach, 800);
    const stop = setTimeout(() => clearInterval(timer), 6000);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [key, enabled]);

  return active;
};

export default useActiveSection;
