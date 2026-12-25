import React, { useCallback, useEffect, useRef, useState } from 'react';
import AOS from 'aos';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Research from './components/Research';
import SideQuest from './components/SideQuest';
import Contact from './components/Contact';
import Footer from './components/Footer';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [toast, setToast] = useState('');
  const toastTimer = useRef();
  const firstRender = useRef(true);

  useEffect(() => {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 40, disable: reducedMotion });
  }, []);

  const notify = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (firstRender.current) { firstRender.current = false; return; }
    notify(theme === 'dark' ? 'Sleep mode on. Your eyes say thanks.' : 'Coffee brewed. Light mode on.');
  }, [theme, notify]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Research notify={notify} />
        <SideQuest />
        <Contact notify={notify} />
      </main>
      <Footer />
      <div className="toast-region" role="status" aria-live="polite">
        {toast && <div className="toast" key={toast}>{toast}</div>}
      </div>
    </>
  );
}

export default App;
