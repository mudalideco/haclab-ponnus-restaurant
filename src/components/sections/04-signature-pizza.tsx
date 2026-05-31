"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, ChefHat } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function SignaturePizza() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"
                alt="Ponnus Restaurant gigantic stuffed pizza topped with pepperoni, mushrooms and cheese, Kampala Uganda"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-2xl p-4 md:p-5 shadow-xl"
            >
              <p className="font-heading text-2xl md:text-3xl font-bold leading-tight">
                40+<span className="block text-sm font-body font-medium opacity-90">Varieties</span>
              </p>
            </motion.div>
            {/* Star badge top left */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute -top-3 -left-3"
            >
              <Badge variant="accent" size="default" className="text-base px-4 py-2 shadow-lg">
                <Star className="w-4 h-4 mr-1 fill-current" />
                Customer Favorite
              </Badge>
            </motion.div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <ChefHat className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                Our Signature
              </span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              The Famous
              <br />
              <span className="text-primary">Gigantic Stuffed Pizza</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              A Ponnus legend — our oversized, stuffed-crust pizzas are loaded with premium toppings
              and bubbling cheese. From Pepperoni Passion to Peri-Peri Chicken, each pizza is
              hand-stretched and baked to perfection in our specialized ovens.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Big enough to share. Good enough to fight over.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Hand-stretched dough, made fresh daily",
                "Premium mozzarella imported for authentic texture",
                "40+ topping combinations available",
                "Available for dine-in, takeaway & delivery",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-foreground">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="#menu" size="lg" variant="primary">
                View Full Menu
              </Button>
              <Button
                href="tel:+256700677777"
                size="lg"
                variant="outline"
              >
                Order for Pickup
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
