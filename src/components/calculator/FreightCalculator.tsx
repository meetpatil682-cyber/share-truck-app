import React, { useState, useMemo } from "react";
import { Calculator, ArrowRight, MapPin, Scale, Truck, Package, Calendar, Sparkles, Fuel, TreePine, Clock, ShieldCheck, Check, Map as MapIcon } from "lucide-react";
import { INDIAN_CITIES, TRUCK_TYPES, GOODS_TYPES } from "../../data/cities";
import { FreightQuoteResult } from "../../types";
import { GoogleRouteMap } from "../maps/GoogleRouteMap";

interface FreightCalculatorProps {
  onProceedToBooking: (quote: FreightQuoteResult) => void;
}

export const FreightCalculator: React.FC<FreightCalculatorProps> = ({ onProceedToBooking }) => {
  const [pickupCity, setPickupCity] = useState("Mumbai");
  const [pickupPin, setPickupPin] = useState("400001");
  const [destinationCity, setDestinationCity] = useState("Pune");
  const [destinationPin, setDestinationPin] = useState("411001");
  const [weightKg, setWeightKg] = useState(2500);
  const [goodsType, setGoodsType] = useState(GOODS_TYPES[0]);
  const [truckType, setTruckType] = useState(TRUCK_TYPES[0].id);
  const [preferredDate, setPreferredDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );

  // Autocomplete state
  const [pickupSearch, setPickupSearch] = useState("Mumbai");
  const [showPickupList, setShowPickupList] = useState(false);
  const [destSearch, setDestSearch] = useState("Pune");
  const [showDestList, setShowDestList] = useState(false);

  const filteredPickupCities = useMemo(() => {
    return INDIAN_CITIES.filter((c) =>
      c.name.toLowerCase().includes(pickupSearch.toLowerCase()) ||
      c.pinCodes.some((pin) => pin.includes(pickupSearch))
    );
  }, [pickupSearch]);

  const filteredDestCities = useMemo(() => {
    return INDIAN_CITIES.filter((c) =>
      c.name.toLowerCase().includes(destSearch.toLowerCase()) ||
      c.pinCodes.some((pin) => pin.includes(destSearch))
    );
  }, [destSearch]);

  // Selected Truck Config
  const selectedTruck = useMemo(() => {
    return TRUCK_TYPES.find((t) => t.id === truckType) || TRUCK_TYPES[0];
  }, [truckType]);

  // Dynamic Freight Calculation Engine
  const calculationResult: FreightQuoteResult = useMemo(() => {
    const pickupObj = INDIAN_CITIES.find((c) => c.name === pickupCity) || INDIAN_CITIES[0];
    const destObj = INDIAN_CITIES.find((c) => c.name === destinationCity) || INDIAN_CITIES[1];

    // Distance calculation based on lat/lng or fallback
    const R = 6371; // Radius of the Earth in km
    const dLat = ((destObj.lat - pickupObj.lat) * Math.PI) / 180;
    const dLon = ((destObj.lng - pickupObj.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((pickupObj.lat * Math.PI) / 180) *
        Math.cos((destObj.lat * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const rawDistanceKm = Math.round(R * c * 1.32); // Highway factor 1.32
    const distanceKm = Math.max(rawDistanceKm, 120);

    const basePerKm = selectedTruck.basePerKm;
    const weightFactor = Math.max(weightKg / 2000, 0.8);

    const traditionalCost = Math.round(distanceKm * basePerKm * weightFactor);
    const discount = selectedTruck.spaceDiscountRatio; // e.g. 68% space sharing optimization
    const shareTruckCost = Math.round(traditionalCost * (1 - discount));
    const savings = traditionalCost - shareTruckCost;
    const savingsPercent = Math.round((savings / traditionalCost) * 100);

    const fuelSavedLiters = Math.round(distanceKm * 0.19);
    const co2SavedKg = Math.round(fuelSavedLiters * 2.68);
    const estimatedHours = Math.max(Math.round(distanceKm / 52 + 2), 3);

    return {
      pickupCity,
      destinationCity,
      distanceKm,
      traditionalCost,
      shareTruckCost,
      savings,
      savingsPercent,
      fuelSavedLiters,
      co2SavedKg,
      estimatedHours,
      truckType: selectedTruck.name,
      goodsType,
      weightKg,
      preferredDate,
    };
  }, [pickupCity, destinationCity, weightKg, goodsType, selectedTruck, preferredDate]);

  return (
    <section id="calculator" className="py-24 bg-[#0B1F3A] relative overflow-hidden">
      
      {/* Background Accent Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#FF7A00] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Instant AI Freight Rate Engine</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
            See How Much You Can Save
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Compare traditional solo freight costs against Share Truck’s optimized space-sharing pricing in real time.
          </p>
        </div>

        {/* Main Grid: Inputs Left vs Glass Results Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-7 bg-[#0F284B]/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-700/60">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#FF7A00]" />
                Shipment Parameters
              </h3>
              <span className="text-xs text-slate-400">All India Coverage • 2,500+ Pincodes</span>
            </div>

            {/* Pickup & Destination Inputs with Autocomplete */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Pickup City Field */}
              <div className="relative">
                <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FF7A00]" />
                  Pickup City / PIN
                </label>
                <input
                  type="text"
                  value={pickupSearch}
                  onChange={(e) => {
                    setPickupSearch(e.target.value);
                    setShowPickupList(true);
                  }}
                  onFocus={() => setShowPickupList(true)}
                  placeholder="Type city or PIN (e.g. Mumbai)"
                  className="w-full bg-slate-800/90 border border-slate-700 focus:border-[#FF7A00] text-white text-sm rounded-xl px-4 py-3 outline-none transition-colors"
                />

                {/* Pickup Dropdown */}
                {showPickupList && (
                  <div className="absolute left-0 right-0 mt-1 bg-[#0B1F3A] border border-slate-700 rounded-xl shadow-2xl z-50 max-h-48 overflow-y-auto py-1">
                    {filteredPickupCities.map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => {
                          setPickupCity(city.name);
                          setPickupPin(city.pinCodes[0]);
                          setPickupSearch(`${city.name} (${city.pinCodes[0]})`);
                          setShowPickupList(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-slate-800 text-xs text-slate-200 flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-white">{city.name}</span>
                          <span className="text-slate-400 ml-1">({city.state})</span>
                        </div>
                        <span className="font-mono text-[10px] text-orange-400">
                          PIN: {city.pinCodes[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Destination City Field */}
              <div className="relative">
                <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  Destination City / PIN
                </label>
                <input
                  type="text"
                  value={destSearch}
                  onChange={(e) => {
                    setDestSearch(e.target.value);
                    setShowDestList(true);
                  }}
                  onFocus={() => setShowDestList(true)}
                  placeholder="Type city or PIN (e.g. Pune)"
                  className="w-full bg-slate-800/90 border border-slate-700 focus:border-[#FF7A00] text-white text-sm rounded-xl px-4 py-3 outline-none transition-colors"
                />

                {/* Dest Dropdown */}
                {showDestList && (
                  <div className="absolute left-0 right-0 mt-1 bg-[#0B1F3A] border border-slate-700 rounded-xl shadow-2xl z-50 max-h-48 overflow-y-auto py-1">
                    {filteredDestCities.map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => {
                          setDestinationCity(city.name);
                          setDestinationPin(city.pinCodes[0]);
                          setDestSearch(`${city.name} (${city.pinCodes[0]})`);
                          setShowDestList(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-slate-800 text-xs text-slate-200 flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-white">{city.name}</span>
                          <span className="text-slate-400 ml-1">({city.state})</span>
                        </div>
                        <span className="font-mono text-[10px] text-emerald-400">
                          PIN: {city.pinCodes[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Cargo Weight Slider / Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-blue-400" />
                  Cargo Payload Weight
                </label>
                <span className="text-[#FF7A00] font-bold font-mono text-sm">
                  {weightKg >= 1000 ? `${(weightKg / 1000).toFixed(1)} Tons` : `${weightKg} Kg`}
                </span>
              </div>

              <input
                type="range"
                min="200"
                max="18000"
                step="100"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full accent-[#FF7A00] cursor-pointer h-2 bg-slate-800 rounded-lg"
              />

              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>200 Kg (Light)</span>
                <span>5,000 Kg</span>
                <span>18,000 Kg (Full Truck)</span>
              </div>
            </div>

            {/* Goods Type & Preferred Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-purple-400" />
                  Goods Category
                </label>
                <select
                  value={goodsType}
                  onChange={(e) => setGoodsType(e.target.value)}
                  className="w-full bg-slate-800/90 border border-slate-700 focus:border-[#FF7A00] text-white text-sm rounded-xl px-4 py-3 outline-none"
                >
                  {GOODS_TYPES.map((g) => (
                    <option key={g} value={g} className="bg-[#0B1F3A]">
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  Preferred Dispatch Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-slate-800/90 border border-slate-700 focus:border-[#FF7A00] text-white text-sm rounded-xl px-4 py-3 outline-none"
                />
              </div>

            </div>

            {/* Truck Type Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-amber-500" />
                Select Preferred Truck Category
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TRUCK_TYPES.map((truck) => (
                  <button
                    key={truck.id}
                    type="button"
                    onClick={() => setTruckType(truck.id)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
                      truckType === truck.id
                        ? "bg-[#FF7A00]/10 border-[#FF7A00] text-white ring-1 ring-[#FF7A00]"
                        : "bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span className="text-2xl">{truck.icon}</span>
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold truncate">{truck.name}</div>
                      <div className="text-[10px] text-slate-400">Max: {truck.capacity}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Route Preview Google Map */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                  <MapIcon className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>Google Maps Route Corridor</span>
                </span>
                <span className="font-mono text-[#FF7A00] font-bold">{calculationResult.distanceKm} km highway distance</span>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-800">
                <GoogleRouteMap
                  pickupCity={pickupCity}
                  destinationCity={destinationCity}
                  height="220px"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Premium Glass Results Box */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="relative rounded-3xl bg-gradient-to-b from-[#0F284B] to-[#0B1F3A] border-2 border-[#FF7A00]/60 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-6 text-white shadow-orange-500/10">
              
              {/* Savings Badge Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/60">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-extrabold border border-emerald-500/30">
                    SAVE {calculationResult.savingsPercent}% INSTANTLY
                  </span>
                </div>
                <span className="text-xs text-slate-400">Guaranteed Spot Price</span>
              </div>

              {/* Cost Comparison Cards */}
              <div className="space-y-4">
                
                {/* Traditional Transport */}
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Traditional Solo Freight</div>
                    <div className="text-[11px] text-slate-400">Full vehicle rate charge</div>
                  </div>
                  <div className="text-xl font-bold font-mono text-slate-400 line-through">
                    ₹{calculationResult.traditionalCost.toLocaleString("en-IN")}
                  </div>
                </div>

                {/* Share Truck Price */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-transparent border border-orange-500/50 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-extrabold text-[#FF7A00]">Share Truck Shared Rate</div>
                    <div className="text-[11px] text-slate-300">Space optimized return trip</div>
                  </div>
                  <div className="text-3xl font-extrabold font-sans text-white">
                    ₹{calculationResult.shareTruckCost.toLocaleString("en-IN")}
                  </div>
                </div>

                {/* You Save Highlight Banner */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                      You Save Total
                    </div>
                    <div className="text-2xl font-extrabold text-emerald-400 font-sans">
                      ₹{calculationResult.savings.toLocaleString("en-IN")}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                </div>

              </div>

              {/* Sub-Metrics: Fuel Saved, Carbon Reduced, Estimated Delivery Time */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700/60 text-center">
                
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                  <Fuel className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                  <div className="text-[10px] text-slate-400 font-medium">Fuel Saved</div>
                  <div className="text-sm font-bold text-white font-mono">{calculationResult.fuelSavedLiters} L</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                  <TreePine className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                  <div className="text-[10px] text-slate-400 font-medium">Carbon Reduced</div>
                  <div className="text-sm font-bold text-emerald-300 font-mono">{calculationResult.co2SavedKg} kg</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                  <Clock className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                  <div className="text-[10px] text-slate-400 font-medium">Delivery Time</div>
                  <div className="text-sm font-bold text-white font-mono">~{calculationResult.estimatedHours} Hours</div>
                </div>

              </div>

              {/* Proceed to Booking CTA */}
              <button
                onClick={() => onProceedToBooking(calculationResult)}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FF7A00] to-amber-500 text-white font-extrabold text-base shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Instant Booking & Payment</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Hidden Fees • Guaranteed Driver Allocation</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
