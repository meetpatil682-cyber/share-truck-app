import React from "react";
import { TrendingDown, Cpu, ShieldCheck, Navigation2, Leaf, FileCheck, BarChart3, Clock, ArrowUpRight } from "lucide-react";

export const BentoGridFeatures: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
      
      {/* Background Subtle Mesh Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00] text-xs font-bold uppercase tracking-wider">
            Engineered for Freight Precision
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
            Smarter Freight Infrastructure for Modern Enterprises
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-normal">
            Every feature is purpose-built to eliminate empty miles, protect margins, and ensure full transparency across every kilometer.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {/* Bento Card 1: Save up to 70% (Large 2-column feature) */}
          <div className="md:col-span-2 rounded-3xl bg-[#0F284B]/80 border border-slate-700/70 p-8 backdrop-blur-xl shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-[#FF7A00]">
                  <TrendingDown className="w-8 h-8" />
                </div>
                <span className="px-3 py-1 rounded-full bg-orange-500/20 text-[#FF7A00] text-xs font-extrabold">
                  MAX COST SAVINGS
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 group-hover:text-[#FF7A00] transition-colors">
                Save up to 70%
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Instead of paying for an entire empty truck return trip, pay strictly for the cubic volume or tonnage your payload occupies through AI space sharing.
              </p>
            </div>

            {/* Savings Comparison Micro-Visual */}
            <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Traditional Solo Freight Rate</span>
                <span className="text-slate-400 line-through font-mono">₹19,420</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-[#FF7A00] flex items-center gap-1">
                  Share Truck Shared Fleet Rate
                </span>
                <span className="text-emerald-400 font-mono text-base">₹7,860</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-[#FF7A00] h-full w-[38%]" />
              </div>
            </div>
          </div>

          {/* Bento Card 2: AI Route Matching */}
          <div className="rounded-3xl bg-[#0F284B]/80 border border-slate-700/70 p-8 backdrop-blur-xl shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all group flex flex-col justify-between">
            <div>
              <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 w-fit mb-6">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FF7A00] transition-colors">
                AI Route Matching
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Predictive algorithms automatically pair return trucks with instant load requests across 2,500+ Indian pincodes in real time.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-blue-400 font-semibold">
              <span>99.4% Match Accuracy</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Bento Card 3: Verified Drivers */}
          <div className="rounded-3xl bg-[#0F284B]/80 border border-slate-700/70 p-8 backdrop-blur-xl shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all group flex flex-col justify-between">
            <div>
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 w-fit mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                Verified Drivers
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Biometric KYC, police verification, driving history checks, and vehicle fitness checks for every single driver on the network.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-emerald-400 font-semibold">
              <span>100% Background Screened</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Bento Card 4: Real-Time GPS Tracking */}
          <div className="rounded-3xl bg-[#0F284B]/80 border border-slate-700/70 p-8 backdrop-blur-xl shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all group flex flex-col justify-between">
            <div>
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 w-fit mb-6">
                <Navigation2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Real-Time GPS Tracking
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Sub-second telemetry telemetry feed, geofenced alerts, speed monitoring, and shareable live tracking links for clients.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-amber-400 font-semibold">
              <span>Sub-second Latency Feed</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Bento Card 5: Lower Carbon Emissions */}
          <div className="rounded-3xl bg-[#0F284B]/80 border border-slate-700/70 p-8 backdrop-blur-xl shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all group flex flex-col justify-between">
            <div>
              <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 w-fit mb-6">
                <Leaf className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
                Lower Carbon Emissions
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Consolidating LTL (Less-Than-Truckload) shipments reduces diesel combustion and empty haul emissions by up to 65%.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-teal-400 font-semibold">
              <span>Verified ESG Impact</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Bento Card 6: Digital Documentation */}
          <div className="rounded-3xl bg-[#0F284B]/80 border border-slate-700/70 p-8 backdrop-blur-xl shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all group flex flex-col justify-between">
            <div>
              <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 w-fit mb-6">
                <FileCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                Digital Documentation
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Automated e-way bill generation, instant e-signatures, photo-based Proof of Delivery (POD), and GST tax invoices.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-indigo-400 font-semibold">
              <span>100% Paperless Flow</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Bento Card 7: Dynamic Pricing (2-column on md) */}
          <div className="md:col-span-2 rounded-3xl bg-[#0F284B]/80 border border-slate-700/70 p-8 backdrop-blur-xl shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  <BarChart3 className="w-8 h-8" />
                </div>
                <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
                  <Clock className="w-8 h-8" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    Dynamic Pricing
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Transparent spot freight pricing driven by real-time corridor capacity, diesel indices, and seasonality. No hidden surcharges.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-rose-400 transition-colors">
                    24×7 Business Support
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Dedicated freight control room managers and ground response teams monitoring high-value cargo around the clock.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono">Live Freight Index: Active</span>
              <span className="text-[#FF7A00] font-bold">24×7 Dedicated Control Room</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
