import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import ProjectCard from '../components/ProjectCard';
import ScrollFadeIn from '../components/ScrollFadeIn';
import { Briefcase } from 'lucide-react';

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get('/projects/');
        setProjects(response.data?.data || []);
      } catch (err) {
        console.error("Error fetching projects:", err);
        setError("Unable to load portfolio projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'All') return true;
    const stack = (project.tech_stack || '').toLowerCase();
    const title = (project.title || '').toLowerCase();
    const desc = (project.description || '').toLowerCase();

    if (activeCategory === 'Web Systems') {
      return (
        stack.includes('next.js') ||
        stack.includes('node.js') ||
        stack.includes('tailwind') ||
        stack.includes('mongodb') ||
        stack.includes('react') ||
        stack.includes('django') ||
        title.includes('platform')
      );
    }
    if (activeCategory === 'AI & Automation') {
      return (
        stack.includes('openai') ||
        stack.includes('celery') ||
        stack.includes('imap') ||
        desc.includes('assistant') ||
        desc.includes('automatic')
      );
    }
    return true;
  });

  return (
    <div className="bg-brand-dark min-h-screen py-16 md:py-24 relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none radial-glow" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header */}
        <ScrollFadeIn className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xxs font-mono tracking-widest uppercase mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            Portfolio
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
            Systems We've Shipped
          </h1>
          <p className="mt-4 text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Explore our catalog of custom dashboards, web architectures, and client integrations. Every application focuses on speed, robust security, and premium user experience.
          </p>
        </ScrollFadeIn>

        {/* Category Filter Toggles */}
        {!loading && !error && projects.length > 0 && (
          <ScrollFadeIn className="flex justify-center flex-wrap gap-3 mb-16" delay={100}>
            {['All', 'Web Systems', 'AI & Automation'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300 active:scale-95 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-brand-blue to-brand-cyan text-white border-transparent shadow-lg shadow-brand-blue/25'
                    : 'bg-brand-surface text-gray-400 border-white/10 hover:text-white hover:border-brand-cyan'
                }`}
              >
                {category}
              </button>
            ))}
          </ScrollFadeIn>
        )}

        {/* Loading / Error States */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin-custom" />
          </div>
        ) : error ? (
          <ScrollFadeIn className="text-center py-16 text-rose-400 bg-rose-950/20 border border-rose-950/50 rounded-xl p-8 max-w-md mx-auto">
            <p className="text-sm font-semibold">{error}</p>
          </ScrollFadeIn>
        ) : projects.length === 0 ? (
          <ScrollFadeIn className="text-center py-20 text-gray-400 glassmorphism rounded-xl p-8 max-w-md mx-auto">
            <p className="text-sm font-semibold font-mono tracking-wider text-gray-500">DATABASE ENTRIES EMPTY</p>
          </ScrollFadeIn>
        ) : filteredProjects.length === 0 ? (
          <ScrollFadeIn className="text-center py-20 text-gray-400 glassmorphism rounded-xl p-8 max-w-md mx-auto">
            <p className="text-sm font-semibold font-mono tracking-wider text-gray-500">NO PROJECTS FOUND IN THIS CATEGORY</p>
          </ScrollFadeIn>
        ) : (
          /* Staggered Portfolio Grid (gap-8, p-8) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredProjects.map((project, index) => (
              <ScrollFadeIn key={project.id} delay={index * 150}>
                <ProjectCard project={project} />
              </ScrollFadeIn>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
