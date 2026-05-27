"use client";

import React, { useState } from "react";
import { BedDouble, Maximize, MapPin, ExternalLink } from "lucide-react";

interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  bhk: string;
  size: string;
  image: string;
  badge: string;
  whatsappMessage: string;
}

const PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "The Aurelia Pavilion",
    location: "Kokapet, Hyderabad",
    price: "₹12.50 Cr",
    bhk: "5 BHK",
    size: "7,200 Sq.Ft.",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
    badge: "Exclusive Syndicate",
    whatsappMessage: "Hi Gowtami, I would like to inquire about the Aurelia Pavilion in Kokapet. Please share the brochure and arrange a private tour.",
  },
  {
    id: "prop-2",
    title: "Jubilee Manor",
    location: "Jubilee Hills, Hyderabad",
    price: "₹24.00 Cr",
    bhk: "6 BHK",
    size: "10,500 Sq.Ft.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    badge: "Limited Signature",
    whatsappMessage: "Hi Gowtami, I am interested in Jubilee Manor in Jubilee Hills. Please connect with me for a private discussion.",
  },
  {
    id: "prop-3",
    title: "Luminary Sky Mansions",
    location: "Financial District, Hyderabad",
    price: "₹7.80 Cr",
    bhk: "4 BHK",
    size: "4,800 Sq.Ft.",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    badge: "Ultra Luxury High-Rise",
    whatsappMessage: "Hi Gowtami, I am interested in the Luminary Sky Mansions in Financial District. Let me know the availability and layout plan.",
  },
];

export default function Properties() {
  const [activeProperty, setActiveProperty] = useState<string | null>(null);

  const handleWhatsAppRedirect = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "919000000000"; // Replace with agent's actual WhatsApp phone number if provided, standard placeholder
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <section id="properties" className="relative py-24 sm:py-32 bg-charcoal-800/20 border-b border-charcoal-700/30">
      <div className="absolute inset-0 bg-radial-gradient from-charcoal-800/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold text-gold-500 mb-3 inline-block">
            SIGNATURE LISTINGS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
            Curated Elite <span className="text-gold-gradient italic font-light">Portfolios.</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-gold-500/50 mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-foreground/60 leading-relaxed font-light">
            A handpicked selection of premium residences, sprawling private villas, and high-yield properties designed for the discerning elite.
          </p>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.map((property) => (
            <div
              key={property.id}
              className="group bg-charcoal-900 border border-charcoal-700/30 hover:border-gold-500/20 transition-all duration-500 shadow-gold-glow flex flex-col h-full"
              onMouseEnter={() => setActiveProperty(property.id)}
              onMouseLeave={() => setActiveProperty(null)}
            >
              
              {/* Image Container with Ken Burns Hover */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal-800">
                
                {/* Ribbon Tag */}
                <div className="absolute top-4 left-4 z-20 bg-charcoal-900/90 border border-gold-500/30 backdrop-blur-md px-3 py-1 font-sans text-[9px] tracking-widest uppercase font-semibold text-gold-300">
                  {property.badge}
                </div>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Shadow overlay overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent opacity-80" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                
                {/* Location & Title */}
                <div>
                  <div className="flex items-center space-x-1.5 text-gold-500/90 font-sans text-xs tracking-wider mb-2 font-medium">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{property.location}</span>
                  </div>
                  
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white tracking-wide mb-3 group-hover:text-gold-200 transition-colors duration-300">
                    {property.title}
                  </h3>

                  {/* Pricing and Details Grid */}
                  <div className="flex items-baseline space-x-1.5 mb-6">
                    <span className="font-serif text-2xl font-bold text-gold-300">{property.price}</span>
                    <span className="font-sans text-[10px] text-foreground/50 tracking-wider uppercase">Guide Price</span>
                  </div>

                  {/* BHK & Sizing */}
                  <div className="grid grid-cols-2 gap-4 border-y border-charcoal-700/40 py-4 mb-6">
                    <div className="flex items-center space-x-2 text-foreground/80">
                      <BedDouble className="w-4 h-4 text-gold-500" />
                      <span className="font-sans text-xs sm:text-sm font-light tracking-wide">{property.bhk}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-foreground/80">
                      <Maximize className="w-4 h-4 text-gold-500" />
                      <span className="font-sans text-xs sm:text-sm font-light tracking-wide">{property.size}</span>
                    </div>
                  </div>
                </div>

                {/* Action CTA Button */}
                <button
                  onClick={() => handleWhatsAppRedirect(property.whatsappMessage)}
                  className="w-full py-3.5 rounded-none border border-gold-500/20 bg-charcoal-800 text-gold-300 font-sans text-[10px] tracking-widest uppercase font-bold hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
                >
                  <span>Request Private Viewing</span>
                  <ExternalLink className="w-3 h-3" />
                </button>

              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
