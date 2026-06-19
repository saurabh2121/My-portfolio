import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AuthService,
  ProjectService,
  SkillService,
  BlogService,
  ContactService,
  AnalyticsService
} from '../services/api';
import { FaTrash, FaEdit, FaPlus, FaSignOutAlt, FaChartBar, FaFolder, FaBrain, FaBookOpen, FaEnvelope } from 'react-icons/fa';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals & Form State
  const [modalType, setModalType] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [activeId, setActiveId] = useState(null);
  
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', image: '', github: '', liveDemo: '', techStack: '', category: 'Full Stack', featured: false
  });
  const [skillForm, setSkillForm] = useState({
    category: 'Frontend', skill: '', percentage: 80
  });
  const [blogForm, setBlogForm] = useState({
    title: '', content: '', image: '', summary: '', tags: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!AuthService.isAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [stats, projs, skls, blgs, msgs] = await Promise.all([
        AnalyticsService.getSummary(),
        ProjectService.getAll(),
        SkillService.getAll(),
        BlogService.getAll(),
        ContactService.getAll()
      ]);
      setAnalytics(stats);
      setProjects(projs);
      setSkills(skls);
      setBlogs(blgs);
      setMessages(msgs);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    AuthService.logout();
    navigate('/');
  };

  // --- CRUD Actions ---

  // Project CRUD
  const saveProject = async (e) => {
    e.preventDefault();
    const data = {
      ...projectForm,
      techStack: projectForm.techStack.split(',').map(t => t.trim()).filter(Boolean)
    };
    try {
      if (editMode) {
        await ProjectService.update(activeId, data);
      } else {
        await ProjectService.create(data);
      }
      setModalType('');
      loadDashboardData();
    } catch (err) {
      alert('Error saving project: ' + err.message);
    }
  };

  const deleteProjectItem = async (id) => {
    if (window.confirm('Delete this project?')) {
      await ProjectService.delete(id);
      loadDashboardData();
    }
  };

  const openProjectEdit = (p) => {
    setProjectForm({
      title: p.title,
      description: p.description,
      image: p.image,
      github: p.github,
      liveDemo: p.liveDemo,
      techStack: p.techStack.join(', '),
      category: p.category,
      featured: p.featured
    });
    setActiveId(p._id);
    setEditMode(true);
    setModalType('project');
  };

  // Skill CRUD
  const saveSkill = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await SkillService.update(activeId, skillForm);
      } else {
        await SkillService.create(skillForm);
      }
      setModalType('');
      loadDashboardData();
    } catch (err) {
      alert('Error saving skill: ' + err.message);
    }
  };

  const deleteSkillItem = async (id) => {
    if (window.confirm('Delete this skill?')) {
      await SkillService.delete(id);
      loadDashboardData();
    }
  };

  const openSkillEdit = (s) => {
    setSkillForm({ category: s.category, skill: s.skill, percentage: s.percentage });
    setActiveId(s._id);
    setEditMode(true);
    setModalType('skill');
  };

  // Blog CRUD
  const saveBlog = async (e) => {
    e.preventDefault();
    const data = {
      ...blogForm,
      tags: blogForm.tags.split(',').map(t => t.trim()).filter(Boolean)
    };
    try {
      if (editMode) {
        await BlogService.update(activeId, data);
      } else {
        await BlogService.create(data);
      }
      setModalType('');
      loadDashboardData();
    } catch (err) {
      alert('Error saving blog: ' + err.message);
    }
  };

  const deleteBlogItem = async (id) => {
    if (window.confirm('Delete this blog post?')) {
      await BlogService.delete(id);
      loadDashboardData();
    }
  };

  const openBlogEdit = (b) => {
    setBlogForm({
      title: b.title,
      content: b.content,
      image: b.image,
      summary: b.summary,
      tags: b.tags.join(', ')
    });
    setActiveId(b._id);
    setEditMode(true);
    setModalType('blog');
  };

  // Messages Actions
  const deleteMessage = async (id) => {
    if (window.confirm('Delete this contact message?')) {
      await ContactService.delete(id);
      loadDashboardData();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black-pure text-white-pure flex justify-center items-center font-mono">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent"></div>
          <span>Synchronizing control session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black-pure text-white-pure flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Dashboard Navigation */}
      <aside className="w-full md:w-64 bg-black-card border-b md:border-b-0 md:border-r border-gray-dark p-6 flex flex-col justify-between shrink-0">
        <div>
          <div className="font-mono font-bold text-xl uppercase tracking-wider mb-8 flex items-center justify-between border-b border-gray-dark pb-4">
            <span>Control Panel</span>
            <span className="text-xs text-accent bg-accent-bg px-2 py-0.5 rounded-full select-none">v1.0</span>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-mono tracking-wide uppercase transition-colors rounded-sm cursor-pointer ${
                activeTab === 'analytics' ? 'bg-accent text-black-pure font-bold' : 'text-gray-muted hover:text-accent hover:bg-black-hover'
              }`}
            >
              <FaChartBar size={14} /> Analytics
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-mono tracking-wide uppercase transition-colors rounded-sm cursor-pointer ${
                activeTab === 'projects' ? 'bg-accent text-black-pure font-bold' : 'text-gray-muted hover:text-accent hover:bg-black-hover'
              }`}
            >
              <FaFolder size={14} /> Projects
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-mono tracking-wide uppercase transition-colors rounded-sm cursor-pointer ${
                activeTab === 'skills' ? 'bg-accent text-black-pure font-bold' : 'text-gray-muted hover:text-accent hover:bg-black-hover'
              }`}
            >
              <FaBrain size={14} /> Skills
            </button>
            <button
              onClick={() => setActiveTab('blogs')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-mono tracking-wide uppercase transition-colors rounded-sm cursor-pointer ${
                activeTab === 'blogs' ? 'bg-accent text-black-pure font-bold' : 'text-gray-muted hover:text-accent hover:bg-black-hover'
              }`}
            >
              <FaBookOpen size={14} /> Blogs
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-mono tracking-wide uppercase transition-colors rounded-sm cursor-pointer relative ${
                activeTab === 'messages' ? 'bg-accent text-black-pure font-bold' : 'text-gray-muted hover:text-accent hover:bg-black-hover'
              }`}
            >
              <FaEnvelope size={14} /> Messages
              {messages.length > 0 && (
                <span className="absolute right-4 top-2.5 bg-red-600 text-white-pure text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full">
                  {messages.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-gray-dark/50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-dashed border-red-500/50 hover:border-red-500 text-red-500 text-sm font-mono tracking-wider uppercase transition-all rounded-sm cursor-pointer"
          >
            <FaSignOutAlt size={12} /> Exit Session
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen">
        
        {/* --- TAB: ANALYTICS --- */}
        {activeTab === 'analytics' && analytics && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Performance Analytics</h2>
              <p className="text-sm text-gray-muted font-mono mt-1">Visitor activity logs & aggregates</p>
            </div>

            {/* Metrics Counter Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-black-card border border-gray-dark p-6 rounded-sm hover:border-accent/30 transition-colors">
                <span className="text-xs font-mono text-gray-muted uppercase tracking-wider">Total Visitors</span>
                <h3 className="text-4xl font-extrabold font-mono mt-2 text-accent">{analytics.visitors}</h3>
              </div>
              <div className="bg-black-card border border-gray-dark p-6 rounded-sm hover:border-accent/30 transition-colors">
                <span className="text-xs font-mono text-gray-muted uppercase tracking-wider">Project Clicks</span>
                <h3 className="text-4xl font-extrabold font-mono mt-2 text-accent">{analytics.projectViews}</h3>
              </div>
              <div className="bg-black-card border border-gray-dark p-6 rounded-sm hover:border-accent/30 transition-colors">
                <span className="text-xs font-mono text-gray-muted uppercase tracking-wider">Resume Downloads</span>
                <h3 className="text-4xl font-extrabold font-mono mt-2 text-accent">{analytics.resumeDownloads}</h3>
              </div>
            </div>

            {/* Visitors Graph (Custom Responsive SVG Grid) */}
            <div className="bg-black-card border border-gray-dark p-6 rounded-sm">
              <h4 className="font-mono text-sm uppercase tracking-wider mb-6 text-gray-muted">Visitor Traffic (Last 7 Days)</h4>
              
              <div className="relative h-64 w-full">
                <svg className="w-full h-full" viewBox="0 0 600 220" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="580" y2="20" stroke="#1c1c1c" strokeWidth="1" />
                  <line x1="40" y1="70" x2="580" y2="70" stroke="#1c1c1c" strokeWidth="1" />
                  <line x1="40" y1="120" x2="580" y2="120" stroke="#1c1c1c" strokeWidth="1" />
                  <line x1="40" y1="170" x2="580" y2="170" stroke="#1c1c1c" strokeWidth="1" />
                  <line x1="40" y1="170" x2="580" y2="170" stroke="#404040" strokeWidth="1.5" />

                  {/* SVG Bars / Nodes */}
                  {analytics.chartData.map((data, idx) => {
                    const barCount = analytics.chartData.length;
                    const spacing = 520 / (barCount - 1);
                    const x = 40 + idx * spacing;
                    
                    // Max count scale mapping
                    const maxVal = Math.max(...analytics.chartData.map(d => d.count), 10);
                    const y = 170 - (data.count / maxVal) * 130;

                    return (
                      <g key={idx}>
                        {/* Bar Pillar */}
                        <line x1={x} y1="170" x2={x} y2={y} stroke="var(--accent-color)" strokeWidth="3" />
                        {/* Interactive Dot Node */}
                        <circle cx={x} cy={y} r="4.5" fill="#000000" stroke="var(--accent-color)" strokeWidth="2.5" />
                        {/* Text Value */}
                        <text x={x} y={y - 10} textAnchor="middle" fill="#ffffff" className="text-[10px] font-mono">
                          {data.count}
                        </text>
                        {/* Label Date */}
                        <text x={x} y="195" textAnchor="middle" fill="#a3a3a3" className="text-[9px] font-mono">
                          {data.date}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB: PROJECTS --- */}
        {activeTab === 'projects' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Manage Projects</h2>
                <p className="text-sm text-gray-muted font-mono mt-1">Portfolio card entries</p>
              </div>
              <button
                onClick={() => {
                  setProjectForm({ title: '', description: '', image: '', github: '', liveDemo: '', techStack: '', category: 'Full Stack', featured: false });
                  setEditMode(false);
                  setModalType('project');
                }}
                className="flex items-center gap-2 px-4 py-2 bg-accent text-black-pure font-mono text-xs uppercase font-bold tracking-wider hover:bg-black-pure hover:text-accent border border-accent transition-colors rounded-sm cursor-pointer"
              >
                <FaPlus size={10} /> Add Project
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((p) => (
                <div key={p._id} className="bg-black-card border border-gray-dark p-6 rounded-sm flex flex-col justify-between hover:border-accent/20 transition-all">
                  <div>
                    <h3 className="text-lg font-bold text-white-pure mb-2 uppercase tracking-wide">{p.title}</h3>
                    <p className="text-xs text-gray-muted line-clamp-2 mb-4">{p.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {p.techStack.map((t, idx) => (
                        <span key={idx} className="bg-black-pure border border-gray-dark text-accent text-[9px] font-mono px-2 py-0.5 rounded-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4 border-t border-gray-dark/40 pt-4">
                    <button
                      onClick={() => openProjectEdit(p)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-dark hover:border-accent text-gray-muted hover:text-accent font-mono text-xs tracking-wider transition-colors rounded-sm cursor-pointer"
                    >
                      <FaEdit size={12} /> Edit
                    </button>
                    <button
                      onClick={() => deleteProjectItem(p._id)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 border border-red-500/30 hover:border-red-500 text-red-500 text-xs font-mono tracking-wider transition-colors rounded-sm cursor-pointer"
                    >
                      <FaTrash size={12} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB: SKILLS --- */}
        {activeTab === 'skills' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Manage Skills</h2>
                <p className="text-sm text-gray-muted font-mono mt-1">Toolkit parameters & stats</p>
              </div>
              <button
                onClick={() => {
                  setSkillForm({ category: 'Frontend', skill: '', percentage: 80 });
                  setEditMode(false);
                  setModalType('skill');
                }}
                className="flex items-center gap-2 px-4 py-2 bg-accent text-black-pure font-mono text-xs uppercase font-bold tracking-wider hover:bg-black-pure hover:text-accent border border-accent transition-colors rounded-sm cursor-pointer"
              >
                <FaPlus size={10} /> Add Skill
              </button>
            </div>

            <div className="bg-black-card border border-gray-dark rounded-sm overflow-hidden">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-gray-dark bg-black-pure text-gray-muted select-none">
                    <th className="p-4">Category</th>
                    <th className="p-4">Skill</th>
                    <th className="p-4">Percentage</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-dark/40">
                  {skills.map((s) => (
                    <tr key={s._id} className="hover:bg-black-hover/40 transition-colors">
                      <td className="p-4 text-accent font-bold">{s.category}</td>
                      <td className="p-4 text-gray-muted">{s.skill}</td>
                      <td className="p-4">{s.percentage}%</td>
                      <td className="p-4 text-right flex justify-end gap-3">
                        <button
                          onClick={() => openSkillEdit(s)}
                          className="p-2 border border-gray-dark hover:border-accent rounded-sm hover:text-accent transition-colors cursor-pointer"
                        >
                          <FaEdit size={10} />
                        </button>
                        <button
                          onClick={() => deleteSkillItem(s._id)}
                          className="p-2 border border-red-500/20 hover:border-red-500 text-red-500 rounded-sm transition-colors cursor-pointer"
                        >
                          <FaTrash size={10} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB: BLOGS --- */}
        {activeTab === 'blogs' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Manage Blogs</h2>
                <p className="text-sm text-gray-muted font-mono mt-1">Articles dashboard</p>
              </div>
              <button
                onClick={() => {
                  setBlogForm({ title: '', content: '', image: '', summary: '', tags: '' });
                  setEditMode(false);
                  setModalType('blog');
                }}
                className="flex items-center gap-2 px-4 py-2 bg-accent text-black-pure font-mono text-xs uppercase font-bold tracking-wider hover:bg-black-pure hover:text-accent border border-accent transition-colors rounded-sm cursor-pointer"
              >
                <FaPlus size={10} /> Add Post
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {blogs.map((b) => (
                <div key={b._id} className="bg-black-card border border-gray-dark p-6 rounded-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-accent/20 transition-all">
                  <div>
                    <h3 className="text-lg font-bold text-white-pure uppercase tracking-wide">{b.title}</h3>
                    <p className="text-xs text-gray-muted line-clamp-1 mt-1">{b.summary}</p>
                    <span className="text-[10px] font-mono text-gray-muted mt-2 block">
                      Published: {new Date(b.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex gap-4 shrink-0">
                    <button
                      onClick={() => openBlogEdit(b)}
                      className="px-4 py-2 border border-gray-dark hover:border-accent hover:text-accent font-mono text-xs tracking-wider transition-colors rounded-sm cursor-pointer"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => deleteBlogItem(b._id)}
                      className="px-4 py-2 border border-red-500/30 hover:border-red-500 text-red-500 font-mono text-xs tracking-wider transition-colors rounded-sm cursor-pointer"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TAB: MESSAGES --- */}
        {activeTab === 'messages' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Visitor Messages</h2>
              <p className="text-sm text-gray-muted font-mono mt-1">Contact form logs inbox</p>
            </div>

            {messages.length === 0 ? (
              <div className="bg-black-card border border-dashed border-gray-dark p-12 text-center text-gray-muted font-mono text-xs">
                Inbox is clean. No messages received.
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((msg) => (
                  <div key={msg._id} className="bg-black-card border border-gray-dark p-6 rounded-sm relative hover:border-accent/20 transition-colors">
                    <button
                      onClick={() => deleteMessage(msg._id)}
                      className="absolute top-4 right-4 p-2 text-red-500 hover:bg-black-pure border border-red-500/20 hover:border-red-500 rounded-sm transition-colors cursor-pointer"
                      aria-label="Delete message"
                    >
                      <FaTrash size={12} />
                    </button>

                    <div className="border-b border-gray-dark pb-3 mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                      <div>
                        <h3 className="font-bold text-base text-white-pure">{msg.name}</h3>
                        <p className="text-xs font-mono text-accent mt-0.5">{msg.email}</p>
                      </div>
                      <span className="text-[10px] font-mono text-gray-muted">
                        {new Date(msg.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm">
                      {msg.subject && (
                        <p className="font-mono text-xs text-gray-muted uppercase">
                          Subject: <span className="text-white-pure font-bold">{msg.subject}</span>
                        </p>
                      )}
                      <p className="text-gray-muted leading-relaxed whitespace-pre-wrap font-sans mt-2">
                        {msg.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* --- CRUD MODALS --- */}
      
      {/* 1. Project Modal */}
      {modalType === 'project' && (
        <div className="fixed inset-0 bg-black-pure/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={saveProject} className="bg-black-card border border-gray-dark max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 font-mono text-xs rounded-sm relative">
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent"></div>
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>
            
            <h3 className="text-lg font-bold border-b border-gray-dark pb-2 text-accent select-none uppercase">
              {editMode ? 'Edit Project' : 'New Project'}
            </h3>
            
            <div className="flex flex-col space-y-1">
              <label>Title</label>
              <input
                type="text"
                value={projectForm.title}
                onChange={e => setProjectForm({...projectForm, title: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                required
              />
            </div>
            
            <div className="flex flex-col space-y-1">
              <label>Description</label>
              <textarea
                value={projectForm.description}
                onChange={e => setProjectForm({...projectForm, description: e.target.value})}
                rows="4"
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm resize-none font-sans"
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1">
                <label>Category</label>
                <select
                  value={projectForm.category}
                  onChange={e => setProjectForm({...projectForm, category: e.target.value})}
                  className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                >
                  <option value="Full Stack">Full Stack</option>
                  <option value="Web Development">Web Development</option>
                  <option value="AI & ML">AI & ML</option>
                  <option value="Tools">Tools</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label>Featured</label>
                <select
                  value={projectForm.featured ? 'true' : 'false'}
                  onChange={e => setProjectForm({...projectForm, featured: e.target.value === 'true'})}
                  className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                >
                  <option value="false">No</option>
                  <option value="true">Yes (Featured Home Card)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col space-y-1">
              <label>Image Link</label>
              <input
                type="url"
                value={projectForm.image}
                onChange={e => setProjectForm({...projectForm, image: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1">
                <label>GitHub Link</label>
                <input
                  type="url"
                  value={projectForm.github}
                  onChange={e => setProjectForm({...projectForm, github: e.target.value})}
                  className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label>Live Demo Link</label>
                <input
                  type="url"
                  value={projectForm.liveDemo}
                  onChange={e => setProjectForm({...projectForm, liveDemo: e.target.value})}
                  className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                />
              </div>
            </div>

            <div className="flex flex-col space-y-1">
              <label>Tech Stack (Comma-separated)</label>
              <input
                type="text"
                value={projectForm.techStack}
                onChange={e => setProjectForm({...projectForm, techStack: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                placeholder="React, Node.js, Express, MongoDB"
                required
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setModalType('')}
                className="flex-1 py-2.5 border border-gray-dark hover:border-accent hover:text-accent transition-colors rounded-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-accent text-black-pure border border-accent hover:bg-black-pure hover:text-accent font-bold transition-all rounded-sm cursor-pointer"
              >
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2. Skill Modal */}
      {modalType === 'skill' && (
        <div className="fixed inset-0 bg-black-pure/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={saveSkill} className="bg-black-card border border-gray-dark max-w-sm w-full p-6 space-y-6 font-mono text-xs rounded-sm relative">
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent"></div>
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>

            <h3 className="text-lg font-bold border-b border-gray-dark pb-2 text-accent select-none uppercase">
              {editMode ? 'Edit Skill' : 'New Skill'}
            </h3>

            <div className="flex flex-col space-y-1">
              <label>Category</label>
              <select
                value={skillForm.category}
                onChange={e => setSkillForm({...skillForm, category: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Programming">Programming</option>
                <option value="Tools">Tools</option>
                <option value="GATE Subjects">GATE Subjects</option>
              </select>
            </div>

            <div className="flex flex-col space-y-1">
              <label>Skill Name</label>
              <input
                type="text"
                value={skillForm.skill}
                onChange={e => setSkillForm({...skillForm, skill: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                required
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label>Percentage ({skillForm.percentage}%)</label>
              <input
                type="range"
                min="0"
                max="100"
                value={skillForm.percentage}
                onChange={e => setSkillForm({...skillForm, percentage: Number(e.target.value)})}
                className="w-full accent-accent bg-black-pure border border-gray-dark py-1 cursor-pointer"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setModalType('')}
                className="flex-1 py-2.5 border border-gray-dark hover:border-accent hover:text-accent transition-colors rounded-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-accent text-black-pure border border-accent hover:bg-black-pure hover:text-accent font-bold transition-all rounded-sm cursor-pointer"
              >
                Save Skill
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. Blog Modal */}
      {modalType === 'blog' && (
        <div className="fixed inset-0 bg-black-pure/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={saveBlog} className="bg-black-card border border-gray-dark max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6 font-mono text-xs rounded-sm relative">
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-accent"></div>
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-accent"></div>

            <h3 className="text-lg font-bold border-b border-gray-dark pb-2 text-accent select-none uppercase">
              {editMode ? 'Edit Blog Post' : 'New Blog Post'}
            </h3>

            <div className="flex flex-col space-y-1">
              <label>Title</label>
              <input
                type="text"
                value={blogForm.title}
                onChange={e => setBlogForm({...blogForm, title: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                required
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label>Content Text</label>
              <textarea
                value={blogForm.content}
                onChange={e => setBlogForm({...blogForm, content: e.target.value})}
                rows="8"
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm resize-none font-sans"
                required
              ></textarea>
            </div>

            <div className="flex flex-col space-y-1">
              <label>Image Link</label>
              <input
                type="url"
                value={blogForm.image}
                onChange={e => setBlogForm({...blogForm, image: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label>Summary (Preview Text)</label>
              <input
                type="text"
                value={blogForm.summary}
                onChange={e => setBlogForm({...blogForm, summary: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                placeholder="Brief summary of this article..."
              />
            </div>

            <div className="flex flex-col space-y-1">
              <label>Tags (Comma-separated)</label>
              <input
                type="text"
                value={blogForm.tags}
                onChange={e => setBlogForm({...blogForm, tags: e.target.value})}
                className="bg-black-pure border border-gray-dark focus:border-accent p-2 outline-none text-white-pure rounded-sm font-sans"
                placeholder="Web Development, MERN, React"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setModalType('')}
                className="flex-1 py-2.5 border border-gray-dark hover:border-accent hover:text-accent transition-colors rounded-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-accent text-black-pure border border-accent hover:bg-black-pure hover:text-accent font-bold transition-all rounded-sm cursor-pointer"
              >
                Save Post
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
