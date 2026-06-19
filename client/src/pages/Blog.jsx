import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlogService } from '../services/api';
import { FaTimes, FaCalendarAlt, FaTag } from 'react-icons/fa';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      const data = await BlogService.getAll();
      setBlogs(data);
      setLoading(false);
    };
    fetchBlogs();
  }, []);

  return (
    <section className="min-h-screen bg-black-pure text-white-pure py-24 px-6 relative flex flex-col justify-center border-b border-gray-dark">
      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col space-y-12">
        
        {/* Title */}
        <div className="text-center">
          <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">Technical logs</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Technical Blogs</h2>
        </div>

        {/* Blogs Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                onClick={() => setSelectedBlog(blog)}
                className="group cursor-pointer bg-black-card border border-gray-dark p-6 rounded-sm hover:border-accent transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Blog Image */}
                  <div className="aspect-video overflow-hidden bg-black-pure border border-gray-dark/50 rounded-sm mb-4">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
                      }}
                    />
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-4 text-[10px] font-mono text-gray-muted mb-2">
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt size={10} /> {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-lg font-bold text-white-pure mb-2 group-hover:underline decoration-accent underline-offset-4 decoration-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-gray-muted leading-relaxed line-clamp-3 mb-4">
                    {blog.summary}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-dark/40">
                  {blog.tags && blog.tags.map((tag, idx) => (
                    <span key={idx} className="flex items-center gap-1 text-[9px] font-mono text-accent/80">
                      <FaTag size={8} /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full Article Modal Overlay */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black-pure/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="bg-black-card border-2 border-accent/30 max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-sm p-6 md:p-10 relative scrollbar-thin scrollbar-thumb-gray-dark"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-4 right-4 text-gray-muted hover:text-accent p-2 cursor-pointer border border-gray-dark rounded-sm hover:border-accent transition-colors bg-black-pure"
                aria-label="Close modal"
              >
                <FaTimes size={18} />
              </button>

              {/* Modal Cover Image */}
              <div className="aspect-video w-full overflow-hidden border border-gray-dark bg-black-pure rounded-sm mb-6">
                <img
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="w-full h-full object-cover filter grayscale contrast-110"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
                  }}
                />
              </div>

              {/* Title & Metadata */}
              <div className="space-y-4 border-b border-gray-dark pb-4 mb-6">
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-muted">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt size={12} /> {new Date(selectedBlog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                  <div className="flex gap-2">
                    {selectedBlog.tags && selectedBlog.tags.map((tag, idx) => (
                      <span key={idx} className="bg-black-pure border border-accent/30 px-2 py-0.5 rounded-sm flex items-center gap-1 text-[10px] text-accent">
                        <FaTag size={8} /> {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white-pure tracking-tight">
                  {selectedBlog.title}
                </h3>
              </div>

              {/* Content Body */}
              <div className="text-gray-muted text-sm leading-relaxed font-sans space-y-4 whitespace-pre-wrap">
                {selectedBlog.content}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Blog;
