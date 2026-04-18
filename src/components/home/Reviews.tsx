"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

import reviewsData from "@/data/reviews.json";
import { ReviewsContent } from "@/types/content";

const data = reviewsData as ReviewsContent;
const reviews = data.items;

export function Reviews() {
  return (
    <section className="py-24 bg-white">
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
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
            </div>
            <span className="text-sm font-bold text-primary">{data.averageRating}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#FCFAF8] p-8 border border-border/10 relative group hover:shadow-xl transition-all duration-500"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-primary/5 group-hover:text-secondary/10 transition-colors" />
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={cn("w-3 h-3 fill-secondary text-secondary")} />
                ))}
              </div>
              <p className="text-muted-foreground italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div>
                <h4 className="font-serif font-bold text-primary">{review.name}</h4>
                <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">{review.service}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
