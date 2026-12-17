import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lockweb-8fd2.vercel.app"),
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
