import React from 'react';
import { FaGraduationCap, FaMapMarkerAlt, FaUser, FaLaptopCode, FaBrain, FaGlobe, FaCode, FaVideo } from 'react-icons/fa';

const About = () => {
  const infoItems = [
    { icon: <FaUser />, label: 'Name', value: 'Saurabh Yadav' },
    { icon: <FaMapMarkerAlt />, label: 'Location', value: 'India' },
    { icon: <FaGraduationCap />, label: 'Education', value: 'B.Tech in Computer Science & Engineering' },
    { icon: <FaGlobe />, label: 'University', value: 'Madan Mohan Malaviya University of Technology, Gorakhpur' },
  ];

  const timeline = [
    { year: '2021', title: 'Started BTech CSE', desc: 'Initiated studies in Computer Science, focusing on fundamentals like OOPs, Calculus, and digital logic.' },
    { year: '2024', title: 'MERN Stack Projects', desc: 'Dived deep into React, Node.js, and MongoDB. Built full-stack web applications and API architectures.' },
    { year: '2025', title: 'Final Year CSE', desc: 'Undertook major project design, internship prep, and advanced algorithms study.' },
    { year: '2026', title: 'GATE Preparation', desc: 'Focused gate revision cycles, solving subject test series, DBMS, Operating Systems, TOC, and compiler design.' },
  ];

  const interests = [
    { icon: <FaLaptopCode />, title: 'Web Development', desc: 'Crafting responsive MERN applications with custom designs and fast REST interfaces.' },
    { icon: <FaBrain />, title: 'AI & ML', desc: 'Exploring large language models, prompt engineering, and intelligent chatbot systems.' },
    { icon: <FaGlobe />, title: 'Open Source', desc: 'Contributing to packages, understanding coding standards, and sharing modular repositories.' },
    { icon: <FaCode />, title: 'Competitive Programming', desc: 'Solving core DSA problems on LeetCode, CodeChef, and analyzing algorithmic space-time complexities.' },
    { icon: <FaVideo />, title: 'Video Editing', desc: 'Editing tutorials, video clips, and working with frame timelines for graphic creation.' },
  ];

  return (
    <section className="min-h-screen bg-black-dark text-white-pure py-24 px-6 relative flex flex-col justify-center border-b border-gray-dark">
      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col space-y-16">
        
        {/* Title */}
        <div className="text-center md:text-left">
          <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">Get to know me</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Who Am I?</h2>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Personal Info */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="border border-gray-dark bg-black-card p-8 relative rounded-sm">
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent"></div>
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-accent"></div>
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-accent"></div>
              
              <h3 className="font-mono font-bold text-lg mb-6 border-b border-gray-dark pb-2 text-accent">Personal Details</h3>
              <div className="space-y-4">
                {infoItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="text-gray-muted mt-1">{item.icon}</span>
                    <div>
                      <p className="text-xs font-mono text-gray-muted uppercase tracking-wider">{item.label}</p>
                      <p className="text-sm font-semibold text-white-pure mt-0.5">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-7">
            <h3 className="font-mono font-bold text-lg mb-8 border-b border-gray-dark pb-2 text-accent">Journey Timeline</h3>
            <div className="relative border-l border-gray-dark pl-6 ml-4 space-y-8">
              {timeline.map((step, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-black-pure border-2 border-accent rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-125">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                  </div>
                  <div className="p-4 border border-transparent hover:border-gray-dark hover:bg-black-card transition-all duration-300 rounded-sm">
                    <span className="font-mono text-xs text-gray-muted bg-gray-dark/50 border border-gray-dark px-2 py-0.5 rounded-full select-none">{step.year}</span>
                    <h4 className="text-base font-bold text-white-pure mt-2">{step.title}</h4>
                    <p className="text-sm text-gray-muted mt-1 font-sans leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Interests Section */}
        <div className="border-t border-gray-dark pt-12">
          <h3 className="font-mono font-bold text-lg mb-8 text-accent text-center lg:text-left">Fields of Interest</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {interests.map((item, idx) => (
              <div
                key={idx}
                className="group border border-gray-dark bg-black-card p-6 rounded-sm transition-all duration-300 hover:border-accent hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <span className="text-accent group-hover:text-black-pure group-hover:bg-accent p-3 border border-gray-dark bg-black-pure rounded-full inline-block mb-4 transition-all duration-350">
                    {item.icon}
                  </span>
                  <h4 className="text-sm font-bold tracking-wider uppercase mb-2 text-white-pure font-mono">{item.title}</h4>
                  <p className="text-xs text-gray-muted leading-relaxed font-sans">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
