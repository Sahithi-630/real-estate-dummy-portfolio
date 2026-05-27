"use client";

import React, { useState } from "react";
import { Send, Phone, MessageSquare, MapPin, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Aurelia Pavilion",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        interest: "Aurelia Pavilion",
        message: "",
      });
    }, 1500);
  };

  const handleWhatsAppChat = () => {
    const encodedMsg = encodeURIComponent("Hi Gowtami, I would like to schedule a luxury real estate portfolio consultation.");
    window.open(`https://wa.me/919000000000?text=${encodedMsg}`, "_blank");
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-charcoal-800/20 border-b border-charcoal-700/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold text-gold-500 mb-3 inline-block">
            INQUIRE NOW
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
            Begin Your <span className="text-gold-gradient italic font-light">Journey.</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-500/50 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Lead Form */}
          <div className="lg:col-span-6 bg-charcoal-900 border border-charcoal-700/40 p-8 sm:p-10 shadow-gold-glow relative">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gold-500/50" />
            
            <h3 className="font-serif text-2xl font-semibold text-white mb-8 tracking-wide">
              Private Consulting Inquiry
            </h3>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="p-4 bg-gold-500/10 text-gold-500 rounded-none mb-6">
                  <CheckCircle className="w-12 h-12" />
                </div>
                <h4 className="font-serif text-xl font-bold text-white tracking-wider mb-3">Inquiry Received</h4>
                <p className="font-sans text-sm text-foreground/60 leading-relaxed font-light max-w-sm">
                  Thank you for your inquiry. Gowtami Devarenti&apos;s private office will connect with you via email or phone within 24 business hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 px-6 py-2.5 bg-gold-500 text-charcoal-900 font-sans text-[10px] tracking-widest uppercase font-bold hover:bg-gold-accent transition-all duration-300"
                >
                  New Submission
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder=" "
                    className="peer w-full bg-charcoal-800 border border-charcoal-700/50 px-4 py-3.5 text-sm text-white placeholder-transparent focus:border-gold-500 focus:outline-none transition-colors duration-300"
                  />
                  <label className="absolute left-4 top-3.5 text-xs text-foreground/40 font-light tracking-wide uppercase transition-all duration-300 pointer-events-none
                    peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-foreground/40
                    peer-focus:top-1 peer-focus:text-[9px] peer-focus:text-gold-500
                    not-placeholder-shown:top-1 not-placeholder-shown:text-[9px] not-placeholder-shown:text-gold-500"
                  >
                    Full Name
                  </label>
                </div>

                {/* Grid Phone + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder=" "
                      className="peer w-full bg-charcoal-800 border border-charcoal-700/50 px-4 py-3.5 text-sm text-white placeholder-transparent focus:border-gold-500 focus:outline-none transition-colors duration-300"
                    />
                    <label className="absolute left-4 top-3.5 text-xs text-foreground/40 font-light tracking-wide uppercase transition-all duration-300 pointer-events-none
                      peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-foreground/40
                      peer-focus:top-1 peer-focus:text-[9px] peer-focus:text-gold-500
                      not-placeholder-shown:top-1 not-placeholder-shown:text-[9px] not-placeholder-shown:text-gold-500"
                    >
                      Phone Number
                    </label>
                  </div>
                  
                  {/* Email */}
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=" "
                      className="peer w-full bg-charcoal-800 border border-charcoal-700/50 px-4 py-3.5 text-sm text-white placeholder-transparent focus:border-gold-500 focus:outline-none transition-colors duration-300"
                    />
                    <label className="absolute left-4 top-3.5 text-xs text-foreground/40 font-light tracking-wide uppercase transition-all duration-300 pointer-events-none
                      peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-foreground/40
                      peer-focus:top-1 peer-focus:text-[9px] peer-focus:text-gold-500
                      not-placeholder-shown:top-1 not-placeholder-shown:text-[9px] not-placeholder-shown:text-gold-500"
                    >
                      Email Address
                    </label>
                  </div>
                </div>

                {/* Interest Select */}
                <div className="relative">
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full bg-charcoal-800 border border-charcoal-700/50 px-4 py-3.5 text-sm text-white focus:border-gold-500 focus:outline-none transition-colors duration-300 appearance-none font-light tracking-wide"
                  >
                    <option value="Aurelia Pavilion">The Aurelia Pavilion (Kokapet)</option>
                    <option value="Jubilee Manor">Jubilee Manor (Jubilee Hills)</option>
                    <option value="Luminary Sky Mansions">Luminary Sky Mansions (Financial Dist)</option>
                    <option value="Commercial Land Portfolio">Commercial Land & High-Yield Plots</option>
                    <option value="General Consultation">General Advisory / Consultation</option>
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gold-500 w-0 h-0" />
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=" "
                    className="peer w-full bg-charcoal-800 border border-charcoal-700/50 px-4 py-3.5 text-sm text-white placeholder-transparent focus:border-gold-500 focus:outline-none transition-colors duration-300 resize-none"
                  />
                  <label className="absolute left-4 top-3.5 text-xs text-foreground/40 font-light tracking-wide uppercase transition-all duration-300 pointer-events-none
                    peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-foreground/40
                    peer-focus:top-1 peer-focus:text-[9px] peer-focus:text-gold-500
                    not-placeholder-shown:top-1 not-placeholder-shown:text-[9px] not-placeholder-shown:text-gold-500"
                  >
                    Message / Special Requests
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gold-500 text-charcoal-900 font-sans text-xs tracking-widest uppercase font-bold hover:bg-gold-accent disabled:bg-gold-500/50 transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer shadow-gold-glow"
                >
                  {isSubmitting ? (
                    <span>Processing Secure Connection...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Confidential Request</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

          {/* Right Column: Direct Connections & Mock Map */}
          <div className="lg:col-span-6 space-y-10">
            
            {/* Quick Actions Container */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* WhatsApp Callout */}
              <button
                onClick={handleWhatsAppChat}
                className="group relative p-6 bg-charcoal-900 border border-charcoal-700/35 hover:border-gold-500/20 transition-all duration-500 text-left flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="inline-flex p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-none text-emerald-400 mb-4 group-hover:bg-emerald-500/10 transition-colors duration-300">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-white tracking-wide mb-1">WhatsApp Chat</h4>
                  <p className="font-sans text-xs text-foreground/50 leading-relaxed font-light mb-4">Chat directly with Gowtami Devarenti for immediate queries.</p>
                </div>
                <span className="font-sans text-[10px] tracking-widest uppercase font-bold text-gold-500 group-hover:text-gold-accent transition-colors duration-300">Chat Now &rarr;</span>
              </button>

              {/* Call Now Callout */}
              <a
                href="tel:+919000000000"
                className="group relative p-6 bg-charcoal-900 border border-charcoal-700/35 hover:border-gold-500/20 transition-all duration-500 text-left flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="inline-flex p-3 bg-gold-500/5 border border-gold-500/10 rounded-none text-gold-500 mb-4 group-hover:bg-gold-500/10 transition-colors duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-white tracking-wide mb-1">Direct Call</h4>
                  <p className="font-sans text-xs text-foreground/50 leading-relaxed font-light mb-4">Connect over a private telephone discussion.</p>
                </div>
                <span className="font-sans text-[10px] tracking-widest uppercase font-bold text-gold-500 group-hover:text-gold-accent transition-colors duration-300">Call Now &rarr;</span>
              </a>

            </div>

            {/* Google Maps: Customized Dark Vector Map Simulation */}
            <div className="relative border border-charcoal-700/40 bg-charcoal-900 p-4 shadow-gold-glow overflow-hidden select-none">
              
              <div className="relative w-full h-[250px] bg-charcoal-950/70 border border-charcoal-800 flex items-center justify-center overflow-hidden">
                
                {/* Custom dark roadmap design via SVG background */}
                <div className="absolute inset-0 opacity-15 pointer-events-none scale-110">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D4AF37" strokeWidth="0.8"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    {/* Simulated diagonal streets */}
                    <line x1="0" y1="0" x2="600" y2="400" stroke="#fff" strokeWidth="1.5" />
                    <line x1="100" y1="300" x2="500" y2="0" stroke="#fff" strokeWidth="1" />
                    <line x1="0" y1="180" x2="600" y2="180" stroke="#fff" strokeWidth="2" />
                    <line x1="300" y1="0" x2="300" y2="400" stroke="#fff" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* Glowing Location Pins */}
                {/* Pin 1: Jubilee Hills */}
                <div className="absolute top-1/4 left-1/3 flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-gold-500 rounded-full border-2 border-charcoal-900 shadow-lg relative flex items-center justify-center">
                    <span className="absolute inset-0 bg-gold-500 rounded-full animate-ping opacity-60" />
                  </div>
                  <span className="mt-1.5 font-sans text-[8px] tracking-widest uppercase font-bold text-gold-500 bg-charcoal-900/90 px-1.5 py-0.5 border border-charcoal-800">Jubilee Hills</span>
                </div>

                {/* Pin 2: Kokapet */}
                <div className="absolute bottom-1/3 left-1/4 flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-gold-500 rounded-full border-2 border-charcoal-900 shadow-lg relative flex items-center justify-center">
                    <span className="absolute inset-0 bg-gold-500 rounded-full animate-ping opacity-60" />
                  </div>
                  <span className="mt-1.5 font-sans text-[8px] tracking-widest uppercase font-bold text-gold-500 bg-charcoal-900/90 px-1.5 py-0.5 border border-charcoal-800">Kokapet</span>
                </div>

                {/* Pin 3: Financial District */}
                <div className="absolute top-1/3 right-1/4 flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-gold-500 rounded-full border-2 border-charcoal-900 shadow-lg relative flex items-center justify-center">
                    <span className="absolute inset-0 bg-gold-500 rounded-full animate-ping opacity-60" />
                  </div>
                  <span className="mt-1.5 font-sans text-[8px] tracking-widest uppercase font-bold text-gold-500 bg-charcoal-900/90 px-1.5 py-0.5 border border-charcoal-800">Financial District</span>
                </div>

                {/* Center overlay label */}
                <div className="absolute top-4 left-4 bg-charcoal-900/95 border border-gold-500/20 px-3.5 py-2 flex items-center space-x-2.5 backdrop-blur-md">
                  <MapPin className="w-4 h-4 text-gold-500 shrink-0" />
                  <div>
                    <h5 className="font-serif text-[10px] font-bold text-white tracking-wider">MAYOOKHA LUXURY REGION</h5>
                    <p className="font-sans text-[8px] text-foreground/50 tracking-widest uppercase">Hyderabad Enclaves Served</p>
                  </div>
                </div>

                {/* Open in Google Maps utility callout */}
                <a
                  href="https://maps.google.com/?q=Jubilee+Hills,+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 bg-charcoal-900/95 border border-charcoal-700 px-3 py-1.5 font-sans text-[8px] tracking-widest uppercase font-bold text-gold-300 hover:text-gold-accent hover:border-gold-500/30 transition-all duration-300"
                >
                  View Utility Map
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
