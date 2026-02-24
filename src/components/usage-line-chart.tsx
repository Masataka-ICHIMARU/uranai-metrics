"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { ChartPoint } from "@/hooks/use-history-data";

export function UsageLineChart({ data }: { data: ChartPoint[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-border bg-surface text-sm text-text-secondary">
        データがありません
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <h3 className="mb-3 text-sm font-bold text-text-secondary">利用率推移</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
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
            formatter={(value) => [`${value}%`, "利用率"]}
          />
          <Line
            type="monotone"
            dataKey="usage"
            stroke="#6c63ff"
            strokeWidth={2}
            dot={{ fill: "#6c63ff", r: 3 }}
            activeDot={{ r: 5, fill: "#6c63ff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
