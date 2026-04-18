"use client";

import React from "react";
import { motion } from "framer-motion";

import { Scissors, Sparkles, User, Heart, Baby, Package, LucideIcon } from "lucide-react";
import categoriesData from "@/data/categories.json";
import { CategoryItem } from "@/types/content";

const iconMap: Record<string, LucideIcon> = {
  Scissors,
  Sparkles,
  User,
  Heart,
  Baby,
  Package,
};

const categories = categoriesData as CategoryItem[];

export function CategoryGrid() {
  return (
    <section className="py-16 md:py-24 bg-background border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer p-6 bg-white border border-border/10 flex flex-col items-center justify-center text-center transition-all hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/5"
            >
              <div className="w-12 h-12 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                {(() => {
                  const Icon = iconMap[category.iconName];
                  return Icon ? <Icon className="w-8 h-8 text-primary group-hover:text-secondary transition-colors" /> : null;
                })()}
              </div>
              <h3 className="font-serif text-lg font-semibold text-primary mb-1 uppercase tracking-tighter">
                {category.name}
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-sans">
                {category.count}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
