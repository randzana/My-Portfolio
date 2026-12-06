import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CursorGlow from './components/CursorGlow';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileTabBar from './components/MobileTabBar';
import SplashScreen from './components/SplashScreen';

const SPLASH_KEY = 'portfolio-splash-seen';

function useSplash() {
  const seen = typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SPLASH_KEY);
  const [done, setDone] = useState(Boolean(seen));
  const onDone = useCallback(() => {
    sessionStorage.setItem(SPLASH_KEY, '1');
    setDone(true);
  }, []);
  return [done, onDone];
}

export default function App() {
  const [splashDone, onSplashDone] = useSplash();

  return (
    <MotionConfig reducedMotion="user">
      {!splashDone && <SplashScreen onDone={onSplashDone} />}
      <CursorGlow />
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Certificates />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <MobileTabBar />
    </MotionConfig>
  );
}
