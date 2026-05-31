import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "default" | "lg" | "xl";
  as?: React.ElementType;
  href?: string;
}

export function Button({
  className,
  variant = "primary",
  size = "default",
  as: Tag = "button",
  href,
  children,
  ...props
}: ButtonProps & { ref?: React.Ref<HTMLButtonElement> }) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variantStyles = {
    primary:
      "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg hover:-translate-y-0.5",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md hover:shadow-lg hover:-translate-y-0.5",
    outline:
      "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground",
    ghost:
      "text-foreground hover:bg-muted",
    accent:
      "bg-accent text-accent-foreground hover:bg-accent/90 shadow-md hover:shadow-lg hover:-translate-y-0.5",
  };

  const sizeStyles = {
    sm: "h-9 px-4 text-sm rounded-lg",
    default: "h-11 px-6 text-base rounded-xl",
    lg: "h-12 px-8 text-lg rounded-xl",
    xl: "h-14 px-10 text-lg rounded-xl",
  };

  const Comp = href ? "a" : Tag;

  return (
    <Comp
      href={href}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...(props as React.HTMLAttributes<HTMLElement>)}
    >
      {children}
    </Comp>
  );
}
