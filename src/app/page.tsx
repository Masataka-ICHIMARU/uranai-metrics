"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { UsageLineChart } from "@/components/usage-line-chart";
import { NatureAreaChart } from "@/components/nature-area-chart";
import { AffiliationRadar } from "@/components/affiliation-radar";
import { cn } from "@/lib/utils";
import type { Period } from "@/lib/types";
import { Sparkles, TrendingUp, Activity, Sun, Flame } from "lucide-react";

// ===== DEMO DATA: 器30,000 / 利用率7%スタートで成長した人 =====

const CAPACITY = 30000;
const CAPACITY_LABEL = "超天才";

// 鑑定セッション履歴（占い師が記録したもの）
const SESSIONS = [
  { date: "2025-06-15", usage: 7,  angel: 35, note: "初回鑑定" },
  { date: "2025-07-10", usage: 9,  angel: 38, note: "" },
  { date: "2025-08-08", usage: 12, angel: 40, note: "転機の兆し" },
  { date: "2025-09-05", usage: 14, angel: 42, note: "" },
  { date: "2025-10-12", usage: 19, angel: 44, note: "環境変化" },
  { date: "2025-11-09", usage: 24, angel: 48, note: "" },
  { date: "2025-12-07", usage: 28, angel: 50, note: "覚醒期" },
  { date: "2026-01-11", usage: 35, angel: 53, note: "急成長" },
  { date: "2026-02-08", usage: 42, angel: 55, note: "" },
  { date: "2026-02-22", usage: 48, angel: 58, note: "最新鑑定" },
];

const AFFILIATIONS = [
  { name: "大学", matchRate: 72 },
  { name: "現職", matchRate: 85 },
  { name: "副業コミュニティ", matchRate: 91 },
  { name: "趣味サークル", matchRate: 63 },
  { name: "家族", matchRate: 78 },
];

const chartData = SESSIONS.map((s) => ({
  date: s.date,
  label: s.date.slice(5).replace("-", "/"),
  usage: s.usage,
  angelRatio: s.angel,
  devilRatio: 100 - s.angel,
}));

const radarData = AFFILIATIONS.map((a) => ({
  subject: a.name,
  value: a.matchRate,
  fullMark: 100,
}));

const latest = SESSIONS[SESSIONS.length - 1];
const manifest = Math.round(CAPACITY * (latest.usage / 100));
const growth = latest.usage - SESSIONS[0].usage;

// ===== PAGE =====

export default function DemoPage() {
  const [tab, setTab] = useState<"overview" | "history" | "affiliation">("overview");

  return (
    <AppShell>
      {/* header */}
      <header className="px-5 pt-6 pb-4">
        <p className="text-[10px] uppercase tracking-widest text-text-secondary">
          Divination Metrics
        </p>
        <h1
          className="mt-1 text-xl font-bold tracking-wider text-gold"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          MY READING
        </h1>
        <p className="mt-1 text-xs text-text-secondary">
          最終鑑定: {latest.date}
        </p>
      </header>

      {/* capacity hero */}
      <div className="mx-5 mb-5 flex items-center gap-5 rounded-xl border border-gold/20 bg-surface p-5">
        <div className="relative">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#2a2a3a" strokeWidth="5" />
            <circle
              cx="50" cy="50" r="40" fill="none"
              stroke="var(--color-gold)" strokeWidth="5" strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 40}
              strokeDashoffset={2 * Math.PI * 40 * (1 - latest.usage / 100)}
              transform="rotate(-90 50 50)"
              style={{ filter: "drop-shadow(0 0 6px rgba(201,168,76,0.4))" }}
            />
            <text x="50" y="46" textAnchor="middle" fill="var(--color-gold)" fontSize="13" fontWeight="700" fontFamily="var(--font-heading)">
              {latest.usage}%
            </text>
            <text x="50" y="62" textAnchor="middle" fill="#8888a0" fontSize="9">
              利用率
            </text>
          </svg>
        </div>
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <Sparkles size={14} className="text-gold" />
            <span className="text-xs text-text-secondary">器の大きさ</span>
          </div>
          <p className="text-2xl font-bold tabular-nums text-text-primary">
            {CAPACITY.toLocaleString()}
          </p>
          <p className="text-xs text-gold">{CAPACITY_LABEL}</p>

          <div className="mt-3 border-t border-border pt-2">
            <p className="text-[10px] text-text-secondary">顕在能力</p>
            <p className="text-lg font-bold tabular-nums text-gold">
              {manifest.toLocaleString()}
              <span className="ml-1 text-xs font-normal text-text-secondary">
                / {CAPACITY.toLocaleString()}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* quick stats */}
      <div className="mx-5 mb-5 grid grid-cols-3 gap-3">
        <QuickStat icon={<TrendingUp size={14} />} label="成長" value={`+${growth}%`} color="text-green-400" />
        <QuickStat icon={<Sun size={14} />} label="天使度" value={`${latest.angel}%`} color="text-celestial" />
        <QuickStat icon={<Flame size={14} />} label="悪魔度" value={`${100 - latest.angel}%`} color="text-infernal" />
      </div>

      {/* tab nav */}
      <div className="flex gap-1 px-5 mb-4">
        {(["overview", "history", "affiliation"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "flex-1 rounded-lg py-2 text-xs font-bold transition-colors",
              tab === t
                ? "bg-gold text-background"
                : "bg-surface text-text-secondary hover:text-text-primary"
            )}
          >
            {t === "overview" ? "概要" : t === "history" ? "推移" : "所属"}
          </button>
        ))}
      </div>

      {/* tab content */}
      <main className="px-5 pb-6">
        {tab === "overview" && <OverviewTab />}
        {tab === "history" && <HistoryTab />}
        {tab === "affiliation" && <AffiliationTab />}
      </main>
    </AppShell>
  );
}

