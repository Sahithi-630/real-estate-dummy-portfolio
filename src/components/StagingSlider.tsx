"use client";

import React, { useState, useRef, useEffect } from "react";
import { Eye, MoveHorizontal } from "lucide-react";

export default function StagingSlider() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleStart = () => {
    isDragging.current = true;
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchend", handleEnd);
    return () => {
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchend", handleEnd);
    };
  }, []);

  return (
    <section className="relative py-24 sm:py-32 bg-charcoal-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8">
            <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold text-gold-500 mb-3 inline-block">
              THE ART OF STAGING
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
              Transforming Shells Into <br />
              <span className="text-gold-gradient italic font-light">Architectural Icons.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="font-sans text-sm text-foreground/60 leading-relaxed font-light">
              We don&apos;t just sell properties; we sell dreams. Through bespoke architectural staging, we elevate premium layouts to capture their peak financial value and visual grandeur.
            </p>
          </div>
        </div>

        {/* Interactive Slider Container */}
        <div className="relative w-full max-w-5xl mx-auto border border-charcoal-700/60 shadow-2xl overflow-hidden aspect-[16/9] select-none rounded-none">
          
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={handleStart}
            onTouchStart={handleStart}
            className="relative w-full h-full cursor-ew-resize overflow-hidden"
          >
            {/* 1. BEFORE STATE: Under Construction Shell */}
            <div className="absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=1200&q=80"
                alt="Bare Shell Construction"
                className="w-full h-full object-cover"
                draggable={false}
              />
              {/* Bottom Label Left */}
              <div className="absolute bottom-6 left-6 z-20 bg-charcoal-900/80 border border-charcoal-700/60 px-4 py-2 flex items-center space-x-2 backdrop-blur-md">
                <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-foreground/75">
                  Bare Shell (Before)
                </span>
              </div>
            </div>

            {/* 2. AFTER STATE: Luxuriously Staged */}
            <div
              className="absolute inset-0 z-10 transition-all duration-75"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Staged Design"
                className="w-full h-full object-cover"
                draggable={false}
              />
              {/* Bottom Label Right */}
              <div className="absolute bottom-6 right-6 z-20 bg-gold-500/10 border border-gold-500/40 px-4 py-2 flex items-center space-x-2 backdrop-blur-md">
                <Eye className="w-3.5 h-3.5 text-gold-500" />
                <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-gold-300">
                  Fully Staged (After)
                </span>
              </div>
            </div>

            {/* Slider line separator */}
            <div
              className="absolute top-0 bottom-0 z-20 w-[1.5px] bg-gold-500/70 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Circular Gold Handle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-charcoal-900 border border-gold-500 rounded-none shadow-gold-glow flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4 text-gold-500 animate-pulse" />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
