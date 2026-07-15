import type { Metadata } from "next";
import PolicyLayout from "../../_components/PolicyLayout";
import PolicyEn from "../../_components/PolicyEn";

export const metadata: Metadata = {
  title: "AppLock Privacy Policy",
  description:
    "AppLock is an on-device iOS app lock. It collects no personally identifiable information and has no backend server. This page describes our privacy policy.",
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
