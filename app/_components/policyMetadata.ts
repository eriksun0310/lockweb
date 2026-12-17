import type { Metadata } from "next";

const ZH_PATH = "/privacy/";
const EN_PATH = "/privacy/en/";

// 中英文政策互相指向的 hreflang；兩種語言的頁面必須列出同一組網址
const languages = {
  "zh-Hant": ZH_PATH,
  en: EN_PATH,
  "x-default": ZH_PATH,
};

// 首頁與 /privacy/ 內容相同，共用這份 metadata，canonical 統一為 /privacy/
export const policyMetadataZh: Metadata = {
  title: "Lock In 隱私權政策",
  description:
    "Lock In iOS 應用程式鎖的隱私權政策：鎖定承諾、目標等核心資料只儲存在你的裝置本機，並說明 Screen Time 權限，以及 Firebase 匿名分析與 AdMob 廣告的資料使用方式。",
  alternates: { canonical: ZH_PATH, languages },
};

export const policyMetadataEn: Metadata = {
  title: "Lock In Privacy Policy",
  description:
    "Privacy policy for Lock In, an iOS app lock. Lock commitments and goals stay on your device. Covers Screen Time access, Firebase analytics and AdMob ads.",
  alternates: { canonical: EN_PATH, languages },
};
