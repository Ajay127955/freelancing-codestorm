import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import api from '../api/axios';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import ScrollFadeIn from '../components/ScrollFadeIn';

export default function Home() {
  const [featuredServices, setFeaturedServices] = useState([]);
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeasers = async () => {
      try {
        const [servicesRes, projectsRes] = await Promise.all([
          api.get('/services/'),
          api.get('/projects/'),
        ]);
        
        setFeaturedServices(servicesRes.data?.data?.slice(0, 3) || []);
        setFeaturedProjects(projectsRes.data?.data?.slice(0, 2) || []);
      } catch (err) {
        console.error("Error fetching homepage teasers:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeasers();
  }, []);

  return (
    <div className="bg-brand-dark min-h-screen">
      {/* 1. Hero Viewport */}
      <HeroSection />

      {/* 2. Capabilities/Services Grid (py-24 Desktop, py-16 Mobile, gap-8 grid) */}
      <section className="py-16 md:py-24 border-t border-white/[0.04] bg-brand-surface/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          
          <ScrollFadeIn className="text-center mb-16 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xxs font-mono tracking-widest uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight leading-tight">
              Crafting Digital Leverage
            </h2>
            <p className="mt-4 text-sm text-gray-400 font-sans leading-relaxed">
              We translate product goals into high-performance web backends, secure APIs, and responsive custom interfaces.
            </p>
          </ScrollFadeIn>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin-custom" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredServices.map((service, index) => (
                <ScrollFadeIn key={service.id} delay={index * 150}>
                  <ServiceCard service={service} />
                </ScrollFadeIn>
              ))}
            </div>
          )}

          <ScrollFadeIn className="mt-16 text-center" delay={200}>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-brand-cyan hover:text-white transition-colors group"
            >
              EXPLORE ALL CAPABILITIES
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollFadeIn>
        </div>
      </section>

      {/* 3. Featured Work / Portfolio Grid */}
      <section className="py-16 md:py-24 border-t border-white/[0.04] bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          
          <ScrollFadeIn className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight leading-tight">
              Selected Projects
            </h2>
            <p className="mt-4 text-sm text-gray-400 font-sans leading-relaxed">
              A brief preview of products built and shipped by our engineering team.
            </p>
          </ScrollFadeIn>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-brand-cyan border-t-transparent rounded-full animate-spin-custom" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <ScrollFadeIn key={project.id} delay={index * 200}>
                  <ProjectCard project={project} />
                </ScrollFadeIn>
              ))}
            </div>
          )}

          <ScrollFadeIn className="mt-16 text-center" delay={200}>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-brand-cyan hover:text-white transition-colors group"
            >
              SEE MORE WORK
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollFadeIn>
        </div>
      </section>

      {/* 4. Scroll CTA Section */}
      <section className="py-20 bg-gradient-to-b from-brand-surface/30 to-brand-dark border-t border-white/[0.04] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none radial-glow" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <ScrollFadeIn className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight leading-tight">
              Build your next product with CodeStorm.
            </h2>
            <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
              Tell us about your requirements, timeline, and goals. We build high-fidelity code that scales.
            </p>
            <div className="pt-6">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold text-sm hover:shadow-lg hover:shadow-brand-blue/30 active:scale-97 transition-all duration-300"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </div>
  );
}
