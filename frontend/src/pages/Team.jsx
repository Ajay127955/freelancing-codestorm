import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Users, Github, Linkedin, Sparkles } from 'lucide-react';
import ScrollFadeIn from '../components/ScrollFadeIn';

export default function Team() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await api.get('/team/');
        setTeam(response.data?.data || []);
      } catch (err) {
        console.error("Error fetching team members:", err);
        setError("Unable to load team members. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  return (
    <div className="bg-brand-dark min-h-screen py-16 md:py-24 relative overflow-hidden">
      
      {/* Background mesh highlights */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[100px] pointer-events-none radial-glow" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header */}
        <ScrollFadeIn className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xxs font-mono tracking-widest uppercase mb-4">
            <Users className="w-3.5 h-3.5" />
            Engineering Team
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
            Meet the Builders
          </h1>
          <p className="mt-4 text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We are a compact, high-efficiency team of young developers and architects combining creative design with robust backend engineering.
          </p>
        </ScrollFadeIn>

        {/* Loading / Error States */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin-custom" />
          </div>
        ) : error ? (
          <ScrollFadeIn className="text-center py-16 text-rose-400 bg-rose-950/20 border border-rose-950/50 rounded-xl p-8 max-w-md mx-auto">
            <p className="text-sm font-semibold">{error}</p>
          </ScrollFadeIn>
        ) : (
          /* Staggered centered list layout */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <ScrollFadeIn 
                key={member.id} 
                delay={index * 150}
                className="glassmorphism-card p-8 rounded-xl flex flex-col sm:flex-row items-center sm:items-start gap-8 hover:border-brand-cyan/30 group"
              >
                {/* Circular Avatar with animated ring glow */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-white/10 flex-shrink-0 bg-brand-dark group-hover:border-brand-cyan/40 group-hover:shadow-[0_0_20px_rgba(0,212,255,0.25)] transition-all duration-500">
                  <img 
                    src={member.photo_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Details */}
                <div className="flex-grow text-center sm:text-left space-y-3">
                  <div>
                    <h3 className="text-2xl font-bold font-display text-white leading-snug group-hover:text-brand-cyan transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xxs font-mono font-semibold tracking-widest text-gray-500 uppercase mt-0.5">
                      {member.role}
                    </p>
                  </div>
                  
                  <p className="text-sm text-gray-400 leading-relaxed font-sans font-normal">
                    {member.bio}
                  </p>

                  {/* Social links */}
                  <div className="pt-2 flex justify-center sm:justify-start gap-4">
                    {member.linkedin && (
                      <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded bg-brand-surface border border-white/[0.04] text-gray-400 hover:text-white hover:border-brand-blue hover:shadow-md hover:shadow-brand-blue/20 hover:-translate-y-0.5 transition-all duration-300"
                        aria-label={`${member.name}'s LinkedIn`}
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                      </a>
                    )}
                    
                    {member.github && (
                      <a 
                        href={member.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded bg-brand-surface border border-white/[0.04] text-gray-400 hover:text-white hover:border-brand-blue hover:shadow-md hover:shadow-brand-blue/20 hover:-translate-y-0.5 transition-all duration-300"
                        aria-label={`${member.name}'s GitHub`}
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
