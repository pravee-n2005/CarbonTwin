"use client";

import React from "react";
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, Cell } from "recharts";

export function ScenarioBarChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" aspect={2}>
      <BarChart data={data} barSize={32}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" tickLine={false} tickMargin={12} tick={{ fontSize: 10, fontWeight: 800, fill: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono' }} />
        <YAxis stroke="rgba(255,255,255,0.3)" tickLine={false} tickMargin={12} tick={{ fontSize: 10, fontWeight: 800, fill: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono' }} />
        <Tooltip contentStyle={{ background: "#050a06", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }} />
        <Bar dataKey="emissions" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={index === 0 ? "#ef4444" : "#22c55e"} fillOpacity={0.8} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
