"use client";

import React from "react";
import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "@/components/primitives/scroll-reveal";

const STATS = [
  { value: "24/7", label: "Open Every Day", desc: "No closing time. Ever." },
  { value: "569+", label: "Google Reviews", desc: "Rated 4.5 stars" },
  { value: "40+", label: "Pizza Varieties", desc: "Including our gigantic stuffed pizzas" },
  { value: "12+", label: "Years Serving", desc: "Kampala since 2013" },
];

export function StatsBar() {
  return (
    <section className="relative py-12 md:py-16 bg-primary/5 border-y border-primary/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <span className="block font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary">
                    {stat.value}
                  </span>
                  <span className="block mt-1 font-medium text-foreground">
                    {stat.label}
                  </span>
                  <span className="block mt-0.5 text-sm text-muted-foreground">
                    {stat.desc}
                  </span>
                </motion.div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
