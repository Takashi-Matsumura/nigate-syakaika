import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

const zenMaru = Zen_Maru_Gothic({
  variable: "--font-zen-maru",
  weight: ["500", "700", "900"],
  preload: false,
});

export const metadata: Metadata = {
  title: "ニガテじゃない｜日本の地理",
  description: "地図や絵、グラフを見て、都道府県、山や川、海や島、地図記号、気候、産業を声に出して答えながら覚える、小学生のための日本地理の学習クイズ",
  // iPhone のホーム画面での名前。capable にすると記録の保存場所が Safari と分かれるので、ふつうに開く
  appleWebApp: { capable: false, title: "ニガテじゃない" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={zenMaru.variable}>
      <body>{children}</body>
    </html>
  );
}
