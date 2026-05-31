"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  Leaf,
  WheatOff,
  Beef,
  WholeWord,
  Banana,
  CheckCircle2,
} from "lucide-react";

const DIETARY = [
  {
    icon: Leaf,
    title: "Vegetarian",
    desc: "Extensive vegetarian menu including paneer dishes, veggie curries, plant-based pizzas, and fresh salads.",
    badge: "20+ Options",
  },
  {
    icon: Banana,
    title: "Vegan-Friendly",
    desc: "Clearly labeled vegan options including dal, vegetable biryani, falafel, hummus, and fresh juices.",
    badge: "Available",
  },
  {
    icon: WheatOff,
    title: "Gluten-Free",
    desc: "Gluten-free pizza bases, rice-based dishes, and grilled options available upon request.",
    badge: "On Request",
  },
  {
    icon: Beef,
    title: "Halal Certified",
    desc: "All meat and poultry served at Ponnus is halal-certified. Prepared according to Islamic dietary laws.",
    badge: "100% Halal",
  },
  {
    icon: WholeWord,
    title: "Kids Menu",
    desc: "Child-friendly portions of pasta, chicken tenders, mini pizzas, and ice cream desserts.",
    badge: "Kids Welcome",
  },
  {
    icon: CheckCircle2,
    title: "Custom Orders",
    desc: "Have a specific dietary need? Our chefs are happy to accommodate special requests when you call ahead.",
    badge: "Just Ask",
  },
];

export function DietaryOptions() {
  return (
    <section id="dietary" className="relative py-20 md:py-28 bg-muted/30">
      <Container>
        <SectionHeading
          tag="Dietary Needs"
          title="Everyone Is Welcome"
          subtitle="Vegetarian, vegan, gluten-free, halal — we believe great food should be for everyone."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {DIETARY.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-background border border-border hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="outline" size="sm">
                    {item.badge}
                  </Badge>
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
