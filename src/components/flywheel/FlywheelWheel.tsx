"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { services, type ServiceSegment } from "@/data/services";

const RADIUS = 200;
const CENTER = 250;
const NODE_RADIUS = 38;

function getNodePosition(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: CENTER + RADIUS * Math.cos(angle),
    y: CENTER + RADIUS * Math.sin(angle),
  };
}

const serviceIcons: Record<string, string> = {
  fingerprint: "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  eye: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  building: "M3 21h18M5 21V7l7-4 7 4v14 M9 21v-4h6v4",
  shield: "M12 3l8 4v5c0 5.25-3.5 9.74-8 11-4.5-1.26-8-5.75-8-11V7l8-4Z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  chart: "M18 20V10 M12 20V4 M6 20v-6",
  globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z M2 12h20 M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10A15 15 0 0 1 12 2Z",
};

export default function FlywheelWheel() {
  const [active, setActive] = useState<ServiceSegment | null>(null);

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
      {/* SVG Wheel */}
      <div className="relative shrink-0">
        <svg
          width="500"
          height="500"
          viewBox="0 0 500 500"
          className="w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px]"
        >
          {/* Outer ring */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS + 10}
            fill="none"
            stroke="rgba(30, 64, 175, 0.1)"
            strokeWidth="1"
          />

          {/* Spokes and nodes */}
          {services.map((service, i) => {
            const pos = getNodePosition(i, services.length);
            const isActive = active?.id === service.id;

            return (
              <g key={service.id}>
                {/* Spoke line */}
                <motion.line
                  x1={CENTER}
                  y1={CENTER}
                  x2={pos.x}
                  y2={pos.y}
                  stroke={isActive ? service.color : "rgba(30, 64, 175, 0.15)"}
                  strokeWidth={isActive ? 2 : 1}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                />

                {/* Node circle */}
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r={NODE_RADIUS}
                  fill={isActive ? `${service.color}15` : "rgba(255, 255, 255, 0.9)"}
                  stroke={isActive ? service.color : "rgba(30, 64, 175, 0.2)"}
                  strokeWidth={isActive ? 2 : 1}
                  className="cursor-pointer"
                  onMouseEnter={() => setActive(service)}
                  onClick={() => setActive(service)}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />

                {/* Icon */}
                <svg
                  x={pos.x - 10}
                  y={pos.y - 16}
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={isActive ? service.color : "#64748b"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none"
                >
                  <path d={serviceIcons[service.icon]} />
                </svg>

                {/* Label */}
                <text
                  x={pos.x}
                  y={pos.y + NODE_RADIUS + 16}
                  textAnchor="middle"
                  fill={isActive ? service.color : "#64748b"}
                  fontSize="11"
                  fontWeight={isActive ? "600" : "400"}
                  className="pointer-events-none"
                >
                  {service.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Center hub */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={52}
            fill="rgba(255, 255, 255, 0.95)"
            stroke="rgba(30, 64, 175, 0.2)"
            strokeWidth="2"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={48}
            fill="url(#centerGradient)"
          />
          <text
            x={CENTER}
            y={CENTER - 6}
            textAnchor="middle"
            fill="#1e40af"
            fontSize="16"
            fontWeight="700"
          >
            IBEH
          </text>
          <text
            x={CENTER}
            y={CENTER + 12}
            textAnchor="middle"
            fill="#64748b"
            fontSize="9"
          >
            ECOSYSTEM
          </text>

          {/* Gradient defs */}
          <defs>
            <radialGradient id="centerGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(30, 64, 175, 0.06)" />
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0.95)" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Detail panel */}
      <div className="flex-1 min-h-[280px]">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="accent-card rounded-xl p-6 sm:p-8"
              style={{ borderLeftColor: active.color }}
            >
              <h3
                className="text-2xl font-bold mb-3"
                style={{ color: active.color }}
              >
                {active.label}
              </h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                {active.description}
              </p>
              <ul className="space-y-2">
                {active.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: active.color }}
                    />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="accent-card rounded-xl p-6 sm:p-8 flex items-center justify-center min-h-[280px]"
            >
              <p className="text-slate-400 text-center">
                Hover or tap a node to explore each capability
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
