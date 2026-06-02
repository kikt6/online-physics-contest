import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Online Physics Contest",
  description: "物理の競技コンテストプラットフォーム",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-gray-950 text-gray-100 min-h-screen antialiased">
        <nav className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 flex items-center gap-6 h-14">
            <Link href="/" className="text-blue-400 font-bold text-xl tracking-tight hover:text-blue-300 transition">
              OPC
            </Link>
            <span className="text-gray-600 text-xs hidden sm:block">Online Physics Contest</span>
            <div className="flex-1" />
            <Link href="/contests" className="text-sm text-gray-300 hover:text-white transition">コンテスト</Link>
            <Link href="/problems" className="text-sm text-gray-300 hover:text-white transition">問題一覧</Link>
            <Link href="/ranking" className="text-sm text-gray-300 hover:text-white transition">ランキング</Link>
            <Link href="/about" className="text-sm text-gray-300 hover:text-white transition">概要</Link>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="border-t border-gray-800 mt-20 py-8 text-center text-gray-600 text-sm">
          © 2025 Online Physics Contest
        </footer>
      </body>
    </html>
  );
}
