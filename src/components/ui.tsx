import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, HTMLMotionProps } from "motion/react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type GlassCardProps = HTMLMotionProps<"div"> & {
  className?: string;
  delay?: number;
};

export const GlassCard = ({ children, className, delay = 0, ...props }: GlassCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ 
        scale: 1.02,
        y: -5,
        backgroundColor: "rgba(25, 25, 30, 0.45)",
        boxShadow: "0 30px 60px -12px color-mix(in srgb, var(--color-purple-500) 15%, transparent), inset 0 1px 1px rgba(255, 255, 255, 0.15), inset 0 0 20px rgba(255, 255, 255, 0.05)",
        transition: { duration: 0.3, ease: "easeOut" } 
      }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className={cn(
        "liquid-glass relative overflow-hidden group/card",
        className
      )} 
      {...props as any}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
      {children}
    </motion.div>
  );
};

type ScrollRevealProps = HTMLMotionProps<"div"> & {
  className?: string;
  delay?: number;
};

export const ScrollReveal = ({ children, className, delay = 0, ...props }: ScrollRevealProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      className={cn(className)}
      {...props as any}
    >
      {children}
    </motion.div>
  );
};
