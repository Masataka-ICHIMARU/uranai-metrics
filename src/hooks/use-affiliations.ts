"use client";

import { useLocalStorage } from "./use-local-storage";
import type { Affiliation } from "@/lib/types";

export function useAffiliations() {
  const [affiliations, setAffiliations, hydrated] = useLocalStorage<Affiliation[]>(
    "affiliations",
    []
  );

  const add = (name: string, matchRate: number, category?: string) => {
    const now = new Date().toISOString();
    const item: Affiliation = {
      id: crypto.randomUUID(),
      name,
      matchRate,
      category,
      createdAt: now,
      updatedAt: now,
    };
    setAffiliations((prev) => [...prev, item]);
  };

  const update = (id: string, patch: Partial<Omit<Affiliation, "id" | "createdAt">>) => {
    setAffiliations((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, ...patch, updatedAt: new Date().toISOString() } : a
      )
    );
  };

  const remove = (id: string) => {
    setAffiliations((prev) => prev.filter((a) => a.id !== id));
  };

  const radarData = affiliations.map((a) => ({
    subject: a.name,
    value: a.matchRate,
    fullMark: 100,
  }));

  return { affiliations, add, update, remove, radarData, hydrated };
}
