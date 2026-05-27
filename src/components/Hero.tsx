"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";

const HERO_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
    title: "Villas of Distinction",
    desc: "Exquisite architectural masterpieces in high-end locales.",
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
    title: "Modern Sanctuary",
    desc: "A harmonious blend of glass, steel, and luxury design.",
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80",
    title: "Infinite Panoramas",
    desc: "Breathtaking heights and premium sky mansions.",
  },
];

export default function Hero() {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  const scrollToSection = (id: string) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black flex items-center">
      {/* Background Slideshow with zoom out effect */}
      {HERO_IMAGES.map((slide, idx) => (
        <div
          key={slide.url}
          className={`absolute inset-0 z-0 transition-opacity duration-1500 ease-in-out ${
            idx === currentIdx ? "opacity-45" : "opacity-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.url}
            alt={slide.title}
            className={`w-full h-full object-cover transform duration-10000 ${
              idx === currentIdx ? "scale-100" : "scale-108"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/40 to-charcoal-900/60" />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col justify-center h-full text-center sm:text-left pt-20">
        <span className="font-sans text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold text-gold-500 mb-4 inline-block animate-fade-in">
          MAYOOKHA LUXURY ESTATES
        </span>
        
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-tight text-white mb-6">
          Curating Spaces <br />
          <span className="text-gold-gradient font-light italic">of Distinction.</span>
        </h1>

        <p className="font-sans text-sm sm:text-base md:text-xl text-foreground/80 max-w-2xl font-light tracking-wide leading-relaxed mb-10">
          “Helping Families Find Their Dream Homes.” <br />
          <span className="font-serif text-gold-200/90 italic font-normal">
            Gowtami Devarenti — Professional Property Consultant
          </span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 sm:gap-6">
          <button
            onClick={() => scrollToSection("#properties")}
            className="w-full sm:w-auto px-8 py-4 rounded-none bg-gold-500 text-charcoal-900 font-sans text-xs tracking-widest uppercase font-bold hover:bg-gold-accent transition-all duration-300 shadow-gold-glow cursor-pointer"
          >
            Explore Properties
          </button>
          
          <button
            onClick={() => scrollToSection("#contact")}
            className="w-full sm:w-auto px-8 py-4 rounded-none border border-white/20 hover:border-gold-500 text-white hover:text-gold-300 font-sans text-xs tracking-widest uppercase font-bold bg-transparent transition-all duration-300 cursor-pointer"
          >
            Contact Agent
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 right-6 sm:right-12 z-20 flex space-x-3">
        <button
          onClick={handlePrev}
          className="p-3 border border-white/10 hover:border-gold-500/50 hover:bg-charcoal-800 text-white/70 hover:text-gold-400 rounded-none transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="p-3 border border-white/10 hover:border-gold-500/50 hover:bg-charcoal-800 text-white/70 hover:text-gold-400 rounded-none transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => scrollToSection("#about")}
          className="flex flex-col items-center text-xs tracking-widest text-gold-300/80 font-light hover:text-gold-300"
        >
          <span className="mb-2 uppercase">Discover More</span>
          <div className="w-6 h-10 border border-gold-500/40 rounded-full flex justify-center p-1.5 animate-bounce">
            <ArrowDown className="w-3.5 h-3.5 text-gold-500" />
          </div>
        </button>
      </div>
    </section>
  );
}
