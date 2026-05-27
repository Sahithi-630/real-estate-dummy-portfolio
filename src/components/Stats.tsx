"use client";

import React from "react";
import { Award, ShieldCheck, Users, TrendingUp } from "lucide-react";

const STATS = [
  {
    icon: TrendingUp,
    value: "₹500+ Cr",
    label: "Sales Managed",
    detail: "Curating elite deals across major high-end locales.",
  },
  {
    icon: Award,
    value: "12+ Years",
    label: "Industry Authority",
    detail: "Extensive background in high-yield land & luxury high-rises.",
  },
  {
    icon: Users,
    value: "250+",
    label: "Happy Families",
    detail: "Successfully matching families with their perfect sanctuaries.",
  },
  {
    icon: ShieldCheck,
    value: "98%",
    label: "Retention & Referrals",
    detail: "Built on absolute transparency, privacy, and flawless execution.",
  },
];

export default function Stats() {
  return (
    <section className="relative z-20 py-20 bg-charcoal-900 border-b border-charcoal-700/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 bg-charcoal-800/40 border border-charcoal-700/30 hover:border-gold-500/30 transition-all duration-500 shadow-gold-glow flex flex-col justify-between"
              >
                {/* Accent top-border animation */}
                <div className="absolute top-0 left-0 w-0 h-[1.5px] bg-gold-500 group-hover:w-full transition-all duration-700" />
                
                <div className="mb-6">
                  <div className="inline-flex p-3 bg-gold-500/5 border border-gold-500/10 rounded-none text-gold-500 group-hover:text-gold-accent group-hover:bg-gold-500/10 transition-all duration-500 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white group-hover:text-gold-200 transition-colors duration-300 tracking-wide mb-2">
                    {stat.value}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm tracking-widest uppercase font-semibold text-gold-500/90 mb-3">
                    {stat.label}
                  </p>
                </div>
                
                <p className="font-sans text-xs text-foreground/60 leading-relaxed font-light">
                  {stat.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
