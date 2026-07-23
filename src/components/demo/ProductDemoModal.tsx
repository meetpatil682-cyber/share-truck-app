import React from "react";
import { X, Play, ShieldCheck, Cpu, ArrowRight, CheckCircle2 } from "lucide-react";

interface ProductDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartShipping: () => void;
}

export const ProductDemoModal: React.FC<ProductDemoModalProps> = ({
  isOpen,
  onClose,
  onStartShipping,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl bg-[#0B1F3A] border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#08182D] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#FF7A00]" />
            <h3 className="text-base font-bold text-white">Share Truck AI Matching Engine Demo</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demo Video Simulation Container */}
        <div className="p-6 space-y-6">
          
          <div className="relative rounded-2xl bg-[#05101E] border border-slate-800 overflow-hidden aspect-video flex items-center justify-center group shadow-2xl">
            
            {/* Background Simulated Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(#FF7A00_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />

            <div className="relative z-10 text-center space-y-4 max-w-md p-6 bg-[#0B1F3A]/90 rounded-2xl border border-slate-700 backdrop-blur-xl">
              <div className="w-16 h-16 rounded-full bg-[#FF7A00]/20 border border-[#FF7A00] text-[#FF7A00] flex items-center justify-center mx-auto shadow-lg shadow-orange-500/30">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>

              <h4 className="text-xl font-extrabold text-white">
                Interactive Shared Freight Platform
              </h4>

              <p className="text-xs text-slate-300">
                Watch how our neural route algorithm pairs return trucks with payloads in under 300 milliseconds.
              </p>

              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>2,500+ Active Corridors Live</span>
              </div>
            </div>

          </div>

          {/* Key Tech Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="font-bold text-white mb-1">1. Manifest Ingestion</div>
              <p className="text-slate-400 text-[11px]">
                Shippers input pickup/destination, weight, and delivery timeline.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="font-bold text-white mb-1">2. AI Space Allocation</div>
              <p className="text-slate-400 text-[11px]">
                Matches empty return truck legs to slash costs by up to 70%.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="font-bold text-white mb-1">3. Sub-Second Telemetry</div>
              <p className="text-slate-400 text-[11px]">
                Uber-grade GPS tracking, e-way bills, and digital POD confirmation.
              </p>
            </div>

          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => {
                onClose();
                onStartShipping();
              }}
              className="px-6 py-3 rounded-xl bg-[#FF7A00] hover:bg-orange-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-orange-500/20"
            >
              <span>Start Shipping Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
