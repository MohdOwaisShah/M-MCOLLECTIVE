"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Clock, ChevronRight, CheckCircle2, User, Phone, Mail, Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import servicesData from "@/data/services.json";
import { ServiceMenuContent, Service } from "@/types/content";

const data = servicesData as ServiceMenuContent;
const servicesList = data.categories.flatMap(cat => cat.services);
const timesList = ["09:00 AM", "10:30 AM", "11:00 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

type Step = "service" | "datetime" | "contact" | "success";

export function BookingModal({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [step, setStep] = useState<Step>("service");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = servicesList;
  const times = timesList;

  const handleServiceSelect = (id: string) => {
    setSelectedService(id);
    setStep("datetime");
  };

  const handleConfirmBooking = () => {
    setStep("success");
  };

  const currentServiceName = services.find(s => s.id === selectedService)?.name;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden bg-background border-primary/20">
        <div className="flex flex-col h-[600px]">
          {/* Header Progress */}
          <div className="bg-primary p-6 text-white shrink-0">
            <h2 className="text-2xl font-serif font-bold mb-1">Book Your Seat</h2>
            <div className="flex items-center gap-2 text-white/60 text-[10px] uppercase tracking-widest font-bold">
              <span className={cn(step === "service" ? "text-white" : "text-white/40")}>Service</span>
              <ChevronRight className="w-3 h-3" />
              <span className={cn(step === "datetime" ? "text-white" : "text-white/40")}>Time</span>
              <ChevronRight className="w-3 h-3" />
              <span className={cn(step === "contact" ? "text-white" : "text-white/40")}>Details</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {step === "service" && (
              <div className="space-y-4">
                <h3 className="text-lg font-serif font-semibold mb-4">Select a Service</h3>
                <div className="grid grid-cols-1 gap-3">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => handleServiceSelect(service.id)}
                      className="flex items-center justify-between p-4 border border-border/10 hover:border-secondary/50 hover:bg-secondary/5 transition-all text-left"
                    >
                      <div>
                        <div className="font-medium text-primary">{service.name}</div>
                        <div className="text-xs text-muted-foreground">{service.duration}</div>
                      </div>
                      <div className="font-serif font-bold text-primary">{service.price}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === "datetime" && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4" /> Pick a Date
                    </h3>
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-none border-0"
                    />
                  </div>
                  <div className="w-full md:w-32">
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Time
                    </h3>
                    <div className="grid grid-cols-3 md:grid-cols-1 gap-2">
                      {times.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={cn(
                            "py-2 text-xs border transition-all",
                            selectedTime === time 
                              ? "bg-primary text-white border-primary" 
                              : "border-border/10 hover:border-secondary"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-6 border-t border-border/10">
                  <Button variant="ghost" onClick={() => setStep("service")}>Back</Button>
                  <Button 
                    disabled={!selectedTime}
                    onClick={() => setStep("contact")}
                    className="rounded-none px-8"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}

            {step === "contact" && (
              <div className="space-y-6">
                <div className="bg-secondary/5 p-4 border-l-2 border-secondary mb-6">
                  <div className="text-xs uppercase tracking-widest font-bold text-secondary mb-1">Appointment Summary</div>
                  <div className="text-sm font-serif font-semibold text-primary">
                    {currentServiceName} • {date && format(date, "PPP")} at {selectedTime}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest font-bold">Full Name</label>
                      <input type="text" className="w-full p-3 border border-border/20 focus:outline-none focus:border-primary" placeholder="Enter your name" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest font-bold">Phone Number</label>
                      <input type="tel" className="w-full p-3 border border-border/20 focus:outline-none focus:border-primary" placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-widest font-bold">Email Address</label>
                    <input type="email" className="w-full p-3 border border-border/20 focus:outline-none focus:border-primary" placeholder="your@email.com" />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-border/10">
                  <Button variant="ghost" onClick={() => setStep("datetime")}>Back</Button>
                  <Button 
                    onClick={handleConfirmBooking}
                    className="rounded-none px-8 h-12"
                  >
                    Confirm Appointment
                  </Button>
                </div>
              </div>
            )}

            {step === "success" && (
              <div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-secondary mb-2" />
                <h3 className="text-3xl font-serif font-bold text-primary">Seat Reserved!</h3>
                <p className="text-muted-foreground max-w-xs">
                  A confirmation email and SMS have been sent to you. We can't wait to see you at the collective.
                </p>
                <div className="pt-6">
                  <Button variant="outline" className="rounded-none px-12" onClick={() => onOpenChange(false)}>
                    Close
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
