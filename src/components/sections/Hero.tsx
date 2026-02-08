"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import StatCounter from "@/components/ui/StatCounter";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden wash-hero">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 grid-pattern" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-400/10 rounded-full blur-3xl" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20"
      >
        <motion.p
          variants={fadeInUp}
          className="text-sm sm:text-base font-medium tracking-widest uppercase text-blue-600 mb-6"
        >
          Master Systems Integrator
        </motion.p>

        <motion.h1
          variants={fadeInUp}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-slate-900"
        >
          Securing Borders.{" "}
          <span className="gradient-text">Enabling Nations.</span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-lg sm:text-xl text-slate-500 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          A global consortium of industry leaders delivering integrated border
          security and smart infrastructure for Africa and the world.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#about"
            className="px-8 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors shadow-lg shadow-blue-700/20"
          >
            Discover the Ecosystem
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-blue-300 text-blue-700 font-semibold rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all"
          >
            Partner With Us
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeInUp}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12"
        >
          <StatCounter end={9.5} decimals={1} suffix="B+" label="Annual Passenger Journeys" />
          <StatCounter end={40} suffix="K sqm" label="Infrastructure Footprint" />
          <StatCounter end={2} prefix="<" suffix="s" label="Biometric Response Time" />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
