import React from 'react';
import { Sparkles, Heart, ArrowUp } from 'lucide-react';

export const ClosingInvitation: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C0107] text-[#FAF7F2] relative pt-24 pb-12 overflow-hidden border-t border-[#D4AF37]/30">
      
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-[#5C061C]/50 via-[#1C0107] to-[#0A0002] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-12">
        
        {/* Kicker */}
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>With Boundless Love & Joy</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        {/* Emotional Quote */}
        <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#FAF7F2] max-w-3xl mx-auto leading-tight">
          "Your Presence Will Make Our Celebration Complete."
        </h2>

        {/* Couple Names & Date */}
        <div className="space-y-3">
          <h3 className="font-serif text-3xl sm:text-4xl text-[#D4AF37]">
            Ananya & Aarav
          </h3>
          <p className="text-sm font-serif italic text-[#EBE3D5]">
            20 February 2027 · The Royal Palace, New Delhi
          </p>
        </div>

        {/* Back to top button */}
        <div className="pt-8">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 border border-[#D4AF37]/40 text-[#FAF7F2] text-xs uppercase tracking-[0.2em] transition-all"
          >
            <ArrowUp className="w-4 h-4 text-[#D4AF37]" />
            <span>Back to Top</span>
          </button>
        </div>

        {/* Copyright & Credits */}
        <div className="pt-12 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EBE3D5]/60 gap-4">
          <p>© 2027 The Royal Wedding Experience. All Rights Reserved.</p>
          <p className="font-serif italic">Designed with elegance for Ananya & Aarav</p>
        </div>

      </div>
    </footer>
  );
};
