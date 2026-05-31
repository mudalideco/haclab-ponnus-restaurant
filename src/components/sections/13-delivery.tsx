"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bike, Map, Clock, Shield } from "lucide-react";

const DELIVERY_FEATURES = [
  {
    icon: Bike,
    title: "Free Delivery Within Muyenga",
    desc: "Order directly from us and enjoy free delivery to your home or office in Muyenga and surrounding areas.",
  },
  {
    icon: Clock,
    title: "24-Hour Delivery Service",
    desc: "Craving pizza at 3 AM? Our delivery service runs 24/7 — just like our kitchen.",
  },
  {
    icon: Map,
    title: "Serving All of Kampala",
    desc: "We deliver across Kampala. Delivery times vary by distance — call to check your area.",
  },
  {
    icon: Shield,
    title: "Safe & Contactless",
    desc: "Contactless delivery options available. Your safety is our priority.",
  },
];

export function Delivery() {
  return (
    <section className="relative py-20 md:py-28 bg-primary/5 border-y border-primary/10">
      <Container>
        <SectionHeading
          tag="Delivery"
          title="We Bring Ponnus to You"
          subtitle="Order directly by phone for the best prices — no third-party markups. Free delivery in Muyenga!"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-12">
          {DELIVERY_FEATURES.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-all duration-300"
              >
                <Icon className="w-8 h-8 text-primary mb-4" />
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center bg-background rounded-2xl p-8 md:p-10 border border-border shadow-lg"
        >
          <Badge variant="accent" size="default" className="mb-4">
            Direct Order Only
          </Badge>
          <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
            Order by Phone for Best Prices
          </h3>
          <p className="text-muted-foreground mb-6">
            Skip the delivery apps. Call us directly for the best prices, no surge charges,
            and the full Ponnus menu delivered to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="tel:+256700677777"
              size="xl"
              className="gap-3 text-lg"
            >
              <PhoneIcon />
              +256 700 677777
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Available 24/7 &bull; Free delivery within Muyenga &bull; Contactless option
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-phone"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
