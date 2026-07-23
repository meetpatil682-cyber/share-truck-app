import React from "react";
import { Truck, ShieldCheck, Mail, ArrowRight, MapPin, Phone, ExternalLink } from "lucide-react";

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="bg-[#05101E] text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF7A00] text-white flex items-center justify-center font-bold shadow-lg shadow-orange-500/20">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                Share <span className="text-[#FF7A00]">Truck</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 max-w-sm font-normal leading-relaxed">
              Move Freight Smarter. Not Harder. India's premier AI-powered shared truck platform connecting shippers with available return truck capacity.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>GSTIN: 27AABCS9201F1Z8 • ISO 27001 Certified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Navigation</div>
            <ul className="space-y-2 text-xs">
              {["home", "features", "calculator", "tracking", "sustainability", "portals", "pricing"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => onNavigateSection(link)}
                    className="hover:text-[#FF7A00] transition-colors capitalize text-slate-400"
                  >
                    {link === "features" ? "Solutions" : link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Active Freight Hubs */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Major Corridors</div>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-[#FF7A00]" /> Mumbai → Pune Express</li>
              <li className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-[#FF7A00]" /> Delhi NCR → Jaipur</li>
              <li className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-[#FF7A00]" /> Bengaluru → Chennai</li>
              <li className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-[#FF7A00]" /> Ahmedabad → Surat</li>
              <li className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-[#FF7A00]" /> Hyderabad → Vijayawada</li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Freight Support</div>
            <div className="text-xs text-slate-400 space-y-1 font-mono">
              <div>24x7 Control Room</div>
              <div className="text-white font-bold">+91 1800 920 4820</div>
              <div>support@sharetruck.in</div>
            </div>

            <div className="pt-2">
              <div className="text-[11px] font-bold text-slate-300 mb-1">Freight Index Newsletter</div>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter business email"
                  className="bg-slate-800 border border-slate-700 text-xs rounded-lg px-3 py-2 text-white outline-none w-full"
                />
                <button className="bg-[#FF7A00] text-white p-2 rounded-lg hover:bg-orange-600">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© {new Date().getFullYear()} Share Truck Logistics Pvt Ltd. All rights reserved.</div>
          <div className="flex gap-6">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Freight Transport</span>
            <span className="hover:text-slate-300 cursor-pointer">Carrier Standards</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
