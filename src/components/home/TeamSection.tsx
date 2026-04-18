"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import teamData from "@/data/team.json";
import { TeamContent } from "@/types/content";

const data = teamData as TeamContent;
const team = data.members;

export function TeamSection() {
  return (
    <section id="team" className="py-24 bg-[#FCFAF8] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-secondary tracking-[0.3em] font-semibold text-xs uppercase mb-4 block">
              {data.tagline}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
              {data.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed italic">
              {data.description}
            </p>
          </div>
          <div className="hidden md:block">
            <div className="flex gap-2">
              <div className="w-12 h-px bg-primary self-center" />
              <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to Explore</span>
            </div>
          </div>
        </div>

        {/* Mobile: Horizontal Scroll Snap | Desktop: Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:grid md:grid-cols-4 md:gap-8 md:overflow-visible">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="min-w-[80vw] md:min-w-0 snap-center mr-6 md:mr-0 group"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary/80 to-transparent">
                   <p className="text-[10px] text-white/80 uppercase tracking-widest font-bold mb-1">Fun Fact</p>
                   <p className="text-xs text-white leading-tight italic">{member.fact}</p>
                </div>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-1">{member.name}</h3>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-secondary">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
