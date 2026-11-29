import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Users, Utensils, Send } from 'lucide-react';

interface RsvpSectionProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({ isOpenModal, onCloseModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guestsCount: '1',
    attending: 'yes',
    mealPreference: 'vegetarian',
    events: ['all'],
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please provide your name and email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const content = (
    <div className="bg-[#FAF7F2] text-[#2C2420] rounded-3xl shadow-2xl border-2 border-[#D4AF37]/40 p-8 sm:p-12 relative max-w-2xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#B8860B] font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Grace Our Celebration</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C061C]">
          Respond With Joy
        </h2>
        <p className="text-xs text-[#7C6E65] mt-2">
          Kindly respond by 20 January 2027
        </p>
      </div>

      {submitted ? (
        <div className="text-center py-12 space-y-6">
          <div className="w-20 h-20 bg-[#5C061C]/10 text-[#5C061C] rounded-full flex items-center justify-center mx-auto border-2 border-[#D4AF37]">
            <CheckCircle2 className="w-10 h-10 text-[#D4AF37]" />
          </div>
          <h3 className="font-serif text-3xl font-bold text-[#5C061C]">
            Thank You, {formData.name}!
          </h3>
          <p className="text-sm text-[#4A3B32] font-light max-w-md mx-auto leading-relaxed">
            Your RSVP has been recorded with great joy. We eagerly look forward to celebrating this momentous occasion with you.
          </p>
          <div className="pt-4 text-xs text-[#8C7A70] italic">
            Note: This is a frontend demo experience. Submissions are stored locally for simulation purposes.
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              if (onCloseModal) onCloseModal();
            }}
            className="px-8 py-3 bg-[#5C061C] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium rounded-full hover:bg-[#4A0413] transition-colors"
          >
            Close / Reset
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 text-center">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#7C6E65] mb-2 font-semibold">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Dr. Rajesh & Mrs. Sharma"
                className="w-full px-4 py-3 bg-white border border-[#EBE3D5] rounded-xl text-sm focus:outline-none focus:border-[#5C061C]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#7C6E65] mb-2 font-semibold">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. guest@example.com"
                className="w-full px-4 py-3 bg-white border border-[#EBE3D5] rounded-xl text-sm focus:outline-none focus:border-[#5C061C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#7C6E65] mb-2 font-semibold">
                Attendance
              </label>
              <select
                value={formData.attending}
                onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-[#EBE3D5] rounded-xl text-sm focus:outline-none focus:border-[#5C061C]"
              >
                <option value="yes">Joyfully Attending</option>
                <option value="no">Regretfully Decline</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#7C6E65] mb-2 font-semibold">
                Number of Guests
              </label>
              <select
                value={formData.guestsCount}
                onChange={(e) => setFormData({ ...formData, guestsCount: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-[#EBE3D5] rounded-xl text-sm focus:outline-none focus:border-[#5C061C]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#7C6E65] mb-2 font-semibold">
                Meal Preference
              </label>
              <select
                value={formData.mealPreference}
                onChange={(e) => setFormData({ ...formData, mealPreference: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-[#EBE3D5] rounded-xl text-sm focus:outline-none focus:border-[#5C061C]"
              >
                <option value="vegetarian">Royal Vegetarian</option>
                <option value="jain">Jain Cuisine</option>
                <option value="non-vegetarian">Non-Vegetarian</option>
                <option value="vegan">Vegan Selection</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#7C6E65] mb-2 font-semibold">
              Wishes for the Couple
            </label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Share your warm blessings and notes for Ananya & Aarav..."
              className="w-full px-4 py-3 bg-white border border-[#EBE3D5] rounded-xl text-sm focus:outline-none focus:border-[#5C061C]"
            />
          </div>

          <div className="text-center pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#5C061C] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-bold rounded-full shadow-lg hover:bg-[#4A0413] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4 text-[#D4AF37]" />
              <span>Submit RSVP</span>
            </button>
          </div>

          <div className="text-center pt-4 border-t border-[#EBE3D5] text-[11px] text-[#8C7A70] italic">
            Frontend Demo Notice: This RSVP form stores data locally for presentation and simulation purposes.
          </div>

        </form>
      )}
    </div>
  );

  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
        <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {onCloseModal && (
            <button
              onClick={onCloseModal}
              className="absolute top-4 right-4 z-10 p-2 text-[#5C061C] bg-[#FAF7F2] hover:bg-[#EBE3D5] rounded-full shadow-md"
            >
              ✕
            </button>
          )}
          {content}
        </div>
      </div>
    );
  }

  return (
    <section id="rsvp" className="py-24 bg-[#2A020B] text-[#FAF7F2] relative">
      <div className="max-w-4xl mx-auto px-6">
        {content}
      </div>
    </section>
  );
};
