import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Attach JWT token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Client-side fallback data in case the server is completely down
const LOCAL_FALLBACKS = {
  projects: [
    {
      _id: 'local_p1',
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
      _id: 'local_p2',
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
      _id: 'local_p3',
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
      _id: 'local_p4',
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
      _id: 'local_p5',
      title: 'URL Shortener',
      description: 'A lightweight utility that generates short, trackable links with visitor geolocation, device detection, and QR code generations.',
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      github: 'https://github.com/saurabh-yadav/url-shortener',
      liveDemo: 'https://short.saurabh.com',
      techStack: ['Node.js', 'Express', 'MongoDB', 'React', 'Tailwind CSS'],
      category: 'Tools',
      featured: false
    }
  ],
  skills: [
    { _id: 'l_sk1', category: 'Frontend', skill: 'React', percentage: 90 },
    { _id: 'l_sk2', category: 'Frontend', skill: 'JavaScript', percentage: 92 },
    { _id: 'l_sk3', category: 'Frontend', skill: 'HTML5/CSS3', percentage: 95 },
    { _id: 'l_sk4', category: 'Frontend', skill: 'Tailwind CSS', percentage: 88 },
    { _id: 'l_sk5', category: 'Backend', skill: 'Node.js', percentage: 85 },
    { _id: 'l_sk6', category: 'Backend', skill: 'Express.js', percentage: 87 },
    { _id: 'l_sk7', category: 'Backend', skill: 'MongoDB', percentage: 80 },
    { _id: 'l_sk8', category: 'Backend', skill: 'REST APIs', percentage: 90 },
    { _id: 'l_sk9', category: 'Programming', skill: 'C++', percentage: 88 },
    { _id: 'l_sk10', category: 'Programming', skill: 'Python', percentage: 80 },
    { _id: 'l_sk11', category: 'Programming', skill: 'Data Structures & Algorithms', percentage: 86 },
    { _id: 'l_sk12', category: 'Tools', skill: 'Git & GitHub', percentage: 90 },
    { _id: 'l_sk13', category: 'Tools', skill: 'VS Code', percentage: 95 },
    { _id: 'l_sk14', category: 'Tools', skill: 'Postman', percentage: 88 },
    { _id: 'l_sk15', category: 'Tools', skill: 'Linux', percentage: 75 },
    { _id: 'l_sk16', category: 'GATE Subjects', skill: 'Operating Systems', percentage: 85 },
    { _id: 'l_sk17', category: 'GATE Subjects', skill: 'Database Management Systems (DBMS)', percentage: 88 },
    { _id: 'l_sk18', category: 'GATE Subjects', skill: 'Computer Networks (CN)', percentage: 80 },
    { _id: 'l_sk19', category: 'GATE Subjects', skill: 'Theory of Computation (TOC)', percentage: 82 },
    { _id: 'l_sk20', category: 'GATE Subjects', skill: 'Compiler Design', percentage: 78 },
    { _id: 'l_sk21', category: 'GATE Subjects', skill: 'Algorithms & Discrete Mathematics', percentage: 85 }
  ],
  blogs: [
    {
      _id: 'l_bl1',
      title: 'How I Started MERN Stack Development',
      content: 'My journey into MERN development started during my sophomore year in B.Tech. I began with basic HTML and CSS, then quickly transitioned to JavaScript. Once I built a firm foundation, I dived into React. React is a game-changer. The component-driven architecture makes building modular UIs incredibly easy. Node and Express followed naturally. Connecting it all with MongoDB Atlas completed the stack. In this article, I share my roadmaps, the projects I built, and the common pitfalls to avoid for beginners.',
      summary: 'An detailed roadmap and personal journey of how I learned React, Node.js, Express, and MongoDB from scratch.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      tags: ['Web Development', 'MERN Stack', 'React', 'Guide'],
      createdAt: '2026-03-15T00:00:00.000Z'
    },
    {
      _id: 'l_bl2',
      title: 'Balancing B.Tech Placements and GATE CSE 2027 Preparation',
      content: 'A major dilemma for final year computer science students is choosing between corporate placement preparation and GATE preparation. In this write-up, I break down how I schedule my time. I divide my day into Core CSE Subjects (TOC, OS, DBMS, Algorithms) for GATE, and coding practice (DSA on LeetCode) for coding rounds. I discuss my strategy of using GATE subjects to actually clear placements, as placement exams test the exact same fundamentals. Consistency is key, and I explain how to stay focused.',
      summary: 'A strategy guide for B.Tech CSE students juggling placements, coding tests, and GATE prep.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      tags: ['GATE CSE', 'Placement Prep', 'Career', 'Study Strategy'],
      createdAt: '2026-05-10T00:00:00.000Z'
    },
    {
      _id: 'l_bl3',
      title: 'Web Development Tips for Productive Engineering',
      content: 'Productivity in software engineering is less about typing speed and more about using the right workflows. In this article, I cover some of my favorite VS Code shortcuts, setting up a customized Zsh terminal, mastering git command flow, testing APIs efficiently using Postman environments, and using Tailwind custom configurations to develop beautiful visual interfaces in record time.',
      summary: 'Speed up your web development workflow with these essential tools and terminal shortcuts.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      tags: ['Web Development', 'VS Code', 'Git', 'Productivity'],
      createdAt: '2026-06-01T00:00:00.000Z'
    }
  ]
};

