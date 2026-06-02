import Link from "next/link";

const contests = [
  {
    id: "opc-001",
    name: "OPC #1 力学入門",
    date: "2025-07-06 21:00",
    duration: "90分",
    level: "Lv.2–3",
    problems: 8,
    status: "upcoming",
    description: "力学の基礎〜旧帝大レベルの問題8問。運動方程式・エネルギー・運動量をカバー。",
  },
  {
    id: "opc-002",
    name: "OPC #2 力学応用",
    date: "2025-07-13 21:00",
    duration: "90分",
    level: "Lv.3",
    problems: 8,
    status: "upcoming",
    description: "円運動・万有引力・剛体の回転。旧帝大の過去問レベルに挑戦。",
  },
  {
    id: "opc-000",
    name: "OPC #0 プレコンテスト",
    date: "2025-06-29",
    duration: "60分",
    level: "Lv.1–2",
    problems: 6,
    status: "finished",
    description: "OPCの記念すべき第0回。高校基礎〜標準レベルの力学問題。",
    participants: 24,
    winner: "physics_master",
  },
];

const levelColor: Record<string, string> = {
  "Lv.1–2": "text-green-400 bg-green-400/10 border-green-400/20",
  "Lv.2–3": "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  "Lv.3":   "text-orange-400 bg-orange-400/10 border-orange-400/20",
  "Lv.4":   "text-red-400 bg-red-400/10 border-red-400/20",
};

export default function ContestsPage() {
  const upcoming = contests.filter((c) => c.status === "upcoming");
  const finished = contests.filter((c) => c.status === "finished");

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">コンテスト</h1>
        <p className="text-gray-400 text-sm">定期開催の物理競技コンテスト。毎週日曜21時スタート。</p>
      </div>

      {/* Upcoming */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse inline-block" />
          開催予定
        </h2>
        <div className="space-y-4">
          {upcoming.map((c) => (
            <div
              key={c.id}
              className="bg-gray-900 border border-gray-800 hover:border-blue-500/40 rounded-2xl p-6 transition"
            >
              <div className="flex flex-wrap items-start gap-4 justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold mb-1">{c.name}</h3>
                  <p className="text-sm text-gray-500">{c.date} 開始 · {c.duration} · {c.problems}問</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full border font-medium ${levelColor[c.level]}`}>
                  {c.level}
                </span>
              </div>
              <p className="text-sm text-gray-400 mb-4">{c.description}</p>
              <div className="flex gap-2">
                <span className="text-xs px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/20 font-medium">
                  開催待ち
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Finished */}
      <section>
        <h2 className="text-lg font-semibold mb-4 text-gray-400">終了済み</h2>
        <div className="space-y-4">
          {finished.map((c) => (
            <div
              key={c.id}
              className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-start gap-4 justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-300 mb-1">{c.name}</h3>
                  <p className="text-sm text-gray-600">{c.date} · {c.duration} · {c.problems}問</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full border font-medium ${levelColor[c.level]}`}>
                  {c.level}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-4">{c.description}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="text-gray-600">参加者: <span className="text-gray-400">{c.participants}人</span></span>
                <span className="text-gray-600">優勝: <span className="text-yellow-400">{c.winner}</span></span>
              </div>
              <div className="mt-4">
                <Link
                  href={`/problems`}
                  className="text-sm text-blue-400 hover:text-blue-300 transition"
                >
                  過去問を解く →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
