let mockUsers = [
  {
    _id: 'mock_admin_id',
    name: 'Saurabh Yadav',
    email: 'admin@saurabh.com',
    password: '$2a$10$tM50B1B3M1f.cM1dE1mB1eq38kU7qF.t.5b37WjK0aN66RqyM3032', // bcrypt hash for 'admin123'
  }
];

let mockProjects = [
  {
    _id: 'mock_proj_1',
    title: 'MERN Chat App',
    description: 'A real-time messaging application with private chat, active status, group channels, and typing indicators.',
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    github: 'https://github.com/saurabh-yadav/mern-chat-app',
    liveDemo: 'https://mern-chat.saurabh.com',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    category: 'Full Stack',
    featured: true
  },
  {
    _id: 'mock_proj_2',
    title: 'E-Commerce Store',
    description: 'A fully-featured e-commerce platform with a shopping cart, Stripe payment integration, and a comprehensive admin management dashboard.',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    github: 'https://github.com/saurabh-yadav/mern-ecommerce',
    liveDemo: 'https://shop.saurabh.com',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit', 'Stripe API'],
    category: 'Full Stack',
    featured: true
  },
  {
    _id: 'mock_proj_3',
    title: 'GATE Preparation Platform',
    description: 'A comprehensive study companion for GATE CSE aspirants featuring subject-wise notes, structured quizzes, daily progress tracking, and performance analytics.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    github: 'https://github.com/saurabh-yadav/gate-prep-platform',
    liveDemo: 'https://gate.saurabh.com',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Framer Motion', 'ChartJS'],
    category: 'Web Development',
    featured: true
  },
  {
    _id: 'mock_proj_4',
    title: 'AI Chat Assistant',
    description: 'An AI-powered conversation assistant integrated with Gemini API, featuring markdown parsing, code syntax highlighting, and conversation history context.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    github: 'https://github.com/saurabh-yadav/ai-assistant',
    liveDemo: 'https://ai-chat.saurabh.com',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Gemini API', 'Express'],
    category: 'AI & ML',
    featured: false
  },
  {
    _id: 'mock_proj_5',
    title: 'URL Shortener',
    description: 'A lightweight utility that generates short, trackable links with visitor geolocation, device detection, and QR code generations.',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    github: 'https://github.com/saurabh-yadav/url-shortener',
    liveDemo: 'https://short.saurabh.com',
    techStack: ['Node.js', 'Express', 'MongoDB', 'React', 'Tailwind CSS'],
    category: 'Tools',
    featured: false
  }
];

let mockSkills = [
  { _id: 'mock_skill_1', category: 'Frontend', skill: 'React', percentage: 90 },
  { _id: 'mock_skill_2', category: 'Frontend', skill: 'JavaScript', percentage: 92 },
  { _id: 'mock_skill_3', category: 'Frontend', skill: 'HTML5/CSS3', percentage: 95 },
  { _id: 'mock_skill_4', category: 'Frontend', skill: 'Tailwind CSS', percentage: 88 },
  { _id: 'mock_skill_5', category: 'Backend', skill: 'Node.js', percentage: 85 },
  { _id: 'mock_skill_6', category: 'Backend', skill: 'Express.js', percentage: 87 },
  { _id: 'mock_skill_7', category: 'Backend', skill: 'MongoDB', percentage: 80 },
  { _id: 'mock_skill_8', category: 'Backend', skill: 'REST APIs', percentage: 90 },
  { _id: 'mock_skill_9', category: 'Backend', skill: 'JWT Authentication', percentage: 85 },
  { _id: 'mock_skill_10', category: 'Programming', skill: 'C++', percentage: 88 },
  { _id: 'mock_skill_11', category: 'Programming', skill: 'Python', percentage: 80 },
  { _id: 'mock_skill_12', category: 'Programming', skill: 'Data Structures & Algorithms', percentage: 86 },
  { _id: 'mock_skill_13', category: 'Tools', skill: 'Git & GitHub', percentage: 90 },
  { _id: 'mock_skill_14', category: 'Tools', skill: 'VS Code', percentage: 95 },
  { _id: 'mock_skill_15', category: 'Tools', skill: 'Postman', percentage: 88 },
  { _id: 'mock_skill_16', category: 'Tools', skill: 'Linux', percentage: 75 },
  { _id: 'mock_skill_17', category: 'GATE Subjects', skill: 'Operating Systems', percentage: 85 },
  { _id: 'mock_skill_18', category: 'GATE Subjects', skill: 'Database Management Systems (DBMS)', percentage: 88 },
  { _id: 'mock_skill_19', category: 'GATE Subjects', skill: 'Computer Networks (CN)', percentage: 80 },
  { _id: 'mock_skill_20', category: 'GATE Subjects', skill: 'Theory of Computation (TOC)', percentage: 82 },
  { _id: 'mock_skill_21', category: 'GATE Subjects', skill: 'Compiler Design', percentage: 78 },
  { _id: 'mock_skill_22', category: 'GATE Subjects', skill: 'Algorithms & Discrete Mathematics', percentage: 85 }
];

