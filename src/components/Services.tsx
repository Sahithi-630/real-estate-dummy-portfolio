"use client";

import React from "react";
import { Search, Sparkles, KeyRound, Landmark } from "lucide-react";

const SERVICES = [
  {
    icon: Search,
    title: "Bespoke Acquisition",
    desc: "Direct access to off-market villas, gated communities, and penthouses. We manage complete local legal analysis, negotiations, and developer relations.",
    bullets: ["Off-Market Deal Sourcing", "Strict Diligence Framework", "Syndicated Client Terms"],
  },
  {
    icon: Sparkles,
    title: "Premium Asset Sales",
    desc: "Maximized valuation divestments using architectural staging, cinema-grade tours, and targeted marketing campaigns to High-Net-Worth Individuals.",
    bullets: ["Architectural Staging", "Exclusive HNI Networks", "Peak Market Positionings"],
  },
  {
    icon: KeyRound,
    title: "Elite Leasing Portfolios",
    desc: "End-to-end leasing management for corporate executives and elite families. Complete background vetting, premium contracting, and cash flow stability.",
    bullets: ["Corporate Tenant Vetting", "High-End Lease Structurings", "Ongoing Property Concierge"],
  },
  {
    icon: Landmark,
    title: "Investment & Land Advisory",
    desc: "Identifying high-yielding land plots, pre-launch developer opportunities, and emerging high-growth corridors around Hyderabad.",
    bullets: ["Corridor Growth Analytics", "Pre-Launch Deal Portals", "Regulatory Clearances Advice"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-charcoal-800/20 border-b border-charcoal-700/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold text-gold-500 mb-3 inline-block">
            OUR SPECIALIZATIONS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
            Bespoke Advisory <span className="text-gold-gradient italic font-light">Services.</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-500/50 mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-foreground/60 leading-relaxed font-light">
            We deliver highly specialized real estate services tailored for high-profile clients, ensuring privacy, precision, and maximized portfolio performance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 sm:p-10 bg-charcoal-900 border border-charcoal-700/35 hover:border-gold-500/30 transition-all duration-500 shadow-gold-glow flex flex-col justify-between"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-2 border-r-2 border-gold-500/0 group-hover:w-8 group-hover:h-8 group-hover:border-gold-500/40 transition-all duration-500" />
                
                <div>
                  <div className="inline-flex p-3 bg-gold-500/5 border border-gold-500/10 rounded-none text-gold-500 group-hover:bg-gold-500/10 group-hover:text-gold-200 transition-all duration-500 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className="font-serif text-2xl font-semibold text-white tracking-wide mb-4">
                    {srv.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-foreground/70 leading-relaxed font-light mb-6">
                    {srv.desc}
                  </p>
                </div>

                {/* Bullets checklist */}
                <ul className="space-y-2.5 border-t border-charcoal-700/40 pt-6">
                  {srv.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center space-x-2.5 font-sans text-xs tracking-wider text-gold-200/80 uppercase font-medium">
                      <span className="w-1.5 h-1.5 bg-gold-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
