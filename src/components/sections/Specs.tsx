"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { specs } from "@/data/specs";

export default function Specs() {
  return (
    <SectionWrapper id="specs">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Specifications
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
            Technical{" "}
            <span className="gradient-text">Compliance</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Interoperable with international standards and resilient against
            cyber threats.
          </p>
        </motion.div>

        <motion.div variants={fadeInUp} className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-blue-700">
                <th className="py-4 px-4 text-blue-700 font-semibold uppercase tracking-wider text-xs">
                  Category
                </th>
                <th className="py-4 px-4 text-blue-700 font-semibold uppercase tracking-wider text-xs">
                  Component
                </th>
                <th className="py-4 px-4 text-blue-700 font-semibold uppercase tracking-wider text-xs hidden sm:table-cell">
                  Key Specifications
                </th>
                <th className="py-4 px-4 text-blue-700 font-semibold uppercase tracking-wider text-xs">
                  Compliance
                </th>
              </tr>
            </thead>
            <tbody>
              {specs.map((spec, i) => (
                <tr
                  key={i}
                  className="border-b border-slate-200 hover:bg-blue-50/50 transition-colors"
                >
                  <td className="py-4 px-4 text-slate-700 font-medium">
                    {spec.category}
                  </td>
                  <td className="py-4 px-4 text-slate-900">{spec.component}</td>
                  <td className="py-4 px-4 text-slate-500 hidden sm:table-cell">
                    {spec.specs}
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                      {spec.compliance}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
