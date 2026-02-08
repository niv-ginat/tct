"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { proofPoints } from "@/data/proofPoints";

export default function GlobalProof() {
  return (
    <SectionWrapper id="proof" className="wash-light">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
        className="relative z-10"
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Track Record
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
            Proven <span className="gradient-text">Worldwide</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            A track record of managing the entire value chain in the
            world&apos;s most demanding security environments.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {proofPoints.map((point) => (
            <motion.div key={point.project} variants={fadeInUp}>
              <GlassCard className="h-full">
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl" role="img" aria-label={point.country}>
                    {point.flag}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {point.project}
                    </h3>
                    <p className="text-xs text-blue-600 uppercase tracking-wider">
                      {point.client}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {point.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
