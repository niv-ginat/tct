"use client";

import CountUp from "react-countup";

interface StatCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
}

export default function StatCounter({
  end,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
}: StatCounterProps) {
  return (
    <div className="text-center">
      <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-700">
        <CountUp
          end={end}
          suffix={suffix}
          prefix={prefix}
          decimals={decimals}
          duration={2.5}
          enableScrollSpy
          scrollSpyOnce
        />
      </div>
      <p className="mt-2 text-sm sm:text-base text-slate-500">{label}</p>
    </div>
  );
}
