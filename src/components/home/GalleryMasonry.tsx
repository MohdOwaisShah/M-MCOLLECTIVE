"use client";

import React from "react";
import Image from "next/image";
import { BeforeAfter } from "./BeforeAfter";
import { motion } from "framer-motion";

import galleryData from "@/data/gallery.json";
import { GalleryContent } from "@/types/content";

const data = galleryData as GalleryContent;
const galleryImages = data.images;

export function GalleryMasonry() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary tracking-[0.3em] font-semibold text-xs uppercase mb-4 block">
            {data.tagline}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
            {data.title}
          </h2>
        </motion.div>

        {/* Before/After Section */}
        <div className="mb-16 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-primary">{data.beforeAfter.title}</h3>
              <p className="text-muted-foreground leading-relaxed italic">
                {data.beforeAfter.description}
              </p>
              <div className="pt-4 flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-secondary">
                <span>Before</span>
                <div className="h-px flex-1 bg-secondary/20" />
                <span>After</span>
              </div>
            </div>
            <div className="shadow-2xl">
              <BeforeAfter 
                before={data.beforeAfter.beforeImage} 
                after={data.beforeAfter.afterImage} 
              />
            </div>
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden break-inside-avoid"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={800}
                className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white font-serif text-xl block mb-1">{img.alt}</span>
                  <span className="text-white/70 text-[10px] uppercase tracking-[0.2em]">{img.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
