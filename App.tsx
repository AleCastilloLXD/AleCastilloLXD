import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-canvas text-ink font-sans selection:bg-violet-200 selection:text-plum">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
};

export default App;