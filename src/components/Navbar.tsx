"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, PhoneCall } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Properties", href: "#properties" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of the navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-charcoal-900/90 backdrop-blur-md py-4 border-b border-charcoal-700/40 shadow-gold-glow"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex justify-between items-center">
          {/* Logo Section */}
          <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="flex flex-col group">
            <span className="font-serif text-lg sm:text-xl md:text-2xl font-semibold tracking-[0.2em] text-gold-200 group-hover:text-gold-accent transition-colors duration-300">
              MAYOOKHA
            </span>
            <span className="text-[8px] sm:text-[9px] font-sans tracking-[0.45em] text-gold-500 font-medium uppercase -mt-0.5 group-hover:text-gold-200 transition-colors duration-300">
              Luxury Estates
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs tracking-widest uppercase font-medium text-foreground/80 hover:text-gold-300 transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-gold-500/40 bg-gold-500/5 hover:bg-gold-500 hover:text-charcoal-900 font-sans text-xs tracking-widest uppercase font-semibold text-gold-300 transition-all duration-300 shadow-gold-glow-hover hover:border-gold-500"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Inquire Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-foreground/80 hover:text-gold-300 transition-colors duration-300 p-1"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-charcoal-900/98 backdrop-blur-lg md:hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col justify-center items-center h-full space-y-8 px-6">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              style={{ transitionDelay: `${idx * 75}ms` }}
              className={`font-serif text-2xl tracking-widest text-gold-100 hover:text-gold-accent transition-all duration-300 transform ${
                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className={`inline-flex items-center space-x-2 px-8 py-3.5 rounded-full border border-gold-500 bg-transparent text-gold-300 font-sans text-xs tracking-widest uppercase font-bold hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-500 shadow-gold-glow transform ${
              isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: `${navLinks.length * 75}ms` }}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Schedule Consult</span>
          </a>
        </div>
      </div>
    </>
  );
}
