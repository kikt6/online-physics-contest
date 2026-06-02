"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import problems from "@/data/problems.json";
import ProblemDiagram from "@/app/components/ProblemDiagram";

const levelLabel: Record<number, string> = { 1: "Lv.1", 2: "Lv.2", 3: "Lv.3", 4: "Lv.4" };
const levelColor: Record<number, string> = {
  1: "text-green-400 bg-green-400/10 border-green-400/20",
  2: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  3: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  4: "text-red-400 bg-red-400/10 border-red-400/20",
};

export default function ProblemPage() {
  const { id } = useParams();
  const problem = problems.find((p) => p.id === id);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  if (!problem) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400">問題が見つかりません。</p>
        <Link href="/problems" className="mt-4 inline-block text-blue-400 hover:underline">← 問題一覧へ</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link href="/problems" className="text-sm text-gray-500 hover:text-gray-300 transition mb-6 inline-block">
        ← 問題一覧
      </Link>

      {/* Header */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`text-xs px-2 py-0.5 rounded border font-medium ${levelColor[problem.level]}`}>
            {levelLabel[problem.level]}
          </span>
          <span className="text-xs px-2 py-0.5 rounded border border-gray-700 text-gray-400 bg-gray-800">
            {problem.category}
          </span>
          <span className="text-xs px-2 py-0.5 rounded border border-gray-700 text-gray-400 bg-gray-800">
            {problem.topic}
          </span>
          <span className="text-xs px-2 py-0.5 rounded border border-blue-500/30 text-blue-400 bg-blue-500/10 ml-auto">
            {problem.points}pt
          </span>
        </div>
        <h1 className="text-xl font-bold mb-1">{problem.title}</h1>
        <p className="text-xs text-gray-600 font-mono">{problem.id}</p>
      </div>

      {/* Diagram */}
      <ProblemDiagram id={problem.id} />

      {/* Question */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wide">問題</h2>
        <p className="text-gray-100 leading-relaxed whitespace-pre-line text-[15px]">
          {problem.question}
        </p>
      </div>

      {/* Answer toggle */}
      <div className="space-y-3">
        <button
          onClick={() => setShowAnswer(!showAnswer)}
          className="w-full py-3 rounded-xl border border-yellow-500/30 bg-yellow-500/5 text-yellow-400 hover:bg-yellow-500/10 transition text-sm font-medium"
        >
          {showAnswer ? "答えを隠す" : "答えを見る"}
        </button>

        {showAnswer && (
          <div className="bg-gray-900 border border-yellow-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-yellow-400 mb-4 uppercase tracking-wide">答え</h2>
            <p className="text-gray-100 leading-relaxed whitespace-pre-line font-mono text-sm">
              {problem.answer}
            </p>
          </div>
        )}

        <button
          onClick={() => setShowSolution(!showSolution)}
          className="w-full py-3 rounded-xl border border-blue-500/30 bg-blue-500/5 text-blue-400 hover:bg-blue-500/10 transition text-sm font-medium"
        >
          {showSolution ? "解説を隠す" : "解説を見る"}
        </button>

        {showSolution && (
          <div className="bg-gray-900 border border-blue-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-blue-400 mb-4 uppercase tracking-wide">解説</h2>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line text-sm">
              {problem.solution}
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex gap-3">
        <Link
          href="/problems"
          className="flex-1 py-3 text-center rounded-xl border border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white transition text-sm"
        >
          問題一覧へ
        </Link>
        <Link
          href="/contests"
          className="flex-1 py-3 text-center rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition text-sm font-medium"
        >
          コンテストに挑戦 →
        </Link>
      </div>
    </div>
  );
}
