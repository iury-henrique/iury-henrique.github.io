import Nav from './components/Nav.jsx';
import ExecutionRail from './components/ExecutionRail.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Journey from './components/Journey.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { SECTIONS } from './data.js';
import { useActiveSection } from './hooks.js';

const IDS = SECTIONS.map((s) => s.id);

export default function App() {
  const active = useActiveSection(IDS);
  return (
    <>
      <a className="skip" href="#sobre">
        Pular para o conteúdo
      </a>
      <Nav active={active} />
      <ExecutionRail active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
