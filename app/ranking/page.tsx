const rankers = [
  { rank: 1,  name: "physics_master",  score: 580, solved: 18, level: "Lv.4", badge: "🥇" },
  { rank: 2,  name: "quantum_solver",  score: 540, solved: 17, level: "Lv.4", badge: "🥈" },
  { rank: 3,  name: "newton_fan",      score: 510, solved: 16, level: "Lv.3", badge: "🥉" },
  { rank: 4,  name: "orbital_mech",    score: 480, solved: 15, level: "Lv.3", badge: "" },
  { rank: 5,  name: "wave_function",   score: 450, solved: 14, level: "Lv.3", badge: "" },
  { rank: 6,  name: "thermo_king",     score: 420, solved: 13, level: "Lv.3", badge: "" },
  { rank: 7,  name: "em_field",        score: 390, solved: 12, level: "Lv.2", badge: "" },
  { rank: 8,  name: "free_fall",       score: 350, solved: 11, level: "Lv.2", badge: "" },
  { rank: 9,  name: "pendulum_pro",    score: 310, solved: 10, level: "Lv.2", badge: "" },
  { rank: 10, name: "atomic_nucleus",  score: 280, solved: 9,  level: "Lv.2", badge: "" },
];

const levelColor: Record<string, string> = {
  "Lv.1": "text-green-400",
  "Lv.2": "text-yellow-400",
  "Lv.3": "text-orange-400",
  "Lv.4": "text-red-400",
};

export default function RankingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">ランキング</h1>
        <p className="text-gray-400 text-sm">全コンテストの累計スコアによる総合順位</p>
      </div>

      {/* Top 3 */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[rankers[1], rankers[0], rankers[2]].map((r, i) => (
          <div
            key={r.rank}
            className={`bg-gray-900 border rounded-2xl p-4 text-center ${
              i === 1
                ? "border-yellow-500/40 ring-1 ring-yellow-500/20 scale-105"
                : "border-gray-800"
            }`}
          >
            <div className="text-2xl mb-2">{r.badge}</div>
            <div className="font-bold text-sm mb-1">{r.name}</div>
            <div className="text-2xl font-mono font-bold text-blue-400">{r.score}</div>
            <div className="text-xs text-gray-500 mt-1">{r.solved}問正解</div>
          </div>
        ))}
      </div>

      {/* Full table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-4 py-2.5 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide">
          <span className="col-span-1">順位</span>
          <span className="col-span-5">ユーザー</span>
          <span className="col-span-2 text-center">段位</span>
          <span className="col-span-2 text-right">正解数</span>
          <span className="col-span-2 text-right">スコア</span>
        </div>
        {rankers.map((r, i) => (
          <div
            key={r.rank}
            className={`grid grid-cols-12 gap-2 px-4 py-3.5 items-center ${
              i < rankers.length - 1 ? "border-b border-gray-800/60" : ""
            } hover:bg-gray-800/40 transition`}
          >
            <span className={`col-span-1 font-bold text-sm ${
              r.rank === 1 ? "text-yellow-400" :
              r.rank === 2 ? "text-gray-300" :
              r.rank === 3 ? "text-orange-400" : "text-gray-600"
            }`}>
              {r.badge || r.rank}
            </span>
            <span className="col-span-5 font-medium text-sm">{r.name}</span>
            <span className={`col-span-2 text-center text-xs font-bold ${levelColor[r.level]}`}>
              {r.level}
            </span>
            <span className="col-span-2 text-right text-sm text-gray-400">{r.solved}問</span>
            <span className="col-span-2 text-right text-sm font-mono font-bold text-blue-400">
              {r.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
