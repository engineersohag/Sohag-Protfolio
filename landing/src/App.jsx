import { useEffect } from 'react';
import { useCollection } from './api';
import CookieConsent from './components/CookieConsent';
import About from './components/About';
import Contact from './components/Contact';
import Expertise from './components/Expertise';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import FounderPage from './components/FounderPage';
import BookPage from './components/BookPage';
import LegalPage from './components/LegalPage';
import Products from './components/Products';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import { Problems, Process, Tools, WhoWeHelp } from './components/Story';
import { PROJECTS, SERVICES, SKILLS } from './content';
import { normalizeProject, normalizeService, normalizeSkill } from './contract';
import { LEGAL_PAGES } from './legal';
import { applyRouteMeta } from './seo';

function Home() {
  const services = useCollection('/api/services?site=main', SERVICES, normalizeService);
  const projects = useCollection('/api/projects?site=main', PROJECTS, normalizeProject);
  const skills = useCollection('/api/skills?site=main', SKILLS, normalizeSkill);

  return (
    <>
        <Hero />
        <Problems />
        <WhoWeHelp />
        <Services services={services} />
        <Process />
        <Tools />
        <Projects projects={projects} />
        <Products />
        <Testimonials />
        <Expertise skills={skills} />
        <About />
        <Contact services={services} />
    </>
  );
}

export default function App() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const page = LEGAL_PAGES[slug];

  useEffect(() => {
    applyRouteMeta(slug);
  }, [slug]);

  // Links such as /#contact from other pages: the section only exists after
  // render, and data loading can move it, so scroll once it settles.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;
    const timers = [80, 600, 1500].map((ms) =>
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el && Math.abs(el.getBoundingClientRect().top) > 4) el.scrollIntoView({ block: 'start' });
      }, ms),
    );
    const stop = () => timers.forEach(clearTimeout);
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    return () => {
      stop();
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
    };
  }, []);

  return (
    <>
      <Header />
      <main id="main">{slug === 'founder' ? <FounderPage /> : slug === 'book' ? <BookPage /> : page ? <LegalPage slug={slug} page={page} /> : <Home />}</main>
      <Footer />
      <CookieConsent />
    </>
  );
}
