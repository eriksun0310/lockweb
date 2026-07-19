import type { Metadata } from "next";
import PolicyLayout from "../../_components/PolicyLayout";
import PolicyEn from "../../_components/PolicyEn";

export const metadata: Metadata = {
  title: "Lock In Privacy Policy",
  description:
    "Lock In is an on-device iOS app lock. Core data stays on your device with no proprietary backend server; it also uses Firebase and AdMob for anonymous analytics and ads. This page describes our privacy policy.",
  robots: {
    index: true,
    follow: true,
  },
};

// /privacy/en — 英文版隱私權政策
export default function PrivacyEn() {
  return (
    <PolicyLayout lang="en">
      <PolicyEn />
    </PolicyLayout>
  );
}
