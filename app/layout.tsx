import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

const zenMaru = Zen_Maru_Gothic({
  variable: "--font-zen-maru",
  weight: ["500", "700", "900"],
  preload: false,
});

export const metadata: Metadata = {
  title: "ニガテじゃない｜社会と英語とIT",
  description: "日本の地理と英単語、ITの言葉を、地図や絵を見たり、音を聞いたりして、声に出して答えながら覚える学習クイズ",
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
