import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Cpu, Globe, Palette, Shield } from 'lucide-react';

export default function HeroSection() {
  const roles = ["Web Development", "AI Integration", "Mobile Apps", "UI/UX Design"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const handleType = () => {
      const fullText = roles[roleIndex];
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText.length + 1 === fullText.length) {
          setTypingSpeed(2500); // Pause for 2.5s when complete
          setIsDeleting(true);
        } else {
          setTypingSpeed(70 + Math.random() * 30);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText.length - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(450); // Pause before starting new word
        } else {
          setTypingSpeed(35);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  // Tech stack pills for staggered fade-in
  const techPills = [
    { name: 'React', icon: Globe },
    { name: 'Django', icon: Cpu },
    { name: 'Tailwind CSS', icon: Palette },
    { name: 'Google Sheets DB', icon: Shield },
  ];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center overflow-hidden bg-brand-dark px-6 py-16">
      
      {/* 1. Linear-style Dot Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.25] pointer-events-none dot-grid-bg" 
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* 2. Premium Radial Mesh Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none radial-glow" />
      <div className="absolute top-1/3 left-1/3 w-[350px] h-[350px] bg-brand-cyan/5 rounded-full blur-[90px] pointer-events-none radial-glow" />

      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
        
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02] text-xs font-medium text-gray-400 tracking-wider mb-8 animate-[fadeInUp_0.8s_ease-out_forwards]">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
          Next-Generation Agency
        </div>

        {/* Display Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold font-display text-white tracking-tighter leading-[1.05] max-w-4xl animate-[fadeInUp_1s_ease-out_forwards]">
          We Engineer Premium
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-blue bg-[size:200%_auto] animate-[shimmer_8s_infinite_linear] glow-text-cyan py-2 inline-block">
            {currentText}
            <span className="typewriter-cursor ml-1"></span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed animate-[fadeInUp_1.2s_ease-out_forwards]">
          We craft ultra-clean digital products. CodeStorm merges state-of-the-art web architectures with tailor-made AI pipelines and high-fidelity interfaces.
        </p>

        {/* Call to Actions (Scale click feedback) */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-[fadeInUp_1.4s_ease-out_forwards]">
          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold text-sm hover:shadow-lg hover:shadow-brand-blue/30 active:scale-97 transition-all duration-300"
          >
            Start Your Project
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/portfolio"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-gray-300 hover:text-white font-semibold text-sm active:scale-97 transition-all duration-300"
          >
            View Portfolio
          </Link>
        </div>

        {/* Floating tech stack pills staggered */}
        <div className="mt-20 flex flex-wrap gap-4 justify-center items-center animate-[fadeInUp_1.6s_ease-out_forwards]">
          {techPills.map((pill, idx) => {
            const Icon = pill.icon;
            return (
              <div
                key={pill.name}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.05] bg-brand-surface/40 backdrop-blur-md text-xxs font-mono tracking-widest text-gray-400 shadow-inner"
              >
                <Icon className="w-3.5 h-3.5 text-brand-cyan" />
                {pill.name.toUpperCase()}
              </div>
            );
          })}
        </div>

      </div>

      {/* Bouncing Scroll Down indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer opacity-40 hover:opacity-100 transition-opacity">
        <ChevronDown className="w-6 h-6 text-white" />
      </div>

    </section>
  );
}
