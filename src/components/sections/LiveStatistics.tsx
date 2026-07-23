import React, { useEffect, useState, useRef } from "react";
import { PackageCheck, Building2, Truck, Coins, ShieldCheck, TreePine } from "lucide-react";

interface CounterProps {
  end: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

const AnimatedNumber: React.FC<CounterProps> = ({ end, prefix = "", suffix = "", decimals = 0 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const steps = 60;
          const stepTime = duration / steps;
          const increment = end / steps;

          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, stepTime);
        }
      },
      { threshold: 0.2 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, [end, hasAnimated]);

  const formatted = decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString("en-IN");

  return (
    <span ref={countRef}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const LiveStatistics: React.FC = () => {
  const stats = [
    {
      label: "Shipments Delivered",
      val: 15284,
      suffix: "+",
      icon: PackageCheck,
      color: "from-[#FF7A00] to-amber-500",
      glow: "shadow-orange-500/10",
    },
    {
      label: "Businesses",
      val: 3572,
      suffix: "+",
      icon: Building2,
      color: "from-blue-500 to-indigo-500",
      glow: "shadow-blue-500/10",
    },
    {
      label: "Drivers",
      val: 2018,
      suffix: "+",
      icon: Truck,
      color: "from-amber-500 to-orange-400",
      glow: "shadow-amber-500/10",
    },
    {
      label: "Money Saved",
      val: 12.4,
      prefix: "₹",
      suffix: " Crore",
      decimals: 1,
      icon: Coins,
      color: "from-emerald-400 to-teal-500",
      glow: "shadow-emerald-500/10",
    },
    {
      label: "On-Time Deliveries",
      val: 98.9,
      suffix: "%",
      decimals: 1,
      icon: ShieldCheck,
      color: "from-purple-400 to-indigo-500",
      glow: "shadow-purple-500/10",
    },
    {
      label: "CO₂ Reduced",
      val: 4842,
      suffix: " Tons",
      icon: TreePine,
      color: "from-teal-400 to-emerald-500",
      glow: "shadow-teal-500/10",
    },
  ];

  return (
    <section className="py-20 bg-[#08182D] relative overflow-hidden border-y border-slate-800">
      
      {/* Background Subtle Radial Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/50 via-transparent to-[#0B1F3A]/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
          <div>
            <div className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest mb-1">
              PROVEN SCALE & NETWORK EFFICIENCY
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-sans">
              Live Network Metrics
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Updated Real-Time via Share Truck Telemetry</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className={`group relative rounded-2xl bg-[#0F284B]/90 border border-slate-700/80 p-6 backdrop-blur-xl shadow-xl hover:border-orange-500/60 hover:-translate-y-2 transition-all duration-300 ${item.glow}`}
              >
                {/* Glowing subtle top border gradient */}
                <div className={`absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r ${item.color} rounded-full opacity-60 group-hover:opacity-100 transition-opacity`} />

                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {item.label}
                  </span>
                  <div className={`p-2.5 rounded-xl bg-slate-800 text-slate-200 group-hover:scale-110 transition-transform`}>
                    <IconComp className="w-5 h-5 text-[#FF7A00]" />
                  </div>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-white font-sans tracking-tight">
                  <AnimatedNumber
                    end={item.val}
                    prefix={item.prefix}
                    suffix={item.suffix}
                    decimals={item.decimals}
                  />
                </div>

                <p className="mt-2 text-[11px] text-slate-400">
                  Verified across intra-state & national highway freight routes
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
