import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black-pure border-t border-gray-dark py-8 px-6 text-center">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-gray-muted text-xs font-mono">
          &copy; {new Date().getFullYear()} Saurabh Yadav. All Rights Reserved.
        </p>
        <p className="text-gray-muted text-xs font-mono hidden md:block">
          Built with MERN Stack &bull; GATE CSE 2027 Aspirant
        </p>
        <div className="flex space-x-6">
          <a
            href="https://github.com/saurabh-yadav"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-muted hover:text-white-pure transition-colors duration-300"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://linkedin.com/in/saurabh-yadav"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-muted hover:text-white-pure transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="mailto:saurabh.yadav@example.com"
            className="text-gray-muted hover:text-white-pure transition-colors duration-300"
            aria-label="Email"
          >
            <FaEnvelope size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
