import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, Users, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import { experienceData } from '../data';

export default function ExperienceSection() {
  const [activeExp, setActiveExp] = useState(0);

  return (
    <section id="experience" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background glow overlay */}
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-indigo-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">05. CHRONOLOGY</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Work Experience
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            A history of technical leadership, mobile system architectures, and corporate engineering roles.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Experience layout: Interactive tabs on left (or top on mobile) and details on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          
          {/* Tab Selection */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {experienceData.map((exp, idx) => {
              const isActive = activeExp === idx;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveExp(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative cursor-pointer ${
                    isActive 
                      ? 'bg-indigo-600/10 border-indigo-500/20 text-white' 
                      : 'bg-zinc-900/20 border-zinc-800/80 text-zinc-400 hover:text-white hover:border-zinc-700/80 hover:bg-zinc-900/40'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Briefcase size={14} className={isActive ? 'text-indigo-400' : 'text-zinc-500'} />
                      <span className="text-xs font-mono text-zinc-500 font-semibold">{exp.period}</span>
                    </div>
                    <h4 className="text-sm font-bold tracking-wide">{exp.company}</h4>
                    <p className="text-xs font-medium text-zinc-500">{exp.role}</p>
                  </div>
                  {exp.isLeader && (
                    <span className="absolute top-4 right-4 bg-indigo-500/10 border border-indigo-500/20 text-[8px] font-mono font-bold text-indigo-400 px-2 py-0.5 rounded-full">
                      LEAD
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-8">
            <div className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-md space-y-6">
              
              {/* Header inside Panel */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                  <h3 className="text-xl font-extrabold text-white">
                    {experienceData[activeExp].role}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-zinc-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} className="text-indigo-400" />
                      {experienceData[activeExp].period}
                    </span>
                    <span className="flex items-center gap-1 border-l border-zinc-800 pl-3">
                      <MapPin size={12} className="text-purple-400" />
                      {experienceData[activeExp].location}
                    </span>
                  </div>
                </div>
                
                <h4 className="text-sm font-bold text-indigo-400 font-mono">
                  @{experienceData[activeExp].company}
                </h4>
              </div>

              {/* Responsibilities list */}
              <div className="space-y-3.5">
                {experienceData[activeExp].isLeader && (
                  <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex items-center gap-2 text-xs text-indigo-300 font-mono">
                    <Award size={14} className="text-indigo-400" />
                    <span>Promoted to Team Leader coordinates task boards, code reviews, and releases.</span>
                  </div>
                )}
                {experienceData[activeExp].responsibilities.map((resp, index) => (
                  <div key={index} className="flex gap-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    <CheckCircle2 size={16} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>

              {/* Technology Tags */}
              <div className="pt-6 border-t border-zinc-800/80">
                <p className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-wider mb-3">TECHNOLOGY STACK DEPLOYED</p>
                <div className="flex flex-wrap gap-1.5">
                  {experienceData[activeExp].technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2.5 py-1 rounded bg-zinc-950 text-[10px] font-mono text-zinc-400 border border-zinc-800/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
