import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "default" | "lg";
  showCount?: boolean;
  count?: number;
  className?: string;
}

export function StarRating({
  rating,
  maxRating = 5,
  size = "default",
  showCount = false,
  count,
  className,
}: StarRatingProps) {
  const sizeMap = {
    sm: "w-3.5 h-3.5",
    default: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const textSize = {
    sm: "text-xs",
    default: "text-sm",
    lg: "text-base",
  };

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const half = !filled && i < rating;
          return (
            <Star
              key={i}
              className={cn(
                sizeMap[size],
                filled
                  ? "fill-accent text-accent"
                  : half
                  ? "fill-accent/50 text-accent"
                  : "fill-muted text-muted-foreground/30"
              )}
            />
          );
        })}
      </div>
      <span className={cn("font-medium text-accent", textSize[size])}>
        {rating.toFixed(1)}
      </span>
      {showCount && count && (
        <span className={cn("text-muted-foreground", textSize[size])}>
          ({count.toLocaleString()}+ reviews)
        </span>
      )}
    </div>
  );
}
