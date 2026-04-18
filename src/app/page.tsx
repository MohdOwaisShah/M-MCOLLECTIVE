"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ServiceMenu } from "@/components/home/ServiceMenu";
import { GalleryMasonry } from "@/components/home/GalleryMasonry";
import { TeamSection } from "@/components/home/TeamSection";
import { Reviews } from "@/components/home/Reviews";
import { ContactSection } from "@/components/home/ContactSection";
import { BookingModal } from "@/components/home/BookingModal";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-secondary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Header />
      
      {/* Hero with manual Booking Trigger */}
      <div onClick={() => setBookingOpen(true)}>
        <Hero />
      </div>

      <CategoryGrid />
      
      <ServiceMenu />
      
      <GalleryMasonry />
      
      <TeamSection />
      
      <Reviews />
      
      <ContactSection />
      
      <Footer />

      {/* Global Booking Modal */}
      <BookingModal open={bookingOpen} onOpenChange={setBookingOpen} />
      
      {/* "Floating" CTA for mobile */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="fixed bottom-6 right-6 z-40 md:hidden"
      >
        <button 
          onClick={() => setBookingOpen(true)}
          className="bg-primary text-white p-4 shadow-2xl border border-secondary/20 font-bold uppercase tracking-widest text-[10px]"
        >
          Book Now
        </button>
      </motion.div>
    </main>
  );
}
