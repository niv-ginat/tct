"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { partners } from "@/data/partners";

export default function Partners() {
  // Duplicate logos for seamless infinite scroll
  const carouselLogos = [...partners, ...partners];

  return (
    <SectionWrapper id="partners" className="wash-light">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Our Consortium
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
            A Coalition of{" "}
            <span className="gradient-text">Global Leaders</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            TCT brings together the world&apos;s most trusted names in defense,
            infrastructure, cloud, and enterprise technology.
          </p>
        </motion.div>

        {/* Logo carousel */}
        <motion.div variants={fadeInUp} className="logo-carousel mb-16">
          <div className="logo-carousel-track">
            {carouselLogos.map((partner, i) => (
              <img
                key={`${partner.name}-${i}`}
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="h-8 sm:h-10 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity shrink-0"
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {partners.map((partner) => (
            <motion.div key={partner.name} variants={fadeInUp}>
              <GlassCard className="h-full flex flex-col">
                <div className="h-12 flex items-center mb-4">
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                  {partner.name}
                </h3>
                <p className="text-xs font-medium text-blue-600 uppercase tracking-wider mb-3">
                  {partner.role}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed flex-1">
                  {partner.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
