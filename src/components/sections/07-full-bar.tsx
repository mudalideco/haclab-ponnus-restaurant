"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Wine, Beer, Glasses, Coffee, Martini, CupSoda } from "lucide-react";

const BAR_ITEMS = [
  { icon: Beer, name: "Local & Imported Beers", desc: "Bell, Nile Special, Tusker, Heineken, Guinness" },
  { icon: Wine, name: "Wine Selection", desc: "South African, Italian & Chilean reds, whites, rosés" },
  { icon: Glasses, name: "Spirits & Whisky", desc: "Johnnie Walker, Jameson, Jack Daniel's, Vodka, Gin, Rum" },
  { icon: Martini, name: "Cocktails", desc: "Mojito, Piña Colada, Margarita, Ponnus Special Signature Cocktail" },
  { icon: CupSoda, name: "Soft Drinks & Juices", desc: "Coca-Cola, Fanta, Sprite, fresh passion, mango & watermelon juice" },
  { icon: Coffee, name: "Coffee & Tea", desc: "Ugandan specialty coffee, chai tea, fresh ginger tea" },
];

export function FullBar() {
  return (
    <section className="relative py-20 md:py-28 bg-muted/30">
      <Container>
        <SectionHeading
          tag="The Bar"
          title="Full Bar. Great Vibes."
          subtitle="From ice-cold beers to handcrafted cocktails — our bar keeps the garden buzzing from afternoon through late night."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
          {BAR_ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-background border border-border hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
