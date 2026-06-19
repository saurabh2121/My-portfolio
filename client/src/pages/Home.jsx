import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import avatarImg from '../assets/avatar.png';
import { ProjectService } from '../services/api';
import { FaArrowRight, FaDownload } from 'react-icons/fa';

const Home = ({ onNavClick }) => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [featuredProjects, setFeaturedProjects] = useState([]);

  const roles = [
    'Web Developer',
    'Problem Solver',
    'GATE Aspirant',
    'Open Source Learner'
  ];

  useEffect(() => {
    const activeRole = roles[roleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(activeRole.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(activeRole.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 100);
    }

    if (!isDeleting && charIndex === activeRole.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  useEffect(() => {
    const fetchFeatured = async () => {
      const all = await ProjectService.getAll();
      setFeaturedProjects(all.filter((p) => p.featured).slice(0, 3));
    };
    fetchFeatured();
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center bg-black-pure text-white-pure pt-20 px-6 relative overflow-hidden">
      {/* Background minimalist decorative grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-8">
        
        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">Welcome to my space</span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white-pure">
              Hi, I'm <span className="underline decoration-accent decoration-4 underline-offset-8">Saurabh Yadav</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="h-10 text-xl md:text-2xl font-mono text-gray-muted"
          >
            I am a <span className="text-accent font-bold border-r-2 border-accent cursor-blink pr-1">{typedText}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-muted max-w-xl text-sm md:text-base leading-relaxed"
          >
            Final Year Computer Science Engineering student, passionate about building full-stack web applications with MongoDB, Express, React, and Node.js, alongside intensive preparations for GATE CSE 2027.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => onNavClick('contact')}
              className="flex items-center gap-2 px-6 py-3 bg-accent text-black-pure border border-accent hover:bg-black-pure hover:text-accent font-bold font-mono text-sm tracking-wider transition-all duration-350 cursor-pointer"
            >
              Hire Me <FaArrowRight size={12} />
            </button>
            <button
              onClick={() => onNavClick('resume')}
              className="flex items-center gap-2 px-6 py-3 border border-gray-dark text-white-pure hover:border-accent hover:text-accent font-bold font-mono text-sm tracking-wider transition-all duration-350 cursor-pointer"
            >
              Download Resume <FaDownload size={12} />
            </button>
          </motion.div>
        </div>

        {/* Profile Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative group p-4 border border-gray-dark bg-black-card rounded-sm overflow-hidden max-w-[340px] md:max-w-[380px]">
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent"></div>
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>
            <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-accent"></div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-accent"></div>
            <img
              src={avatarImg}
              alt="Saurabh Yadav Profile"
              className="w-full h-auto object-cover filter grayscale contrast-125 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.02]"
            />
          </div>
        </motion.div>
      </div>

      {/* Quick Stats Banner */}
      <div className="max-w-7xl mx-auto w-full z-10 border-t border-b border-gray-dark py-8 my-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold font-mono text-accent">10+</h3>
            <p className="text-gray-muted text-xs uppercase tracking-widest mt-1">Projects Built</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold font-mono text-accent">500+</h3>
            <p className="text-gray-muted text-xs uppercase tracking-widest mt-1">DSA Solved</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold font-mono text-accent">2027</h3>
            <p className="text-gray-muted text-xs uppercase tracking-widest mt-1">GATE CSE Aspirant</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold font-mono text-accent">MERN</h3>
            <p className="text-gray-muted text-xs uppercase tracking-widest mt-1">Full-Stack dev</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
