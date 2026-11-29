import React, { useState } from 'react';
import { Sparkles, X, ZoomIn } from 'lucide-react';

export const PhotoGallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const photos = [
    {
      src: "/src/assets/images/gallery_couple_portrait_1795930440029.jpg",
      title: "Royal Portrait",
      category: "Editorial"
    },
    {
      src: "/src/assets/images/wedding_hero_cover_1795930438717.jpg",
      title: "Palace Arrival",
      category: "Celebration"
    },
    {
      src: "/src/assets/images/story_proposal_1795930440028.jpg",
      title: "The Udaipur Proposal",
      category: "Milestone"
    },
    {
      src: "/src/assets/images/event_mehendi_1795930439940.jpg",
      title: "Mehendi Festivities",
      category: "Ritual"
    },
    {
      src: "/src/assets/images/event_sangeet_1795930439328.jpg",
      title: "Sangeet Evening",
      category: "Celebration"
    },
    {
      src: "/src/assets/images/venue_palace_1795930439789.jpg",
      title: "The Royal Palace",
      category: "Venue"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-[#FAF7F2] text-[#2C2420]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B8860B] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Memories</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#5C061C] mb-4">
            The Photo Gallery
          </h2>
          <p className="text-sm text-[#7C6E65] font-light leading-relaxed">
            A glimpse into our journey, our celebrations, and the timeless moments we cherish.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(photo.src)}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-lg cursor-pointer bg-[#EBE3D5]"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A020B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-1">
                  {photo.category}
                </span>
                <div className="flex items-center justify-between text-[#FAF7F2]">
                  <h3 className="font-serif text-2xl font-bold">{photo.title}</h3>
                  <ZoomIn className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 text-[#FAF7F2] bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={selectedImage}
              alt="Enlarged gallery view"
              className="w-full h-full object-contain max-h-[85vh]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
};
