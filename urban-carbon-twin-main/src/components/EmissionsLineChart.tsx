"use client";

import React from "react";
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from "recharts";

export function EmissionsLineChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" aspect={2.5}>
      <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" tickLine={false} tickMargin={12} tick={{ fontSize: 10, fontWeight: 800, fill: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono' }} minTickGap={30} />
        <YAxis domain={['auto', 'auto']} stroke="rgba(255,255,255,0.3)" tickLine={false} tickMargin={12} tick={{ fontSize: 10, fontWeight: 800, fill: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono' }} />
        <Tooltip
          contentStyle={{ background: "#050a06", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }}
          labelStyle={{ color: "white", fontWeight: "bold" }}
        />
        <Line type="monotone" dataKey="emissions" stroke="#22c55e" strokeWidth={4} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} isAnimationActive={true} animationDuration={800} animationEasing="ease-out" />
      </LineChart>
    </ResponsiveContainer>
  );
}
