"use client";

import { ReactNode } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

type AnimationType = "fadeInUp" | "fadeIn" | "slideInLeft" | "slideInRight" | "scaleIn";

interface AnimatedSectionProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
  threshold?: number;
}

const animationClasses: Record<AnimationType, string> = {
  fadeInUp: "animate-fade-in-up",
  fadeIn: "animate-fade-in",
  slideInLeft: "animate-slide-in-left",
  slideInRight: "animate-slide-in-right",
  scaleIn: "animate-scale-in",
};

export default function AnimatedSection({
  children,
  animation = "fadeInUp",
  delay = 0,
  className = "",
  threshold = 0.1,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold });

  const delayClass = delay > 0 ? `delay-${delay}` : "";
  const animationClass = isVisible ? animationClasses[animation] : "opacity-0";

  return (
    <div
      ref={ref}
      className={`${animationClass} ${delayClass} ${className}`}
      style={{ animationFillMode: "forwards" }}
    >
      {children}
    </div>
  );
}
