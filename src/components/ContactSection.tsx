import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate API request to capture contact details
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset form on success
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#09090b] relative overflow-hidden border-t border-zinc-800/50">
      {/* Background visual graphics */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 blur-[150px] pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 blur-[120px] pointer-events-none -z-10 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">11. INVITATION</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Initiate Contact
          </h3>
          <p className="text-zinc-400 text-sm mt-3 max-w-lg mx-auto">
            Let's discuss senior engineering roles, codebase optimization consulting, or project collaborations.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Personal Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h4 className="text-lg font-extrabold text-white">Direct Contacts</h4>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Feel free to trigger a direct transmission. I am responsive via phone, mail, or professional networking channels.
              </p>

              {/* Coordinates List */}
              <div className="space-y-4 pt-4">
                {/* Email link */}
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all duration-300 flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">EMAIL ADDRESS</p>
                    <p className="text-xs sm:text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">{personalInfo.email}</p>
                  </div>
                </a>

                {/* Phone link */}
                <a 
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 hover:bg-zinc-900/60 transition-all duration-300 flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">PHONE / MOBILE</p>
                    <p className="text-xs sm:text-sm font-bold text-white group-hover:text-purple-400 transition-colors">{personalInfo.phone}</p>
                  </div>
                </a>

                {/* Location coordinate */}
                <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">LOCATION</p>
                    <p className="text-xs sm:text-sm font-bold text-white mb-1">{personalInfo.location}</p>
                    <p className="text-[11px] text-zinc-500 leading-relaxed font-mono">{personalInfo.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Note regarding active availability */}
            <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 text-[11px] text-indigo-300 leading-relaxed font-mono flex items-center gap-3">
              <Sparkles size={16} className="text-indigo-400 flex-shrink-0 animate-pulse" />
              <span>Seeking opportunities globally. Fully equipped for high-performance remote operations or localized onsite coordination.</span>
            </div>
          </div>

          {/* Right Column: Interactive Form panel */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-md relative overflow-hidden">
              
              <h4 className="text-lg font-extrabold text-white mb-6">Interactive Contact Form</h4>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Your Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Robert Smith"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Your Email *</label>
                    <input 
                      type="email" 
                      name="email" 
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. robert@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Subject</label>
                  <input 
                    type="text" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Senior Flutter Developer Role Inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">Your Message *</label>
                  <textarea 
                    name="message" 
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Provide description of your role details or collaboration requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 text-xs sm:text-sm text-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submission states */}
                <div className="pt-4 flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || submitStatus === 'success'}
                    className="group relative inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-xs font-semibold text-white transition-all duration-300 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto active:scale-[0.98] shadow-md shadow-indigo-500/10 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Transmitting..." : "Send Transmission"}</span>
                    <Send size={14} className="ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <AnimatePresence>
                    {submitStatus === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold"
                      >
                        <CheckCircle size={16} />
                        <span>Message Sent Successfully!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
