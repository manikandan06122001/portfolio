import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Smartphone, ShieldCheck, Zap, Activity, Layers, 
  MapPin, Check, ArrowUpRight, Award, Lock, Sparkles, Globe
} from 'lucide-react';
import { projectsData } from '../data';

export default function FeaturedProject() {
  const project = projectsData[0]; // Doctor Appointment & Consultation Platform
  const [activeTab, setActiveTab] = useState<'architecture' | 'performance' | 'security' | 'ux'>('architecture');

  const tabContents = {
    architecture: {
      title: "GetX Decoupled Clean Architecture",
      desc: "Architected around strict Model-View-Controller separations using GetX bindings. Business logic is completely isolated into controllers, which reactively update UI nodes upon state shifts. This eliminates redraw overhead and makes adding secondary features effortless.",
      bullets: [
        "Repository Pattern to abstract REST API and Firebase endpoints",
        "GetX Bindings to lazily inject dependencies only when views enter viewport",
        "Strict decoupling preventing database leaks to presentation layers"
      ]
    },
    performance: {
      title: "Real-Time Double-Booking Prevention",
      desc: "Engineered a custom, low-latency checking algorithm that synchronizes doctor consultation calendars in milliseconds. Using real-time listeners and atomic lockups, we achieved 100% conflict-free appointments.",
      bullets: [
        "Sub-second sync cycles utilizing optimized state observers",
        "Throttled Google Maps API calls preventing redundant visual loads",
        "Lazy loading of image assets on patient search results list"
      ]
    },
    security: {
      title: "Secure Payment Verification Channels",
      desc: "Implemented a fully encapsulated secure payment pipeline. Sensitive transactions are routed through backend verified REST interceptors with signature validations, preventing payment tampering.",
      bullets: [
        "Cryptographic checkouts with automated digital confirmations",
        "Role-based secure dual-logins for General Practitioners and Specialists",
        "Encrypted caching of user medical IDs using local keychain/keystore"
      ]
    },
    ux: {
      title: "Dual-App Synergistic User Experience",
      desc: "Designed two distinct application clients (Patient and Doctor) built off a shared high-fidelity UI framework. The UX features 8 languages localized instantly and intuitive patient navigation to clinics.",
      bullets: [
        "On-the-fly language localization (8 distinct languages)",
        "Stunning medical clinic routing via custom-styled Google Maps overlays",
        "Intuitive schedule slots planner for busy medical practitioners"
      ]
    }
  };

  return (
    <section id="featured" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background glow effects */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">03. FLAGSHIP INNOVATION</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured Project Spotlight
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-xl">
            A deep-dive analysis of an enterprise-grade dual-application health tech ecosystem built, optimized, and deployed from scratch.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mt-4 rounded-full" />
        </div>

        {/* Feature Grid Box */}
        <div className="p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border border-zinc-800/80 backdrop-blur-md">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Side: Spotlight Description */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-widest w-fit mb-5">
                  <Award size={12} />
                  LEAD ARCHITECT & DEVELOPER
                </div>
                
                <h4 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                  {project.name}
                </h4>
                
                <p className="text-purple-300 font-mono text-xs mb-5 font-semibold leading-relaxed">
                  {project.tagline}
                </p>

                {/* Problems and Solution Blocks */}
                <div className="space-y-4 mb-8">
                  <div className="border-l-2 border-red-500/30 pl-4">
                    <p className="text-[10px] font-mono text-red-400 uppercase tracking-widest font-bold">THE CHALLENGE</p>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">{project.problem}</p>
                  </div>
                  <div className="border-l-2 border-emerald-500/30 pl-4">
                    <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">THE SOLUTION</p>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium bg-zinc-950 text-zinc-300 border border-zinc-800/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specs Counters */}
              <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-6 text-center lg:text-left">
                <div>
                  <p className="text-2xl font-bold text-white font-mono">2</p>
                  <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Separate Apps</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white font-mono">8</p>
                  <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">System Languages</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white font-mono">120Hz</p>
                  <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Smooth UI Targets</p>
                </div>
              </div>

            </div>

            {/* Right Side: Tabbed Deep-Dive Tech Spec Card */}
            <div className="lg:col-span-5">
              <div className="bg-zinc-950/60 rounded-2xl p-6 border border-zinc-800/80 h-full flex flex-col justify-between shadow-2xl">
                
                <div>
                  {/* Spec Switcher */}
                  <div className="grid grid-cols-4 gap-1 p-1 bg-zinc-950 rounded-xl border border-zinc-900/80 mb-6">
                    {(['architecture', 'performance', 'security', 'ux'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-2 text-[10px] font-mono font-bold uppercase rounded-lg transition-all cursor-pointer ${
                          activeTab === tab 
                            ? 'bg-indigo-600 text-white shadow-sm' 
                            : 'text-zinc-500 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Tab Display Area */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs font-mono uppercase tracking-wider">
                      <Sparkles size={14} />
                      {activeTab} AUDIT
                    </div>
                    
                    <h5 className="text-base font-extrabold text-white">
                      {tabContents[activeTab].title}
                    </h5>
                    
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {tabContents[activeTab].desc}
                    </p>

                    <div className="space-y-2 pt-2">
                      {tabContents[activeTab].bullets.map((bullet, idx) => (
                        <div key={idx} className="flex gap-2.5 text-xs text-zinc-300 leading-relaxed">
                          <Check size={14} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Architecture Note */}
                <div className="border-t border-zinc-800/80 pt-6 mt-6">
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-[10px] text-indigo-300 leading-relaxed font-mono">
                    <Layers size={14} className="text-indigo-400 flex-shrink-0" />
                    <span>Engineered utilizing Clean Architecture to guarantee maximum decoupling of data sources and controllers.</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
