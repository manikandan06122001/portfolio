import React from 'react';
import { Smartphone, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-[#09090b] border-t border-zinc-800/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center">
              <span className="text-white font-mono font-bold text-xs tracking-wider">M</span>
            </div>
            <span className="text-xs font-bold text-white tracking-wide">{personalInfo.name}</span>
          </div>
          <p className="text-[10px] text-zinc-500 font-mono mt-2">
            © {currentYear} Manikandan Selvaraj. All rights reserved.
          </p>
        </div>

        {/* Technical Stack notice */}
        <div className="hidden md:block text-center text-[10px] text-zinc-500 font-mono">
          <span>Engineered with </span>
          <span className="text-indigo-400">React 19</span>
          <span> • </span>
          <span className="text-purple-400">Tailwind CSS v4</span>
          <span> • </span>
          <span className="text-indigo-400">Framer Motion</span>
        </div>

        {/* Social Links */}
        <div className="flex gap-4">
          <a 
            href={`mailto:${personalInfo.email}`}
            className="w-8 h-8 rounded-full bg-zinc-900/40 border border-zinc-800 hover:bg-zinc-800/40 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer"
            title="Email Direct"
          >
            <Mail size={14} />
          </a>
          <a 
            href={personalInfo.github}
            target="_blank" 
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-zinc-900/40 border border-zinc-800 hover:bg-zinc-800/40 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer"
            title="GitHub Profile"
          >
            <Github size={14} />
          </a>
          <a 
            href={personalInfo.linkedin}
            target="_blank" 
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-zinc-900/40 border border-zinc-800 hover:bg-zinc-800/40 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer"
            title="LinkedIn Profile"
          >
            <Linkedin size={14} />
          </a>
        </div>

      </div>
    </footer>
  );
}
