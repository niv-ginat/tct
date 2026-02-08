"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import SectionWrapper from "@/components/layout/SectionWrapper";

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="wash-light relative overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={staggerContainer}
        className="text-center relative z-10"
      >
        <motion.div variants={fadeInUp}>
          <p className="text-sm font-medium tracking-widest uppercase text-blue-600 mb-4">
            Get Started
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
            Partner <span className="gradient-text">With Us</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-12">
            In a world of increasing uncertainty, the Integrated Border
            Excellence Hub provides the smart infrastructure necessary to
            safeguard national sovereignty. Let&apos;s build the future
            together.
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="max-w-xl mx-auto accent-card rounded-xl p-8"
        >
          <form
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-slate-700 font-medium mb-2 text-left"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-slate-700 font-medium mb-2 text-left"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="org"
                className="block text-sm text-slate-700 font-medium mb-2 text-left"
              >
                Organization
              </label>
              <input
                id="org"
                type="text"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                placeholder="Your organization"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm text-slate-700 font-medium mb-2 text-left"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
