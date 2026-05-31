"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TreePine, Flower2, Moon, Wind, PartyPopper, Heart } from "lucide-react";

const HUT_FEATURES = [
  {
    icon: TreePine,
    title: "Thatched Garden Huts",
    desc: "Private, open-air dining huts nestled among tropical plants with ambient string lighting.",
  },
  {
    icon: Moon,
    title: "Nighttime Ambiance",
    desc: "The garden transforms at sunset with warm lanterns, fairy lights, and starry skies.",
  },
  {
    icon: Flower2,
    title: "Lush Greenery",
    desc: "Surrounded by mature trees, flowering shrubs, and manicured lawns — a true escape.",
  },
  {
    icon: Wind,
    title: "Fresh Open Air",
    desc: "Natural ventilation and breezy garden setting make every meal feel like a retreat.",
  },
  {
    icon: PartyPopper,
    title: "Events & Gatherings",
    desc: "Birthday parties, anniversaries, corporate dinners — our garden hosts them all.",
  },
  {
    icon: Heart,
    title: "Romantic Dining",
    desc: "Private hut for two, candlelit tables, and the most romantic setting in Kampala.",
  },
];

export function GardenHuts() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80"
          alt="Ponnus Restaurant lush garden dining area with thatched huts and ambient lighting, Kampala Uganda outdoor restaurant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/95" />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          tag="The Experience"
          title="Dine in Kampala's Garden Paradise"
          subtitle="Our open-air garden with private thatched huts makes every meal an occasion. Come for the food, stay for the atmosphere."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {HUT_FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group p-5 md:p-6 rounded-2xl bg-background/80 backdrop-blur-sm border border-border/50 hover:border-primary/20 hover:bg-background shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-4 text-lg">
            Book a garden hut for your next special occasion.
          </p>
          <Button href="tel:+256700677777" size="lg">
            Call +256 700 677777
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
