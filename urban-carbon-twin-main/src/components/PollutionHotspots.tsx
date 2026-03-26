"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { useEffect, useState } from "react";

type Zone = {
  zone_id: string;
  name: string;
  co2: number;
  temperature: number;
  humidity: number;
  category: string;
  last_updated: number;
};

export function PollutionHotspots() {
  const [zones, setZones] = useState<Zone[]>([]);

  // Wire natively directly into the new live backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/hotspots");
        if (res.ok) {
          const data = await res.json();
          setZones(data);
        }
      } catch (err) {
        console.error("Hotspots offline", err);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const getRiskColor = (co2: number) => {
    // Alert system rule binding
    if (co2 > 600) return "text-damage border-damage/80 bg-damage/10 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse border-2";
    if (co2 < 450) return "text-healthy border-healthy/20 bg-healthy/5";
    if (co2 < 600) return "text-blue-400 border-blue-500/20 bg-blue-500/5"; 
    return "text-damage/70 border-damage/20 bg-damage/5";
  };

  const getRiskLabel = (co2: number) => {
    if (co2 > 600) return "⚠ CRITICAL";
    if (co2 < 450) return "Sustainable";
    if (co2 < 600) return "Transitionary";
    return "Hazardous";
  };

  return (
    <div className="glass-panel relative overflow-hidden rounded-2xl p-5 h-full transition-all">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-healthy/20 to-transparent" />
      <div className="relative space-y-4">
        <div className="space-y-1">
          <h2 className="text-scientific flex items-center gap-2 text-[11px] font-black text-foreground">
            <Activity className="h-4 w-4 text-healthy" />
            Atmospheric Risk Index
          </h2>
          <p className="text-[10px] text-foreground/40 font-black uppercase tracking-tight">Zone CO₂ intensity via planetary monitoring satellite. Live.</p>
        </div>

        <div className="space-y-3 mt-4">
          {zones.map((zone, index) => {
            const riskStyles = getRiskColor(zone.co2);
            const riskLabel = getRiskLabel(zone.co2);
            const isCritical = zone.co2 > 600;

            return (
              <motion.div
                key={zone.zone_id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.02)" }}
                className={`group flex items-center justify-between rounded-xl border p-3.5 transition-all ${riskStyles}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-black font-mono border ${riskStyles} ${isCritical ? 'border-damage animate-pulse' : ''}`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-xs font-black text-foreground">{zone.name}</p>
                    <p className={`text-[9px] uppercase tracking-widest font-black ${isCritical ? 'text-damage font-extrabold animate-pulse tracking-[0.2em]' : 'text-foreground/40'}`}>
                      {riskLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div className="space-y-0.5">
                    <p className={`text-[10px] uppercase font-black tracking-tight ${isCritical ? 'text-damage animate-pulse' : 'text-foreground'}`}>
                      {Math.round(zone.co2)} ppm
                    </p>
                    <div className="flex items-center justify-end gap-1">
                       <TrendingUp className={`h-3 w-3 ${isCritical ? 'text-damage animate-bounce' : 'text-healthy'}`} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
