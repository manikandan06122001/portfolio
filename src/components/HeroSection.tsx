import React from 'react';
import { motion } from 'motion/react';
import { FileText, Mail, Phone, Github, Linkedin, ArrowRight, Smartphone, Calendar, UserCheck, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data';

export default function HeroSection() {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
  link.href = "/MANIKANDAN SELVARAJ_2026.pdf";
  link.download = "Manikandan_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#09090b]">
      {/* Dynamic Background Art */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none animate-pulse-glow" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800 text-xs font-semibold text-zinc-300 mb-6 font-mono tracking-wider"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            AVAILABLE FOR SENIOR ROLES
          </motion.div>

          {/* Name & Role */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4">
              I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 glow-text-blue">{personalInfo.name}</span>
            </h1>
            <h2 className="text-xl sm:text-2xl font-semibold text-zinc-300 font-sans tracking-wide mb-6">
              {personalInfo.role}
            </h2>
          </motion.div>

          {/* Headline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl font-medium text-indigo-300 mb-4 max-w-2xl"
          >
            "{personalInfo.headline}"
          </motion.p>

          {/* Impactful Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 max-w-xl"
          >
            {personalInfo.description}
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 items-center w-full sm:w-auto mb-10"
          >
            <a
              href="#contact"
              className="group w-full sm:w-auto px-6 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98]"
            >
              <span>Hire Me</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            
            <button
              onClick={handleDownloadResume}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white text-black hover:bg-zinc-200 text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] shadow-lg"
            >
              <FileText size={16} className="text-zinc-700" />
              <span>Print/Save Resume</span>
            </button>
          </motion.div>

          {/* Quick Social & Contact Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4 text-xs font-mono text-zinc-400 border-t border-zinc-800/80 pt-8 w-full"
          >
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={14} className="text-indigo-400" />
              <span>{personalInfo.email}</span>
            </a>
            <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone size={14} className="text-purple-400" />
              <span>{personalInfo.phone}</span>
            </a>
            <div className="flex gap-4 border-l border-zinc-800 pl-4">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="GitHub Profile">
                <Github size={16} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="LinkedIn Profile">
                <Linkedin size={16} />
              </a>
            </div>
          </motion.div>

        </div>

        {/* Right Side: Interactive Device Mock (Wow Factor!) */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          
          {/* Subtle Background Glow behind Device */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/5 blur-[80px] rounded-full pointer-events-none -z-10" />

          {/* Smartphone Mock Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, type: 'spring', stiffness: 80 }}
            className="relative w-72 sm:w-80 h-[580px] sm:h-[620px] rounded-[48px] bg-zinc-900 border-8 border-zinc-800 p-2.5 shadow-2xl shadow-black/80 flex flex-col overflow-hidden"
          >
            {/* Device Speaker & Camera Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-2xl z-30 flex items-center justify-center">
              <div className="w-12 h-1 bg-zinc-900 rounded-full mb-1" />
              <div className="w-2.5 h-2.5 bg-zinc-900 rounded-full ml-2 mb-1" />
            </div>

            {/* Simulated Flutter Healthcare App UI */}
            <div className="w-full h-full rounded-[38px] bg-zinc-950 p-4 pt-8 flex flex-col justify-between font-sans relative overflow-hidden text-xs text-zinc-100">
              
              {/* Flutter Platform watermark */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
              
              {/* Top Row: App Logo & Status */}
              <div>
                <div className="flex justify-between items-center mb-5 mt-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
                      <Smartphone size={12} className="text-white" />
                    </div>
                    <span className="font-bold text-[10px] tracking-wide text-white">DoctorCare App</span>
                  </div>
                  <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[8px] text-emerald-400 font-mono">
                    LIVE SYNC
                  </div>
                </div>

                {/* Patient Portal welcome */}
                <div className="mb-4 bg-zinc-900/60 rounded-2xl p-3 border border-zinc-800/80">
                  <p className="text-[10px] text-zinc-500 leading-none mb-1">Welcome Patient</p>
                  <p className="font-bold text-sm text-zinc-100">Find Your Practitioner</p>
                </div>

                {/* Interactive Consultation Card */}
                <div className="space-y-2">
                  <p className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wider">AVAILABLE TODAY</p>
                  
                  {/* Doctor Item 1 */}
                  <div className="bg-zinc-900/95 border border-zinc-800/80 rounded-2xl p-2.5 flex gap-2.5 items-center">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                      <UserCheck size={16} className="text-indigo-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[11px] text-zinc-100">Dr. Sarah Jenkins</p>
                      <p className="text-[9px] text-zinc-500">Cardiologist (Specialist)</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[8px] text-emerald-400 font-medium">Available in 10 mins</span>
                      </div>
                    </div>
                  </div>

                  {/* Doctor Item 2 */}
                  <div className="bg-zinc-900/95 border border-zinc-800/80 rounded-2xl p-2.5 flex gap-2.5 items-center">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                      <UserCheck size={16} className="text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[11px] text-zinc-100">Dr. Robert Chen</p>
                      <p className="text-[9px] text-zinc-500">General Practitioner (GP)</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span className="text-[8px] text-amber-400 font-medium">Next slot: 2:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* State Management Tracker block */}
                <div className="mt-4 bg-gradient-to-r from-indigo-950/40 to-purple-950/40 border border-indigo-500/20 rounded-2xl p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] font-mono text-indigo-400 font-bold">STATE ENGINE (GetX)</span>
                    <span className="text-[8px] font-mono text-zinc-500 font-medium">OBSERVER ACTIVE</span>
                  </div>
                  <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-indigo-400 h-full rounded-full animate-pulse" 
                      animate={{ width: ["30%", "85%", "60%", "95%", "30%"] }}
                      transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                    />
                  </div>
                  <div className="flex justify-between text-[8px] font-mono text-zinc-500 mt-1.5">
                    <span>Active Queries: 12</span>
                    <span>FPS: 120Hz</span>
                  </div>
                </div>
              </div>

              {/* Bottom: Book Consultation CTA and Navigation bar mock */}
              <div className="space-y-3">
                <div className="w-full py-2 px-3 rounded-xl bg-indigo-600 text-center font-bold text-[10px] text-white flex items-center justify-center gap-1 shadow-md shadow-indigo-500/25">
                  <Calendar size={12} />
                  <span>Book Consult Now ($30)</span>
                </div>
                
                {/* Simulated App Navigation Bar */}
                <div className="border-t border-zinc-800/80 pt-2.5 flex justify-around text-zinc-600 text-[9px] font-medium">
                  <span className="text-indigo-400 flex flex-col items-center gap-0.5">
                    <Smartphone size={12} />
                    <span>Home</span>
                  </span>
                  <span className="flex flex-col items-center gap-0.5 hover:text-white transition-colors">
                    <Calendar size={12} />
                    <span>Bookings</span>
                  </span>
                  <span className="flex flex-col items-center gap-0.5 hover:text-white transition-colors">
                    <ShieldCheck size={12} />
                    <span>Profile</span>
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Stylized Floating Badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-10 -left-12 glass-panel border border-zinc-850/80 rounded-2xl p-3 flex items-center gap-3 shadow-2xl"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Smartphone size={16} />
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono">Mobile Specialist</p>
              <p className="text-xs font-bold text-white">Flutter & Dart</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute bottom-16 -right-12 glass-panel border border-zinc-850/80 rounded-2xl p-3 flex items-center gap-3 shadow-2xl"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <UserCheck size={16} />
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono">Leadership</p>
              <p className="text-xs font-bold text-white">Team Lead Experience</p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
