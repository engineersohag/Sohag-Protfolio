import { useCollection } from './api';
import About from './components/About';
import Contact from './components/Contact';
import Expertise from './components/Expertise';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import { Problems, Process, Tools, WhoWeHelp } from './components/Story';
import { PROJECTS, SERVICES, SKILLS } from './content';
import { normalizeProject, normalizeService, normalizeSkill } from './contract';

export default function App() {
  const services = useCollection('/api/services?site=main', SERVICES, normalizeService);
  const projects = useCollection('/api/projects?site=main', PROJECTS, normalizeProject);
  const skills = useCollection('/api/skills?site=main', SKILLS, normalizeSkill);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Problems />
        <WhoWeHelp />
        <Services services={services} />
        <Process />
        <Tools />
        <Projects projects={projects} />
        <Expertise skills={skills} />
        <About />
        <Contact services={services} />
      </main>
      <Footer />
    </>
  );
}
