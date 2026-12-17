import PolicyLayout from "../../_components/PolicyLayout";
import PolicyEn from "../../_components/PolicyEn";
import { policyMetadataEn } from "../../_components/policyMetadata";

export const metadata = policyMetadataEn;

// /privacy/en — 英文版隱私權政策
export default function PrivacyEn() {
  return (
    <PolicyLayout lang="en">
      <PolicyEn />
    </PolicyLayout>
  );
}
