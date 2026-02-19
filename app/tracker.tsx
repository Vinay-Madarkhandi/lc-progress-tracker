"use client";

import { useState, useEffect, useCallback } from "react";
import { sections, type Problem, type Category, type Section } from "./data";

type CompletedMap = Record<string, boolean>;

function getStorageKey(sectionTitle: string, problemId: number): string {
  return `lc-${sectionTitle}-${problemId}`;
}

function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <div className="h-2.5 flex-1 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs font-mono text-zinc-400 tabular-nums w-16 text-right">
        {done}/{total} ({pct}%)
      </span>
    </div>
  );
}

function ProblemRow({
  problem,
  checked,
  onChange,
}: {
  problem: Problem;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 group
        ${checked ? "bg-green-500/10 line-through text-zinc-500" : "hover:bg-white/5"}`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="accent-green-500 w-4 h-4 rounded shrink-0"
      />
      <a
        href={`https://leetcode.com/problems/${problem.title
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")}/`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className={`text-sm transition-colors ${
          checked
            ? "text-zinc-500"
            : "text-blue-400 group-hover:text-blue-300"
        }`}
      >
        {problem.id}. {problem.title}
      </a>
    </label>
  );
}

function CategoryBlock({
  category,
  sectionTitle,
  completed,
  toggle,
}: {
  category: Category;
  sectionTitle: string;
  completed: CompletedMap;
  toggle: (key: string) => void;
}) {
  const done = category.problems.filter(
    (p) => completed[getStorageKey(sectionTitle, p.id)]
  ).length;

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-zinc-200">
          {category.emoji} {category.name}
        </h3>
        <span className="text-xs font-mono text-zinc-500">
          {done}/{category.problems.length}
        </span>
      </div>
      <div className="space-y-0.5">
        {category.problems.map((p) => {
          const key = getStorageKey(sectionTitle, p.id);
          return (
            <ProblemRow
              key={key}
              problem={p}
              checked={!!completed[key]}
              onChange={() => toggle(key)}
            />
          );
        })}
      </div>
    </div>
  );
}

function HighRoiBlock({
  section,
  completed,
  toggle,
}: {
  section: Section;
  completed: CompletedMap;
  toggle: (key: string) => void;
}) {
  const done = section.highRoi.filter(
    (p) => completed[getStorageKey(section.title, p.id)]
  ).length;

  return (
    <div className="rounded-xl border-2 border-yellow-500/30 bg-yellow-500/[0.03] p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-yellow-400">
          🎯 MINIMAL HIGH-ROI SET
        </h3>
        <span className="text-xs font-mono text-yellow-500/70">
          {done}/{section.highRoi.length}
        </span>
      </div>
      <div className="space-y-0.5">
        {section.highRoi.map((p) => {
          const key = getStorageKey(section.title, p.id);
          return (
            <ProblemRow
              key={`roi-${key}`}
              problem={p}
              checked={!!completed[key]}
              onChange={() => toggle(key)}
            />
          );
        })}
      </div>
    </div>
  );
}

function SectionBlock({
  section,
  completed,
  toggle,
}: {
  section: Section;
  completed: CompletedMap;
  toggle: (key: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  // count unique problem ids completed in this section
  const allIds = new Set<number>();
  section.categories.forEach((c) => c.problems.forEach((p) => allIds.add(p.id)));
  const uniqueTotal = allIds.size;
  const uniqueDone = [...allIds].filter(
    (id) => completed[getStorageKey(section.title, id)]
  ).length;

  return (
    <section className="space-y-4">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full text-left"
      >
        <div
          className={`rounded-2xl bg-gradient-to-r ${section.color} p-[1px]`}
        >
          <div className="rounded-2xl bg-zinc-950 px-6 py-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-white">
                {section.title}
              </h2>
              <span className="text-2xl transition-transform duration-200"
                style={{ transform: collapsed ? "rotate(-90deg)" : "rotate(0)" }}>
                ▾
              </span>
            </div>
            <ProgressBar done={uniqueDone} total={uniqueTotal} />
          </div>
        </div>
      </button>

      {!collapsed && (
        <div className="grid gap-4 md:grid-cols-2">
          {section.categories.map((cat) => (
            <CategoryBlock
              key={cat.name}
              category={cat}
              sectionTitle={section.title}
              completed={completed}
              toggle={toggle}
            />
          ))}
          <HighRoiBlock
            section={section}
            completed={completed}
            toggle={toggle}
          />
        </div>
      )}
    </section>
  );
}

export default function Tracker() {
  const [completed, setCompleted] = useState<CompletedMap>({});
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const map: CompletedMap = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith("lc-")) {
        map[key] = localStorage.getItem(key) === "1";
      }
    }
    setCompleted(map);
    setLoaded(true);
  }, []);

  const toggle = useCallback((key: string) => {
    setCompleted((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (next[key]) {
        localStorage.setItem(key, "1");
      } else {
        localStorage.removeItem(key);
      }
      return next;
    });
  }, []);

  // Global stats
  const allUniqueIds = new Set<string>();
  sections.forEach((s) =>
    s.categories.forEach((c) =>
      c.problems.forEach((p) =>
        allUniqueIds.add(getStorageKey(s.title, p.id))
      )
    )
  );
  const totalUnique = allUniqueIds.size;
  const totalDone = [...allUniqueIds].filter((k) => completed[k]).length;

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-zinc-500 text-lg">Loading…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold tracking-tight">
              🧠 LeetCode Progress Tracker
            </h1>
            <span className="text-sm text-zinc-400 font-mono">
              {totalDone} / {totalUnique} total
            </span>
          </div>
          <ProgressBar done={totalDone} total={totalUnique} />
        </div>
      </header>

      {/* Body */}
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {sections.map((section) => (
          <SectionBlock
            key={section.title}
            section={section}
            completed={completed}
            toggle={toggle}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-xs text-zinc-600">
        Progress saved in your browser&apos;s localStorage
      </footer>
    </div>
  );
}

