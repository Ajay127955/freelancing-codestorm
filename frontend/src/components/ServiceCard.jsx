import React from 'react';
import * as Icons from 'lucide-react';

export default function ServiceCard({ service }) {
  const getIconComponent = (iconName) => {
    if (!iconName) return Icons.HelpCircle;
    
    const formattedName = iconName
      .toLowerCase()
      .split(/[-_ ]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
      
    return Icons[formattedName] || Icons[iconName] || Icons.HelpCircle;
  };

  const IconComponent = getIconComponent(service.icon);

  return (
    <div className="glassmorphism-card p-8 rounded-xl flex flex-col items-start gap-6 hover:border-brand-blue/30 hover:shadow-[inset_0_0_20px_rgba(37,99,235,0.1),0_10px_35px_-10px_rgba(37,99,235,0.15)] group transition-all duration-300">
      {/* Icon in Glowing Circle */}
      <div className="p-4 rounded-xl bg-brand-surface border border-white/[0.04] text-brand-cyan group-hover:text-white group-hover:bg-brand-blue group-hover:border-brand-blue group-hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300">
        <IconComponent className="w-5 h-5" />
      </div>

      <div>
        <h3 className="text-xl font-bold font-display text-white tracking-tight leading-snug">
          {service.title}
        </h3>
        <p className="mt-3 text-sm text-gray-400 leading-relaxed font-sans font-normal">
          {service.description}
        </p>
      </div>
    </div>
  );
}
