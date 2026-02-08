"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";
import FlywheelWheel from "@/components/flywheel/FlywheelWheel";
import FlywheelCards from "@/components/flywheel/FlywheelCards";

export default function ServicesFlywheel() {
  return (
    <SectionWrapper id="services">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
            The Integrated{" "}
            <span className="gradient-text">Ecosystem</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Seven interconnected capabilities that come together to deliver a
            unified border management and smart infrastructure solution.
          </p>
        </motion.div>

        {/* Desktop: SVG Flywheel */}
        <motion.div variants={fadeInUp} className="hidden lg:block">
          <FlywheelWheel />
        </motion.div>

        {/* Mobile: Accordion Cards */}
        <motion.div variants={fadeInUp} className="lg:hidden">
          <FlywheelCards />
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
