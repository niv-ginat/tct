"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { techPillars } from "@/data/techPillars";

const pillarImages: Record<string, string> = {
  identity: "/tct/images/biometrics.jpg",
  surveillance: "/tct/images/surveillance.jpg",
  infrastructure: "/tct/images/data-center.jpg",
};

const pillarIcons: Record<string, React.ReactNode> = {
  fingerprint: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.864 4.243A7.5 7.5 0 0119.5 10.5c0 2.92-.556 5.709-1.568 8.268M5.742 6.364A7.465 7.465 0 004.5 10.5a48.667 48.667 0 00-1.39 8.035M12 10.5a3 3 0 11-6 0 3 3 0 016 0zm-3 3a3 3 0 100-6 3 3 0 000 6z" />
    </svg>
  ),
  radar: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  building: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
};

export default function TechPillars() {
  return (
    <SectionWrapper id="technology" className="wash-light">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Technology
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
            Core Technological{" "}
            <span className="gradient-text">Pillars</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Three interconnected pillars form the foundation of the Integrated
            Border Excellence Hub.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {techPillars.map((pillar) => (
            <motion.div key={pillar.id} variants={fadeInUp}>
              <GlassCard className="h-full" accentColor="#1e40af">
                {/* Pillar image */}
                <div className="relative h-40 rounded-xl overflow-hidden mb-6 -mx-2 -mt-2">
                  <Image
                    src={pillarImages[pillar.id]}
                    alt={pillar.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                  <div className="absolute bottom-3 left-4 text-blue-700">
                    {pillarIcons[pillar.icon]}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  {pillar.description}
                </p>
                <ul className="space-y-3">
                  {pillar.components.map((comp) => (
                    <li
                      key={comp.name}
                      className="border-l-2 border-slate-200 pl-4"
                    >
                      <p className="text-sm font-medium text-slate-900">
                        {comp.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {comp.spec}
                      </p>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
