import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaPalette, FaChevronDown } from 'react-icons/fa';
import { AnalyticsService } from '../services/api';
import { THEMES } from '../App';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ activeSection, onNavClick, currentTheme, setCurrentTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setIsOpen(false);
    onNavClick(id);
  };

  const handleResumeDownload = () => {
    AnalyticsService.logMetric('resume_download', 'navbar_button');
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black-pure/80 backdrop-blur-md border-b border-gray-dark py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => handleLinkClick('home')} 
          className="text-white-pure font-mono font-bold text-xl tracking-wider cursor-pointer select-none"
        >
          SY<span className="text-accent">.</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                activeSection === item.id
                  ? 'text-accent font-bold border-b border-accent pb-1'
                  : 'text-gray-muted hover:text-white-pure'
              }`}
            >
              {item.label}
            </button>
          ))}

          {/* Theme Dropdown switcher */}
          <div className="relative">
            <button
              onClick={() => setThemeMenuOpen(!themeMenuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-dark hover:border-accent text-[10px] font-mono text-gray-muted hover:text-white-pure transition-colors duration-300 rounded-sm cursor-pointer"
            >
              <FaPalette style={{ color: THEMES[currentTheme].primary }} />
              <span>{THEMES[currentTheme].name}</span>
              <FaChevronDown size={8} />
            </button>
            
            {themeMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setThemeMenuOpen(false)}></div>
                <div className="absolute right-0 mt-2 w-48 bg-black-card border border-gray-dark shadow-2xl p-2 rounded-sm flex flex-col z-50 animate-fadeIn">
                  {Object.entries(THEMES).map(([key, value]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setCurrentTheme(key);
                        setThemeMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 px-3 py-2 text-left text-xs font-mono rounded-sm transition-colors cursor-pointer ${
                        currentTheme === key ? 'bg-accent/10 text-accent font-bold' : 'text-gray-muted hover:text-white-pure hover:bg-black-hover'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: value.primary }}></span>
                      <span>{value.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <a
            href="#resume"
            onClick={() => {
              handleLinkClick('resume');
              handleResumeDownload();
            }}
            className="px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-black-pure text-xs tracking-widest uppercase font-mono transition-all duration-350"
          >
            Resume
          </a>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          {/* Palette circle display inside mobile header bar */}
          <span 
            className="w-4 h-4 rounded-full border border-gray-border"
            style={{ backgroundColor: THEMES[currentTheme].primary }}
          />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white-pure p-2 focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-[60px] w-full h-[calc(100vh-60px)] bg-black-pure z-40 flex flex-col justify-center items-center space-y-6 animate-fadeIn md:hidden px-6">
          
          {/* Mobile Theme selector row */}
          <div className="flex flex-col items-center space-y-2 mb-4">
            <span className="text-[10px] font-mono uppercase text-gray-muted tracking-widest">Select Color Accent</span>
            <div className="flex gap-3 bg-black-card border border-gray-dark p-3 rounded-full">
              {Object.entries(THEMES).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setCurrentTheme(key)}
                  className={`w-6 h-6 rounded-full border transition-all cursor-pointer ${
                    currentTheme === key ? 'border-white-pure scale-110 shadow-lg' : 'border-transparent scale-95 opacity-70'
                  }`}
                  style={{ backgroundColor: value.primary }}
                  title={value.name}
                />
              ))}
            </div>
          </div>

          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`text-lg font-semibold tracking-widest uppercase transition-all duration-300 ${
                activeSection === item.id ? 'text-accent font-bold' : 'text-gray-muted hover:text-white-pure'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <a
            href="#resume"
            onClick={() => {
              handleLinkClick('resume');
              handleResumeDownload();
            }}
            className="px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-black-pure tracking-widest uppercase font-mono text-sm transition-all duration-350"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
