import React from "react";
import { ArrowRight, Play, ShieldCheck, Zap, Navigation, TrendingUp, Leaf, CheckCircle2, Star } from "lucide-react";
import { LogisticsNetworkCanvas } from "../common/LogisticsNetworkCanvas";
import { TruckTelemetry } from "../../types";

interface HeroSectionProps {
  onStartShipping: () => void;
  onWatchDemo: () => void;
  heroTruckData: TruckTelemetry;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartShipping,
  onWatchDemo,
  heroTruckData,
}) => {
  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen bg-[#0B1F3A] overflow-hidden flex items-center justify-center py-12 lg:py-0">
      
      {/* Background Interactive Logistics Network Canvas */}
      <LogisticsNetworkCanvas particleCount={55} />

      {/* Decorative Gradient Overlays */}
      <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/12 w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 backdrop-blur-md shadow-md">
              <span className="flex h-2 w-2 rounded-full bg-[#FF7A00] animate-ping" />
              <span className="text-xs font-semibold tracking-wide text-slate-200">
                Move Freight Smarter. Not Harder.
              </span>
              <span className="text-xs text-slate-400 font-normal">| AI Space Sharing</span>
            </div>

            {/* Huge Bold Headlines */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] font-sans">
              Move Freight <span className="text-[#FF7A00]">Smarter.</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
                Not Harder.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal max-w-2xl leading-relaxed">
              Share Truck helps businesses reduce logistics costs by intelligently matching shipments with available truck space across India.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              
              {/* 🟧 Start Shipping Button */}
              <button
                onClick={onStartShipping}
                className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-[#FF7A00] via-orange-500 to-amber-500 text-white font-bold text-base shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>🟧 Start Shipping</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>

              {/* ⬜ Watch Demo Button */}
              <button
                onClick={onWatchDemo}
                className="group px-8 py-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white font-semibold text-base border border-slate-700/80 hover:border-slate-500 transition-all flex items-center justify-center gap-3 cursor-pointer shadow-lg backdrop-blur-md"
              >
                <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#FF7A00] text-white flex items-center justify-center transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span>⬜ Watch Demo</span>
              </button>
            </div>

            {/* Trusted Social Proof */}
            <div className="pt-4 flex items-center gap-4 border-t border-slate-800/80">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm font-semibold text-slate-300">
                ★★★★★ <span className="text-white font-bold">Trusted by 3,500+ Businesses</span>
              </p>
            </div>

          </div>

          {/* Right Side Column: Floating Logistics Dashboard */}
          <div className="lg:col-span-5 relative">
            
            {/* Glowing Backdrop halo */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF7A00] to-blue-600 rounded-3xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity" />

            {/* Premium Glass Dashboard Card */}
            <div className="relative rounded-2xl bg-[#0F284B]/90 border border-slate-700/80 p-6 backdrop-blur-2xl shadow-2xl space-y-6 text-slate-100">
              
              {/* Header Telemetry Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/60">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-[#FF7A00]">
                    <Navigation className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      ACTIVE TELEMETRY HUB
                    </div>
                    <div className="text-lg font-bold text-white font-mono">
                      Truck #{heroTruckData.truckNumber}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>{heroTruckData.driverStatus}</span>
                </div>
              </div>

              {/* Route & Progress Visual */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Current Route</span>
                  <span className="font-bold text-white font-sans">{heroTruckData.routeLabel}</span>
                </div>

                {/* Animated Route Line */}
                <div className="relative w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-500 via-[#FF7A00] to-emerald-400 rounded-full transition-all duration-1000 relative"
                    style={{ width: `${heroTruckData.progressPercent}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-lg shadow-orange-500" />
                  </div>
                </div>

                <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                  <span>Mumbai (JNPT Hub)</span>
                  <span>{heroTruckData.progressPercent}% Complete</span>
                  <span>Pune (Chakan)</span>
                </div>
              </div>

              {/* Metric Grid Pills */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                
                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">ETA</div>
                    <div className="text-base font-bold text-white font-sans">{heroTruckData.eta}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">Savings</div>
                    <div className="text-base font-bold text-emerald-400 font-sans">
                      ₹{heroTruckData.savingsAmount.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">CO₂ Saved</div>
                    <div className="text-base font-bold text-teal-300 font-sans">{heroTruckData.co2SavedKg} kg</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-500/10 text-[#FF7A00]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-400">Driver</div>
                    <div className="text-xs font-bold text-slate-200 truncate">{heroTruckData.driverName}</div>
                    <div className="text-[10px] text-amber-400">★ 4.9 Verified</div>
                  </div>
                </div>

              </div>

              {/* Driver Live Speed Pulse Footer */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF7A00] animate-ping" />
                  <span className="font-mono text-slate-200">Current Location:</span>
                </div>
                <span className="font-semibold text-white truncate max-w-[200px]" title={heroTruckData.currentLocationName}>
                  {heroTruckData.currentLocationName}
                </span>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
};
