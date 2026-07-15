import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AppLock 隱私權政策",
  description:
    "AppLock 為純本機運作的 iOS 應用程式鎖，不收集任何個人識別資訊、無後端伺服器。本頁說明我們的隱私權政策。",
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
