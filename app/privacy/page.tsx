import PolicyLayout from "../_components/PolicyLayout";
import PolicyZh from "../_components/PolicyZh";
import { policyMetadataZh } from "../_components/policyMetadata";

export const metadata = policyMetadataZh;

// /privacy — 與首頁相同的繁中隱私權政策
export default function Privacy() {
  return (
    <PolicyLayout lang="zh">
      <PolicyZh />
    </PolicyLayout>
  );
}
