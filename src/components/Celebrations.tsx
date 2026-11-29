import React from 'react';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';

export const Celebrations: React.FC = () => {
  const events = [
    {
      name: "MEHENDI",
      date: "19 February 2027",
      time: "11:00 AM Onwards",
      venue: "The Grand Courtyard, The Royal Palace",
      description: "Adorn your hands with intricate henna designs amidst vibrant yellow marigold drapes, traditional folk music, and joyous celebrations.",
      dressCode: "Vibrant Yellows & Bohemian Pastels",
      image: "/src/assets/images/event_mehendi_1795930439940.jpg"
    },
    {
      name: "HALDI",
      date: "19 February 2027",
      time: "3:00 PM",
      venue: "Sunset Lawns, The Royal Palace",
      description: "A joyful turmeric blessing ritual filled with laughter, flower showers, and traditional blessings for the bride and groom.",
      dressCode: "Shades of Haldi Yellow & Ivory",
      image: "/src/assets/images/event_mehendi_1795930439940.jpg"
    },
    {
      name: "SANGEET",
      date: "19 February 2027",
      time: "7:00 PM Onwards",
      venue: "Sheesh Mahal Ballroom, The Royal Palace",
      description: "An extravagant evening of electrifying dance performances, royal feasts, champagne toasts, and musical celebrations under crystal chandeliers.",
      dressCode: "Glitz & Glamour / Indo-Western Chic",
      image: "/src/assets/images/event_sangeet_1795930439328.jpg"
    },
    {
      name: "WEDDING",
      date: "20 February 2027",
      time: "7:00 PM Baraat & Ceremony",
      venue: "The Royal Palace Grand Mandap",
      description: "Witness the sacred vows under a magnificent floral mandap as Ananya and Aarav unite in holy matrimony according to timeless royal traditions.",
      dressCode: "Traditional Royal Indian Attire",
      image: "/src/assets/images/wedding_hero_cover_1795930438717.jpg"
    }
  ];

  return (
    <section id="celebrations" className="py-24 bg-[#FAF7F2] text-[#2C2420]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B8860B] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Festive Itinerary</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#5C061C] mb-4">
            Wedding Celebrations
          </h2>
          <p className="text-sm text-[#7C6E65] font-light leading-relaxed">
            Join us across two magnificent days of cultural heritage, music, blessings, and everlasting joy.
          </p>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-xl border border-[#EBE3D5] flex flex-col transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Image banner */}
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A020B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block mb-1">
                    {event.date}
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-[#FAF7F2]">
                    {event.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-[#7C6E65]">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#B8860B]" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#B8860B]" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  <p className="text-sm text-[#4A3B32] font-light leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* Dress Code Footer */}
                <div className="pt-4 border-t border-[#F2ECE4] flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-[#8C7A70]">Dress Code</span>
                  <span className="text-xs font-semibold text-[#5C061C]">{event.dressCode}</span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
