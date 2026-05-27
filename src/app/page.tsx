"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Properties from "@/components/Properties";
import StagingSlider from "@/components/StagingSlider";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col">
      {/* Sleek luxury header navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Cinematic slide visual header */}
        <Hero />
        
        {/* Animated statistics counters */}
        <Stats />
        
        {/* Deep narrative and credential bio of the Agent */}
        <About />
        
        {/* Premium curated active real estate cards */}
        <Properties />
        
        {/* Before/After staging Horizontal slide comparison */}
        <StagingSlider />
        
        {/* Luxury advisory specialties */}
        <Services />
        
        {/* High-profile client review animations */}
        <Testimonials />
        
        {/* Inquiry lead forms, callouts, and dark roadmaps */}
        <Contact />
      </main>

      {/* Styled disclaimers and copyrights */}
      <Footer />
    </div>
  );
}
