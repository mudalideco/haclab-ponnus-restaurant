"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Users, Calendar, ChefHat, Music } from "lucide-react";

const CATERING_FEATURES = [
  {
    icon: Users,
    title: "Private Events",
    desc: "Birthday parties, anniversaries, engagement dinners — celebrate in our private garden huts.",
  },
  {
    icon: Calendar,
    title: "Corporate Catering",
    desc: "Office lunches, team dinners, client entertainment. We cater for groups of all sizes.",
  },
  {
    icon: ChefHat,
    title: "Custom Menu",
    desc: "Work with our chefs to create a custom menu for your event. Any cuisine, any dietary need.",
  },
  {
    icon: Music,
    title: "Events Setup",
    desc: "Sound system, decorations, dedicated waitstaff — we handle every detail of your event.",
  },
];

export function Catering() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=80"
          alt="Ponnus Restaurant catering and private event setup with decorated tables and garden ambiance, Kampala Uganda event venue"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/95" />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4">
              Catering & Events
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Your Event,
              <br />
              <span className="text-primary">Our Garden.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              From intimate birthday dinners in a candlelit garden hut to large corporate
              celebrations under the stars — Ponnus transforms into your perfect venue.
            </p>
            <ul className="mt-6 space-y-3">
              {CATERING_FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{f.title}</p>
                      <p className="text-sm text-muted-foreground">{f.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="tel:+256700677777" size="lg">
                Call to Plan Your Event
              </Button>
              <Button
                href="#contact"
                size="lg"
                variant="outline"
              >
                Send Us a Message
              </Button>
            </div>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80"
                alt="Ponnus Restaurant elegant wedding reception and party setup in garden venue with fairy lights, Kampala Uganda event catering"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground rounded-2xl p-4 md:p-5 shadow-xl"
            >
              <p className="font-heading text-xl md:text-2xl font-bold leading-tight">
                50+<span className="block text-sm font-body font-medium opacity-90">Events Hosted</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
