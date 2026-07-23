import React, { useState, useEffect, useRef } from "react";
import { APIProvider, Map, AdvancedMarker, useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import { Navigation, MapPin, Key, ExternalLink, RefreshCw, AlertTriangle, ShieldCheck } from "lucide-react";

interface GoogleRouteMapProps {
  pickupCity: string;
  destinationCity: string;
  truckPosition?: { lat: number; lng: number };
  truckNumber?: string;
  speedKm?: number;
  height?: string;
}

const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Pune: { lat: 18.5204, lng: 73.8567 },
  Delhi: { lat: 28.6139, lng: 77.209 },
  Jaipur: { lat: 26.9124, lng: 75.7873 },
  Bengaluru: { lat: 12.9716, lng: 77.5946 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714 },
  Surat: { lat: 21.1702, lng: 72.8311 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Vijayawada: { lat: 16.5062, lng: 80.648 },
  Kolkata: { lat: 22.5726, lng: 88.3639 },
};

function RouteRenderer({
  origin,
  destination,
}: {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
}) {
  const map = useMap();
  const routesLib = useMapsLibrary("routes");
  const polylineRef = useRef<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map) return;

    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }

    if (routesLib && (window as any).google?.maps?.DirectionsService) {
      try {
        const directionsService = new routesLib.DirectionsService();
        directionsService.route(
          {
            origin,
            destination,
            travelMode: google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status === google.maps.DirectionsStatus.OK && result && map) {
              const route = result.routes[0];
              if (route && route.overview_path) {
                const polyline = new google.maps.Polyline({
                  path: route.overview_path,
                  strokeColor: "#FF7A00",
                  strokeWeight: 5,
                  strokeOpacity: 0.9,
                  map,
                });
                polylineRef.current = polyline;

                if (route.bounds) {
                  map.fitBounds(route.bounds, { top: 40, right: 40, bottom: 40, left: 40 });
                }
              }
            } else {
              const polyline = new google.maps.Polyline({
                path: [origin, destination],
                strokeColor: "#FF7A00",
                strokeWeight: 4,
                strokeOpacity: 0.7,
                geodesic: true,
                map,
              });
              polylineRef.current = polyline;
            }
          }
        );
      } catch (e) {
        const polyline = new google.maps.Polyline({
          path: [origin, destination],
          strokeColor: "#FF7A00",
          strokeWeight: 4,
          strokeOpacity: 0.7,
          geodesic: true,
          map,
        });
        polylineRef.current = polyline;
      }
    } else {
      const polyline = new google.maps.Polyline({
        path: [origin, destination],
        strokeColor: "#FF7A00",
        strokeWeight: 4,
        strokeOpacity: 0.7,
        geodesic: true,
        map,
      });
      polylineRef.current = polyline;
    }

    return () => {
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
      }
    };
  }, [routesLib, map, origin, destination]);

  return null;
}

