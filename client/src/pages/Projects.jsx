import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectService, AnalyticsService } from '../services/api';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const categories = ['All', 'Full Stack', 'Web Development', 'AI & ML', 'Tools'];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const data = await ProjectService.getAll();
      setProjects(data);
      setLoading(false);
    };
    fetchProjects();
  }, []);

  const handleProjectClick = (projectId, linkType) => {
    AnalyticsService.logMetric('project_view', `${projectId}_${linkType}`);
  };

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="min-h-screen bg-black-dark text-white-pure py-24 px-6 relative flex flex-col justify-center border-b border-gray-dark">
      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col space-y-12">
        
        {/* Title */}
        <div className="text-center">
          <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">My creations</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Recent Projects</h2>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-xs font-mono tracking-widest uppercase border cursor-pointer transition-all duration-300 rounded-sm ${
                activeFilter === cat
                  ? 'border-accent bg-accent text-black-pure font-bold'
                  : 'border-gray-dark text-gray-muted hover:border-accent hover:text-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group flex flex-col bg-black-card border border-gray-dark rounded-sm overflow-hidden h-full justify-between hover:border-accent/40"
                >
                  <div>
                    {/* Project Image */}
                    <div className="relative overflow-hidden aspect-video border-b border-gray-dark bg-black-pure">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover filter grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-black-pure/90 border border-gray-dark text-accent text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-sm">
                        {project.category}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex flex-col space-y-4">
                      <h3 className="text-xl font-bold tracking-tight text-white-pure group-hover:underline decoration-accent decoration-2 underline-offset-4">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-muted leading-relaxed font-sans line-clamp-3">
                        {project.description}
                      </p>
                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="bg-black-pure border border-gray-dark text-accent/80 text-[10px] font-mono px-2 py-1 rounded-sm select-none"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-6 pt-0 border-t border-gray-dark/40 mt-4 flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleProjectClick(project._id, 'github')}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-gray-dark hover:border-accent text-gray-muted hover:text-accent font-mono text-xs tracking-wider transition-all duration-300 rounded-sm"
                      >
                        <FaGithub size={14} /> Repository
                      </a>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleProjectClick(project._id, 'live')}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-accent text-black-pure border border-accent hover:bg-black-pure hover:text-accent font-mono text-xs font-semibold tracking-wider transition-all duration-300 rounded-sm"
                      >
                        <FaExternalLinkAlt size={12} /> Live Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
