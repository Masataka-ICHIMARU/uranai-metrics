"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { ChartPoint } from "@/hooks/use-history-data";

export function NatureAreaChart({ data }: { data: ChartPoint[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-border bg-surface text-sm text-text-secondary">
        データがありません
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <h3 className="mb-3 text-sm font-bold text-text-secondary">天使度 / 悪魔度 推移</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3a" />
          <XAxis
            dataKey="label"
            tick={{ fill: "#8888a0", fontSize: 11 }}
            axisLine={{ stroke: "#2a2a3a" }}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "#8888a0", fontSize: 11 }}
            axisLine={{ stroke: "#2a2a3a" }}
            width={30}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#14141f",
              border: "1px solid #2a2a3a",
              borderRadius: 8,
              color: "#e8e6f0",
              fontSize: 12,
            }}
            formatter={(value, name) => [
              `${value}%`,
              name === "angelRatio" ? "天使度" : "悪魔度",
            ]}
          />
          <Area
            type="monotone"
            dataKey="angelRatio"
            stackId="1"
            stroke="#7eb8da"
            fill="#7eb8da"
            fillOpacity={0.4}
          />
          <Area
            type="monotone"
            dataKey="devilRatio"
            stackId="1"
            stroke="#d4555a"
            fill="#d4555a"
            fillOpacity={0.4}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
