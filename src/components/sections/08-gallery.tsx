"use client";

import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Ponnus Restaurant garden dining hut with warm string lights and tropical plants, Muyenga Kampala outdoor dining experience",
    caption: "Garden Dining Hut",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    alt: "Ponnus Restaurant gigantic stuffed pizza with pepperoni and melted cheese, famous large pizza Kampala Uganda",
    caption: "Our Famous Gigantic Pizza",
  },
  {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    alt: "Ponnus Restaurant butter chicken and Indian curry served in traditional copper bowls, Kampala Indian cuisine",
    caption: "Indian Curry Specialties",
  },
  {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    alt: "Ponnus Restaurant Lebanese shawarma platter and grilled meats with hummus, Kampala Lebanese food",
    caption: "Lebanese & Grill Platters",
  },
  {
    src: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
    alt: "Ponnus Restaurant Italian pasta carbonara served in a white bowl, Kampala Italian cuisine",
    caption: "Italian Pasta Dishes",
  },
  {
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
    alt: "Ponnus Restaurant premium beef steak with roasted vegetables, Kampala Uganda steakhouse quality dining",
    caption: "Continental & Steak",
  },
  {
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
    alt: "Ponnus Restaurant full bar counter with cocktail glasses and bottled spirits, Kampala bar and lounge",
    caption: "Full Bar & Cocktails",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Ponnus Restaurant beautifully set dining table in garden hut with candlelight, Kampala romantic restaurant dinner",
    caption: "Romantic Garden Setup",
  },
];

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const open = useCallback((i: number) => setLightboxIndex(i), []);
  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i !== null ? (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : null
      ),
    []
  );
  const next = useCallback(
    () =>
      setLightboxIndex((i) =>
        i !== null ? (i + 1) % GALLERY_IMAGES.length : null
      ),
    []
  );

  return (
    <section id="gallery" className="relative py-20 md:py-28">
      <Container>
        <SectionHeading
          tag="Gallery"
          title="See the Ponnus Experience"
          subtitle="From our garden oasis to the plates that made us famous — here is the Ponnus story in pictures."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => open(i)}
              className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`View ${img.caption}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end p-3">
                <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.caption}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </Container>

      {/* Simple lightbox */}
      {lightboxIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-4 right-4 text-white/70 hover:text-white text-4xl leading-none z-10"
            aria-label="Close lightbox"
          >
            &times;
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl leading-none z-10"
            aria-label="Previous image"
          >
            &#8249;
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl leading-none z-10"
            aria-label="Next image"
          >
            &#8250;
          </button>
          <motion.img
            key={lightboxIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            src={GALLERY_IMAGES[lightboxIndex].src}
            alt={GALLERY_IMAGES[lightboxIndex].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {GALLERY_IMAGES[lightboxIndex].caption} &mdash; {lightboxIndex + 1} /{" "}
            {GALLERY_IMAGES.length}
          </p>
        </motion.div>
      )}
    </section>
  );
}