export const GoogleRouteMap: React.FC<GoogleRouteMapProps> = ({
  pickupCity,
  destinationCity,
  truckPosition,
  truckNumber = "MH12AB1234",
  speedKm = 64,
  height = "480px",
}) => {
  const envKey =
    process.env.GOOGLE_MAPS_PLATFORM_KEY ||
    (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
    (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
    "";

  const [inputKey, setInputKey] = useState("");
  const [activeKey, setActiveKey] = useState(envKey);
  const [authError, setAuthError] = useState(false);

  // Catch Google Maps JS Auth Failure gracefully
  useEffect(() => {
    const prevAuthFailure = (window as any).gm_authFailure;
    (window as any).gm_authFailure = () => {
      setAuthError(true);
      if (typeof prevAuthFailure === "function") prevAuthFailure();
    };
    return () => {
      (window as any).gm_authFailure = prevAuthFailure;
    };
  }, []);

  const isValidKeyFormat = (key: string) => {
    if (!key) return false;
    const trimmed = key.trim();
    return trimmed.length > 15 && trimmed !== "YOUR_API_KEY" && !trimmed.includes("YOUR_");
  };

  const hasKeyToAttempt = isValidKeyFormat(activeKey) && !authError;

  const originCoords = CITY_COORDINATES[pickupCity] || CITY_COORDINATES["Mumbai"];
  const destCoords = CITY_COORDINATES[destinationCity] || CITY_COORDINATES["Pune"];

  const liveTruckPos = truckPosition || {
    lat: (originCoords.lat + destCoords.lat) / 2 + 0.04,
    lng: (originCoords.lng + destCoords.lng) / 2 + 0.04,
  };

  const handleApplyKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputKey.trim()) return;
    setAuthError(false);
    setActiveKey(inputKey.trim());
  };

  if (!hasKeyToAttempt) {
    return (
      <div
        style={{ height }}
        className="relative rounded-3xl bg-[#071324] border border-slate-800 p-6 flex flex-col justify-center items-center text-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(#FF7A00_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

        <div className="relative z-10 max-w-lg space-y-4 p-6 rounded-2xl bg-[#0B1F3A]/90 border border-slate-700 backdrop-blur-xl shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#FF7A00]/10 border border-[#FF7A00]/30 text-[#FF7A00] flex items-center justify-center mx-auto">
            {authError ? <AlertTriangle className="w-6 h-6 text-amber-400" /> : <Key className="w-6 h-6" />}
          </div>

          <h3 className="text-lg font-bold text-white">
            {authError ? "Google Maps API Key Error" : "Google Maps Integration"}
          </h3>

          <p className="text-xs text-slate-300 leading-relaxed">
            {authError
              ? "The provided Google Maps API key is invalid or lacks access to the Maps JavaScript API. Please configure a valid key below."
              : `Interactive Google Maps route view for ${pickupCity} → ${destinationCity}:`}
          </p>

          <div className="text-left text-xs bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-2 text-slate-300 font-sans">
            <div className="font-bold text-amber-400">Step 1: Get Google Maps API Key</div>
            <a
              href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#FF7A00] font-semibold hover:underline"
            >
              <span>Get key from Google Cloud Console</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="font-bold text-amber-400 pt-1">Step 2: Add Secret in AI Studio</div>
            <ol className="list-decimal list-inside space-y-1 text-slate-400 text-[11px]">
              <li>Open <strong>Settings</strong> (⚙️ gear icon in top right)</li>
              <li>Select <strong>Secrets</strong></li>
              <li>Add key <code>GOOGLE_MAPS_PLATFORM_KEY</code></li>
            </ol>
          </div>

          <form onSubmit={handleApplyKey} className="pt-2 space-y-2">
            <div className="text-[11px] font-bold text-slate-400">Or enter valid API key to test:</div>
            <div className="flex gap-2">
              <input
                type="password"
                placeholder="AIzaSy..."
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#FF7A00]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#FF7A00] hover:bg-orange-600 text-white text-xs font-bold shadow-md cursor-pointer"
              >
                Load Map
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height }} className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
      <APIProvider apiKey={activeKey} version="weekly">
        <Map
          defaultCenter={{
            lat: (originCoords.lat + destCoords.lat) / 2,
            lng: (originCoords.lng + destCoords.lng) / 2,
          }}
          defaultZoom={8}
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
          style={{ width: "100%", height: "100%" }}
          options={{
            disableDefaultUI: false,
            zoomControl: true,
            mapTypeControl: false,
            streetViewControl: false,
          }}
        >
          <AdvancedMarker position={originCoords} title={`Pickup: ${pickupCity}`}>
            <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white border border-[#FF7A00] text-xs font-bold shadow-xl flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>{pickupCity}</span>
            </div>
          </AdvancedMarker>

          <AdvancedMarker position={destCoords} title={`Destination: ${destinationCity}`}>
            <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white border border-emerald-500 text-xs font-bold shadow-xl flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{destinationCity}</span>
            </div>
          </AdvancedMarker>

          <AdvancedMarker position={liveTruckPos} title={`Truck ${truckNumber}`}>
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-3 rounded-full bg-orange-500/30 animate-ping" />
              <div className="relative px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FF7A00] to-amber-500 text-white font-extrabold text-xs shadow-2xl border-2 border-white flex items-center gap-1.5">
                <span>🚛</span>
                <span>{truckNumber}</span>
              </div>
            </div>
          </AdvancedMarker>

          <RouteRenderer origin={originCoords} destination={destCoords} />
        </Map>
      </APIProvider>

      <div className="absolute top-4 left-4 z-10 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md text-xs space-y-1 text-slate-200 shadow-xl pointer-events-none">
        <div className="font-bold text-white flex items-center gap-1.5">
          <Navigation className="w-4 h-4 text-[#FF7A00]" />
          <span>
            {pickupCity} → {destinationCity}
          </span>
        </div>
        <div className="text-[11px] text-emerald-400 font-mono">
          Google Maps Routes API Active • {speedKm} km/h
        </div>
      </div>
    </div>
  );
};

