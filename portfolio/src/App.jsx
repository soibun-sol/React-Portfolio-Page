import { useEffect } from 'react';
import Ticker from './components/Ticker';
import Header from './components/Header';
import Hero from './sections/Hero';
import Homelab from './sections/Homelab';
import Incidents from './sections/Incidents';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import useReveal from './hooks/useReveal';

// Old multi-page URLs (/homelab, /contact…) scroll to the matching section.
const legacy = { '/about': 'top', '/homelab': 'homelab', '/experience': 'experience', '/projects': 'projects', '/portfolio': 'projects', '/contact': 'contact' };

export default function App() {
  useReveal();

  useEffect(() => {
    const id = legacy[window.location.pathname.replace(/\/$/, '')];
    if (id) {
      window.history.replaceState(null, '', `/#${id}`);
      document.getElementById(id)?.scrollIntoView();
    }
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Ticker />
      <Header />
      <main id="main">
        <Hero />
        <Homelab />
        <Incidents />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} Keegan Hinton · built with React + Vite · deployed on Netlify</footer>
    </>
  );
}
