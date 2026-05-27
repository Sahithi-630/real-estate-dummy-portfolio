"use client";

import React from "react";
import { Mail } from "lucide-react";

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="relative bg-charcoal-900 border-t border-charcoal-700/40 py-16 sm:py-20 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="flex flex-col group mb-6">
              <span className="font-serif text-2xl font-semibold tracking-[0.2em] text-gold-200 group-hover:text-gold-accent transition-colors duration-300">
                MAYOOKHA
              </span>
              <span className="text-[9px] font-sans tracking-[0.45em] text-gold-500 font-medium uppercase -mt-0.5 group-hover:text-gold-200 transition-colors duration-300">
                Luxury Estates
              </span>
            </a>
            
            <p className="font-sans text-xs sm:text-sm text-foreground/50 leading-relaxed font-light max-w-sm">
              Securing spaces of high distinction and unmatched luxury for the discerning few. Led by Principal Consultant Gowtami Devarenti.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-sans text-xs tracking-widest uppercase font-bold text-gold-200 mb-6">
              Quick Navigations
            </h4>
            <ul className="space-y-3.5">
              {[
                { name: "Home", href: "#home" },
                { name: "About Consultant", href: "#about" },
                { name: "Featured Portfolio", href: "#properties" },
                { name: "Advisory Services", href: "#services" },
                { name: "Contact & WhatsApp", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-sans text-xs tracking-wider text-foreground/60 hover:text-gold-300 transition-colors duration-300 font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Connect Column */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-sans text-xs tracking-widest uppercase font-bold text-gold-200 mb-6">
              Establish Connections
            </h4>
            <div className="flex space-x-4 mb-6">
              {[
                { icon: LinkedinIcon, href: "#" },
                { icon: InstagramIcon, href: "#" },
                { icon: FacebookIcon, href: "#" },
                { icon: Mail, href: "mailto:info@mayookhaluxury.com" },
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="p-3 bg-charcoal-800 border border-charcoal-700/50 hover:border-gold-500/40 text-foreground/60 hover:text-gold-300 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
            <p className="font-sans text-[10px] text-foreground/40 font-light tracking-wide">
              Office: Jubilee Hills Rd. 36, Hyderabad, India.
            </p>
          </div>

        </div>

        {/* Disclaimer & Copyright Block */}
        <div className="border-t border-charcoal-700/40 pt-10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6">
          <div className="max-w-2xl">
            <p className="font-sans text-[9px] text-foreground/35 leading-relaxed font-light">
              Disclaimer: All descriptions, sizes, floorplans, pricing, and visual representations are conceptual mockups for private syndication and advisory services only. Real estate transactions are subject to legal contracts and regulatory checks.
            </p>
          </div>
          <div className="shrink-0">
            <p className="font-sans text-[10px] text-foreground/40 font-light tracking-wide">
              &copy; {new Date().getFullYear()} Mayookha Luxury Estates. All Rights Reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
