import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Smartphone, Cpu, Link2, Database, Users, CheckCircle, ChevronRight } from 'lucide-react';
import { skillsData } from '../data';
import LucideIcon from './LucideIcon';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background visual graphics */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">02. COMPETENCIES</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skill Inventory
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            A precise visualization of my engineering toolkit, spanning reactive mobile clients, state machinery, and backend databases.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Desktop Tabbed View & Grid Combined */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Categories List */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase mb-2 tracking-wider pl-4">DOMAINS</h4>
            {skillsData.map((category, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={category.category}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left px-5 py-4 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isActive 
                      ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-md shadow-indigo-500/5' 
                      : 'bg-zinc-900/30 border-zinc-800/80 text-zinc-400 hover:text-white hover:border-zinc-700/80 hover:bg-zinc-900/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all ${
                      isActive 
                        ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' 
                        : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                    }`}>
                      <LucideIcon name={category.iconName} size={18} />
                    </div>
                    <span className="text-sm font-bold tracking-wide">{category.category}</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform duration-300 ${
                    isActive ? 'translate-x-0.5 text-indigo-400' : 'text-zinc-600'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Skills Progress Panel */}
          <div className="lg:col-span-8">
            <div className="h-full p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-md flex flex-col justify-between">
              
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <LucideIcon name={skillsData[activeTab].iconName} size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{skillsData[activeTab].category}</h4>
                    <p className="text-xs text-zinc-400 font-mono">Competency Metrics & Implementation Depth</p>
                  </div>
                </div>

                {/* Progress bars */}
                <div className="space-y-6">
                  {skillsData[activeTab].items.map((skill, idx) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-zinc-200 flex items-center gap-2">
                          <CheckCircle size={12} className="text-indigo-400" />
                          {skill.name}
                        </span>
                        <span className="font-mono text-zinc-400 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden border border-zinc-800/80">
                        <motion.div
                          key={`${activeTab}-${idx}`} // Reset animation when tab changes
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-500 shadow-[0_0_12px_rgba(99,102,241,0.3)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Context Footer */}
              <div className="mt-8 pt-6 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-400">
                <div className="p-3.5 rounded-xl bg-zinc-950/50 border border-zinc-800/80">
                  <p className="font-bold text-zinc-300 font-mono uppercase tracking-wider text-[10px] text-indigo-400 mb-1">Production Standard</p>
                  <p className="leading-relaxed">All core skill indicators represent technologies implemented in production-level, Play Store published apps.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-zinc-950/50 border border-zinc-800/80">
                  <p className="font-bold text-zinc-300 font-mono uppercase tracking-wider text-[10px] text-purple-400 mb-1">Architecture Preference</p>
                  <p className="leading-relaxed">Strict adherence to Clean Architecture guidelines with decoupled dependencies, repositories, and reactive bindings.</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* All skills listed as premium text pill walls below for SEO and quick scanning */}
        <div className="mt-16 pt-8 border-t border-zinc-800/80">
          <p className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest text-center mb-6">COMPLETE KEYWORDS INVENTORY</p>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {[
              "Flutter SDK", "Dart OOP", "GetX State Management", "REST APIs", "Firebase Notifications",
              "Firebase Realtime Database", "Google Maps SDK", "MySQL Data Modeling", "C# Development",
              ".NET Framework", "Object-Oriented Design", "Clean Architecture", "Local Cache Hive/Sqflite",
              "Git Version Control", "Play Store Console Publishing", "Dual-Module Mobile Systems",
              "Conflict-Free Real-Time Booking Algorithms", "Agile/Scrum Leadership", "Team Coordination",
              "Secure Payment Gateways Bridge", "Multi-Language App Localization"
            ].map((skillName) => (
              <span
                key={skillName}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 text-zinc-300 transition-all duration-200"
              >
                {skillName}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
