"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80"
          alt="Ponnus Restaurant garden dining area at twilight with glowing lanterns and thatched huts, Kampala Uganda outdoor restaurant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D1B0E]/95 via-[#2D1B0E]/85 to-[#2D1B0E]/70" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            No Closing Time.
            <br />
            <span className="text-accent">No Reservations Needed.</span>
            <br />
            Just Come Hungry.
          </h2>
          <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Whether it is 2 PM or 2 AM, the garden lights are on, the kitchen is cooking,
            and your table is waiting.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 md:gap-6">
            <Button
              href="tel:+256700677777"
              size="xl"
              className="gap-3 bg-accent text-accent-foreground hover:bg-accent/90 shadow-xl shadow-accent/25 text-lg"
            >
              <Phone className="w-5 h-5" />
              Call to Order
            </Button>
            <Button
              href="#location"
              size="xl"
              variant="outline"
              className="gap-3 border-2 border-white/30 text-white hover:bg-white hover:text-foreground text-lg"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Open 24/7
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              41D Zimwe Road, Muyenga
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              +256 700 677777
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
