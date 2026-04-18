"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

import heroData from "@/data/hero.json";
import { HeroContent } from "@/types/content";

const hero = heroData as HeroContent;

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col md:flex-row overflow-hidden pt-20">
      {/* Background patterns/glows */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/3 bg-secondary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/4 h-1/4 bg-primary/5 blur-[100px] rounded-full" />

      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-24 py-12 md:py-0 z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 pr-4 mb-6 text-xs font-semibold tracking-[0.3em] uppercase text-secondary border-r border-secondary">
            {hero.tagline}
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] mb-6 text-primary">
            {hero.title.main} <br />
            <span className="italic font-light">{hero.title.italic}</span> <br />
            {hero.title.end}
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-sans">
            {hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-none h-14 px-10 text-base font-medium tracking-wide uppercase transition-all hover:scale-105">
              {hero.buttons.primary.label}
            </Button>
            <Button variant="outline" size="lg" className="rounded-none h-14 px-10 text-base font-medium tracking-wide border-primary text-primary hover:bg-primary/5 transition-all">
              {hero.buttons.secondary.label}
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Right Visuals */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-0">
        <div className="absolute inset-0 flex flex-row h-full">
          {/* Main Visual (60%) */}
          <motion.div 
            className="w-[60%] h-full relative overflow-hidden"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <Image
              src={hero.images.main.src}
              alt={hero.images.main.alt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            {/* Overlay for depth */}
            <div className="absolute inset-0 bg-primary/5" />
          </motion.div>
          
          {/* Secondary Visual (40%) */}
          <motion.div 
            className="w-[40%] h-full relative overflow-hidden border-l border-background"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <Image
              src={hero.images.secondary.src}
              alt={hero.images.secondary.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 40vw, 40vw"
            />
            {/* Overlay for depth */}
            <div className="absolute inset-0 bg-primary/10" />
            
            {/* Gold Accent Strip */}
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-secondary/30" />
          </motion.div>
        </div>
        
        {/* Floating Accent Badge */}
        <motion.div 
          className="absolute bottom-12 -left-16 hidden lg:flex bg-background p-8 border border-border/50 items-center justify-center text-center flex-col z-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <span className="text-secondary font-serif text-4xl block mb-1">{hero.rating.value}</span>
          <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-muted-foreground whitespace-nowrap">
            {hero.rating.label}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
