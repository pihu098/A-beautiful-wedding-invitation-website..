import React, { useState, useEffect } from 'react';
import { Music, VolumeX, Menu, X, Heart } from 'lucide-react';
import { ambientAudio } from '../utils/audio';

interface NavbarProps {
  onOpenRsvp: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRsvp }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleMusic = () => {
    const playing = ambientAudio.toggle();
    setIsPlayingMusic(playing);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-md py-4 border-b border-[#D4AF37]/20' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand title wordmark */}
        <a href="#" className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#5C061C] whitespace-nowrap shrink-0">
          Ananya & Aarav
        </a>

        {/* Zone 2: 4-5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-[#4A3B32]">
          <a href="#story" className="hover:text-[#5C061C] transition-colors whitespace-nowrap shrink-0">Our Story</a>
          <a href="#celebrations" className="hover:text-[#5C061C] transition-colors whitespace-nowrap shrink-0">Celebrations</a>
          <a href="#venue" className="hover:text-[#5C061C] transition-colors whitespace-nowrap shrink-0">Venue</a>
          <a href="#gallery" className="hover:text-[#5C061C] transition-colors whitespace-nowrap shrink-0">Gallery</a>
        </nav>

        {/* Zone 3: Primary Actions (Music Toggle + RSVP) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleToggleMusic}
            title={isPlayingMusic ? "Mute ambient music" : "Play ambient wedding music"}
            className={`p-2.5 rounded-full border transition-all duration-200 flex items-center gap-2 text-xs font-medium ${isPlayingMusic ? 'bg-[#5C061C] text-[#FAF7F2] border-[#5C061C]' : 'bg-[#FAF7F2] text-[#5C061C] border-[#D4AF37]/40 hover:bg-[#D4AF37]/10'}`}
          >
            {isPlayingMusic ? <Music className="w-4 h-4 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{isPlayingMusic ? "Music On" : "Music"}</span>
          </button>

          <button
            onClick={onOpenRsvp}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#5C061C] text-[#FAF7F2] text-xs uppercase tracking-[0.15em] font-medium rounded-full hover:bg-[#4A0413] transition-colors whitespace-nowrap shadow-sm"
          >
            <Heart className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>RSVP</span>
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#5C061C]"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#FAF7F2] border-b border-[#D4AF37]/30 shadow-xl py-6 px-6 md:hidden flex flex-col gap-4 animate-fadeIn">
          <a
            href="#story"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-base font-serif text-[#5C061C] py-2 border-b border-[#EBE3D5]"
          >
            Our Story
          </a>
          <a
            href="#celebrations"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-base font-serif text-[#5C061C] py-2 border-b border-[#EBE3D5]"
          >
            Celebrations
          </a>
          <a
            href="#venue"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-base font-serif text-[#5C061C] py-2 border-b border-[#EBE3D5]"
          >
            Venue
          </a>
          <a
            href="#gallery"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-base font-serif text-[#5C061C] py-2 border-b border-[#EBE3D5]"
          >
            Gallery
          </a>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenRsvp();
            }}
            className="w-full py-3 bg-[#5C061C] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium rounded-full mt-2"
          >
            RSVP Now
          </button>
        </div>
      )}
    </header>
  );
};
