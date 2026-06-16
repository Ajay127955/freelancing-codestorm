import React, { useState, useEffect } from 'react';
import { Lock, LogOut, MessageSquare, Briefcase, Plus, Edit2, Trash2, CheckCircle, AlertTriangle, ShieldCheck, X, Loader } from 'lucide-react';
import api from '../api/axios';
import ScrollFadeIn from '../components/ScrollFadeIn';

export default function AdminDashboard() {
  const [token, setToken] = useState(localStorage.getItem('admin_token'));
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState('contacts'); // 'contacts' | 'projects'
  
  // Data lists
  const [contacts, setContacts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  
  // Feedback
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', message: string }
  const [loginError, setLoginError] = useState('');

  // Project Form modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null); // null for create, project object for edit
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    tech_stack: '',
    live_url: '',
    github_url: '',
    image_url: ''
  });

  // Fetch admin logs
  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token, activeTab]);

  const fetchDashboardData = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      if (activeTab === 'contacts') {
        const response = await api.get('/admin/contacts/');
        setContacts(response.data?.data || []);
      } else {
        const response = await api.get('/projects/');
        setProjects(response.data?.data || []);
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        handleLogout();
      } else {
        setFeedback({ type: 'error', message: 'Failed to retrieve database entries.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    try {
      const response = await api.post('/admin/login/', {
        username: loginForm.username,
        password: loginForm.password
      });
      const accessToken = response.data.access;
      localStorage.setItem('admin_token', accessToken);
      setToken(accessToken);
      setLoginForm({ username: '', password: '' });
    } catch (err) {
      console.error(err);
      setLoginError(err.response?.data?.detail || 'Invalid credentials. Access Denied.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
    setContacts([]);
    setProjects([]);
  };

  // Open modal for Create/Edit
  const openProjectModal = (project = null) => {
    setFeedback(null);
    if (project) {
      setEditingProject(project);
      setProjectForm({
        title: project.title || '',
        description: project.description || '',
        tech_stack: project.tech_stack || '',
        live_url: project.live_url || '',
        github_url: project.github_url || '',
        image_url: project.image_url || ''
      });
    } else {
      setEditingProject(null);
      setProjectForm({
        title: '',
        description: '',
        tech_stack: '',
        live_url: '',
        github_url: '',
        image_url: ''
      });
    }
    setIsModalOpen(true);
  };

  // Submit project form (Add or Edit)
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setFeedback(null);
    try {
      if (editingProject) {
        const response = await api.put(`/admin/projects/${editingProject.id}/`, projectForm);
        setFeedback({ type: 'success', message: response.data.message || 'Project updated successfully!' });
      } else {
        const response = await api.post('/admin/projects/', projectForm);
        setFeedback({ type: 'success', message: response.data.message || 'Project created successfully!' });
      }
      setIsModalOpen(false);
      fetchDashboardData();
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', message: err.response?.data?.error || 'Failed to submit project. Verify parameters.' });
    } finally {
      setActionLoading(false);
    }
  };

  // Delete project
  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    
    setActionLoading(true);
    setFeedback(null);
    try {
      const response = await api.delete(`/admin/projects/${projectId}/`);
      setFeedback({ type: 'success', message: response.data.message || 'Project deleted successfully!' });
      fetchDashboardData();
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', message: 'Failed to delete project.' });
    } finally {
      setActionLoading(false);
    }
  };

  // Render Login Panel
  if (!token) {
    return (
      <div className="bg-brand-dark min-h-screen py-24 flex items-center justify-center px-6">
        <ScrollFadeIn className="glassmorphism p-8 md:p-12 rounded-xl border border-white/[0.06] shadow-2xl max-w-md w-full text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-blue to-brand-cyan" />
          
          <div className="p-4 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-brand-cyan inline-flex mb-8 mt-2">
            <Lock className="w-5 h-5" />
          </div>
          
          <h2 className="text-3xl font-bold font-display text-white mb-2 tracking-tight">Admin Gateway</h2>
          <p className="text-xs text-gray-500 mb-10 font-sans">Secure database console log</p>
          
          {loginError && (
            <div className="flex items-center gap-2.5 p-4 bg-rose-950/25 border border-rose-500/20 text-rose-400 text-xs rounded-lg mb-8 text-left font-sans">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-6 text-left">
            <div>
              <label htmlFor="username" className="block text-xxs font-mono font-bold text-gray-400 uppercase tracking-widest mb-2">Username</label>
              <input
                type="text"
                id="username"
                required
                value={loginForm.username}
                onChange={(e) => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
                placeholder="Admin username"
                className="w-full px-4 py-3 bg-brand-surface border border-white/[0.06] rounded-lg text-white placeholder-gray-600 text-sm focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xxs font-mono font-bold text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <input
                type="password"
                id="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-brand-surface border border-white/[0.06] rounded-lg text-white placeholder-gray-600 text-sm focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 mt-8 px-6 py-4 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold text-sm hover:shadow-lg hover:shadow-brand-blue/30 active:scale-97 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : 'Sign In'}
            </button>
          </form>
        </ScrollFadeIn>
      </div>
    );
  }

  // Render Control Dashboard
  return (
    <div className="bg-brand-dark min-h-screen py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Top bar header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-8 border-b border-white/[0.04] mb-12">
          <div>
            <div className="flex items-center gap-2 text-brand-cyan text-xs font-mono tracking-widest font-semibold uppercase mb-1">
              <ShieldCheck className="w-4 h-4" />
              Secure Console
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">CodeStorm Control Panel</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-surface hover:bg-rose-950/20 text-gray-300 hover:text-rose-400 border border-white/[0.04] hover:border-rose-500/20 text-xs font-semibold tracking-wider transition-all duration-300 active:scale-97"
          >
            <LogOut className="w-3.5 h-3.5" />
            LOGOUT
          </button>
        </div>

        {/* Feedback Messages */}
        {feedback && (
          <div
            className={`flex items-start gap-3 p-4 rounded-lg text-sm mb-8 border animate-fadeIn max-w-2xl font-sans ${
              feedback.type === 'success'
                ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-400'
                : 'bg-rose-950/20 border-rose-500/20 text-rose-400'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            )}
            <p className="flex-grow">{feedback.message}</p>
            <button onClick={() => setFeedback(null)} className="text-gray-500 hover:text-gray-300">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Tab Controls */}
        <div className="flex gap-4 mb-10">
          <button
            onClick={() => { setActiveTab('contacts'); setFeedback(null); }}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg border text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 ${
              activeTab === 'contacts'
                ? 'bg-brand-surface text-brand-cyan border-brand-cyan/20 glow-text-cyan'
                : 'bg-transparent text-gray-400 border-white/[0.04] hover:text-white hover:border-white/10'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            LEAD INQUIRIES
          </button>
          <button
            onClick={() => { setActiveTab('projects'); setFeedback(null); }}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg border text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 ${
              activeTab === 'projects'
                ? 'bg-brand-surface text-brand-cyan border-brand-cyan/20 glow-text-cyan'
                : 'bg-transparent text-gray-400 border-white/[0.04] hover:text-white hover:border-white/10'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            PORTFOLIO CRUD
          </button>
        </div>

        {/* LOADING DATA STATE */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin-custom" />
          </div>
        ) : activeTab === 'contacts' ? (
          /* TAB 1: CONTACT SUBMISSIONS TABLE (Slick, responsive database log) */
          <div className="glassmorphism rounded-xl border border-white/[0.06] overflow-hidden shadow-2xl">
            <div className="px-8 py-5 border-b border-white/[0.04] bg-brand-surface/40 flex justify-between items-center">
              <h3 className="font-bold text-white font-display text-lg">Lead Inquiries</h3>
              <span className="text-xxs font-mono px-3 py-1 rounded bg-brand-blue/10 border border-brand-blue/20 text-brand-cyan font-bold tracking-wider">
                {contacts.length} LEADS
              </span>
            </div>
            
            {contacts.length === 0 ? (
              <div className="p-16 text-center text-gray-500 text-sm font-sans">
                No message logs are registered in Google Sheets.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm text-gray-300">
                  <thead className="bg-brand-surface/30 border-b border-white/[0.04] text-xxs font-mono font-bold uppercase tracking-wider text-gray-400">
                    <tr>
                      <th className="px-8 py-4">Timestamp</th>
                      <th className="px-8 py-4">Name</th>
                      <th className="px-8 py-4">Email</th>
                      <th className="px-8 py-4">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04] font-sans">
                    {contacts.map((contact) => (
                      <tr key={contact.id} className="hover:bg-brand-surface/10 transition-colors">
                        <td className="px-8 py-5 whitespace-nowrap text-xxs font-mono text-gray-500 font-medium">{contact.timestamp}</td>
                        <td className="px-8 py-5 font-bold text-white whitespace-nowrap">{contact.name}</td>
                        <td className="px-8 py-5 whitespace-nowrap text-brand-cyan text-xs">{contact.email}</td>
                        <td className="px-8 py-5 text-xs text-gray-400 leading-relaxed max-w-md whitespace-normal">{contact.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          /* TAB 2: PORTFOLIO CRUD MANAGER */
          <div>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold font-display text-white">Project Listings</h3>
              <button
                onClick={() => openProjectModal()}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold text-xs tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-brand-blue/30 active:scale-97"
              >
                <Plus className="w-4 h-4" />
                ADD NEW PROJECT
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="glassmorphism p-16 rounded-xl border border-white/[0.06] text-center text-gray-500 text-sm font-sans">
                No portfolio records found. Click ADD NEW PROJECT to create.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 max-w-5xl">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="glassmorphism p-6 rounded-xl border border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-start gap-4 flex-grow">
                      <div className="w-16 h-12 rounded-lg bg-brand-surface overflow-hidden border border-white/5 flex-shrink-0">
                        <img
                          src={project.image_url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=150&q=80'}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold font-display text-white text-lg leading-snug">{project.title}</h4>
                        <p className="text-xxs font-mono text-brand-cyan tracking-wider mt-0.5 uppercase">{project.tech_stack}</p>
                        <p className="text-xs text-gray-400 line-clamp-1 mt-1.5 font-sans">{project.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 justify-end flex-shrink-0 border-t border-white/[0.04] md:border-t-0 pt-4 md:pt-0">
                      <button
                        onClick={() => openProjectModal(project)}
                        disabled={actionLoading}
                        className="p-2.5 rounded-lg bg-brand-surface border border-white/[0.04] text-gray-400 hover:text-brand-cyan hover:border-brand-cyan transition-all active:scale-97"
                        title="Edit Project"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        disabled={actionLoading}
                        className="p-2.5 rounded-lg bg-brand-surface border border-white/[0.04] text-gray-400 hover:text-rose-500 hover:border-rose-500/20 transition-all active:scale-97"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* CREATE / EDIT PROJECT FORM MODAL (With Floating Labels) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6 bg-brand-dark/80 backdrop-blur-sm animate-fadeIn">
          <div className="glassmorphism w-full max-w-2xl rounded-xl border border-white/[0.06] shadow-2xl relative overflow-hidden flex flex-col max-h-[85vh]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-blue to-brand-cyan" />
            
            {/* Modal Header */}
            <div className="px-8 py-5 border-b border-white/[0.04] bg-brand-surface/40 flex justify-between items-center">
              <h3 className="font-bold font-display text-white text-lg tracking-tight">
                {editingProject ? 'Edit Project Properties' : 'Create New Portfolio Listing'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-white p-1 rounded-lg hover:bg-brand-surface transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Scrollable */}
            <form onSubmit={handleProjectSubmit} className="flex-grow overflow-y-auto p-8 space-y-8 text-left font-sans">
              
              {/* Floating Input: Title */}
              <div className="relative">
                <input
                  type="text"
                  required
                  id="title"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder=" "
                  className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors"
                />
                <label
                  htmlFor="title"
                  className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
                >
                  Project Title
                </label>
              </div>

              {/* Floating Input: Description */}
              <div className="relative">
                <textarea
                  required
                  id="description"
                  rows="3"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder=" "
                  className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors resize-none"
                />
                <label
                  htmlFor="description"
                  className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
                >
                  Project Description
                </label>
              </div>

              {/* Floating Input: Tech Stack */}
              <div className="relative">
                <input
                  type="text"
                  required
                  id="tech_stack"
                  value={projectForm.tech_stack}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, tech_stack: e.target.value }))}
                  placeholder=" "
                  className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors"
                />
                <label
                  htmlFor="tech_stack"
                  className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
                >
                  Tech Stack (comma-separated, e.g. React, Django, SQL)
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Floating Input: Live URL */}
                <div className="relative">
                  <input
                    type="url"
                    id="live_url"
                    value={projectForm.live_url}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, live_url: e.target.value }))}
                    placeholder=" "
                    className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors"
                  />
                  <label
                    htmlFor="live_url"
                    className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
                  >
                    Live Demo URL
                  </label>
                </div>
                {/* Floating Input: Github URL */}
                <div className="relative">
                  <input
                    type="url"
                    id="github_url"
                    value={projectForm.github_url}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, github_url: e.target.value }))}
                    placeholder=" "
                    className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors"
                  />
                  <label
                    htmlFor="github_url"
                    className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
                  >
                    GitHub Repository URL
                  </label>
                </div>
              </div>

              {/* Floating Input: Image URL */}
              <div className="relative">
                <input
                  type="url"
                  id="image_url"
                  value={projectForm.image_url}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, image_url: e.target.value }))}
                  placeholder=" "
                  className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors"
                />
                <label
                  htmlFor="image_url"
                  className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
                >
                  Project Image URL
                </label>
              </div>

              {/* Modal Footer actions */}
              <div className="pt-6 border-t border-white/[0.04] flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 rounded-lg border border-white/[0.06] bg-brand-surface text-gray-400 hover:text-white text-xs font-semibold tracking-wider transition-colors active:scale-97"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex items-center gap-1.5 px-6 py-3 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold text-xs tracking-wider hover:shadow-lg hover:shadow-brand-blue/30 active:scale-97 transition-all duration-300"
                >
                  {actionLoading ? (
                    <>
                      <Loader className="w-3.5 h-3.5 animate-spin" />
                      SAVING...
                    </>
                  ) : 'SAVE CHANGES'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
