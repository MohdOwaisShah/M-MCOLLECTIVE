"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

import servicesData from "@/data/services.json";
import { ServiceMenuContent, ServiceCategory, Service } from "@/types/content";

const data = servicesData as ServiceMenuContent;
const serviceData = data.categories;

export function ServiceMenu() {
  const ServiceItem = ({ service }: { service: Service }) => (
    <div className="flex flex-col py-6 border-b border-border/10 group">
      <div className="flex justify-between items-baseline mb-2">
        <div className="flex items-center gap-3">
          <h4 className="text-xl font-serif font-semibold text-primary group-hover:text-secondary transition-colors">
            {service.name}
          </h4>
          {service.isPopular && (
            <span className="bg-secondary/10 text-secondary text-[10px] uppercase tracking-widest px-2 py-0.5 font-bold border border-secondary/20">
              Most Popular
            </span>
          )}
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span className="text-xs uppercase tracking-tighter">{service.duration}</span>
          </div>
          <span className="text-xl font-serif font-bold text-primary">{service.price}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl italic">
        {service.description}
      </p>
    </div>
  );

  return (
    <section id="services" className="py-24 bg-[#FCFAF8]">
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
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {data.description}
          </p>
        </motion.div>

        {/* Desktop View: Tabs */}
        <div className="hidden md:block">
          <Tabs defaultValue={serviceData[0].id} className="w-full">
            <TabsList className="flex justify-center bg-transparent border-b border-border mb-12 h-auto p-0 gap-8">
              {serviceData.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="bg-transparent text-lg font-serif px-0 py-4 data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none transition-all uppercase tracking-widest text-muted-foreground"
                >
                  {cat.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {serviceData.map((cat) => (
              <TabsContent key={cat.id} value={cat.id} className="focus-visible:outline-none">
                <div className="grid grid-cols-1 divide-y divide-border/20">
                  {cat.services.map((service, i) => (
                    <motion.div
                      key={service.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <ServiceItem service={service} />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Mobile View: Accordion */}
        <div className="md:hidden">
          <Accordion className="w-full border-t border-border/20">
            {serviceData.map((cat) => (
              <AccordionItem key={cat.id} value={cat.id} className="border-b border-border/20">
                <AccordionTrigger className="text-xl font-serif py-6 hover:no-underline hover:text-primary uppercase tracking-widest">
                  {cat.name}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="divide-y divide-border/10">
                    {cat.services.map((service) => (
                      <ServiceItem key={service.name} service={service} />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        
        <div className="mt-16 text-center">
          <Button size="lg" className="rounded-none px-12 h-14 text-sm font-semibold tracking-widest uppercase bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all">
            {data.pdfButtonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
