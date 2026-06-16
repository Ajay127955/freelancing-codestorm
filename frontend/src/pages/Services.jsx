import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import ServiceCard from '../components/ServiceCard';
import ScrollFadeIn from '../components/ScrollFadeIn';
import { Sparkles } from 'lucide-react';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get('/services/');
        setServices(response.data?.data || []);
      } catch (err) {
        console.error("Error fetching services:", err);
        setError("Unable to load services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="bg-brand-dark min-h-screen py-16 md:py-24 relative overflow-hidden">
      
      {/* Background radial highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none radial-glow" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header */}
        <ScrollFadeIn className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 text-brand-cyan text-xxs font-mono tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Capabilities
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight leading-tight">
            How We Partner
          </h1>
          <p className="mt-4 text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We provide specialized software development capabilities. From the initial high-fidelity mockups to secure APIs, full-scale database systems, and customized integrations.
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
          /* Staggered Services Grid (gap-8, p-8) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ScrollFadeIn key={service.id} delay={index * 120}>
                <ServiceCard service={service} />
              </ScrollFadeIn>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
