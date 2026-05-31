import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "outline" | "success";
  size?: "sm" | "default";
  className?: string;
}

export function Badge({
  children,
  variant = "primary",
  size = "default",
  className,
}: BadgeProps) {
  const base = "inline-flex items-center font-semibold leading-none";

  const variants = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    accent: "bg-accent/10 text-accent",
    outline: "border border-border text-foreground",
    success: "bg-green-100 text-green-800",
  };

  const sizes = {
    sm: "px-2.5 py-1 text-xs rounded-full",
    default: "px-3 py-1.5 text-sm rounded-full",
  };

  return (
    <span className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
}
