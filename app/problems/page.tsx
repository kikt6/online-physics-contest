"use client";
import Link from "next/link";
import { useState } from "react";
import problems from "@/data/problems.json";

const levelLabel: Record<number, string> = {
  1: "Lv.1",
  2: "Lv.2",
  3: "Lv.3",
  4: "Lv.4",
};
const levelColor: Record<number, string> = {
  1: "text-green-400 bg-green-400/10 border-green-400/20",
  2: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  3: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  4: "text-red-400 bg-red-400/10 border-red-400/20",
};

const categories = ["全て", "力学", "電磁気", "熱力学", "波動", "原子"];
const levels = ["全レベル", "Lv.1", "Lv.2", "Lv.3", "Lv.4"];

export default function ProblemsPage() {
  const [activeCat, setActiveCat] = useState("全て");
  const [activeLevel, setActiveLevel] = useState("全レベル");

  const filtered = problems.filter((p) => {
    const catMatch = activeCat === "全て" || p.category === activeCat;
    const lvMatch = activeLevel === "全レベル" || levelLabel[p.level] === activeLevel;
    return catMatch && lvMatch;
  });

  const counts: Record<string, number> = { 全て: problems.length };
  for (const cat of categories.slice(1)) {
    counts[cat] = problems.filter((p) => p.category === cat).length;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">問題一覧</h1>
        <p className="text-gray-400 text-sm">
          全 {problems.length} 問 · 力学・電磁気・熱力学・波動・原子物理
        </p>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm border transition ${
              activeCat === cat
                ? "bg-blue-600 border-blue-500 text-white"
                : "bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200"
            }`}
          >
            {cat}
            {counts[cat] !== undefined && (
              <span className="ml-1 text-xs opacity-60">{counts[cat]}</span>
            )}
          </button>
        ))}
      </div>

      {/* Level filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {levels.map((lv) => (
          <button
            key={lv}
            onClick={() => setActiveLevel(lv)}
            className={`px-3 py-1 rounded-lg text-xs border transition ${
              activeLevel === lv
                ? "bg-gray-700 border-gray-500 text-white"
                : "bg-gray-900 border-gray-800 text-gray-500 hover:border-gray-600 hover:text-gray-300"
            }`}
          >
            {lv}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-xs text-gray-500 mb-4">{filtered.length} 問表示中</p>

      {/* Problem list */}
      <div className="space-y-2">
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/problems/${p.id}`}
            className="flex items-center gap-4 bg-gray-900 border border-gray-800 hover:border-blue-500/40 rounded-xl px-4 py-3.5 transition group"
          >
            <span className="text-gray-600 font-mono text-xs w-28 shrink-0">{p.id}</span>
            <span className="flex-1 text-sm font-medium group-hover:text-blue-300 transition text-gray-200">
              {p.title}
            </span>
            <span className="text-xs text-gray-500 hidden sm:block">{p.topic}</span>
            <span className={`text-xs px-2 py-0.5 rounded border font-medium ${levelColor[p.level]}`}>
              {levelLabel[p.level]}
            </span>
            <span className="text-xs text-gray-600 hidden sm:block w-10 text-right">{p.points}pt</span>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            該当する問題がありません
          </div>
        )}
      </div>
    </div>
  );
}
