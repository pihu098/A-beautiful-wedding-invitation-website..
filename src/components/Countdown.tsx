import React, { useState, useEffect } from 'react';
import { Clock, Sparkles } from 'lucide-react';

export const Countdown: React.FC = () => {
  const weddingDate = new Date('2027-02-20T19:00:00+05:30').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [weddingDate]);

  return (
    <section className="py-20 bg-[#2A020B] text-[#FAF7F2] relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#5C061C]/40 via-[#2A020B] to-[#120105] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Counting Every Moment</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF7F2] mb-12">
          Until We Say "I Do"
        </h2>

        {/* Countdown Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          
          <div className="bg-[#FAF7F2]/5 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl">
            <span className="font-serif text-4xl sm:text-6xl font-bold text-[#D4AF37] block mb-1 tabular-nums">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#EBE3D5]">Days</span>
          </div>

          <div className="bg-[#FAF7F2]/5 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl">
            <span className="font-serif text-4xl sm:text-6xl font-bold text-[#D4AF37] block mb-1 tabular-nums">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#EBE3D5]">Hours</span>
          </div>

          <div className="bg-[#FAF7F2]/5 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl">
            <span className="font-serif text-4xl sm:text-6xl font-bold text-[#D4AF37] block mb-1 tabular-nums">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#EBE3D5]">Minutes</span>
          </div>

          <div className="bg-[#FAF7F2]/5 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 shadow-xl">
            <span className="font-serif text-4xl sm:text-6xl font-bold text-[#D4AF37] block mb-1 tabular-nums">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#EBE3D5]">Seconds</span>
          </div>

        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37]/80">
          <Clock className="w-4 h-4" />
          <span>20 February 2027 · The Royal Palace, New Delhi</span>
        </div>

      </div>
    </section>
  );
};
