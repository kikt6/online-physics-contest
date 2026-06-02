import Link from "next/link";

const upcomingContests = [
  {
    id: "opc-001",
    name: "OPC #1 力学入門",
    date: "2025-07-06 21:00",
    duration: "90分",
    level: "Lv.2–3",
    status: "upcoming",
    participants: 0,
  },
  {
    id: "opc-002",
    name: "OPC #2 力学応用",
    date: "2025-07-13 21:00",
    duration: "90分",
    level: "Lv.3",
    status: "upcoming",
    participants: 0,
  },
];

const pastContests = [
  {
    id: "opc-000",
    name: "OPC #0 プレコンテスト",
    date: "2025-06-29",
    duration: "60分",
    level: "Lv.1–2",
    status: "finished",
    participants: 24,
  },
];

const topRankers = [
  { rank: 1, name: "physics_master", score: 580, solved: 18 },
  { rank: 2, name: "quantum_solver", score: 540, solved: 17 },
  { rank: 3, name: "newton_fan", score: 510, solved: 16 },
  { rank: 4, name: "orbital_mech", score: 480, solved: 15 },
  { rank: 5, name: "wave_function", score: 450, solved: 14 },
];

const levelColors: Record<string, string> = {
  "Lv.1–2": "text-green-400 bg-green-400/10",
  "Lv.2–3": "text-yellow-400 bg-yellow-400/10",
  "Lv.3": "text-orange-400 bg-orange-400/10",
  "Lv.4": "text-red-400 bg-red-400/10",
};

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="text-center py-16">
        <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
          β版 公開中
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          Online Physics Contest
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
          大学受験〜物理オリンピックレベルの問題で、全国の物理好きと競おう。
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            href="/contests"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition text-sm"
          >
            コンテスト一覧
          </Link>
          <Link
            href="/problems"
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition text-sm border border-gray-700"
          >
            問題を解く
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
        {[
          { label: "総問題数", value: "44問", sub: "全5分野収録" },
          { label: "コンテスト数", value: "1回", sub: "開催済み" },
          { label: "登録ユーザー", value: "24人", sub: "参加者数" },
          { label: "カテゴリ", value: "5分野", sub: "力学/電磁気/熱/波動/原子" },
        ].map((s) => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-white mb-1">{s.value}</div>
            <div className="text-xs text-gray-400">{s.label}</div>
            <div className="text-xs text-gray-600 mt-1">{s.sub}</div>
          </div>
        ))}
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contests */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming */}
          <section>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse inline-block" />
              開催予定のコンテスト
            </h2>
            <div className="space-y-3">
              {upcomingContests.map((c) => (
                <Link
                  key={c.id}
                  href={`/contests/${c.id}`}
                  className="block bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-xl p-4 transition group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium group-hover:text-blue-400 transition">{c.name}</div>
                      <div className="text-sm text-gray-500 mt-1">{c.date} 開始 · {c.duration}</div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${levelColors[c.level] ?? "text-gray-400 bg-gray-400/10"}`}>
                      {c.level}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Past */}
          <section>
            <h2 className="text-lg font-semibold mb-3 text-gray-400">終了済みコンテスト</h2>
            <div className="space-y-3">
              {pastContests.map((c) => (
                <Link
                  key={c.id}
                  href={`/contests/${c.id}`}
                  className="block bg-gray-900/60 border border-gray-800 hover:border-gray-600 rounded-xl p-4 transition group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium text-gray-300 group-hover:text-white transition">{c.name}</div>
                      <div className="text-sm text-gray-600 mt-1">{c.date} · 参加者 {c.participants}人</div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${levelColors[c.level] ?? "text-gray-400 bg-gray-400/10"}`}>
                      {c.level}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Ranking */}
        <section>
          <h2 className="text-lg font-semibold mb-3 flex items-center justify-between">
            ランキング
            <Link href="/ranking" className="text-sm text-blue-400 hover:text-blue-300 transition font-normal">
              全体を見る →
            </Link>
          </h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            {topRankers.map((r, i) => (
              <div
                key={r.rank}
                className={`flex items-center gap-3 px-4 py-3 ${i < topRankers.length - 1 ? "border-b border-gray-800" : ""}`}
              >
                <span className={`w-6 text-center text-sm font-bold ${r.rank === 1 ? "text-yellow-400" : r.rank === 2 ? "text-gray-300" : r.rank === 3 ? "text-orange-400" : "text-gray-600"}`}>
                  {r.rank}
                </span>
                <span className="flex-1 text-sm font-medium">{r.name}</span>
                <span className="text-sm text-blue-400 font-mono">{r.score}</span>
                <span className="text-xs text-gray-600">{r.solved}問</span>
              </div>
            ))}
          </div>

          {/* Level guide */}
          <div className="mt-6 bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-3 text-gray-400">難易度ガイド</h3>
            <div className="space-y-2 text-xs">
              {[
                { lv: "Lv.1", label: "高校基礎", color: "text-green-400" },
                { lv: "Lv.2", label: "センター〜標準私大", color: "text-yellow-400" },
                { lv: "Lv.3", label: "旧帝大レベル", color: "text-orange-400" },
                { lv: "Lv.4", label: "物理オリンピック", color: "text-red-400" },
              ].map((l) => (
                <div key={l.lv} className="flex gap-2">
                  <span className={`font-mono font-bold ${l.color}`}>{l.lv}</span>
                  <span className="text-gray-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