// ===== TABS =====

function OverviewTab() {
  return (
    <div className="flex flex-col gap-4">
      {/* usage growth mini chart */}
      <UsageLineChart data={chartData} />

      {/* session log */}
      <div className="rounded-xl border border-border bg-surface p-4">
        <h3 className="mb-3 text-sm font-bold text-text-secondary">鑑定履歴</h3>
        <div className="flex flex-col gap-2">
          {[...SESSIONS].reverse().map((s) => (
            <div key={s.date} className="flex items-center gap-3 rounded-lg bg-surface-el px-3 py-2">
              <span className="text-xs tabular-nums text-text-secondary w-20 shrink-0">{s.date.slice(5)}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-usage transition-all"
                      style={{ width: `${s.usage}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold tabular-nums text-usage w-8 text-right">{s.usage}%</span>
                </div>
              </div>
              {s.note && <span className="text-[10px] text-gold shrink-0">{s.note}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* nature balance current */}
      <div className="rounded-xl border border-border bg-surface p-4">
        <h3 className="mb-3 text-sm font-bold text-text-secondary">最新の天使/悪魔バランス</h3>
        <div className="flex items-center gap-3 mb-2">
          <Sun size={16} className="text-celestial" />
          <div className="relative flex-1 h-5 flex overflow-hidden rounded-full">
            <div
              className="flex items-center justify-center transition-all"
              style={{
                width: `${latest.angel}%`,
                background: "linear-gradient(90deg, #5a9dc0, var(--color-celestial))",
              }}
            >
              <span className="text-[10px] font-bold text-background">{latest.angel}</span>
            </div>
            <div
              className="flex items-center justify-center transition-all"
              style={{
                width: `${100 - latest.angel}%`,
                background: "linear-gradient(90deg, var(--color-infernal), #a03438)",
              }}
            >
              <span className="text-[10px] font-bold text-background">{100 - latest.angel}</span>
            </div>
          </div>
          <Flame size={16} className="text-infernal" />
        </div>
      </div>
    </div>
  );
}

function HistoryTab() {
  return (
    <div className="flex flex-col gap-4">
      <UsageLineChart data={chartData} />
      <NatureAreaChart data={chartData} />

      {/* stats */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="初回利用率" value={`${SESSIONS[0].usage}%`} sub={SESSIONS[0].date} color="text-text-secondary" />
        <StatCard label="最新利用率" value={`${latest.usage}%`} sub={latest.date} color="text-usage" />
        <StatCard label="顕在能力（初回）" value={Math.round(CAPACITY * SESSIONS[0].usage / 100).toLocaleString()} sub={`${CAPACITY.toLocaleString()} × ${SESSIONS[0].usage}%`} color="text-text-secondary" />
        <StatCard label="顕在能力（最新）" value={Math.round(CAPACITY * latest.usage / 100).toLocaleString()} sub={`${CAPACITY.toLocaleString()} × ${latest.usage}%`} color="text-gold" />
      </div>
    </div>
  );
}

function AffiliationTab() {
  return (
    <div className="flex flex-col gap-4">
      <AffiliationRadar data={radarData} />
      <div className="rounded-xl border border-border bg-surface p-4">
        <h3 className="mb-3 text-sm font-bold text-text-secondary">所属適合度</h3>
        <div className="flex flex-col gap-3">
          {AFFILIATIONS
            .sort((a, b) => b.matchRate - a.matchRate)
            .map((a) => (
              <div key={a.name} className="flex items-center gap-3">
                <span className="text-sm text-text-primary w-28 shrink-0">{a.name}</span>
                <div className="flex-1 h-3 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${a.matchRate}%`,
                      background: a.matchRate >= 80
                        ? "var(--color-gold)"
                        : a.matchRate >= 60
                        ? "var(--color-celestial)"
                        : "var(--color-text-secondary)",
                    }}
                  />
                </div>
                <span className="text-sm font-bold tabular-nums text-gold w-10 text-right">
                  {a.matchRate}%
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

// ===== SUB COMPONENTS =====

function QuickStat({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-3 text-center">
      <div className={cn("mx-auto mb-1 flex items-center justify-center", color)}>{icon}</div>
      <p className="text-[10px] text-text-secondary">{label}</p>
      <p className={cn("text-base font-bold tabular-nums", color)}>{value}</p>
    </div>
  );
}

function StatCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-3">
      <p className="text-[10px] text-text-secondary">{label}</p>
      <p className={cn("text-lg font-bold tabular-nums", color)}>{value}</p>
      <p className="text-[10px] text-text-secondary">{sub}</p>
    </div>
  );
}
