import React from 'react';
import { FaTrophy, FaCertificate, FaGraduationCap, FaCode } from 'react-icons/fa';

const Achievements = () => {
  const categories = [
    {
      icon: <FaGraduationCap size={24} />,
      title: 'GATE CSE 2027 Prep',
      details: [
        'Dedicated preparation tracker for GATE 2027.',
        'Core Subject Revision: OS, DBMS, CN, TOC, Algorithms.',
        'Simulated Mock Tests: Maintaining 75+ mock test percentiles.',
        'Structured daily revision cycles on Engineering Mathematics.'
      ]
    },
    {
      icon: <FaTrophy size={24} />,
      title: 'Hackathons & Contests',
      details: [
        'Smart India Hackathon (SIH) - Institutional Round Nominee.',
        'Participated in multiple local and global Web-3 Hackathons.',
        'Weekly Coding Challenges: Continuous streak in platform tests.',
        'Collaborative coding runner: Developed hackathon portals in 24 hrs.'
      ]
    },
    {
      icon: <FaCertificate size={24} />,
      title: 'Certifications',
      details: [
        'Full-Stack Developer Certification (Udemy / Coursera).',
        'Advanced Data Structures in C++ (GeeksforGeeks).',
        'Modern React and State Architectures.',
        'Node.js API Development & Deployment Essentials.'
      ]
    }
  ];

  const codingProfiles = [
    {
      platform: 'LeetCode',
      solved: '500+ Problems',
      rating: 'Top 15%',
      badge: 'Knight / Guardian Aspirant',
      breakdown: { easy: 180, medium: 280, hard: 40 },
      link: 'https://leetcode.com/saurabh-yadav'
    },
    {
      platform: 'CodeChef',
      solved: '150+ Contests',
      rating: '3-Star Coder',
      badge: 'Highest Rating: 1650',
      breakdown: { easy: 80, medium: 60, hard: 10 },
      link: 'https://codechef.com/users/saurabh-yadav'
    },
    {
      platform: 'GeeksforGeeks',
      solved: '250+ Problems',
      rating: 'Coding Score: 850',
      badge: 'Articles Contributor',
      breakdown: { easy: 100, medium: 130, hard: 20 },
      link: 'https://geeksforgeeks.org/user/saurabh-yadav'
    },
    {
      platform: 'HackerRank',
      solved: 'Multiple Stars',
      rating: '5-Star (Problem Solving)',
      badge: 'C++ Certified Badge',
      breakdown: { easy: 40, medium: 30, hard: 10 },
      link: 'https://hackerrank.com/saurabh-yadav'
    }
  ];

  return (
    <section className="min-h-screen bg-black-pure text-white-pure py-24 px-6 relative flex flex-col justify-center border-b border-gray-dark">
      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col space-y-16">
        
        {/* Title */}
        <div className="text-center">
          <span className="font-mono text-gray-muted text-sm uppercase tracking-widest block mb-2">My milestones</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Achievements & Profiles</h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-black-card border border-gray-dark p-8 rounded-sm relative hover:border-accent/30 transition-colors">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-accent"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-accent"></div>
              
              <div className="flex items-center gap-4 border-b border-gray-dark pb-4 mb-6">
                <span className="text-accent">{cat.icon}</span>
                <h3 className="font-bold text-lg tracking-tight font-mono">{cat.title}</h3>
              </div>
              <ul className="space-y-3">
                {cat.details.map((detail, dIdx) => (
                  <li key={dIdx} className="text-sm text-gray-muted flex items-start gap-2 leading-relaxed">
                    <span className="text-accent mt-1.5 shrink-0 block w-1.5 h-1.5 bg-accent rounded-full"></span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Coding Profiles Section */}
        <div className="border-t border-gray-dark pt-12">
          <h3 className="font-mono font-bold text-lg mb-8 text-center text-accent flex items-center justify-center gap-2">
            <FaCode /> Coding Profiles Statistics
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {codingProfiles.map((profile, idx) => (
              <a
                key={idx}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-black-card border border-gray-dark p-6 rounded-sm hover:border-accent transition-all duration-300 animate-fadeIn"
              >
                <div className="flex justify-between items-center border-b border-gray-dark pb-3 mb-4">
                  <h4 className="font-bold text-base font-mono text-white-pure group-hover:underline">
                    {profile.platform}
                  </h4>
                  <span className="text-[10px] font-mono text-gray-muted group-hover:text-accent border border-gray-dark group-hover:border-accent px-2 py-0.5 rounded-sm transition-colors">
                    View profile
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-xs text-gray-muted font-mono block uppercase">Solved Questions</span>
                    <span className="text-lg font-extrabold text-accent">{profile.solved}</span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-muted font-mono block uppercase">Global Rating</span>
                    <span className="text-sm font-semibold text-accent">{profile.rating}</span>
                  </div>
                  <div className="text-xs font-mono text-gray-muted">{profile.badge}</div>

                  {/* Visual progress bar splits (Easy/Medium/Hard) */}
                  <div className="pt-2">
                    <span className="text-[10px] font-mono text-gray-muted uppercase block mb-1">Difficulty Breakdown</span>
                    <div className="w-full h-3 bg-black-pure border border-gray-dark p-[1px] flex gap-[2px] rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-accent animate-pulse"
                        style={{ width: `${(profile.breakdown.easy / (profile.breakdown.easy + profile.breakdown.medium + profile.breakdown.hard)) * 100}%` }}
                        title={`Easy: ${profile.breakdown.easy}`}
                      ></div>
                      <div
                        className="h-full bg-gray-muted"
                        style={{ width: `${(profile.breakdown.medium / (profile.breakdown.easy + profile.breakdown.medium + profile.breakdown.hard)) * 100}%` }}
                        title={`Medium: ${profile.breakdown.medium}`}
                      ></div>
                      <div
                        className="h-full bg-gray-dark"
                        style={{ width: `${(profile.breakdown.hard / (profile.breakdown.easy + profile.breakdown.medium + profile.breakdown.hard)) * 100}%` }}
                        title={`Hard: ${profile.breakdown.hard}`}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-gray-muted mt-1 select-none">
                      <span>E: {profile.breakdown.easy}</span>
                      <span>M: {profile.breakdown.medium}</span>
                      <span>H: {profile.breakdown.hard}</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;
