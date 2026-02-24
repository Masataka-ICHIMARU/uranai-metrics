"use client";

import { useLocalStorage } from "./use-local-storage";
import { useCapacity } from "./use-capacity";
import { todayKey } from "@/lib/utils";
import type { DailyRecord } from "@/lib/types";

type RecordMap = Record<string, DailyRecord>;

export function useDailyRecord() {
  const [records, setRecords, hydrated] = useLocalStorage<RecordMap>("records", {});
  const { capacity } = useCapacity();

  const key = todayKey();
  const today = records[key] ?? null;

  const ensureToday = (): DailyRecord => {
    return (
      records[key] ?? {
        date: key,
        usage: 50,
        angelRatio: 50,
        updatedAt: new Date().toISOString(),
      }
    );
  };

  const updateUsage = (usage: number) => {
    const rec = { ...ensureToday(), usage, updatedAt: new Date().toISOString() };
    setRecords((prev) => ({ ...prev, [key]: rec }));
  };

  const updateAngelRatio = (angelRatio: number) => {
    const rec = { ...ensureToday(), angelRatio, updatedAt: new Date().toISOString() };
    setRecords((prev) => ({ ...prev, [key]: rec }));
  };

  const updateMemo = (memo: string) => {
    const rec = { ...ensureToday(), memo, updatedAt: new Date().toISOString() };
    setRecords((prev) => ({ ...prev, [key]: rec }));
  };

  const manifestAbility = capacity && today ? Math.round(capacity.value * (today.usage / 100)) : 0;

  return {
    today,
    records,
    updateUsage,
    updateAngelRatio,
    updateMemo,
    manifestAbility,
    hydrated,
  };
}
