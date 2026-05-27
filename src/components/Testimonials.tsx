"use client";

import React, { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Gowtami’s professionalism and discretion are outstanding. She sourced an off-market villa in Jubilee Hills that exceeded our expectations. The entire acquisition was handled with absolute elegance and flawless speed.",
    author: "Srinivas Rao",
    role: "CEO, Vayu Tech",
    initials: "SR",
  },
  {
    quote: "When staging and selling our high-rise penthouse in Financial District, Gowtami achieved a premium value 15% higher than local listings. Her sense of design and premium staging strategy made all the difference.",
    author: "Ananya Reddy",
    role: "Co-Founder, Alpha Ventures",
    initials: "AR",
  },
  {
    quote: "I've worked with several real-estate consultants, but Gowtami’s diligence framework and developer syndicate access are unique. She is the only consultant I trust with my family's commercial portfolio.",
    author: "Dr. Vikram K.",
    role: "Managing Director, CareCare Group",
    initials: "VK",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-charcoal-900 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse-glow" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold text-gold-500 mb-3 inline-block">
            CLIENT TRUST
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
            Endorsements of <span className="text-gold-gradient italic font-light">Excellence.</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-500/50 mx-auto" />
        </div>

        {/* Testimonial Box */}
        <div className="relative bg-charcoal-800/40 border border-charcoal-700/40 p-8 sm:p-14 shadow-gold-glow flex flex-col justify-between min-h-[350px]">
          
          <div className="absolute top-0 left-0 w-[1.5px] h-0 bg-gold-500 group-hover:h-full transition-all duration-75" />
          
          {/* Quote Icon */}
          <div className="text-gold-500/10 absolute top-10 right-10 pointer-events-none">
            <Quote className="w-24 h-24 stroke-[0.5]" />
          </div>

          <div className="relative z-10 flex-grow flex flex-col justify-center">
            {/* Quote content with fade-in effect */}
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className={`transition-all duration-700 ease-in-out ${
                  idx === current ? "opacity-100 transform translate-x-0 relative block" : "opacity-0 transform translate-x-8 absolute hidden"
                }`}
              >
                <p className="font-sans text-base sm:text-lg md:text-xl text-foreground/90 font-light leading-relaxed italic mb-8 sm:pr-10">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Client Profile Details */}
                <div className="flex items-center space-x-4">
                  {/* Monogrammed Avatar */}
                  <div className="w-12 h-12 rounded-none bg-gold-500/5 border border-gold-500/30 flex items-center justify-center font-serif text-sm font-semibold text-gold-300">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-semibold text-white tracking-wider">{t.author}</h4>
                    <p className="font-sans text-xs text-gold-500/80 tracking-widest uppercase font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls Bar */}
          <div className="relative z-10 flex items-center justify-between border-t border-charcoal-700/50 pt-8 mt-8">
            {/* Dots */}
            <div className="flex space-x-2.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-1.5 transition-all duration-500 rounded-none cursor-pointer ${
                    idx === current ? "w-8 bg-gold-500" : "w-2 bg-charcoal-500 hover:bg-gold-500/30"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex space-x-2">
              <button
                onClick={handlePrev}
                className="p-2 border border-charcoal-700/60 hover:border-gold-500/50 text-foreground/60 hover:text-gold-300 transition-all duration-300"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 border border-charcoal-700/60 hover:border-gold-500/50 text-foreground/60 hover:text-gold-300 transition-all duration-300"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
