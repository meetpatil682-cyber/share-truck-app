import React, { useState, useEffect } from "react";
import { Navigation, Phone, Star, Gauge, ShieldCheck, AlertCircle, Play, Pause, RefreshCw, CheckCircle2, MessageSquare, ExternalLink, Map as MapIcon } from "lucide-react";
import { TruckTelemetry } from "../../types";
import { GoogleRouteMap } from "../maps/GoogleRouteMap";

interface UberLiveTrackingProps {
  telemetry: TruckTelemetry;
  onOpenChat: () => void;
  onSimulateDelay: () => void;
}

export const UberLiveTracking: React.FC<UberLiveTrackingProps> = ({
  telemetry,
  onOpenChat,
  onSimulateDelay,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentProgress, setCurrentProgress] = useState(telemetry.progressPercent);
  const [currentSpeed, setCurrentSpeed] = useState(telemetry.speedKm);
  const [mapMode, setMapMode] = useState<"google" | "telemetry">("google");

  // Live simulation ticker for moving truck on map
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentProgress((prev) => {
        if (prev >= 98) return 15;
        return prev + 0.5;
      });

      // Random speed fluctuations
      setCurrentSpeed(Math.floor(58 + Math.random() * 12));
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section id="tracking" className="py-24 bg-[#05101E] relative overflow-hidden border-t border-slate-800">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00] text-xs font-bold uppercase tracking-wider mb-3">
              <Navigation className="w-3.5 h-3.5 animate-pulse" />
              <span>Uber-Grade Telemetry HUD</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
              Sub-Second Live Tracking
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Watch truck movement, driver telemetry, highway traffic, and geofence updates in real time.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center">
              <button
                onClick={() => setMapMode("google")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  mapMode === "google"
                    ? "bg-[#FF7A00] text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Google Maps API</span>
              </button>
              <button
                onClick={() => setMapMode("telemetry")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  mapMode === "telemetry"
                    ? "bg-[#FF7A00] text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Radar HUD</span>
              </button>
            </div>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 flex items-center gap-2"
            >
              {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
              <span>{isPlaying ? "Pause" : "Resume"}</span>
            </button>

            <button
              onClick={onSimulateDelay}
              className="px-4 py-2 rounded-xl bg-orange-500/20 hover:bg-orange-500/30 text-[#FF7A00] font-semibold text-xs border border-orange-500/40 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Simulate Delay</span>
            </button>
          </div>
        </div>

        {/* Uber Style Map Canvas & Telemetry Overlay Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Map View Column */}
          <div className="lg:col-span-8 relative rounded-3xl bg-[#091B33] border border-slate-800 overflow-hidden min-h-[520px] flex flex-col justify-between p-4 sm:p-6 shadow-2xl">
            
            {mapMode === "google" ? (
              <div className="w-full h-full min-h-[460px] relative rounded-2xl overflow-hidden">
                <GoogleRouteMap
                  pickupCity="Mumbai"
                  destinationCity="Pune"
                  truckNumber={telemetry.truckNumber}
                  speedKm={currentSpeed}
                  height="100%"
                />
              </div>
            ) : (
              <>
                {/* Custom Dark Vector Map Graphic */}
                <div className="absolute inset-0 bg-[#071324] opacity-90">
                  
                  {/* Grid Roads */}
                  <svg className="w-full h-full opacity-30" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Glowing Highway Path */}
                    <path
                      d="M 60 380 Q 250 180 500 240 T 800 120"
                      fill="none"
                      stroke="#FF7A00"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 60 380 Q 250 180 500 240 T 800 120"
                      fill="none"
                      stroke="rgba(255, 122, 0, 0.3)"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Waypoint Markers */}
                  <div className="absolute left-[8%] top-[72%] flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#FF7A00] ring-8 ring-orange-500/20 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                    <span className="text-xs font-bold text-white bg-slate-900/90 px-2 py-1 rounded-md border border-slate-700">
                      Mumbai JNPT
                    </span>
                  </div>

                  <div className="absolute right-[12%] top-[22%] flex items-center gap-2">
                    <span className="text-xs font-bold text-white bg-slate-900/90 px-2 py-1 rounded-md border border-slate-700">
                      Pune Chakan
                    </span>
                    <div className="w-4 h-4 rounded-full bg-emerald-400 ring-8 ring-emerald-500/20 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  </div>

                  {/* Animated Live Truck Marker */}
                  <div 
                    className="absolute transition-all duration-1000 z-20"
                    style={{
                      left: `${Math.min(10 + currentProgress * 0.78, 85)}%`,
                      top: `${Math.min(72 - currentProgress * 0.52, 60)}%`,
                    }}
                  >
                    <div className="relative group">
                      
                      {/* Radar pulse ring */}
                      <div className="absolute -inset-4 rounded-full bg-orange-500/30 animate-ping" />

                      {/* Truck Marker Icon Bubble */}
                      <div className="relative px-3 py-2 rounded-2xl bg-gradient-to-r from-[#FF7A00] to-amber-500 text-white font-extrabold text-xs shadow-2xl flex items-center gap-2 border-2 border-white">
                        <span className="text-lg">🚛</span>
                        <div>
                          <div className="text-[10px] uppercase font-mono text-amber-100">ON ROUTE</div>
                          <div>{telemetry.truckNumber}</div>
                        </div>
                      </div>

                      {/* Speed Popup tag */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1 rounded-md bg-slate-900/90 text-emerald-400 font-mono text-[10px] font-bold border border-slate-700 whitespace-nowrap shadow-lg">
                        ⚡ {currentSpeed} km/h • GPS Live
                      </div>

                    </div>
                  </div>

                </div>

                {/* Map Header Floating Overlay */}
                <div className="relative z-10 flex items-center justify-between bg-slate-900/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                    <div>
                      <div className="text-xs font-semibold text-slate-400">GEOFENCE TELEMETRY</div>
                      <div className="text-sm font-bold text-white">{telemetry.currentLocationName}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs text-orange-400 bg-orange-500/10 px-3 py-1.5 rounded-lg border border-orange-500/20">
                    <Gauge className="w-4 h-4" />
                    <span>{currentSpeed} KM/H</span>
                  </div>
                </div>
              </>
            )}

            {/* Map Bottom Telemetry Stats Overlay */}
            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-800 mt-auto">
              
              <div>
                <div className="text-[10px] font-medium text-slate-400">Live Speed</div>
                <div className="text-sm font-bold text-white font-mono">{currentSpeed} km/h</div>
              </div>

              <div>
                <div className="text-[10px] font-medium text-slate-400">Traffic Condition</div>
                <div className="text-sm font-bold text-emerald-400">{telemetry.trafficStatus}</div>
              </div>

              <div>
                <div className="text-[10px] font-medium text-slate-400">Estimated Reaching</div>
                <div className="text-sm font-bold text-amber-400">{telemetry.eta}</div>
              </div>

              <div>
                <div className="text-[10px] font-medium text-slate-400">CO₂ Footprint Saved</div>
                <div className="text-sm font-bold text-teal-300 font-mono">{telemetry.co2SavedKg} kg</div>
              </div>

            </div>

          </div>

          {/* Right Column: Driver Profile & Live Shipment Status */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Uber Driver Profile Card */}
            <div className="rounded-3xl bg-[#0F284B]/90 border border-slate-700/80 p-6 backdrop-blur-xl shadow-2xl space-y-6">
              
              <div className="flex items-center gap-4">
                <img
                  src={telemetry.driverPhoto}
                  alt={telemetry.driverName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#FF7A00] shadow-md"
                />
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Verified Driver Partner</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{telemetry.driverName}</h3>
                  <div className="flex items-center gap-2 text-xs mt-0.5">
                    <span className="text-amber-400 font-bold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {telemetry.driverRating}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-300">{telemetry.totalTrips} Trips Delivered</span>
                  </div>
                </div>
              </div>

              {/* Truck Info Details */}
              <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Vehicle Number</span>
                  <span className="font-mono font-bold text-white">{telemetry.truckNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Vehicle Type</span>
                  <span className="font-medium text-slate-200">{telemetry.truckType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Driver Contact</span>
                  <span className="font-mono text-orange-400">{telemetry.driverPhone}</span>
                </div>
              </div>

              {/* Action Buttons: Phone & Chat */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${telemetry.driverPhone}`}
                  className="py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call Driver</span>
                </a>

                <button
                  onClick={onOpenChat}
                  className="py-3 rounded-xl bg-[#FF7A00] hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Driver Chat</span>
                </button>
              </div>

            </div>

            {/* Live Shipment Status Timeline Card */}
            <div className="rounded-3xl bg-[#0F284B]/90 border border-slate-700/80 p-6 backdrop-blur-xl shadow-2xl space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider text-slate-300">
                Shipment Status Timeline
              </h4>

              <div className="space-y-4 relative pl-6 border-l-2 border-slate-700/80">
                
                <div className="relative">
                  <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#0F284B] flex items-center justify-center text-[10px] text-black font-bold">
                    ✓
                  </span>
                  <div className="text-xs font-bold text-white">Picked Up at JNPT Port</div>
                  <div className="text-[10px] text-slate-400">09:30 AM • OTP Verified</div>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#0F284B] flex items-center justify-center text-[10px] text-black font-bold">
                    ✓
                  </span>
                  <div className="text-xs font-bold text-white">Khopoli Toll Cleared</div>
                  <div className="text-[10px] text-slate-400">11:15 AM • FASTag Auto Clearance</div>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#FF7A00] ring-4 ring-orange-500/20 border-2 border-[#0F284B]" />
                  <div className="text-xs font-bold text-[#FF7A00]">In Transit (Expressway)</div>
                  <div className="text-[10px] text-slate-300">Passing Lonavala Ghat Pass</div>
                </div>

                <div className="relative opacity-50">
                  <span className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-slate-700 border-2 border-[#0F284B]" />
                  <div className="text-xs font-bold text-slate-300">Out for Delivery</div>
                  <div className="text-[10px] text-slate-400">Chakan Industrial Zone, Pune</div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
