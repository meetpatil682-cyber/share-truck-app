import React from "react";
import { Globe, Zap, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export const SustainabilitySection: React.FC = () => {
  return (
    <section id="sustainability" className="py-24 bg-[#08182D] relative overflow-hidden">
      
      {/* Dark Premium Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Impact Narrative */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ESG & Environmental Impact</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans leading-tight">
              Every Shared Trip <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
                Makes India Greener
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Over 40% of commercial trucks running on Indian highways travel empty on return legs, wasting millions of liters of diesel and inflating logistics overhead.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              By intelligently matching empty return trucks with verified shipper payloads, Share Truck optimizes space utilization, slashes fuel burn, and accelerates India's green logistics transition.
            </p>

            {/* Impact Feature Highlights */}
            <div className="space-y-3 pt-2">
              
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 mt-0.5">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Empty Mileage Reduction Algorithm</h4>
                  <p className="text-xs text-slate-400">
                    Directly eliminates empty backhaul legs across major freight corridors.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">ISO 14064 Verified Carbon Certificate</h4>
                  <p className="text-xs text-slate-400">
                    Download verified CO₂ reduction certificates for corporate ESG auditing.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Earth / India Logistics Globe Illustration & Animated Stats */}
          <div className="lg:col-span-6 relative">
            
            {/* Earth Vector Graphic Canvas Card */}
            <div className="relative rounded-3xl bg-[#0F284B]/90 border border-slate-700/80 p-8 backdrop-blur-2xl shadow-2xl space-y-8 overflow-hidden">
              
              {/* Globe Visual Element */}
              <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
                
                {/* Orbiting Atmosphere Ring */}
                <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20 animate-spin" style={{ animationDuration: "25s" }} />
                <div className="absolute -inset-4 rounded-full border border-dashed border-emerald-400/30 animate-spin" style={{ animationDuration: "40s" }} />

                {/* Earth Sphere Graphic */}
                <div className="w-52 h-52 rounded-full bg-gradient-to-tr from-emerald-950 via-teal-900 to-emerald-600 p-1 shadow-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-400/20 via-transparent to-black" />
                  
                  {/* Vector Map Nodes */}
                  <div className="text-emerald-300/40 text-8xl font-black select-none tracking-widest font-mono">
                    INDIA
                  </div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 rounded-2xl bg-[#0B1F3A]/90 border border-emerald-500/40 text-emerald-400 shadow-2xl">
                  <Globe className="w-8 h-8 animate-pulse" />
                </div>
              </div>

              {/* Animated ESG Statistics Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/60">
                
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Fuel Saved
                  </div>
                  <div className="text-2xl font-extrabold text-amber-400 font-sans mt-1">
                    1.8M Liters
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Diesel combustion averted</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Trees Protected
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-400 font-sans mt-1">
                    142,000+
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Equivalent forest offset</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Empty Trips Eliminated
                  </div>
                  <div className="text-2xl font-extrabold text-teal-300 font-sans mt-1">
                    68.4%
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Backhaul return efficiency</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    CO₂ Reduced
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-400 font-sans mt-1">
                    4,842 Tons
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Carbon dioxide footprint</div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
