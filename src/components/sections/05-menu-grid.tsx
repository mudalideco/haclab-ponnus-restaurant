"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const MENU_CATEGORIES = [
  {
    name: "Indian Curries",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    alt: "Ponnus Restaurant butter chicken curry served in copper bowl, Kampala Indian food",
    items: "Butter Chicken, Chicken Tikka Masala, Lamb Rogan Josh, Dal Makhani, Biryani, Naan breads",
  },
  {
    name: "Gigantic Pizzas",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    alt: "Ponnus Restaurant giant stuffed pepperoni pizza, Kampala Uganda famous large pizza",
    items: "Pepperoni Passion, Peri-Peri Chicken, BBQ Meat Feast, Hawaiian Luau, Veggie Supreme, Margherita",
  },
  {
    name: "Lebanese Grill",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    alt: "Ponnus Restaurant Lebanese shawarma platter with hummus and pita bread, Kampala",
    items: "Chicken Shawarma, Beef Shawarma, Mixed Grill Platter, Falafel, Hummus, Tabbouleh",
  },
  {
    name: "Italian Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80",
    alt: "Ponnus Restaurant creamy Italian pasta dish, Kampala Uganda Italian cuisine",
    items: "Spaghetti Bolognese, Penne Arrabiata, Fettuccine Alfredo, Lasagna, Ravioli",
  },
  {
    name: "Tandoori Specials",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80",
    alt: "Ponnus Restaurant tandoori chicken legs with mint chutney, Kampala Uganda tandoori cuisine",
    items: "Tandoori Chicken (Half/Full), Seekh Kebab, Chicken Tikka, Fish Tikka, Paneer Tikka",
  },
  {
    name: "Burgers & More",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    alt: "Ponnus Restaurant gourmet beef burger with fries, Kampala Uganda burger restaurant",
    items: "Ponnus Special Burger, Chicken Burger, Double Cheese Burger, Club Sandwich, Fish & Chips",
  },
];

export function MenuGrid() {
  return (
    <section id="menu" className="relative py-20 md:py-28 bg-muted/30">
      <Container>
        <SectionHeading
          tag="Our Menu"
          title="Six Kitchens. One Place."
          subtitle="From fiery Indian curries to wood-fired pizzas, Lebanese grilled meats to Italian classics — every craving is welcome here."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {MENU_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-background border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h3 className="absolute bottom-4 left-4 font-heading text-xl font-bold text-white">
                  {cat.name}
                </h3>
              </div>
              <div className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cat.items}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            Have dietary preferences?{" "}
            <a href="#dietary" className="text-primary font-medium hover:underline">
              See our vegetarian, vegan, and halal options
            </a>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
