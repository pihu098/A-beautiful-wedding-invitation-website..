import React, { useState } from 'react';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LoveStory } from './components/LoveStory';
import { Countdown } from './components/Countdown';
import { Celebrations } from './components/Celebrations';
import { Venue } from './components/Venue';
import { PhotoGallery } from './components/PhotoGallery';
import { RsvpSection } from './components/RsvpSection';
import { ClosingInvitation } from './components/ClosingInvitation';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isRsvpModalOpen, setIsRsvpModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C2420] selection:bg-[#B8860B]/20 selection:text-[#5C061C]">
      {/* SECTION 1 — Magical Invitation Entrance */}
      {!isOpened && (
        <EnvelopeIntro onOpen={() => setIsOpened(true)} />
      )}

      {/* Main Website Content */}
      <div className={`transition-opacity duration-1000 ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <Navbar onOpenRsvp={() => setIsRsvpModalOpen(true)} />
        <Hero />
        <LoveStory />
        <Countdown />
        <Celebrations />
        <Venue />
        <PhotoGallery />
        <RsvpSection />
        <ClosingInvitation />

        {/* RSVP Modal */}
        {isRsvpModalOpen && (
          <RsvpSection
            isOpenModal={true}
            onCloseModal={() => setIsRsvpModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
