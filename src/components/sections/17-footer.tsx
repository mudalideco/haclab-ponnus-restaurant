"use client";

import React from "react";
import { Container } from "@/components/ui/container";
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  ChevronUp,
  UtensilsCrossed,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
  { label: "Delivery", href: "#delivery" },
  { label: "FAQ", href: "#faq" },
];

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "41D Zimwe Road, Muyenga, Kampala, Uganda",
  },
  { icon: Phone, label: "+256 700 677777" },
  { icon: Clock, label: "Open 24 hours — Every day" },
  { icon: Mail, label: "info@ponnusrestaurant.com" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#1A0F0A] text-white/70 border-t border-white/10">
      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary text-white shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      <Container className="py-16 md:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <UtensilsCrossed className="w-6 h-6 text-primary" />
              <span className="font-heading text-xl font-bold text-white">
                Ponnus <span className="text-primary">Restaurant</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-white/60">
              Kampala&apos;s most beloved 24-hour multicuisine restaurant. Indian, Tandoori,
              Lebanese, Italian, Continental — served in our lush garden setting since 2013.
            </p>
            {/* Social links placeholder */}
            <div className="flex items-center gap-3 mt-6">
              {["Facebook", "Instagram", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-200"
                  aria-label={`Ponnus Restaurant ${social}`}
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              {CONTACT_INFO.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={i} className="flex items-start gap-3">
                    <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-white/60">{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Open Hours */}
          <div>
            <h3 className="font-heading font-bold text-white mb-4">Opening Hours</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">Monday — Sunday</span>
                <span className="text-accent font-medium">Open 24 Hours</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">Public Holidays</span>
                <span className="text-accent font-medium">Open 24 Hours</span>
              </div>
            </div>
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/70 font-medium">
                Dine-In &bull; Takeaway &bull; Delivery
              </p>
              <a
                href="tel:+256700677777"
                className="text-sm text-primary hover:underline mt-1 inline-block"
              >
                +256 700 677777
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Ponnus Restaurant. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
