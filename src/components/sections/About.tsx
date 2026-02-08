"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";

export default function About() {
  return (
    <SectionWrapper id="about">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            About TCT
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-slate-900">
            The Future of{" "}
            <span className="gradient-text">Border Excellence</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div variants={fadeInUp}>
            <GlassCard>
              <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                <Image
                  src="/tct/images/hero-airport.jpg"
                  alt="Modern airport terminal"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                A Paradigm Shift
              </h3>
              <p className="text-slate-500 leading-relaxed mb-4">
                In a world where annual passenger journeys exceed 9.5 billion,
                borders must evolve from static checkpoints into dynamic,
                high-efficiency gateways. The Integrated Border Excellence Hub
                represents a new era in national transformation.
              </p>
              <p className="text-slate-500 leading-relaxed">
                TCT unifies world-leading security technologies with &ldquo;The
                Plex&rdquo; &mdash; a 40,000 sqm dedicated infrastructure model
                designed for maximum operational synergy. We turn borders from
                points of friction into catalysts for economic prosperity.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <GlassCard>
              <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                <Image
                  src="/tct/images/africa-aerial.jpg"
                  alt="Aerial view of Africa"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                Africa-First, Globally Capable
              </h3>
              <p className="text-slate-500 leading-relaxed mb-4">
                As African nations modernize and national carriers expand
                capacity faster than existing infrastructure can accommodate, a
                piecemeal approach to security creates vulnerabilities. TCT
                provides a unified, PPP-ready framework.
              </p>
              <p className="text-slate-500 leading-relaxed">
                Our consortium eliminates bottlenecks, combats sophisticated
                transnational crime, and unlocks aggressive ancillary revenue
                &mdash; ensuring national development is never stifled by the
                friction of legacy systems.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
