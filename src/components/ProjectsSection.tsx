import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderGit2, ExternalLink, BookOpen, AlertCircle, 
  Settings2, Star, CheckSquare, Users, ChevronDown, ChevronUp, Smartphone 
} from 'lucide-react';
import { projectsData } from '../data';
import { Project } from '../types';

export default function ProjectsSection() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background highlight glows */}
      <div className="absolute top-1/2 right-1/2 translate-x-1/2 w-[700px] h-[300px] bg-indigo-600/5 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">04. ENGINEERING PORTFOLIO</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Production & Technical Solutions
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            These represent my primary engineering builds, built with clean Dart/Flutter syntax, localized databases, and active integration frameworks.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => {
            const isExpanded = selectedCaseStudy === project.id;
            
            return (
              <div 
                key={project.id}
                className="rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 p-6 flex flex-col justify-between transition-all duration-300 relative group"
              >
                {/* Project Header Icons */}
                <div>
                  <div className="flex justify-between items-start mb-5">
                    <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center text-indigo-400">
                      {project.id === "proj1" ? <Star size={20} className="text-amber-400" /> : <Smartphone size={20} />}
                    </div>
                    <div className="flex gap-2">
                      {project.playStoreUrl && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[8px] font-mono font-bold text-emerald-400">
                          PLAY STORE
                        </span>
                      )}
                      {project.isFeatured && (
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[8px] font-mono font-bold text-indigo-400">
                          FEATURED
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Titles */}
                  <h4 className="text-lg font-extrabold text-white mb-1.5 group-hover:text-indigo-400 transition-colors">
                    {project.name}
                  </h4>
                  <p className="text-xs text-zinc-400 font-medium mb-4 italic leading-relaxed">
                    {project.tagline}
                  </p>
                  
                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                    {project.overview}
                  </p>

                  {/* Key Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2 py-0.5 rounded bg-zinc-950 text-[10px] font-mono text-zinc-400 border border-zinc-800/80"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-2 py-0.5 rounded bg-zinc-950 text-[10px] font-mono text-indigo-400 border border-indigo-500/10 font-bold">
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="space-y-3 pt-4 border-t border-zinc-800/85">
                  <button
                    onClick={() => setSelectedCaseStudy(isExpanded ? null : project.id)}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all duration-300 flex items-center justify-center gap-1.5 border border-zinc-800/80 active:scale-[0.98] cursor-pointer"
                  >
                    <span>{isExpanded ? "Hide Case Study" : "View Case Study"}</span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                  
                  <div className="flex gap-2">
                    <a
                      href="#contact"
                      className="flex-1 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 text-xs font-bold text-center border border-indigo-500/10 flex items-center justify-center gap-1 transition-all"
                    >
                      <ExternalLink size={12} />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href="https://github.com/manikandan1305810"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-800/80 text-zinc-400 hover:text-white transition-all flex items-center justify-center"
                      title="GitHub Repository"
                    >
                      <FolderGit2 size={14} />
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Detailed Case Study Panel Overlay */}
        <AnimatePresence>
          {selectedCaseStudy && (() => {
            const activeProject = projectsData.find(p => p.id === selectedCaseStudy);
            if (!activeProject) return null;

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.4 }}
                className="mt-12 p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-md relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCaseStudy(null)}
                  className="absolute top-6 right-6 text-xs font-mono font-bold text-zinc-400 hover:text-white border border-zinc-800/80 px-2.5 py-1 rounded-lg bg-zinc-950 cursor-pointer"
                >
                  ESC / CLOSE
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left Column */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">CASE STUDY EXPLORATION</span>
                      <h4 className="text-xl sm:text-2xl font-extrabold text-white mt-1">{activeProject.name}</h4>
                      <p className="text-xs text-zinc-400 mt-2 italic leading-relaxed">{activeProject.tagline}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-850/80">
                        <p className="text-[10px] font-mono text-red-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                          <AlertCircle size={12} /> The Problem
                        </p>
                        <p className="text-xs text-zinc-300 leading-relaxed">{activeProject.problem}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-850/80">
                        <p className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                          <CheckSquare size={12} /> The Solution
                        </p>
                        <p className="text-xs text-zinc-300 leading-relaxed">{activeProject.solution}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-wider">ARCHITECTURE DEEP-DIVE</p>
                      <p className="text-xs text-zinc-300 bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/80 leading-relaxed">
                        {activeProject.architecture}
                      </p>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <p className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-wider mb-2">SYSTEM FEATURES</p>
                      <div className="space-y-2">
                        {activeProject.features.map((feat, idx) => (
                          <div key={idx} className="flex gap-2.5 text-xs text-zinc-300 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0 mt-2" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-indigo-900/10 border border-indigo-500/10 space-y-2">
                      <p className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Settings2 size={12} /> My Contributions
                      </p>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {activeProject.contribution}
                      </p>
                      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 pt-2 border-t border-zinc-800/50">
                        <span>Role: {activeProject.role}</span>
                        {activeProject.teamSize && <span>Team Size: {activeProject.teamSize}</span>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-wider">CORE BOTTLENECKS SOLVED</p>
                      <p className="text-xs text-zinc-300 bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/80 leading-relaxed">
                        {activeProject.challenges}
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>

      </div>
    </section>
  );
}
