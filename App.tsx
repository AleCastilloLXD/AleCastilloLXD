import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Credentials } from './components/Credentials';
import { Portfolio } from './components/Portfolio';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

/** One page: positioning → credentials → evidence → method → about → contact. */
const App: React.FC = () => (
  <MotionConfig reducedMotion="user">
    <div className="relative isolate min-h-screen bg-white text-ink font-sans selection:bg-lilac selection:text-plum">
      <Navbar />
      <main id="main">
        <Hero />
        <Credentials />
        <Portfolio />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  </MotionConfig>
);

export default App;
