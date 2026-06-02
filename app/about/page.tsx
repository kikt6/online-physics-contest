import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">OPCについて</h1>
      <p className="text-gray-400 text-sm mb-10">Online Physics Contest とは</p>

      <div className="space-y-8 text-gray-300">
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3 text-white">コンセプト</h2>
          <p className="text-sm leading-relaxed">
            Online Physics Contest（OPC）は、高校物理から物理オリンピックレベルまでをカバーする
            日本初の本格的な物理競技コンテストプラットフォームです。
            数学版の OMC（Online Math Contest）に触発され、物理でも同じような競技文化を作ることを目指しています。
          </p>
        </section>

        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-white">難易度レベル</h2>
          <div className="space-y-3">
            {[
              { lv: "Lv.1", label: "高校基礎", desc: "教科書レベル。基本的な公式の適用。", color: "text-green-400 border-green-400/30 bg-green-400/5" },
              { lv: "Lv.2", label: "センター〜標準私大", desc: "共通テスト・日東駒専〜MARCHレベル。", color: "text-yellow-400 border-yellow-400/30 bg-yellow-400/5" },
              { lv: "Lv.3", label: "旧帝大レベル", desc: "東大・京大・阪大・名大・東北大・九大・北大の入試レベル。複数概念の組み合わせ。", color: "text-orange-400 border-orange-400/30 bg-orange-400/5" },
              { lv: "Lv.4", label: "物理オリンピック", desc: "IPhO（国際物理オリンピック）レベル。高度な数学的処理を含む。", color: "text-red-400 border-red-400/30 bg-red-400/5" },
            ].map((l) => (
              <div key={l.lv} className={`rounded-xl border p-4 ${l.color}`}>
                <div className="flex gap-3 items-center mb-1">
                  <span className="font-mono font-bold text-sm">{l.lv}</span>
                  <span className="font-semibold text-sm text-white">{l.label}</span>
                </div>
                <p className="text-xs opacity-80">{l.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3 text-white">カテゴリ</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {["力学", "電磁気", "熱力学", "波動", "原子物理", "相対論（予定）"].map((cat) => (
              <div key={cat} className="bg-gray-800 rounded-lg px-3 py-2 text-sm text-center text-gray-300">
                {cat}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-3 text-white">コンテスト形式</h2>
          <ul className="text-sm space-y-2 text-gray-400">
            <li>・ 毎週日曜日 21:00 開始（90分）</li>
            <li>・ 記述式・数値解答形式</li>
            <li>・ リアルタイムランキング更新</li>
            <li>・ 終了後に全問の解説を公開</li>
            <li>・ 難易度・正答率によりポイントが変動</li>
          </ul>
        </section>
      </div>

      <div className="mt-10 flex gap-3">
        <Link href="/contests" className="flex-1 py-3 text-center rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition text-sm font-medium">
          コンテストに参加する
        </Link>
        <Link href="/problems" className="flex-1 py-3 text-center rounded-xl border border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white transition text-sm">
          問題を練習する
        </Link>
      </div>
    </div>
  );
}