// Safe API Call Wrapper
const safeCall = async (promise, fallbackValue) => {
  try {
    const response = await promise;
    return response.data;
  } catch (error) {
    console.warn('API error occurred. Using local fallback data:', error.message);
    return fallbackValue;
  }
};

export const ProjectService = {
  getAll: () => safeCall(api.get('/projects'), LOCAL_FALLBACKS.projects),
  create: (data) => api.post('/projects', data).then(r => r.data),
  update: (id, data) => api.put(`/projects/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/projects/${id}`).then(r => r.data),
};

export const SkillService = {
  getAll: () => safeCall(api.get('/skills'), LOCAL_FALLBACKS.skills),
  create: (data) => api.post('/skills', data).then(r => r.data),
  update: (id, data) => api.put(`/skills/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/skills/${id}`).then(r => r.data),
};

export const BlogService = {
  getAll: () => safeCall(api.get('/blogs'), LOCAL_FALLBACKS.blogs),
  getById: (id) => safeCall(api.get(`/blogs/${id}`), LOCAL_FALLBACKS.blogs.find(b => b._id === id)),
  create: (data) => api.post('/blogs', data).then(r => r.data),
  update: (id, data) => api.put(`/blogs/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/blogs/${id}`).then(r => r.data),
};

export const ContactService = {
  getAll: () => safeCall(api.get('/contacts'), []),
  create: (data) => api.post('/contacts', data).then(r => r.data),
  delete: (id) => api.delete(`/contacts/${id}`).then(r => r.data),
};

export const AnalyticsService = {
  getSummary: () => safeCall(api.get('/analytics'), {
    visitors: 1240,
    projectViews: 342,
    resumeDownloads: 198,
    chartData: [
      { date: 'Mon', count: 42 },
      { date: 'Tue', count: 50 },
      { date: 'Wed', count: 35 },
      { date: 'Thu', count: 60 },
      { date: 'Fri', count: 80 },
      { date: 'Sat', count: 45 },
      { date: 'Sun', count: 55 }
    ]
  }),
  logMetric: (metric, targetId) => api.post('/analytics', { metric, targetId }).catch(() => {}),
};

export const AuthService = {
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (error) {
      // Offline fallback login: admin@saurabh.com / admin123
      if (email === 'admin@saurabh.com' && password === 'admin123') {
        const mockResponse = {
          _id: 'mock_admin_id',
          name: 'Saurabh Yadav (Offline)',
          email: 'admin@saurabh.com',
          token: 'mock_token_secret_123',
          isOfflineMock: true
        };
        localStorage.setItem('token', mockResponse.token);
        return mockResponse;
      }
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  },
  logout: () => {
    localStorage.removeItem('token');
  },
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};
