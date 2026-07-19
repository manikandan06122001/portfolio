import React from 'react';
import { motion } from 'motion/react';
import { Award, Target, BookOpen, Activity, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';

export default function AboutSection() {
  const storyCards = [
    {
      icon: <Award className="text-indigo-400" size={20} />,
      title: "Analytical Engineering Core",
      desc: "Graduating with an 8.72 GPA in Mechanical Engineering built a deep foundation in physics, spatial structural design, and methodical trouble-shooting. I translate this rigorous physical system analysis directly into designing logical mobile code systems."
    },
    {
      icon: <BookOpen className="text-purple-400" size={20} />,
      title: "100% Software Bootstrapping",
      desc: "Driven to excel in high-tier programming, I completed a Java Full Stack engineering program scoring a perfect 100% aggregate. I went from mechanical drawings to enterprise-level object-oriented code architecture with absolute determination."
    },
    {
      icon: <Target className="text-pink-400" size={20} />,
      title: "Team Leadership & Publishing",
      desc: "Promoted to Team Leader at Teckzy Research Analytics, I coordinated engineering teams to deliver robust products. I took applications from design ideas to active live systems published on the Google Play Store."
    }
  ];

  const coreStrengths = [
    "High-Performance Flutter Widget Trees",
    "GetX State Dependency Injections",
    "Conflict-Free Real-time Sync",
    "Offline-First Caching Mechanisms",
    "Cross-Functional Team Collaboration",
    "Fast, Self-Directed Technical Adaptability"
  ];

  return (
    <section id="about" className="py-24 bg-[#09090b] relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/5 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">01. THE JOURNEY</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Crafting Digital Solutions from Physical Foundations
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: The Narrative Story */}
          <div className="lg:col-span-7 space-y-6 text-zinc-400 text-sm sm:text-base leading-relaxed">
            <p className="text-zinc-100 font-medium text-base sm:text-lg">
              Hello! I'm Manikandan Selvaraj, a mobile application engineer focused on constructing highly scalable, production-grade applications that solve real human challenges.
            </p>
            <p>
              My path into software engineering is rooted in analytical problem-solving. I graduated with a Bachelor's in Mechanical Engineering (8.72 GPA), which instilled in me a deep discipline for architectural structure, system dynamics, and stress-testing. 
            </p>
            <p>
              Deciding to transition my architectural passions from physical engines to digital applications, I enrolled in a rigorous Java Full Stack program, mastering object-oriented design and graduating with a perfect 100% aggregate score. This paved my entry into full-time Flutter development, where I quickly assumed team-lead responsibilities.
            </p>
            <p>
              Whether it’s coordinating a team to deliver dual-module healthcare environments (Doctor Appointment App) or syncing supply chains for farming applications (BGCAT, published on the Play Store), I treat mobile platforms as fine-tuned, low-latency machines.
            </p>

            <div className="pt-4">
              <h4 className="text-zinc-200 font-semibold text-sm uppercase tracking-wider font-mono mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-indigo-400" />
                Core Engineering Disciplines
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coreStrengths.map((strength, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-zinc-300 font-mono">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Milestones (Timeline cards) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-wider text-zinc-400 uppercase mb-2">CAREER INITIATIVES</h4>
            {storyCards.map((card, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all duration-300 shadow-lg flex gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <h5 className="text-sm font-bold text-white">{card.title}</h5>
                  <p className="text-xs text-zinc-400 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Key Stats Block */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-3xl bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-zinc-800/80 backdrop-blur-md">
          <div className="text-center p-4">
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-400 font-mono">2+</p>
            <p className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-widest mt-1">Years Coding</p>
          </div>
          <div className="text-center p-4 border-l border-zinc-800/50">
            <p className="text-3xl sm:text-4xl font-extrabold text-purple-400 font-mono">3+</p>
            <p className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-widest mt-1">Major Flutter Apps</p>
          </div>
          <div className="text-center p-4 border-l border-zinc-800/50">
            <p className="text-3xl sm:text-4xl font-extrabold text-pink-400 font-mono">1+</p>
            <p className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-widest mt-1">App on Play Store</p>
          </div>
          <div className="text-center p-4 border-l border-zinc-800/50">
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">100%</p>
            <p className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-widest mt-1">CS Boot Grade</p>
          </div>
        </div>

      </div>
    </section>
  );
}
