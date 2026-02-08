"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { benefits } from "@/data/benefits";

const benefitIcons: Record<string, React.ReactNode> = {
  shield: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  clock: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  chart: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  globe: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-4.247m0 0A8.966 8.966 0 013 12c0-1.777.514-3.435 1.4-4.83" />
    </svg>
  ),
};

export default function Benefits() {
  return (
    <SectionWrapper id="benefits">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Strategic Impact
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
            Four Levels of{" "}
            <span className="gradient-text">National Value</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Delivering measurable return on investment for both government
            leaders and private-sector partners.
          </p>
        </motion.div>

        <motion.div variants={staggerContainer} className="space-y-6">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.level}
              variants={fadeInUp}
              className="accent-card rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start"
            >
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700">
                  {benefitIcons[benefit.icon]}
                </div>
                <div className="sm:hidden">
                  <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                    Level {benefit.level}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {benefit.title}
                  </h3>
                </div>
              </div>

              <div className="flex-1">
                <div className="hidden sm:block">
                  <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                    Level {benefit.level}
                  </span>
                  <h3 className="text-xl font-semibold text-slate-900 mt-1 mb-3">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-slate-500 leading-relaxed text-sm sm:text-base">
                  {benefit.description}
                </p>
              </div>

              <div className="shrink-0 self-center">
                <div className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold whitespace-nowrap">
                  {benefit.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
