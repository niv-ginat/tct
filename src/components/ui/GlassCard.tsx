"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
}

export default function GlassCard({
  children,
  className,
  accentColor,
}: GlassCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className={cn(
        "accent-card rounded-xl p-6 sm:p-8",
        className
      )}
      style={
        accentColor
          ? { borderLeftColor: accentColor }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
