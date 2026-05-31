"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Car } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";

const LeafletMap = dynamic(
  () => import("@/components/primitives/leaflet-map").then((m) => m.LeafletMap),
  { ssr: false, loading: () => <MapLoadingPlaceholder /> }
);

function MapLoadingPlaceholder() {
  return (
    <div className="w-full h-[400px] rounded-2xl bg-muted flex items-center justify-center">
      <div className="text-center">
        <MapPin className="w-8 h-8 text-primary/40 mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">Loading map...</p>
      </div>
    </div>
  );
}

export function Location() {
  return (
    <section id="location" className="relative py-20 md:py-28">
      <Container>
        <SectionHeading
          tag="Location"
          title="Find Us in Muyenga"
          subtitle="Tucked away in the green hills of Muyenga — follow the aroma of fresh pizza and tandoori spices."
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 overflow-hidden rounded-2xl shadow-lg border border-border"
          >
            <div className="relative">
              <LeafletMap />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-background border border-border shadow-sm">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                Visit Us
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <p className="text-sm text-muted-foreground">
                      41D Zimwe Road, Muyenga
                      <br />
                      Kampala, Uganda
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Hours</p>
                    <p className="text-sm text-muted-foreground">
                      Open 24 hours &bull; Every day
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Call Us</p>
                    <a
                      href="tel:+256700677777"
                      className="text-sm text-primary hover:underline"
                    >
                      +256 700 677777
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Parking</p>
                    <p className="text-sm text-muted-foreground">
                      Ample free parking on-site &bull; Accessible entrance
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                Landmark
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Located on Zimwe Road in Muyenga, opposite the Tank Hill turn-off.
                Follow the signs from Ggaba Road. Look for the warm garden lights — you
                cannot miss us.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                href="tel:+256700677777"
                size="lg"
                className="flex-1"
              >
                Call for Directions
              </Button>
              <Button
                href="https://maps.google.com"
                size="lg"
                variant="outline"
                className="flex-1"
              >
                Open in Maps
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
