"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

export function About() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <SectionHeading
              tag="Our Story"
              title="From 2013, Serving Kampala Around the Clock"
              subtitle="What started as a small garden eatery in Muyenga has become Kampala's most beloved 24-hour multicuisine restaurant."
              variant="left"
              className="mb-6"
            />
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Ponnus Restaurant was founded on a simple belief: great food should be available
                at any hour. Since opening our doors in 2013, we have been serving the people of
                Kampala and beyond, 24 hours a day, 7 days a week, 365 days a year.
              </p>
              <p>
                Our kitchen spans six culinary traditions — Indian, Tandoori, Lebanese, Italian,
                Continental, and American — each helmed by experienced chefs who bring authentic
                techniques and bold flavors to every dish.
              </p>
              <p>
                But what truly sets Ponnus apart is our setting. Nestled in the lush greenery of
                Muyenga, our open-air garden with thatched dining huts offers an escape from the
                city bustle. Whether it is a late-night craving, a family celebration, or a quiet
                dinner under the stars — Ponnus is here.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Badge>Est. 2013</Badge>
              <Badge variant="accent">Open 24/7</Badge>
              <Badge variant="secondary">300+ Seats</Badge>
              <Badge variant="outline">Family Owned</Badge>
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
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80"
                alt="Ponnus Restaurant warm interior dining room with wooden furniture and ambient lighting, Muyenga Kampala restaurant atmosphere"
                className="w-full h-full object-cover aspect-[4/5]"
              />
            </div>
            {/* Decorative quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-4 -left-4 md:-left-6 bg-primary text-primary-foreground rounded-2xl p-5 md:p-6 shadow-xl max-w-[240px]"
            >
              <p className="text-sm leading-relaxed font-medium">
                &ldquo;Open when you are hungry. Welcoming when you arrive.&rdquo;
              </p>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
