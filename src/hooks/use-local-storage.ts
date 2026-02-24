"use client";

import { useState, useEffect, useCallback } from "react";
import { loadJSON, saveJSON } from "@/lib/storage";

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, boolean] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = loadJSON<T>(key);
    if (saved !== null) {
      setStoredValue(saved);
    }
    setHydrated(true);
  }, [key]);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        saveJSON(key, next);
        return next;
      });
    },
    [key]
  );

  return [storedValue, setValue, hydrated];
}
