"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const FAQS = [
  {
    q: "Is Ponnus Restaurant really open 24 hours?",
    a: "Yes! We are open 24 hours a day, 7 days a week, 365 days a year — including public holidays. Whether it is breakfast at 6 AM or a late-night feast at 2 AM, we are here.",
  },
  {
    q: "Do you accept reservations for the garden huts?",
    a: "Absolutely. We recommend calling ahead to reserve a garden hut, especially for weekends and evenings. Call +256 700 677777 to book.",
  },
  {
    q: "Is the food halal?",
    a: "Yes, all meat and poultry served at Ponnus is 100% halal-certified. We take dietary requirements seriously.",
  },
  {
    q: "Do you have vegetarian and vegan options?",
    a: "Yes! We have an extensive vegetarian menu and clearly labeled vegan options including dal, vegetable biryani, falafel, and fresh salads.",
  },
  {
    q: "How do I place a delivery order?",
    a: "Call us directly at +256 700 677777 for the best prices. We deliver throughout Kampala with free delivery within Muyenga.",
  },
  {
    q: "Do you cater for events and parties?",
    a: "Yes, we cater for birthdays, anniversaries, corporate events, and private parties. Our garden can accommodate groups of all sizes. Call us to discuss your event.",
  },
  {
    q: "Is there parking available?",
    a: "Yes, we have ample free parking on-site with easy access. Our location in Muyenga has plenty of secure parking space.",
  },
  {
    q: "Do you have a kids' menu?",
    a: "Yes! We offer child-friendly portions of pasta, chicken tenders, mini pizzas, and ice cream. High chairs are available.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="relative py-20 md:py-28 bg-muted/30">
      <Container>
        <SectionHeading
          tag="FAQ"
          title="Questions? We Have Answers."
          subtitle="Everything you need to know about dining at Ponnus Restaurant."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-xl bg-background border border-border overflow-hidden"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between p-4 md:p-5 text-left font-medium text-foreground hover:bg-muted/30 transition-colors"
                aria-expanded={openIndex === i}
              >
                <span className="pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-4 md:px-5 pb-4 md:pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border pt-3">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
