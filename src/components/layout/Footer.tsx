"use client";

import Link from "next/link";
import { Scissors } from "lucide-react";

import layoutData from "@/data/layout.json";
import { SiteLayout } from "@/types/content";

const { logo, footer, navLinks } = layoutData as SiteLayout;

export function Footer() {
  return (
    <footer className="bg-primary text-white py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-serif text-3xl font-bold tracking-tighter">
              {logo.text}<span className="text-secondary tracking-normal font-light">{logo.span}</span>
            </span>
          </Link>
          
          <nav className="flex gap-8 text-sm uppercase tracking-widest font-bold">
            {navLinks.filter(n => n.name !== "Home").map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-secondary transition-colors">
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="text-center md:text-right">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-2 font-bold leading-relaxed whitespace-pre-line">
              {footer.tagline}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">
          <p>{footer.copyright}</p>
          <div className="flex gap-6">
            {footer.links.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          <p>Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
}
