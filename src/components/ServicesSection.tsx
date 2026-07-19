import React from 'react';
import { Smartphone, Cpu, Link2, Check } from 'lucide-react';
import { servicesData } from '../data';
import LucideIcon from './LucideIcon';

export default function ServicesSection() {
  return (
    <section className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-indigo-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">09. SPECIALTIES</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Services
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            Providing expert mobile consultancy and engineering solutions built off robust state pipelines and cross-platform native SDKs.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {servicesData.map((service) => (
            <div 
              key={service.id}
              className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6 shadow-md shadow-indigo-500/5">
                  <LucideIcon name={service.iconName} size={22} />
                </div>
                
                <h4 className="text-lg font-extrabold text-white mb-2">
                  {service.title}
                </h4>
                
                <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Service Features checklist */}
              <div className="space-y-2.5 pt-6 border-t border-zinc-800/80">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex gap-2.5 text-xs text-zinc-300 leading-relaxed">
                    <Check size={14} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
