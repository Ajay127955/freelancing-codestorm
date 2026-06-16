import React from 'react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import LazyImage from './LazyImage';

export default function ProjectCard({ project }) {
  const techBadges = project.tech_stack
    ? project.tech_stack.split(',').map((tech) => tech.trim())
    : [];

  // Determine if project is featured (e.g. if id is 1 or it has a featured role)
  const isFeatured = project.id === '1' || project.id === '2';

  // Array of dot colors to cycle through for tech badges
  const dotColors = [
    'bg-brand-cyan',
    'bg-brand-blue',
    'bg-emerald-400',
    'bg-purple-450',
    'bg-amber-450'
  ];

  return (
    <div className="glassmorphism-card rounded-xl overflow-hidden group flex flex-col h-full hover:border-brand-blue/30 relative">
      
      {/* Featured Badge Ribbon */}
      {isFeatured && (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/10 text-brand-cyan text-xxs font-mono tracking-widest uppercase font-semibold">
          <Sparkles className="w-3 h-3 animate-pulse" />
          Featured
        </div>
      )}

      {/* 1. Image Thumbnail with Shimmer Lazy Load */}
      <div className="relative overflow-hidden aspect-video bg-brand-dark/40 w-full flex-shrink-0">
        <LazyImage
          src={project.image_url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80'}
          alt={project.title}
          width={640}
          height={360}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-100" />
      </div>

      {/* 2. Content Container */}
      <div className="p-8 flex flex-col flex-grow">
        
        {/* Tech Badges with JetBrains Mono & Colored Dots */}
        <div className="flex flex-wrap gap-2.5 mb-5">
          {techBadges.map((tech, idx) => {
            const dotColor = dotColors[idx % dotColors.length];
            return (
              <span
                key={tech}
                className="inline-flex items-center text-xxs font-mono font-medium px-2.5 py-1 rounded bg-brand-surface border border-white/[0.04] text-gray-300 tracking-wider uppercase"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor} mr-1.5`} />
                {tech}
              </span>
            );
          })}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold font-display text-white group-hover:text-brand-cyan transition-colors leading-snug">
          {project.title}
        </h3>
        
        {/* Description */}
        <p className="mt-3 text-sm text-gray-400 leading-relaxed font-sans font-normal flex-grow">
          {project.description}
        </p>

        {/* Action Buttons (Slide-in / hover transitions) */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-center justify-between gap-4">
          {project.github_url ? (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white hover:underline transition-all duration-300 active:scale-97"
            >
              <Github className="w-4 h-4 text-brand-blue" />
              Source Code
            </a>
          ) : (
            <div className="text-xxs font-mono text-gray-600 tracking-wider">PRIVATE REPOSITORY</div>
          )}

          {project.live_url ? (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-brand-blue/10 hover:bg-brand-blue text-brand-cyan hover:text-white border border-brand-blue/20 hover:border-brand-blue transition-all duration-300 active:scale-97 hover:shadow-lg hover:shadow-brand-blue/25"
            >
              Live Demo
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
