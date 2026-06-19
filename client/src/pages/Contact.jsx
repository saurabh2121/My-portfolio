import React, { useState } from 'react';
import { ContactService } from '../services/api';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaTwitter, FaInstagram } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatusMsg({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }
    setLoading(true);
    setStatusMsg({ type: '', text: '' });
    try {
      await ContactService.create(formData);
      setStatusMsg({ type: 'success', text: 'Thank you! Your message has been sent successfully.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Failed to send message. Please try again later.' });
    }
    setLoading(false);
  };

  return (
    <section className="min-h-screen bg-black-dark text-white-pure py-24 px-6 relative flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col space-y-16">
        
        {/* Title */}
        <div className="text-center">
          <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">Get in touch</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Contact Me</h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-black-card border border-gray-dark p-8 rounded-sm relative flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent"></div>
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-mono font-bold text-lg border-b border-gray-dark pb-2 text-accent mb-6">
                Send a Message
              </h3>

              {statusMsg.text && (
                <div
                  className={`p-4 border font-mono text-xs rounded-sm ${
                    statusMsg.type === 'success'
                      ? 'bg-black-pure border-accent text-accent'
                      : 'bg-black-pure border-dashed border-red-500 text-red-500'
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-1">
                  <label htmlFor="name" className="text-xs font-mono text-gray-muted uppercase tracking-wider">
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-black-pure border border-gray-dark focus:border-accent px-4 py-2.5 text-sm outline-none transition-colors text-white-pure rounded-sm font-sans"
                    required
                  />
                </div>
                <div className="flex flex-col space-y-1">
                  <label htmlFor="email" className="text-xs font-mono text-gray-muted uppercase tracking-wider">
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-black-pure border border-gray-dark focus:border-accent px-4 py-2.5 text-sm outline-none transition-colors text-white-pure rounded-sm font-sans"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-1">
                <label htmlFor="subject" className="text-xs font-mono text-gray-muted uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="bg-black-pure border border-gray-dark focus:border-accent px-4 py-2.5 text-sm outline-none transition-colors text-white-pure rounded-sm font-sans"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label htmlFor="message" className="text-xs font-mono text-gray-muted uppercase tracking-wider">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="bg-black-pure border border-gray-dark focus:border-accent px-4 py-2.5 text-sm outline-none transition-colors text-white-pure rounded-sm resize-none font-sans"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-accent text-black-pure border border-accent hover:bg-black-pure hover:text-accent font-bold font-mono text-sm tracking-widest uppercase transition-all duration-350 cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Submit Message'}
              </button>
            </form>
          </div>

          {/* Contact Details & Map */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            {/* Information Card */}
            <div className="bg-black-card border border-gray-dark p-8 rounded-sm relative">
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-accent"></div>
              
              <h3 className="font-mono font-bold text-lg border-b border-gray-dark pb-2 text-accent mb-6">
                Information
              </h3>
              
              <div className="space-y-4 text-sm font-sans">
                <div className="flex items-center gap-3 text-gray-muted hover:text-white-pure transition-colors">
                  <FaEnvelope className="text-accent shrink-0" />
                  <span>saurabh.yadav@example.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-muted">
                  <FaMapMarkerAlt className="text-accent shrink-0" />
                  <span>Delhi NCR, India</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 border-t border-gray-dark/50 pt-6">
                <h4 className="text-xs font-mono text-gray-muted uppercase tracking-wider mb-4">Connect on Socials</h4>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/saurabh-yadav"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-dark hover:border-accent text-gray-muted hover:text-accent rounded-full transition-all duration-300"
                    aria-label="GitHub"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href="https://linkedin.com/in/saurabh-yadav"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-dark hover:border-accent text-gray-muted hover:text-accent rounded-full transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={16} />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-dark hover:border-accent text-gray-muted hover:text-accent rounded-full transition-all duration-300"
                    aria-label="Twitter"
                  >
                    <FaTwitter size={16} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-gray-dark hover:border-accent text-gray-muted hover:text-accent rounded-full transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* Styled Map Container */}
            <div className="h-[250px] border-2 border-accent/20 rounded-sm overflow-hidden bg-black-card relative">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.1000%2C28.5500%2C77.4000%2C28.7500&amp;layer=mapnik"
                title="Saurabh Yadav Location Map"
                className="w-full h-full border-none filter grayscale invert contrast-125"
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
