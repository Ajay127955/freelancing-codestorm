import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Heart, Zap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-white/[0.04] w-full mt-auto py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-1 rounded-lg bg-brand-blue/10 border border-brand-blue/20 text-brand-cyan transition-all">
                <Zap className="w-3.5 h-3.5 fill-brand-cyan" />
              </div>
              <span className="text-lg font-bold font-display tracking-tight text-white">
                Code
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-cyan ml-0.5">
                  Storm
                </span>
              </span>
            </Link>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm font-sans font-normal">
              A premium youth-led software engineering collective. We build lightning-fast web applications, custom machine learning pipelines, and immersive UI layouts.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col md:items-center space-y-3">
            <span className="text-xxs font-mono font-bold tracking-widest text-gray-400 uppercase">Navigation</span>
            <div className="flex flex-col gap-2.5 items-start md:items-center text-xs font-medium font-sans">
              <Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
              <Link to="/portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</Link>
              <Link to="/team" className="text-gray-400 hover:text-white transition-colors">Team Builders</Link>
              <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Get in Touch</Link>
            </div>
          </div>

          {/* Column 3: Social Links */}
          <div className="flex flex-col md:items-end space-y-4">
            <span className="text-xxs font-mono font-bold tracking-widest text-gray-400 uppercase">Connect</span>
            <div className="flex gap-4">
              <a 
                href="https://github.com/codestorm-agency" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-brand-surface border border-white/[0.04] text-gray-400 hover:text-white hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/20 hover:-translate-y-1 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com/company/codestorm" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-brand-surface border border-white/[0.04] text-gray-400 hover:text-white hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/20 hover:-translate-y-1 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="mailto:contact@codestorm.agency" 
                className="p-2.5 rounded-lg bg-brand-surface border border-white/[0.04] text-gray-400 hover:text-white hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/20 hover:-translate-y-1 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Separator & Muted copyright */}
        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xxs text-gray-600 font-sans">
            &copy; {currentYear} CodeStorm Agency. All rights reserved.
          </p>
          <p className="text-xxs text-gray-600 font-sans flex items-center gap-1">
            Built by young creators with <Heart className="w-3 h-3 text-brand-blue fill-brand-blue" /> and dedication.
          </p>
        </div>
      </div>
    </footer>
  );
}
