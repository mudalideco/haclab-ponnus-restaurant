"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";

const TESTIMONIALS = [
  {
    quote:
      "The gigantic stuffed pizza at Ponnus is absolutely legendary. We drove from Jinja just for it — worth every kilometer! The garden setting is magical at night.",
    author: "Sarah K.",
    role: "Regular Customer",
    rating: 5,
  },
  {
    quote:
      "Open 24 hours and the food is consistently excellent. I stop here after late flights — the butter chicken and naan are the best I've had outside of India.",
    author: "David M.",
    role: "Frequent Flyer",
    rating: 5,
  },
  {
    quote:
      "We hosted our anniversary dinner in one of the garden huts. The staff decorated it beautifully with flowers and candles. An unforgettable evening.",
    author: "Grace & Peter",
    role: "Anniversary Celebration",
    rating: 5,
  },
  {
    quote:
      "Best shawarma in Kampala, hands down. The Lebanese mixed grill platter is generous enough for two people and packed with flavor.",
    author: "Hassan R.",
    role: "Food Enthusiast",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <section className="relative py-20 md:py-28 bg-muted/30">
      <Container>
        <SectionHeading
          tag="Testimonials"
          title="What Our Guests Say"
          subtitle="4.5 stars from 569+ Google reviews — but we let our guests do the talking."
        />

        <div className="grid sm:grid-cols-2 gap-5 md:gap-6 max-w-5xl mx-auto">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative p-6 md:p-8 rounded-2xl bg-background border border-border shadow-sm"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-3" />
              <p className="text-foreground/90 leading-relaxed mb-4 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{t.author}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
                <StarRating rating={t.rating} size="sm" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <a
            href="https://g.co/kgs/ponnus"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            <Star className="w-4 h-4 fill-current" />
            Leave us a Google review
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
