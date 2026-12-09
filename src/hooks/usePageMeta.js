import { useEffect } from 'react';
import { SITE_URL } from '../data/site';

const DEFAULT_TITLE = 'Sohag Hosen — Business Growth & Technology Consultant';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
};

/**
 * Keeps <title>, description, canonical and social tags in sync with the
 * current client-side route.
 */
const usePageMeta = ({ title, description, path = '/', noindex = false } = {}) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | Sohag Hosen` : DEFAULT_TITLE;
    const url = `${SITE_URL}${path}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[name="robots"]', 'content', noindex ? 'noindex, follow' : 'index, follow');
  }, [title, description, path, noindex]);
};

export default usePageMeta;
