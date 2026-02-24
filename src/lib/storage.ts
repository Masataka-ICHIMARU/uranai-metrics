const PREFIX = "uranai:";

function getKey(key: string): string {
  return `${PREFIX}${key}`;
}

export function loadJSON<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(getKey(key));
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(getKey(key), JSON.stringify(value));
}

export function removeKey(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(getKey(key));
}
