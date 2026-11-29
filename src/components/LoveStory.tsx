import React from 'react';
import { Sparkles, Heart, Compass, Crown } from 'lucide-react';

export const LoveStory: React.FC = () => {
  const milestones = [
    {
      date: "Autumn 2021",
      title: "The First Glance at King's College",
      description: "Under the crisp autumn leaves of London, Ananya and Aarav locked eyes across a crowded lecture hall. What started as borrowed lecture notes blossomed into endless evening walks by the Thames.",
      icon: Compass,
      image: "/src/assets/images/story_proposal_1795930440028.jpg"
    },
    {
      date: "December 2024",
      title: "The Sunset Proposal in Udaipur",
      description: "Amidst heritage courtyards, floating candlelit pools, and cascading marigold garlands, Aarav dropped to one knee as the sun dipped below the Aravalli hills, asking Ananya for a lifetime together.",
      icon: Heart,
      image: "/src/assets/images/story_proposal_1795930440028.jpg"
    },
    {
      date: "February 2027",
      title: "The Royal Union in New Delhi",
      description: "Joining hands in the presence of cherished families and lifelong friends, Ananya and Aarav begin their most magnificent chapter yet at the majestic Royal Palace.",
      icon: Crown,
      image: "/src/assets/images/wedding_hero_cover_1795930438717.jpg"
    }
  ];

  return (
    <section id="story" className="py-24 bg-[#FAF7F2] text-[#2C2420] relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B8860B] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Chapter of Destined Hearts</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#5C061C] mb-4">
            Our Love Story
          </h2>
          <p className="text-sm text-[#7C6E65] font-light leading-relaxed">
            Every great love story is written in the stars, shaped by moments of serendipity, shared laughter, and an unbreakable devotion.
          </p>
        </div>

        {/* Timeline Milestones */}
        <div className="relative border-l-2 border-[#D4AF37]/30 ml-4 md:ml-auto md:max-w-4xl space-y-16 pl-6 md:pl-12">
          {milestones.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="relative group">
                
                {/* Timeline Node Badge */}
                <div className="absolute -left-[31px] md:-left-[55px] top-0 w-10 h-10 rounded-full bg-[#5C061C] text-[#FAF7F2] border-2 border-[#D4AF37] flex items-center justify-center shadow-lg">
                  <Icon className="w-4 h-4 text-[#D4AF37]" />
                </div>

                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-[#EBE3D5] grid grid-cols-1 md:grid-cols-12 gap-8 items-center transition-transform duration-300 hover:-translate-y-1">
                  
                  {/* Text Content */}
                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
                      {item.date}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#5C061C]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5C4D44] leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>

                  {/* Milestone Image */}
                  <div className="md:col-span-5 overflow-hidden rounded-xl shadow-md aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
