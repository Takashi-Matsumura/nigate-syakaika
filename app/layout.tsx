import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

const zenMaru = Zen_Maru_Gothic({
  variable: "--font-zen-maru",
  weight: ["500", "700", "900"],
  preload: false,
});

export const metadata: Metadata = {
  title: "ニガテじゃない｜都道府県シルエット",
  description: "シルエットを見て都道府県を当て、日本地図に色をぬっていく、小学生のための学習クイズ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={zenMaru.variable}>
      <body>{children}</body>
    </html>
  );
}
