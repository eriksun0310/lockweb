import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lock In 隱私權政策",
  description:
    "Lock In 是一款 iOS 應用程式鎖，核心資料採本機運作、無自有後端伺服器；並使用 Firebase 與 AdMob 進行匿名分析與廣告。本頁說明我們的隱私權政策。",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // 根 lang 設為繁中；英文頁面在其容器上另行覆寫 lang（見 privacy/en）。
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
