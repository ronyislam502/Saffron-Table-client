"use client";

import { ReservationForm } from "@/components/ReservationForm";
import { Badge } from "@/components/ui/badge";
import { Utensils, MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function BookTablePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-6 transform origin-top-left -translate-y-12" />
        <div className="container relative mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="outline" className="px-6 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary text-sm font-bold uppercase tracking-widest">
                Reservation
              </Badge>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight"
            >
              Book Your <span className="text-primary italic">Table</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground font-light leading-relaxed"
            >
              Secure your spot at Savor. Whether it's a romantic dinner, a business meetup, or a family celebration, we ensure every detail is perfect.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-24 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Reservation Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="p-8 rounded-3xl bg-muted/30 border border-border/50 space-y-8 h-full">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Utensils className="h-6 w-6 text-primary" />
                Dining Info
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Our Location</h4>
                    <p className="text-sm text-muted-foreground mt-1">123 Culinary Ave, Gourmet City, GC 56789</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Opening Hours</h4>
                    <p className="text-sm text-muted-foreground mt-1">Mon - Sun: 11:00 AM - 11:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Contact Number</h4>
                    <p className="text-sm text-muted-foreground mt-1">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Support Email</h4>
                    <p className="text-sm text-muted-foreground mt-1">reservations@savor.com</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border/50">
                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  * For parties larger than 20 people, please call our events coordinator directly at +1 (555) 987-6543.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Reservation Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="p-8 md:p-12 rounded-[2.5rem] bg-card border border-border shadow-2xl shadow-primary/5">
              <div className="mb-10">
                <h2 className="text-3xl font-bold">Reservation Details</h2>
                <p className="text-muted-foreground mt-2">Fill in the information below to secure your experience.</p>
              </div>
              <ReservationForm />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
