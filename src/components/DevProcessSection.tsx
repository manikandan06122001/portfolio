import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, Layers, Palette, FileCode, CheckSquare, ExternalLink, HelpCircle, ArrowRight
} from 'lucide-react';
import { developmentProcessSteps } from '../data';
import LucideIcon from './LucideIcon';

export default function DevProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-indigo-600/5 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">07. ENGINEERING METHODOLOGY</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Mobile Development Process
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            A methodical, structured workflow designed to translate complex specifications into highly stable, Store-compliant mobile clients.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Dynamic Timeline Step Selector */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 max-w-5xl mx-auto mb-12">
          {developmentProcessSteps.map((item, index) => {
            const isActive = activeStep === index;
            return (
              <button
                key={item.step}
                onClick={() => setActiveStep(index)}
                className={`text-left p-4 rounded-xl border transition-all duration-300 relative flex flex-col justify-between cursor-pointer ${
                  isActive 
                    ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-md' 
                    : 'bg-zinc-900/30 border-zinc-800/80 text-zinc-500 hover:text-white hover:border-zinc-700/80 hover:bg-zinc-900/50'
                }`}
              >
                <span className="text-[10px] font-mono font-bold text-indigo-400">STEP 0{item.step}</span>
                <span className="text-xs font-bold tracking-wide mt-2 block leading-snug">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Step Display Panel */}
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-zinc-900/40 to-zinc-950/40 border border-zinc-800/80 backdrop-blur-md">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left visual icon column */}
              <div className="md:col-span-4 flex justify-center">
                <div className="w-24 h-24 rounded-3xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/5">
                  <LucideIcon name={developmentProcessSteps[activeStep].iconName} size={40} />
                </div>
              </div>

              {/* Right text description column */}
              <div className="md:col-span-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-mono font-bold bg-indigo-500/15 border border-indigo-500/25 text-indigo-400 px-2.5 py-1 rounded-full">
                    PHASE 0{developmentProcessSteps[activeStep].step}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 font-semibold">Active Workflow Module</span>
                </div>

                <h4 className="text-xl sm:text-2xl font-extrabold text-white">
                  {developmentProcessSteps[activeStep].title}
                </h4>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {developmentProcessSteps[activeStep].description}
                </p>

                {/* Additional engineering specifics depending on the active step */}
                <div className="pt-4 border-t border-zinc-800/80 text-xs text-zinc-400 flex items-center gap-2 font-mono">
                  <span className="text-indigo-500 font-bold">✓</span>
                  <span>
                    {activeStep === 0 && "Involves thorough analysis of user flows, core requirements, and scoping documents."}
                    {activeStep === 1 && "Entails modeling state nodes, REST payloads, database schemas, and cache keys."}
                    {activeStep === 2 && "Centering around component planning, interactive prototype maps, and layout grids."}
                    {activeStep === 3 && "Writing clean, modular Dart code utilizing GetX Controllers and Bindings."}
                    {activeStep === 4 && "Applying comprehensive integration tests, pixel audits, and frame-rate stress-tests."}
                    {activeStep === 5 && "Building optimized AAB binaries, setting up store details, and completing deployments."}
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
