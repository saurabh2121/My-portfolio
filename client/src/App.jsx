import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Achievements from './pages/Achievements';
import Resume from './pages/Resume';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { AnalyticsService, AuthService } from './services/api';

// Theme Configurations
export const THEMES = {
  yellow: { primary: '#facc15', hover: '#eab308', bg: 'rgba(250, 204, 21, 0.15)', name: 'Cyber Yellow' },
  green: { primary: '#22c55e', hover: '#16a34a', bg: 'rgba(34, 197, 94, 0.15)', name: 'Terminal Green' },
  purple: { primary: '#a855f7', hover: '#9333ea', bg: 'rgba(168, 85, 247, 0.15)', name: 'Neon Purple' },
  blue: { primary: '#06b6d4', hover: '#0891b2', bg: 'rgba(6, 182, 212, 0.15)', name: 'Ocean Blue' },
  red: { primary: '#ef4444', hover: '#dc2626', bg: 'rgba(239, 68, 68, 0.15)', name: 'Crimson Red' },
  white: { primary: '#ffffff', hover: '#e5e5e5', bg: 'rgba(255, 255, 255, 0.15)', name: 'Monochrome' }
};

// Protected Route Guard
const ProtectedRoute = ({ children }) => {
  if (!AuthService.isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

// Main Single-Page Slide Layout Component
const PortfolioMain = ({ currentTheme, setCurrentTheme }) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Log unique visitor arrival
    AnalyticsService.logMetric('visitor', 'page_session_arrival');

    // IntersectionObserver to auto-update active navbar sections on scroll
    const sections = ['home', 'about', 'skills', 'projects', 'achievements', 'resume', 'blog', 'contact'];
    const observers = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          },
          {
            rootMargin: '-30% 0px -60% 0px',
            threshold: 0.1,
          }
        );
        observer.observe(el);
        observers.push({ observer, el });
      }
    });

    return () => {
      observers.forEach(({ observer, el }) => observer.unobserve(el));
    };
  }, []);

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <div className="bg-black-pure text-white-pure">
      <Navbar
        activeSection={activeSection}
        onNavClick={handleNavClick}
        currentTheme={currentTheme}
        setCurrentTheme={setCurrentTheme}
      />
      
      {/* Sections rendering sequentially as slides */}
      <main className="flex flex-col">
        <div id="home"><Home onNavClick={handleNavClick} /></div>
        <div id="about"><About /></div>
        <div id="skills"><Skills /></div>
        <div id="projects"><Projects /></div>
        <div id="achievements"><Achievements /></div>
        <div id="resume"><Resume /></div>
        <div id="blog"><Blog /></div>
        <div id="contact"><Contact /></div>
      </main>

      <Footer />

      {/* Floating right-hand pagination dot indicators */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col space-y-4 z-40 select-none">
        {['home', 'about', 'skills', 'projects', 'achievements', 'resume', 'blog', 'contact'].map((sect) => (
          <button
            key={sect}
            onClick={() => handleNavClick(sect)}
            className={`w-2 h-2 rounded-full border border-accent transition-all duration-300 cursor-pointer ${
              activeSection === sect ? 'bg-accent scale-125' : 'bg-transparent hover:bg-accent/40'
            }`}
            title={`Slide: ${sect.toUpperCase()}`}
            aria-label={`Navigate to ${sect}`}
          />
        ))}
      </div>
    </div>
  );
};

const App = () => {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved && THEMES[saved] ? saved : 'yellow'; // default to yellow (cyber)
  });

  useEffect(() => {
    const t = THEMES[currentTheme];
    const root = document.documentElement;
    root.style.setProperty('--accent-color', t.primary);
    root.style.setProperty('--accent-color-hover', t.hover);
    root.style.setProperty('--accent-color-bg', t.bg);
    localStorage.setItem('portfolio-theme', currentTheme);
  }, [currentTheme]);

  return (
    <Router>
      <Routes>
        {/* Public Portfolio */}
        <Route
          path="/"
          element={
            <PortfolioMain
              currentTheme={currentTheme}
              setCurrentTheme={setCurrentTheme}
            />
          }
        />
        
        {/* Security / Admin Control */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        
        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
