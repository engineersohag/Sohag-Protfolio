import { useCollection } from './api';
import About from './components/About';
import Contact from './components/Contact';
import Expertise from './components/Expertise';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import FounderPage from './components/FounderPage';
import LegalPage from './components/LegalPage';
import Products from './components/Products';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import { Problems, Process, Tools, WhoWeHelp } from './components/Story';
import { PROJECTS, SERVICES, SKILLS } from './content';
import { normalizeProject, normalizeService, normalizeSkill } from './contract';
import { LEGAL_PAGES } from './legal';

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

  return (
    <>
      <Header />
      <main id="main">{slug === 'founder' ? <FounderPage /> : page ? <LegalPage slug={slug} page={page} /> : <Home />}</main>
      <Footer />
    </>
  );
}
