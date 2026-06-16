import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShieldAlert, Zap, Sparkles } from 'lucide-react';

export default function Navbar({ toggleAmbientMode, ambientMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Team', path: '/team' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 w-full ${
        isScrolled
          ? 'glassmorphism border-b border-white/[0.06] py-3'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo Brand Mark */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-1.5 rounded-lg bg-brand-blue/10 border border-brand-blue/20 text-brand-cyan group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-brand-blue/30 transition-all duration-300">
                <Zap className="w-4 h-4 fill-brand-cyan" />
              </div>
              <span className="text-xl font-extrabold font-display tracking-tight text-white flex items-center">
                Code
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-cyan ml-0.5">
                  Storm
                </span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Link List */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `nav-link-hover text-sm font-medium tracking-wide transition-colors duration-300 hover:text-white ${
                      isActive ? 'text-white font-semibold after:scale-x-100 after:transform-none' : 'text-gray-400'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Ambient Mode Toggle */}
            <button
              onClick={toggleAmbientMode}
              className="p-2 rounded-full border border-white/10 bg-white/[0.02] text-gray-400 hover:text-brand-cyan hover:border-brand-cyan transition-all duration-300 active:scale-90"
              title="Toggle Ambient Effects"
              aria-label="Toggle Ambient Effects"
            >
              <Sparkles className={`w-3.5 h-3.5 ${ambientMode ? 'text-brand-cyan fill-brand-cyan/20' : 'text-gray-500'}`} />
            </button>
            
            {/* Admin trigger */}
            <Link
              to="/admin"
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] text-gray-300 hover:text-white hover:border-brand-blue hover:shadow-lg hover:shadow-brand-blue/10 transition-all duration-300 active:scale-97"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-brand-cyan" />
              Admin
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Ambient Toggle (Mobile) */}
            <button
              onClick={toggleAmbientMode}
              className="p-2 rounded-full border border-white/10 bg-white/[0.02] text-gray-400 hover:text-brand-cyan hover:border-brand-cyan transition-all duration-300 active:scale-90"
              title="Toggle Ambient Effects"
              aria-label="Toggle Ambient Effects"
            >
              <Sparkles className={`w-3.5 h-3.5 ${ambientMode ? 'text-brand-cyan fill-brand-cyan/20' : 'text-gray-500'}`} />
            </button>

            {/* Mobile Hamburguer Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-brand-surface/50 border border-transparent hover:border-white/5 transition-all"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Staggered Dropdown Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[69px] bottom-0 z-40 bg-brand-dark/95 backdrop-blur-xl border-t border-white/[0.06] animate-fadeIn">
          <div className="flex flex-col justify-center items-center h-full gap-8 px-6 pb-20">
            {navLinks.map((link, idx) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${idx * 75}ms` }}
                className={({ isActive }) =>
                  `text-2xl font-bold font-display tracking-tight transition-all duration-300 transform translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards] ${
                    isActive 
                      ? 'text-brand-cyan glow-text-cyan' 
                      : 'text-gray-400 hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              style={{ animationDelay: `${navLinks.length * 75}ms` }}
              className="flex items-center gap-2 mt-6 px-6 py-3 rounded-full border border-white/10 bg-white/[0.02] text-gray-300 hover:text-white hover:border-brand-blue animate-[fadeInUp_0.5s_ease-out_forwards] transition-all duration-300"
            >
              <ShieldAlert className="w-4 h-4 text-brand-cyan" />
              Admin Gateway
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