let mockBlogs = [
  {
    _id: 'mock_blog_1',
    title: 'How I Started MERN Stack Development',
    content: 'My journey into MERN development started during my sophomore year in B.Tech. I began with basic HTML and CSS, then quickly transitioned to JavaScript. Once I built a firm foundation, I dived into React. React is a game-changer. The component-driven architecture makes building modular UIs incredibly easy. Node and Express followed naturally. Connecting it all with MongoDB Atlas completed the stack. In this article, I share my roadmaps, the projects I built, and the common pitfalls to avoid for beginners.',
    summary: 'An detailed roadmap and personal journey of how I learned React, Node.js, Express, and MongoDB from scratch.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Web Development', 'MERN Stack', 'React', 'Guide'],
    createdAt: new Date('2026-03-15T00:00:00.000Z')
  },
  {
    _id: 'mock_blog_2',
    title: 'Balancing B.Tech Placements and GATE CSE 2027 Preparation',
    content: 'A major dilemma for final year computer science students is choosing between corporate placement preparation and GATE preparation. In this write-up, I break down how I schedule my time. I divide my day into Core CSE Subjects (TOC, OS, DBMS, Algorithms) for GATE, and coding practice (DSA on LeetCode) for coding rounds. I discuss my strategy of using GATE subjects to actually clear placements, as placement exams test the exact same fundamentals. Consistency is key, and I explain how to stay focused.',
    summary: 'A strategy guide for B.Tech CSE students juggling placements, coding tests, and GATE prep.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['GATE CSE', 'Placement Prep', 'Career', 'Study Strategy'],
    createdAt: new Date('2026-05-10T00:00:00.000Z')
  },
  {
    _id: 'mock_blog_3',
    title: 'Web Development Tips for Productive Engineering',
    content: 'Productivity in software engineering is less about typing speed and more about using the right workflows. In this article, I cover some of my favorite VS Code shortcuts, setting up a customized Zsh terminal, mastering git command flow, testing APIs efficiently using Postman environments, and using Tailwind custom configurations to develop beautiful visual interfaces in record time.',
    summary: 'Speed up your web development workflow with these essential tools and terminal shortcuts.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    tags: ['Web Development', 'VS Code', 'Git', 'Productivity'],
    createdAt: new Date('2026-06-01T00:00:00.000Z')
  }
];

let mockContacts = [
  {
    _id: 'mock_contact_1',
    name: 'Jane Doe',
    email: 'jane@example.com',
    subject: 'Freelance Inquiry',
    message: 'Hello Saurabh, I saw your portfolio and loved your MERN Chat App. Are you open to freelance Web Development contracts?',
    createdAt: new Date('2026-06-17T14:30:00.000Z')
  }
];

let mockAnalytics = [
  { _id: 'mock_an_1', metric: 'visitor', timestamp: new Date('2026-06-12') },
  { _id: 'mock_an_2', metric: 'visitor', timestamp: new Date('2026-06-13') },
  { _id: 'mock_an_3', metric: 'visitor', timestamp: new Date('2026-06-14') },
  { _id: 'mock_an_4', metric: 'visitor', timestamp: new Date('2026-06-15') },
  { _id: 'mock_an_5', metric: 'visitor', timestamp: new Date('2026-06-16') },
  { _id: 'mock_an_6', metric: 'visitor', timestamp: new Date('2026-06-17') },
  { _id: 'mock_an_7', metric: 'visitor', timestamp: new Date('2026-06-18') },
  { _id: 'mock_an_8', metric: 'project_view', targetId: 'mock_proj_1', timestamp: new Date() },
  { _id: 'mock_an_9', metric: 'resume_download', timestamp: new Date() }
];

module.exports = {
  mockUsers,
  mockProjects,
  mockSkills,
  mockBlogs,
  mockContacts,
  mockAnalytics
};
