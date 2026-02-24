"use client";

import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from "recharts";

interface RadarItem {
  subject: string;
  value: number;
  fullMark: number;
}

export function AffiliationRadar({ data }: { data: RadarItem[] }) {
  if (data.length < 3) {
    // bar fallback for < 3 items
    return (
      <div className="rounded-xl border border-border bg-surface p-4">
        <h3 className="mb-3 text-sm font-bold text-text-secondary">適合度チャート</h3>
        {data.length === 0 ? (
          <p className="py-8 text-center text-sm text-text-secondary">
            所属を3つ以上追加するとレーダーチャートが表示されます
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {data.map((d) => (
              <div key={d.subject}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-text-primary">{d.subject}</span>
                  <span className="tabular-nums text-gold">{d.value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-gold transition-all duration-300"
                    style={{ width: `${d.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <h3 className="mb-3 text-sm font-bold text-text-secondary">適合度レーダー</h3>
      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#2a2a3a" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#e8e6f0", fontSize: 11 }}
          />
          <PolarRadiusAxis
            domain={[0, 100]}
            tick={{ fill: "#8888a0", fontSize: 10 }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#14141f",
              border: "1px solid #2a2a3a",
              borderRadius: 8,
              color: "#e8e6f0",
              fontSize: 12,
            }}
            formatter={(value) => [`${value}%`, "適合率"]}
          />
          <Radar
            dataKey="value"
            stroke="#c9a84c"
            fill="#c9a84c"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
