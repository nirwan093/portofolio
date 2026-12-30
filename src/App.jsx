import { useState } from 'react';
import AmbientBackground from './components/AmbientBackground/AmbientBackground';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Education from './components/Education/Education';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import BackToTop from './components/BackToTop/BackToTop';

export default function App() {
  const [bgPaused, setBgPaused] = useState(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <AmbientBackground paused={bgPaused} />
      <div className="content-wrapper">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer bgPaused={bgPaused} onToggleBg={() => setBgPaused((v) => !v)} />
      </div>
      <BackToTop />
    </>
  );
}
