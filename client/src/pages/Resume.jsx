import React from 'react';
import { FaDownload, FaEye } from 'react-icons/fa';
import { AnalyticsService } from '../services/api';

const Resume = () => {
  const handleDownload = () => {
    AnalyticsService.logMetric('resume_download', 'resume_page_download');
    window.print();
  };

  const handleView = () => {
    AnalyticsService.logMetric('resume_download', 'resume_page_view');
    const element = document.getElementById('resume-sheet');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-black-dark text-white-pure py-24 px-6 relative flex flex-col justify-center border-b border-gray-dark">
      <div className="max-w-4xl mx-auto w-full z-10 flex flex-col space-y-12">
        
        {/* Title & Actions Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">Curriculum Vitae</span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Professional Resume</h2>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={handleView}
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-dark hover:border-accent text-gray-muted hover:text-accent font-mono text-xs tracking-wider transition-all duration-300 rounded-sm cursor-pointer"
            >
              <FaEye size={12} /> View Section
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-5 py-2.5 bg-accent text-black-pure border border-accent hover:bg-black-pure hover:text-accent font-mono text-xs font-semibold tracking-wider transition-all duration-300 rounded-sm cursor-pointer"
            >
              <FaDownload size={12} /> Download PDF / Print
            </button>
          </div>
        </div>

        {/* Embedded Interactive Resume Sheet */}
        <div
          id="resume-sheet"
          className="bg-white text-black p-8 md:p-12 shadow-2xl border-2 border-accent/40 rounded-sm font-sans mx-auto w-full max-w-[800px] text-left leading-relaxed relative print:p-0 print:border-none print:shadow-none"
        >
          {/* Custom watermark print styles */}
          <style>{`
            @media print {
              body * {
                visibility: hidden;
              }
              #resume-sheet, #resume-sheet * {
                visibility: visible;
              }
              #resume-sheet {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                color: black !important;
                background: white !important;
              }
            }
          `}</style>

          {/* Header */}
          <div className="text-center border-b-2 border-black pb-6">
            <h3 className="text-3xl font-extrabold tracking-tight uppercase">Saurabh Yadav</h3>
            <p className="text-sm font-mono text-gray-700 mt-2">
              Final Year CSE Student | MERN Stack Developer | GATE CSE 2027 Aspirant
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-mono text-gray-600 mt-2">
              <span>Email: saurabh.yadav@example.com</span>
              <span>•</span>
              <span>Phone: +91 XXXXX XXXXX</span>
              <span>•</span>
              <span>Github: github.com/saurabh-yadav</span>
              <span>•</span>
              <span>LinkedIn: linkedin.com/in/saurabh-yadav</span>
            </div>
          </div>

          {/* Grid Content */}
          <div className="space-y-6 mt-6">
            
            {/* Education */}
            <div>
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Education</h4>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <div>
                    <span className="font-bold text-sm">B.Tech in Computer Science & Engineering</span>
                    <p className="text-gray-700">AKTU Affiliated Institution</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">2022 – 2026 (Expected)</span>
                    <p className="text-gray-600">CGPA: 8.2 / 10.0</p>
                  </div>
                </div>
                <div className="flex justify-between text-xs">
                  <div>
                    <span className="font-bold text-sm">Intermediate (Class XII)</span>
                    <p className="text-gray-700">CBSE Board</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">2022</span>
                    <p className="text-gray-600">Percentage: 88%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Technical Skills</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs">
                <div>
                  <span className="font-bold">Languages:</span> C++, Python, JavaScript (ES6+), Java, SQL.
                </div>
                <div>
                  <span className="font-bold">Frontend:</span> React.js, Redux Toolkit, Tailwind CSS, HTML5, CSS3.
                </div>
                <div>
                  <span className="font-bold">Backend:</span> Node.js, Express.js, REST APIs, WebSocket (Socket.io).
                </div>
                <div>
                  <span className="font-bold">Databases:</span> MongoDB, Mongoose, PostgreSQL.
                </div>
                <div>
                  <span className="font-bold">Developer Tools:</span> Git, GitHub, VS Code, Postman, Linux.
                </div>
                <div>
                  <span className="font-bold">GATE Core:</span> OS, DBMS, Computer Networks, TOC, Compiler Design.
                </div>
              </div>
            </div>

            {/* Experience / Projects */}
            <div>
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Academic & Personal Projects</h4>
              <div className="space-y-3">
                <div className="text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-sm">Real-Time MERN Chat Application</span>
                    <span>2024</span>
                  </div>
                  <p className="text-gray-600 italic">React, Express, MongoDB, Socket.io</p>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-gray-700">
                    <li>Developed responsive chat UI with online status flags and custom typing states.</li>
                    <li>Configured real-time duplex pipelines using Socket.io and stored messages in MongoDB.</li>
                  </ul>
                </div>

                <div className="text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-sm">GATE CSE Preparation Quiz Companion</span>
                    <span>2025</span>
                  </div>
                  <p className="text-gray-600 italic">React, Express, Node.js, Mongoose</p>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-gray-700">
                    <li>Created progress tracking dashboard showing subject-wise mock percentile aggregations.</li>
                    <li>Designed quiz modules with timers, question reviews, and automated scoring reports.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Key Achievements */}
            <div>
              <h4 className="text-sm font-mono font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Key Accomplishments</h4>
              <ul className="list-disc pl-4 text-xs space-y-1 text-gray-700">
                <li>Solved <span className="font-bold">500+ problems</span> across LeetCode, CodeChef, and GeeksforGeeks.</li>
                <li>Ranked in top 15% on LeetCode weekly coding challenges.</li>
                <li>Secured 3-Star coding rating on CodeChef (Highest Rating: 1650).</li>
                <li>Consistently preparing for GATE CSE 2027 targeting a top 500 AIR rank.</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Resume;
