import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, Calendar, BookOpen, Percent, BadgeCheck } from 'lucide-react';
import { educationData, certificationsData } from '../data';

export default function EducationSection() {
  return (
    <section id="education" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background visual art */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">06. QUALIFICATIONS</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic Background & Certifications
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            My formal engineering qualifications, specialized full-stack certificates, and professional credentials.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Grid: Education Timeline on Left, Certifications on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest pl-2 mb-4">EDUCATION PROFILE</h4>
            
            <div className="relative border-l border-zinc-800/50 pl-6 ml-4 space-y-8">
              {educationData.map((edu, idx) => (
                <div key={edu.id} className="relative">
                  {/* Timeline Node Icon */}
                  <div className="absolute -left-[35px] top-1.5 w-[18px] h-[18px] rounded-full bg-zinc-950 border-2 border-indigo-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  </div>

                  <div className="p-5 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-all duration-300">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[8px] font-mono text-indigo-400 font-bold tracking-wider">
                        {edu.period}
                      </span>
                      <span className="text-xs font-mono font-bold text-purple-400 flex items-center gap-1">
                        <Percent size={12} />
                        {edu.score}
                      </span>
                    </div>

                    <h5 className="text-sm sm:text-base font-extrabold text-white leading-tight">
                      {edu.degree}
                    </h5>
                    <p className="text-xs font-bold text-zinc-400 font-mono mt-0.5">
                      {edu.institution}
                    </p>

                    {edu.achievements && edu.achievements.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-zinc-800/50 space-y-1.5">
                        {edu.achievements.map((ach, aIdx) => (
                          <div key={aIdx} className="flex gap-2 text-[11px] text-zinc-300 leading-relaxed">
                            <span className="text-indigo-400 font-bold font-mono">▸</span>
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications & Implant Training */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest pl-2 mb-4">PROFESSIONAL RECOGNITIONS</h4>
            
            <div className="space-y-4">
              {certificationsData.map((cert) => (
                <div 
                  key={cert.id}
                  className="p-5 rounded-2xl bg-gradient-to-br from-zinc-900/40 to-zinc-950/40 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0">
                    <Award size={20} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-400 font-semibold">{cert.year}</span>
                      {cert.score && (
                        <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-[8px] font-mono font-bold text-purple-400 border border-purple-500/20">
                          {cert.score}
                        </span>
                      )}
                    </div>
                    <h5 className="text-xs sm:text-sm font-extrabold text-white">{cert.name}</h5>
                    <p className="text-[11px] font-mono font-bold text-zinc-500">{cert.issuer}</p>
                  </div>
                </div>
              ))}

              {/* Implant training details block */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-zinc-900/40 to-zinc-950/40 border border-zinc-800/80 space-y-4">
                <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-mono font-bold uppercase tracking-wider">
                  <BadgeCheck size={16} className="text-emerald-400" />
                  Industrial Training Exposure
                </div>
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                  <p className="text-xs font-bold text-white">Dhanam Training and Consultancy Service</p>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Underwent specialized industrial implant training, aligning mechanical system designs with object-oriented software logic paradigms.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
