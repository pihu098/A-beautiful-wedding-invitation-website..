import React from 'react';
import { MapPin, Navigation, Sparkles, Building2, Phone, Mail } from 'lucide-react';

export const Venue: React.FC = () => {
  return (
    <section id="venue" className="py-24 bg-[#2A020B] text-[#FAF7F2] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Grand Destination</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#FAF7F2] mb-4">
            The Royal Palace
          </h2>
          <p className="text-sm text-[#EBE3D5] font-light leading-relaxed">
            Nestled in the heart of New Delhi, our venue offers a breathtaking blend of regal architecture, manicured Mughal gardens, and unmatched hospitality.
          </p>
        </div>

        {/* Venue Showcase Card */}
        <div className="bg-[#FAF7F2]/5 backdrop-blur-md rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center">
          
          {/* Venue Image */}
          <div className="lg:col-span-7 h-80 sm:h-96 lg:h-[500px] relative overflow-hidden">
            <img
              src="/src/assets/images/venue_palace_1795930439789.jpg"
              alt="The Royal Palace, New Delhi"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A020B] via-transparent to-transparent lg:hidden" />
          </div>

          {/* Venue Details */}
          <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
            
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              <Building2 className="w-4 h-4" />
              <span>New Delhi, India</span>
            </div>

            <h3 className="font-serif text-3xl font-bold text-[#FAF7F2]">
              The Royal Palace & Gardens
            </h3>

            <p className="text-sm text-[#EBE3D5] font-light leading-relaxed">
              Sardar Patel Marg, Diplomatic Enclave, Chanakyapuri, New Delhi, Delhi 110021, India
            </p>

            <div className="space-y-3 pt-4 border-t border-[#D4AF37]/20 text-xs text-[#EBE3D5]">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>Concierge Desk: +91 11 2611 1927</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>Wedding Desk: concierge@theroyalpalacedelhi.com</span>
              </div>
            </div>

            {/* Directions Button */}
            <div className="pt-4">
              <a
                href="https://maps.google.com/?q=The+Royal+Palace+New+Delhi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#2A020B] text-xs uppercase tracking-[0.2em] font-bold rounded-full shadow-lg hover:bg-[#C5A059] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
