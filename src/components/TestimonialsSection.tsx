import React from 'react';
import { Quote, MessageSquare } from 'lucide-react';
import { testimonialsData } from '../data';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/5 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">10. REFERENCES</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Recommendations
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            Letters of support and visual reviews from former senior engineering leaders and corporate stakeholders.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonialsData.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/40 transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-indigo-500/10 pointer-events-none">
                <Quote size={60} />
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono font-bold uppercase tracking-wider mb-5">
                  <MessageSquare size={14} />
                  RECOMMENDED
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed italic mb-8 relative z-10">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-zinc-800/80">
                <img 
                  src={testimonial.avatarUrl} 
                  alt={testimonial.name} 
                  className="w-11 h-11 rounded-full object-cover border border-zinc-700/50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{testimonial.name}</h4>
                  <p className="text-[11px] text-zinc-400">{testimonial.role}</p>
                  <p className="text-[9px] font-mono font-bold text-indigo-400 mt-0.5">{testimonial.company}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
