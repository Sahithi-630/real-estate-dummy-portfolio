"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, MapPin, Award } from "lucide-react";

export default function About() {
  const credentials = [
    "Closed transactional volume exceeding ₹500 Cr across elite enclaves.",
    "Certified Portfolio Advisor specializing in high-yielding commercial & villa properties.",
    "12+ years of unparalleled local authority and developer partnerships.",
    "Bespoke, private client concierge service built on confidentiality.",
  ];

  const regions = [
    "Jubilee Hills",
    "Banjara Hills",
    "Kokapet",
    "Financial District",
    "Gachibowli",
    "Tellapur",
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-charcoal-900 overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-500/5 blur-[120px] rounded-full pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Premium Framed Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[400px] aspect-square">
              
              {/* Outer floating golden frame offset */}
              <div className="absolute -inset-3 border border-gold-500/20 translate-x-3 translate-y-3 pointer-events-none transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
              
              {/* Card Container */}
              <div className="relative w-full h-full bg-charcoal-800 border border-charcoal-700/80 overflow-hidden shadow-gold-glow flex items-center justify-center p-3">
                <div className="relative w-full h-full overflow-hidden border border-gold-500/20 rounded-none bg-charcoal-900">
                  <Image
                    src="/assets/gowtami-profile.png"
                    alt="Gowtami Devarenti"
                    fill
                    sizes="(max-w-700px) 100vw, 400px"
                    priority
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Little Floating Floating Tag */}
              <div className="absolute -bottom-6 -right-6 bg-charcoal-800 border border-gold-500/30 p-4 shadow-lg hidden sm:block">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gold-500/10 text-gold-500 rounded-none">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white tracking-wider">Gowtami Devarenti</h4>
                    <p className="font-sans text-[10px] text-gold-500 tracking-widest uppercase font-medium">Principal Property Advisor</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-7">
            <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold text-gold-500 mb-3 inline-block">
              ABOUT THE CONSULTANT
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">
              A Legacy of Trust & <br />
              <span className="text-gold-gradient italic font-light">Exquisite Real Estate.</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-foreground/80 leading-relaxed font-light mb-8">
              At **Mayookha Luxury Estates**, our core philosophy revolves around securing spaces that reflect your distinction. Led by principal consultant **Gowtami Devarenti**, we combine strict market intelligence, bespoke customer advisory, and developer syndicates to bring you unmatched high-end real estate portfolios in the most sought-after enclaves.
            </p>

            {/* Core credentials */}
            <div className="space-y-4 mb-8">
              {credentials.map((cred, index) => (
                <div key={index} className="flex items-start space-x-3.5">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <p className="font-sans text-sm text-foreground/75 leading-normal font-light">
                    {cred}
                  </p>
                </div>
              ))}
            </div>

            {/* Areas Served */}
            <div className="border-t border-charcoal-700/50 pt-8">
              <h4 className="font-sans text-xs tracking-widest uppercase font-bold text-gold-200 mb-4 flex items-center">
                <MapPin className="w-4 h-4 text-gold-500 mr-2" />
                Premium Enclaves Served
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {regions.map((region) => (
                  <span
                    key={region}
                    className="px-3.5 py-1.5 bg-charcoal-800 border border-charcoal-700/50 text-xs tracking-wider text-foreground/80 hover:text-gold-300 hover:border-gold-500/30 transition-all duration-300 rounded-none font-medium"
                  >
                    {region}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
