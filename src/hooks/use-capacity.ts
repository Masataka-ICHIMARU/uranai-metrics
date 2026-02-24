"use client";

import { useLocalStorage } from "./use-local-storage";
import { capacityLabel } from "@/lib/utils";
import type { Capacity } from "@/lib/types";

export function useCapacity() {
  const [capacity, setCapacityRaw, hydrated] = useLocalStorage<Capacity | null>(
    "capacity",
    null
  );

  const setCapacity = (value: number) => {
    setCapacityRaw({
      value,
      label: capacityLabel(value),
      setAt: new Date().toISOString(),
    });
  };

  const reset = () => {
    setCapacityRaw(null);
  };

  return {
    capacity,
    setCapacity,
    isSet: capacity !== null,
    reset,
    hydrated,
  };
}
