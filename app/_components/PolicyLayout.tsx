import type { ReactNode } from "react";
import Link from "next/link";
import styles from "../policy.module.css";

type Lang = "zh" | "en";

interface PolicyLayoutProps {
  lang: Lang;
  children: ReactNode;
}

// PTalk 學習地圖上的 Lock In 介紹頁
const APP_URL = "https://p-talk-learning-map.vercel.app/apps/lockin";

const labels = {
  zh: {
    zh: "繁體中文",
    en: "English",
    aria: "語言切換",
    app: "Lock In 介紹與下載",
  },
  en: {
    zh: "繁體中文",
    en: "English",
    aria: "Language switcher",
    app: "About & download Lock In",
  },
} as const;

/**
 * 共用的政策頁骨架：頂列（語言切換 + App 介紹連結）+ <main> 容器。
 * 繁中內容渲染於 `/`（首頁）；英文於 `/privacy/en/`。
 */
export default function PolicyLayout({ lang, children }: PolicyLayoutProps) {
  const t = labels[lang];

  return (
    <div
      className={styles.page}
      // 文件根為 zh-Hant；英文頁在此覆寫語言，讓輔助科技正確辨識內容語言
      lang={lang === "en" ? "en" : undefined}
    >
      <header className={styles.topBar}>
        <nav className={styles.langSwitch} aria-label={t.aria}>
          {lang === "zh" ? (
            <span className={styles.current} aria-current="true">
              {t.zh}
            </span>
          ) : (
            <Link href="/">{t.zh}</Link>
          )}
          <span aria-hidden="true">·</span>
          {lang === "en" ? (
            <span className={styles.current} aria-current="true">
              {t.en}
            </span>
          ) : (
            <Link href="/privacy/en/">{t.en}</Link>
          )}
        </nav>
        <a href={APP_URL} target="_blank" rel="noopener noreferrer">
          {t.app}
        </a>
      </header>
      <main>{children}</main>
    </div>
  );
}
