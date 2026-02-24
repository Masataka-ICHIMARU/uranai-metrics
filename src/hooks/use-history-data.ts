"use client";

import { useMemo } from "react";
import { useLocalStorage } from "./use-local-storage";
import { formatDate, daysAgo, shortDate } from "@/lib/utils";
import type { DailyRecord, Period } from "@/lib/types";

type RecordMap = Record<string, DailyRecord>;

export interface ChartPoint {
  date: string;
  label: string;
  usage: number;
  angelRatio: number;
  devilRatio: number;
}

export interface Stats {
  avgUsage: number;
  maxUsage: number;
  minUsage: number;
  avgAngel: number;
}

export function useHistoryData(period: Period) {
  const [records] = useLocalStorage<RecordMap>("records", {});

  const data = useMemo(() => {
    const days = period === "1w" ? 7 : period === "1m" ? 30 : 365;
    const points: ChartPoint[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const d = daysAgo(i);
      const key = formatDate(d);
      const rec = records[key];
      if (rec) {
        points.push({
          date: key,
          label: shortDate(key),
          usage: rec.usage,
          angelRatio: rec.angelRatio,
          devilRatio: 100 - rec.angelRatio,
        });
      }
    }

    const stats: Stats =
      points.length > 0
        ? {
            avgUsage: Math.round(points.reduce((s, p) => s + p.usage, 0) / points.length),
            maxUsage: Math.max(...points.map((p) => p.usage)),
            minUsage: Math.min(...points.map((p) => p.usage)),
            avgAngel: Math.round(points.reduce((s, p) => s + p.angelRatio, 0) / points.length),
          }
        : { avgUsage: 0, maxUsage: 0, minUsage: 0, avgAngel: 0 };

    return { chartData: points, stats, totalDays: points.length };
  }, [records, period]);

  return data;
}
