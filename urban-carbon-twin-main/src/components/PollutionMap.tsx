"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import L from "leaflet";
import type { LatLngExpression } from "leaflet";

type ZoneObj = {
  zone_id: string;
  name: string;
  co2: number;
  temperature: number;
  humidity: number;
  category: string;
  last_updated: number;
};

// Static physical mapping for layout overlay constraints
const MAP_COORDINATES: Record<string, { center: LatLngExpression; source: string; recommendation: string }> = {
  "ind_1": { center: [51.5, -0.08], source: "Manufacturing", recommendation: "Carbon Capture" },
  "trans_1": { center: [51.51, -0.1], source: "Traffic", recommendation: "EV Adoption" },
  "urb_1": { center: [51.505, -0.09], source: "Residential", recommendation: "Urban Trees" },
  "res_1": { center: [51.49, -0.1], source: "Suburban", recommendation: "Heat Pumps" }
};

const createPulsingIcon = (color: string, isCritical: boolean) => {
  return L.divIcon({
    className: "custom-pulsing-icon",
    html: `
      <div class="relative flex h-8 w-8 items-center justify-center ${isCritical ? 'animate-pulse' : ''}">
        <span class="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style="background-color: ${color}"></span>
        <span class="relative inline-flex h-4 w-4 rounded-full shadow-[0_2px_12px_rgba(30,61,26,0.4)] ${isCritical ? 'border-2 border-red-500 ring-4 ring-red-500/50 ring-offset-2' : 'border-2 border-white'}" style="background-color: ${color}"></span>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
    tooltipAnchor: [16, -16],
  });
};

export function PollutionMap() {
  const [zones, setZones] = useState<ZoneObj[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/zones");
        if (res.ok) {
           const data = await res.json();
           setZones(data);
        }
      } catch (e) {
        console.error("Map data fetch failed", e);
      }
    };
    fetchData();
    const inv = setInterval(fetchData, 5000);
    return () => clearInterval(inv);
  }, []);

  return (
    <div className="h-72 w-full overflow-hidden rounded-xl border border-eco-primary/10 bg-white/60 shadow-inner group">
      <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        scrollWheelZoom={false}
        className="h-full w-full z-0"
        style={{ backgroundColor: "#f0f4f1" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        {zones.map((zone) => {
          const mapData = MAP_COORDINATES[zone.zone_id] || MAP_COORDINATES["urb_1"];
          const isCritical = zone.co2 > 600;
          const markerColor = isCritical ? "#ef4444" : "#4a6b4d"; // Red if critical, green otherwise
          const riskLabel = isCritical ? "⚠ CRITICAL" : zone.category;

          return (
            <Marker
              key={zone.zone_id}
              position={mapData.center}
              icon={createPulsingIcon(markerColor, isCritical)}
            >
              <Tooltip
                direction="top"
                offset={[0, -10]}
                opacity={0.9}
                className={`!bg-white !text-[10px] !font-bold !rounded-lg !shadow-xl !px-3 !py-1.5 ${isCritical ? '!text-red-500 !border-red-500 animate-pulse' : '!text-eco-primary !border-eco-primary/10'}`}
              >
                {zone.name} {isCritical && "- ⚠ CRITICAL"}
              </Tooltip>
              <Popup className="dashboard-popup">
                <div className={`space-y-1.5 p-2 min-w-[180px] rounded-lg ${isCritical ? 'bg-red-500/10 border border-red-500/20' : ''}`}>
                  <p className={`font-black text-sm border-b pb-1 uppercase tracking-tight ${isCritical ? 'text-red-500 border-red-500/20 animate-pulse' : 'text-eco-primary border-eco-primary/15'}`}>
                    {zone.name}
                  </p>
                  <div className={`text-[11px] font-black space-y-1 pt-1 ${isCritical ? 'text-red-600' : 'text-eco-primary'}`}>
                    <p className="flex justify-between">
                      <span className={isCritical ? 'text-red-600/80' : 'text-eco-primary/70'}>Status:</span>{" "}
                      <span className="font-mono font-black">{riskLabel}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className={isCritical ? 'text-red-600/80' : 'text-eco-primary/70'}>CO₂ Level:</span>{" "}
                      <span className="font-mono text-[12px] font-black">{Math.round(zone.co2)} ppm</span>
                    </p>
                    <p className="flex justify-between">
                      <span className={isCritical ? 'text-red-600/80' : 'text-eco-primary/70'}>Primary Source:</span>{" "}
                      <span>{mapData.source}</span>
                    </p>
                    <p className={`flex flex-col mt-2 pt-2 border-t ${isCritical ? 'border-red-500/20' : 'border-eco-primary/15'}`}>
                      <span className="text-[9px] uppercase tracking-widest font-black opacity-70">Recommended Action:</span>{" "}
                      <span className="font-black mt-0.5 underline underline-offset-2 decoration-eco-secondary/20">{mapData.recommendation}</span>
                    </p>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
