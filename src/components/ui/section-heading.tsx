"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  variant?: "center" | "left";
  tag?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  variant = "center",
  tag,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "max-w-3xl mb-12 md:mb-16",
        variant === "center" && "mx-auto text-center",
        className
      )}
    >
      {tag && (
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4">
          {tag}
        </span>
      )}
      <h2 className="font-heading text-h2 text-foreground">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
