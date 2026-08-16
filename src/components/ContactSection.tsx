// src/components/ContactSection.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/prernatyagi262@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Transmission failed. Please try again or email directly.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again or use direct email coordinates.');
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-12 sm:pt-16 pb-12 sm:pb-16 px-4 sm:px-8 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Eyebrow Header */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-5"
              >
                <span
                  className="text-[10px] sm:text-[11px] font-medium tracking-[0.3em] sm:tracking-[0.35em] uppercase text-[#D4AF37]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  05 / CONTACT
                </span>
                <div className="w-12 sm:w-16 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-6 sm:mb-8"
              >
                <h2
                  className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl tracking-tight uppercase leading-[0.9] sm:leading-[0.85] select-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    INITIALIZE
                  </span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                    TRANSMISSION.
                  </span>
                </h2>
              </motion.div>

              <p
                className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-relaxed max-w-md mb-6 sm:mb-8"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Have an engineering opportunity, a software project to build, or a technical inquiry? Send a direct dispatch below or connect via the coordinates listed.
              </p>

              {/* Direct Coordinate Channels */}
              <div className="space-y-3.5 sm:space-y-4 pt-4 border-t border-[#8C6D4F]/20">
                {/* Email */}
                <a
                  href="mailto:prernatyagi262@gmail.com"
                  className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 text-xs text-[#C4B5A5] hover:text-[#D4AF37] transition-colors group"
                >
                  <span className="text-[9.5px] sm:text-[10px] font-mono tracking-widest text-[#8C6D4F] uppercase w-20">
                    EMAIL
                  </span>
                  <span className="font-light tracking-wide text-white group-hover:text-[#F7E7C4] break-all sm:break-normal">
                    prernatyagi262@gmail.com
                  </span>
                </a>

                {/* Phone */}
                <a
                  href="tel:+916397654810"
                  className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 text-xs text-[#C4B5A5] hover:text-[#D4AF37] transition-colors group"
                >
                  <span className="text-[9.5px] sm:text-[10px] font-mono tracking-widest text-[#8C6D4F] uppercase w-20">
                    PHONE
                  </span>
                  <span className="font-light tracking-wide text-white group-hover:text-[#F7E7C4]">
                    +91-6397654810
                  </span>
                </a>

                {/* Location */}
                <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 text-xs text-[#C4B5A5]">
                  <span className="text-[9.5px] sm:text-[10px] font-mono tracking-widest text-[#8C6D4F] uppercase w-20">
                    LOCATION
                  </span>
                  <span className="font-light tracking-wide text-[#E8DFD8]">
                    Hasanpur, Uttar Pradesh – 244241
                  </span>
                </div>

                {/* Social Badges */}
                <div className="flex items-center space-x-2.5 sm:space-x-3 pt-3">
                  <a
                    href="https://github.com/Prerna017"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-[#8C6D4F]/40 hover:border-[#D4AF37] bg-[#120F0C] text-[9.5px] sm:text-[10px] font-mono tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#EAD8C7] hover:text-white transition-all flex items-center space-x-1.5 sm:space-x-2"
                  >
                    <span>GITHUB</span>
                    <span>↗</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/prerna-tyagi-b7ba38299"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-[#8C6D4F]/40 hover:border-[#D4AF37] bg-[#120F0C] text-[9.5px] sm:text-[10px] font-mono tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#EAD8C7] hover:text-white transition-all flex items-center space-x-1.5 sm:space-x-2"
                  >
                    <span>LINKEDIN</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Monolith Terminal Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative w-full rounded-sm border border-[#8C6D4F]/40 bg-[#0A0806] p-5 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Top Gold Horizon Edge */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
            
            {/* Precision Corner Crosshairs */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/60" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#D4AF37]/60" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#D4AF37]/60" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/60" />

            {status === 'success' ? (
              <div className="py-12 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] text-lg shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                  ✓
                </div>
                <h3 className="text-3xl sm:text-4xl text-white font-normal uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  TRANSMISSION DELIVERED
                </h3>
                <p className="text-xs sm:text-sm text-[#A8988B] font-light max-w-sm mx-auto" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  Your message has been successfully routed to Prerna&apos;s direct inbox (<span className="text-[#D4AF37]">prernatyagi262@gmail.com</span>).
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-6 py-2.5 border border-[#8C6D4F]/50 hover:border-[#D4AF37] bg-[#120F0C] text-[10px] font-mono tracking-widest uppercase text-[#EAD8C7] hover:text-white transition-all cursor-pointer"
                  >
                    SEND ANOTHER MESSAGE ↺
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {status === 'error' && (
                  <div className="p-3 border border-red-500/40 bg-red-950/30 rounded-sm text-xs text-red-300 font-light flex items-center justify-between">
                    <span>{errorMsg}</span>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="text-[10px] underline ml-2 hover:text-white"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <span className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#8C6D4F] mb-2">
                      // SENDER
                    </span>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full bg-[#120F0C] border border-[#8C6D4F]/30 focus:border-[#D4AF37] text-xs text-white placeholder-[#8C6D4F]/50 px-4 py-3 outline-none rounded-sm transition-colors"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    />
                  </div>

                  <div>
                    <span className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#8C6D4F] mb-2">
                      // CHANNEL
                    </span>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="w-full bg-[#120F0C] border border-[#8C6D4F]/30 focus:border-[#D4AF37] text-xs text-white placeholder-[#8C6D4F]/50 px-4 py-3 outline-none rounded-sm transition-colors"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#8C6D4F] mb-2">
                    // PAYLOAD
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Enter your transmission payload or project details..."
                    className="w-full bg-[#120F0C] border border-[#8C6D4F]/30 focus:border-[#D4AF37] text-xs text-white placeholder-[#8C6D4F]/50 p-4 outline-none rounded-sm transition-colors resize-none"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full py-3.5 border text-xs font-medium tracking-[0.25em] uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-center space-x-2 ${
                    status === 'loading'
                      ? 'border-[#D4AF37]/50 bg-[#1A1510] text-[#D4AF37] cursor-wait'
                      : 'border-[#8C6D4F]/50 bg-[#14100D] hover:border-[#D4AF37] hover:bg-[#1A1510] text-[#E8DFD8] hover:text-[#F7E7C4] cursor-pointer'
                  }`}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="inline-block w-3.5 h-3.5 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                      <span>ROUTING DISPATCH...</span>
                    </>
                  ) : (
                    <span>EXECUTE DISPATCH ↗</span>
                  )}
                </button>

              </form>
            )}
          </motion.div>

        </div>

        {/* System Footer Line */}
        <div className="pt-16 mt-16 border-t border-[#8C6D4F]/15 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
          <span className="text-[10px] font-mono tracking-widest text-[#8C6D4F] uppercase">
            PORTFOLIO // EDITION 2026
          </span>
          <span className="text-[10px] font-mono text-[#8C6D4F]">
            © {new Date().getFullYear()} • ENGINEERED WITH PRECISION
          </span>
        </div>

      </div>
    </footer>
  );
};

export default ContactSection;