"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

import layoutData from "@/data/layout.json";
import { SiteLayout } from "@/types/content";

const { logo, navLinks } = layoutData as SiteLayout;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled 
          ? "h-16 bg-background/80 backdrop-blur-md border-b border-border shadow-sm" 
          : "h-20 bg-transparent"
      )}
    >
      <div className="container mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-serif text-2xl md:text-3xl font-bold tracking-tighter text-primary">
            {logo.text}<span className="text-secondary tracking-normal font-light">{logo.span}</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors uppercase tracking-widest"
            >
              {link.name}
            </Link>
          ))}
          <Button variant="default" size="lg" className="rounded-none px-8 font-semibold tracking-wider uppercase text-xs">
            Book Now
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center space-x-4">
          <Button variant="default" size="sm" className="rounded-none font-semibold uppercase text-[10px] tracking-wider px-4">
            Book
          </Button>
          <Sheet>
            <SheetTrigger className="p-2 text-foreground" aria-label="Open Menu">
              <Menu className="w-6 h-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[350px] p-0 bg-background border-l-0">
              <div className="flex flex-col h-full pt-20 pb-10 px-6">
                <div className="flex flex-col space-y-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="text-3xl font-serif text-primary hover:text-secondary transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto">
                  <Button variant="default" className="w-full py-8 text-xl font-serif rounded-none uppercase tracking-widest">
                    Book Appointment
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
