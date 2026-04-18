"use client";

import React from "react";
import { MapPin, Phone, Mail, Instagram, Facebook, X as TwitterIcon } from "lucide-react";
import { motion } from "framer-motion";

import contactData from "@/data/contact.json";
import { ContactContent } from "@/types/content";

const data = contactData as ContactContent;
const hours = data.hours;

const socialIconMap = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: TwitterIcon,
};

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#FCFAF8]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Side: Info */}
          <div className="flex-1 space-y-12">
            <div>
              <span className="text-secondary tracking-[0.3em] font-semibold text-xs uppercase mb-4 block">
                {data.tagline}
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 text-nowrap">
                {data.title}
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 bg-primary/5 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-primary mb-1">{data.address.label}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                      {data.address.value}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 bg-primary/5 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-primary mb-1">{data.phone.label}</h4>
                    <a href={`tel:${data.phone.value.replace(/[^0-9+]/g, '')}`} className="text-muted-foreground text-sm hover:text-secondary transition-colors">
                      {data.phone.value}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 bg-primary/5 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-primary mb-1">{data.email.label}</h4>
                    <a href={`mailto:${data.email.value}`} className="text-muted-foreground text-sm hover:text-secondary transition-colors">
                      {data.email.value}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-primary mb-6 uppercase tracking-widest text-xs">Studio Hours</h4>
              <div className="grid grid-cols-1 divide-y divide-border/10 border-t border-border/10">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between py-3 text-sm">
                    <span className={h.time === "Closed" ? "text-muted-foreground/50" : "font-medium text-primary"}>{h.day}</span>
                    <span className={h.time === "Closed" ? "text-muted-foreground/50" : "text-muted-foreground"}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              {data.socialLinks.map((link) => {
                const Icon = socialIconMap[link.platform];
                return (
                  <a key={link.platform} href={link.href} className="w-12 h-12 bg-primary text-white flex items-center justify-center transition-all hover:bg-secondary hover:scale-110">
                    {Icon ? <Icon className="w-5 h-5" /> : null}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Side: Map */}
          <div className="flex-1 w-full min-h-[400px] lg:min-h-[600px] relative">
            <div className="absolute inset-0 bg-primary/5 rounded-none overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
              <iframe
                src={data.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-70 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
