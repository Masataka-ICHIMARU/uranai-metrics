export interface Capacity {
  value: number;
  label: string;
  setAt: string;
}

export interface DailyRecord {
  date: string; // "YYYY-MM-DD"
  usage: number; // 0-100
  angelRatio: number; // 0-100, devilRatio = 100 - angelRatio
  memo?: string;
  updatedAt: string;
}

export interface Affiliation {
  id: string;
  name: string;
  matchRate: number; // 0-100
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export type Period = "1w" | "1m" | "all";
