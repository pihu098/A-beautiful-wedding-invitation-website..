import React from 'react';
import { ChevronDown, Calendar, MapPin, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#2A020B] text-[#FAF7F2] py-24 px-4">
      {/* Background Cinematic Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/wedding_hero_cover_1795930438717.jpg"
          alt="Ananya and Aarav Royal Wedding"
          className="w-full h-full object-cover object-center transform scale-105 animate-pulse duration-10000"
          style={{ animationDuration: '20s' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A020B] via-[#2A020B]/60 to-[#2A020B]/40" />
      </div>

      {/* Gold Decorative Border Frame */}
      <div className="absolute inset-6 sm:inset-10 border border-[#D4AF37]/40 pointer-events-none z-10 flex flex-col justify-between p-2">
        <div className="flex justify-between">
          <div className="w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]" />
          <div className="w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]" />
        </div>
        <div className="flex justify-between">
          <div className="w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]" />
          <div className="w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]" />
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-4xl mx-auto text-center px-4">
        
        {/* Kicker */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF7F2]/10 backdrop-blur-md border border-[#D4AF37]/50 text-[#D4AF37] text-xs uppercase tracking-[0.25em] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Royal Wedding Experience</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        {/* Headline / Couple Names */}
        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#FAF7F2] mb-4 drop-shadow-md">
          Ananya <span className="text-[#D4AF37] font-normal italic">&</span> Aarav
        </h1>

        {/* Subtitle / Quote */}
        <p className="font-serif text-xl sm:text-2xl text-[#EBE3D5] italic mb-8 max-w-2xl mx-auto font-light">
          "Two Hearts. One Beautiful Forever."
        </p>

        {/* Date & Venue Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm uppercase tracking-widest text-[#D4AF37] mb-12">
          <div className="flex items-center gap-2 bg-[#2A020B]/80 px-4 py-2 rounded-full border border-[#D4AF37]/30">
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
            <span>20 February 2027</span>
          </div>
          <div className="flex items-center gap-2 bg-[#2A020B]/80 px-4 py-2 rounded-full border border-[#D4AF37]/30">
            <MapPin className="w-4 h-4 text-[#D4AF37]" />
            <span>The Royal Palace, New Delhi</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-[#D4AF37]/80 animate-bounce">
          <span className="text-[10px] uppercase tracking-[0.3em] mb-1">Scroll to Explore</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  );
};
