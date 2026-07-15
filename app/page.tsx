import PolicyLayout from "./_components/PolicyLayout";
import PolicyZh from "./_components/PolicyZh";

// 首頁 = 繁中隱私權政策（確保根網址就能看到政策）
export default function Home() {
  return (
    <PolicyLayout lang="zh">
      <PolicyZh />
    </PolicyLayout>
  );
}
