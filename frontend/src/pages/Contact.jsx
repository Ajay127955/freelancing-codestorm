import React from 'react';
import { Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import ScrollFadeIn from '../components/ScrollFadeIn';

export default function Contact() {
  return (
    <div className="bg-brand-dark min-h-screen py-16 md:py-24 relative overflow-hidden">
      
      {/* Background glowing overlays */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none radial-glow" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header */}
        <ScrollFadeIn className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
            Tell us about your project
          </h1>
          <p className="mt-4 text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
            Let's collaborate to build something exceptional. Get in touch with us using the form or reach out directly.
          </p>
        </ScrollFadeIn>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto items-start">
          
          {/* Left Side: General Info Card */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollFadeIn delay={150}>
              <div className="glassmorphism p-8 rounded-xl border border-white/[0.06] space-y-8 shadow-xl">
                <div>
                  <h3 className="text-xl font-bold font-display text-white">Office Hours</h3>
                  <p className="mt-2 text-xs text-gray-500 leading-relaxed font-sans font-normal">
                    We coordinate globally to support asynchronous, round-the-clock development pipelines.
                  </p>
                </div>

                <div className="space-y-5 pt-6 border-t border-white/[0.04]">
                  {/* Email contact item */}
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="p-3 rounded-lg bg-brand-surface border border-white/[0.04] text-brand-cyan shadow-inner">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xxs font-mono font-semibold uppercase tracking-wider text-gray-500">Email Address</p>
                      <a href="mailto:contact@codestorm.agency" className="text-sm font-medium hover:text-brand-cyan transition-colors">
                        contact@codestorm.agency
                      </a>
                    </div>
                  </div>

                  {/* Location contact item */}
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="p-3 rounded-lg bg-brand-surface border border-white/[0.04] text-brand-cyan shadow-inner">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xxs font-mono font-semibold uppercase tracking-wider text-gray-500">Headquarters</p>
                      <p className="text-sm font-medium">Remote-first (Global Developers)</p>
                    </div>
                  </div>

                  {/* Hours contact item */}
                  <div className="flex items-center gap-4 text-gray-300">
                    <div className="p-3 rounded-lg bg-brand-surface border border-white/[0.04] text-brand-cyan shadow-inner">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xxs font-mono font-semibold uppercase tracking-wider text-gray-500">Operation Times</p>
                      <p className="text-sm font-medium">24/7 Deployment Schedules</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollFadeIn>

            {/* Quote block */}
            <ScrollFadeIn delay={300}>
              <div className="p-8 bg-brand-blue/5 border border-brand-blue/10 rounded-xl relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none radial-glow" />
                <p className="text-xs italic text-gray-400 leading-relaxed font-sans font-normal">
                  "CodeStorm developers delivered our AI chatbot portal within two weeks. Their communication is asynchronous and incredibly organized, and their attention to aesthetic layout details is remarkable."
                </p>
                <p className="mt-4 text-xxs font-mono font-bold uppercase tracking-widest text-brand-cyan">
                  — SaaS Founder & Partner
                </p>
              </div>
            </ScrollFadeIn>
          </div>

          {/* Right Side: Contact Form wrapper */}
          <div className="lg:col-span-7">
            <ScrollFadeIn delay={200}>
              <ContactForm />
            </ScrollFadeIn>
          </div>

        </div>

      </div>
    </div>
  );
}
