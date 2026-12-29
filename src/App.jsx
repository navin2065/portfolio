import React, { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ResumeProvider } from './context/ResumeContext';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { CustomCursor } from './components/common/CustomCursor';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Experience } from './pages/Experience';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { Freelance } from './pages/Freelance';
import { FreelanceDetail } from './pages/FreelanceDetail';
import { Skills } from './pages/Skills';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

const INTRO_KEY = 'navin_portfolio_intro_seen';

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === 'true';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_KEY, 'true');
  } catch {
    // ignore storage limits
  }
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        className="main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.24 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/freelance" element={<Freelance />} />
          <Route path="/freelance/:slug" element={<FreelanceDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showIntro, setShowIntro] = useState(
    () => location.pathname === '/' && !hasSeenIntro()
  );

  const handleComplete = useCallback(() => {
    markIntroSeen();
    setShowIntro(false);
  }, []);

  const handleReplay = useCallback(() => {
    if (location.pathname !== '/') navigate('/');
    setShowIntro(true);
  }, [location.pathname, navigate]);

  return (
    <>
      <div className="cinema-backdrop" aria-hidden="true" />
      <div className="cinema-grain" aria-hidden="true" />

      <ScrollToTop />
      <CustomCursor />

      {showIntro && <CinematicIntro onComplete={handleComplete} />}

      <div className="app-shell">
        <Navbar />
        <AnimatedRoutes />
        <Footer onReplayIntro={handleReplay} />
      </div>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ResumeProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppShell />
        </BrowserRouter>
      </ResumeProvider>
    </MotionConfig>
  );
}
