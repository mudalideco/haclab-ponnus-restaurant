"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, ShoppingBag, ChevronDown } from "lucide-react";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80"
          alt="Ponnus Restaurant garden dining hut at night with string lights, Muyenga Kampala — warm outdoor seating area"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D1B0E]/95 via-[#2D1B0E]/80 to-[#2D1B0E]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B0E]/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-2xl">
            {/* Rating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 md:mb-8"
            >
              <StarRating rating={4.5} size="sm" count={569} />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight"
            >
              Open 24 Hours.
              <br />
              <span className="text-accent">Gigantic Stuffed Pizzas</span>
              <br />
              Since Day One.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed"
            >
              Indian &bull; Tandoori &bull; Lebanese &bull; Italian &bull; Continental
              <br />
              <span className="text-white/60">
                Garden dining with thatched huts. Kampala&apos;s most welcoming 24-hour restaurant.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button
                href="tel:+256700677777"
                size="xl"
                className="gap-3 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25"
              >
                <ShoppingBag className="w-5 h-5" />
                Order Now
              </Button>
              <Button
                href="#location"
                size="xl"
                variant="outline"
                className="gap-3 border-2 border-white/30 text-white hover:bg-white hover:text-foreground"
              >
                <MapPin className="w-5 h-5" />
                Visit Our Garden
              </Button>
            </motion.div>

            {/* Quick info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/60"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Open Now &bull; 24/7
              </span>
              <a
                href="tel:+256700677777"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                +256 700 677777
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
