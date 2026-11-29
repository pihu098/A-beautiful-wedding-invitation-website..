import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface EnvelopeIntroProps {
  onOpen: () => void;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[#2A020B] px-4 transition-opacity duration-1000 ${isOpening ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      {/* Background ambient glow & floating particles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#5C061C]/50 via-[#2A020B]/90 to-[#120105] pointer-events-none" />
      
      {/* Decorative floral corner ornaments */}
      <div className="absolute top-6 left-6 w-24 h-24 border-t-2 border-l-2 border-[#D4AF37]/40 pointer-events-none hidden sm:block" />
      <div className="absolute top-6 right-6 w-24 h-24 border-t-2 border-r-2 border-[#D4AF37]/40 pointer-events-none hidden sm:block" />
      <div className="absolute bottom-6 left-6 w-24 h-24 border-b-2 border-l-2 border-[#D4AF37]/40 pointer-events-none hidden sm:block" />
      <div className="absolute bottom-6 right-6 w-24 h-24 border-b-2 border-r-2 border-[#D4AF37]/40 pointer-events-none hidden sm:block" />

      {/* Main Luxury Envelope Card */}
      <div className={`relative w-full max-w-xl bg-[#FAF7F2] text-[#2C2420] rounded-2xl shadow-2xl p-8 sm:p-12 text-center border-2 border-[#D4AF37]/60 transition-transform duration-1000 transform ${isOpening ? 'scale-105 opacity-0' : 'scale-100 opacity-100'}`}>
        
        {/* Kicker / Subtitle */}
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B8860B] mb-3 font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Royal Wedding Experience</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <p className="text-xs uppercase tracking-widest text-[#7C6E65] mb-6">
          You Are Cordially Invited
        </p>

        {/* Golden Wax Seal with Initials */}
        <div className="my-8 flex justify-center">
          <div className="relative group cursor-pointer" onClick={handleOpenInvitation}>
            <div className="absolute -inset-2 bg-gradient-to-r from-[#D4AF37] to-[#996515] rounded-full blur opacity-70 group-hover:opacity-100 transition duration-500 animate-wax-seal" />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#D4AF37] via-[#C5A059] to-[#8C6239] flex items-center justify-center shadow-xl border-4 border-[#FAF7F2]">
              <span className="font-serif text-3xl font-bold tracking-wider text-[#2A020B]">
                A & A
              </span>
            </div>
          </div>
        </div>

        {/* Couple Names */}
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C061C] mb-2">
          Ananya & Aarav
        </h1>
        
        <p className="text-sm font-serif italic text-[#7C6E65] mb-8">
          20 February 2027 · The Royal Palace, New Delhi
        </p>

        {/* Open Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleOpenInvitation}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#5C061C] text-[#FAF7F2] text-sm uppercase tracking-[0.2em] font-medium rounded-full overflow-hidden shadow-lg hover:bg-[#4A0413] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="relative z-10 flex items-center gap-2">
              Open Your Invitation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Skip Option */}
        <button
          onClick={onOpen}
          className="mt-6 text-xs tracking-wider uppercase text-[#8C7A70] hover:text-[#5C061C] transition-colors underline underline-offset-4"
        >
          Skip Intro & Enter Website
        </button>
      </div>
    </div>
  );
};
