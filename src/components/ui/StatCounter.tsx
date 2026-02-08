"use client";

import CountUp from "react-countup";

interface StatCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  icon?: React.ReactNode;
}

export default function StatCounter({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
  icon,
}: StatCounterProps) {
  return (
    <div className="stat-box text-center">
      <div className="flex items-center justify-center gap-3">
        {icon && (
          <span className="text-blue-600 opacity-70">{icon}</span>
        )}
        <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-700">
          <CountUp
            end={end}
            suffix={suffix}
            prefix={prefix}
            decimals={decimals}
            duration={2.5}
            enableScrollSpy
            scrollSpyOnce
          />
        </span>
      </div>
      <p className="mt-2 text-sm sm:text-base text-slate-500">{label}</p>
    </div>
  );
}
