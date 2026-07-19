import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, Code2, Layers, Cpu, Users, Eye, Target, Sparkles, CheckCircle 
} from 'lucide-react';
import { whyHireMeData } from '../data';
import LucideIcon from './LucideIcon';

export default function WhyHireSection() {
  return (
    <section className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background visual graphics */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-600/5 blur-[120px] pointer-events-none -z-10 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">08. VALUE PROPOSITION</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Manikandan Selvaraj?
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            Combining rigorous mechanical engineering mathematics with state-of-the-art mobile application development methodologies.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Bento-grid of reasons to hire */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {whyHireMeData.map((reason) => (
            <div 
              key={reason.id}
              className="p-6 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/40 transition-all duration-300 flex gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                <LucideIcon name={reason.iconName} size={22} />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-sm sm:text-base font-extrabold text-white">
                  {reason.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Core Soft Skills and Engineering Commitments */}
        <div className="mt-12 max-w-4xl mx-auto p-6 rounded-3xl bg-gradient-to-r from-indigo-950/20 to-purple-950/20 border border-indigo-500/20">
          <p className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider mb-4 text-center">MY ENGINEERING COMMITMENTS</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              "Strong Problem Solving",
              "Clean Reusable Code",
              "Scalable Architecture",
              "120Hz Performance Opt",
              "Sprint/Team Leadership",
              "Robust APIs Integration",
              "Zero Double-Bookings Sync",
              "Mobile-First Design UX",
              "Strict Git Workflow",
              "Play Store Compliance"
            ].map((commit) => (
              <div key={commit} className="flex items-center gap-2 text-[10px] font-mono text-zinc-300">
                <CheckCircle size={12} className="text-emerald-400 flex-shrink-0" />
                <span>{commit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic separator decorative */}
        <div className="h-px bg-zinc-800/50 max-w-xl mx-auto mt-24"></div>

      </div>
    </section>
  );
}
