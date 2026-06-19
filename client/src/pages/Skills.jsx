import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SkillService } from '../services/api';

const categories = ['Frontend', 'Backend', 'Programming', 'Tools', 'GATE Subjects'];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      const data = await SkillService.getAll();
      setSkills(data);
      setLoading(false);
    };
    fetchSkills();
  }, []);

  const filteredSkills = skills.filter((s) => s.category === activeCategory);

  return (
    <section className="min-h-screen bg-black-pure text-white-pure py-24 px-6 relative flex flex-col justify-center border-b border-gray-dark">
      <div className="max-w-5xl mx-auto w-full z-10 flex flex-col space-y-12">
        
        {/* Title */}
        <div className="text-center">
          <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">My toolkit</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Skills & Expertise</h2>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center border-b border-gray-dark gap-2 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-3 text-xs md:text-sm font-mono tracking-widest uppercase border-t border-l border-r border-transparent cursor-pointer transition-all duration-300 ${
                activeCategory === cat
                  ? 'border-gray-dark bg-black-card text-accent font-bold -mb-[3px] border-b-2 border-b-accent'
                  : 'text-gray-muted hover:text-white-pure'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Bars List */}
        <div className="bg-black-card border border-gray-dark p-8 md:p-12 min-h-[350px] relative rounded-sm">
          <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent"></div>
          <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>
          <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-accent"></div>
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-accent"></div>

          {loading ? (
            <div className="flex justify-center items-center h-48">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="wait">
                {filteredSkills.map((item) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col space-y-2 group"
                  >
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-white-pure tracking-wide">{item.skill}</span>
                      <span className="font-mono text-xs text-gray-muted group-hover:text-accent transition-colors">
                        {item.percentage}%
                      </span>
                    </div>
                    {/* Dynamic progress bar */}
                    <div className="w-full h-2 bg-black-pure border border-gray-dark rounded-sm overflow-hidden p-[1px]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full bg-accent rounded-sm"
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* GATE Core Highlight */}
        <div className="border border-dashed border-accent/30 p-6 rounded-sm text-center bg-accent-bg/5">
          <p className="font-mono text-xs text-gray-muted leading-relaxed">
            * GATE Computer Science subjects represent standard theoretical engineering benchmarks covering algorithms, state machine computations, memory architectures, network headers, and database designs.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Skills;
