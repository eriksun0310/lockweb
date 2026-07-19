import styles from "../policy.module.css";

const DEVELOPER = "ptalk";
const CONTACT_EMAIL = "connect.ptalk@gmail.com";
const THREADS_HANDLE = "@ptalk.design";
const THREADS_URL = "https://www.threads.net/@ptalk.design";
// 生效日期（可之後修改）
const EFFECTIVE_DATE = "2026-07-15";

export default function PolicyZh() {
  return (
    <>
      <h1 className={styles.title}>Lock In 隱私權政策</h1>
      <p className={styles.effective}>
        生效日期：<time dateTime={EFFECTIVE_DATE}>2026 年 7 月 15 日</time>
      </p>

      <section className={styles.section}>
        <h2>1. 前言</h2>
        <p>
          Lock In 是一款協助你自我約束、專注於「已投入時間」的 iOS
          應用程式鎖。我們高度重視你的隱私：Lock In
          採「純本機」運作，沒有自有後端伺服器，你的<strong>鎖定承諾、目標等核心資料</strong>只會留在你自己的裝置上，不會上傳、不會外傳（App 另使用 Firebase 與 AdMob 進行匿名分析與廣告，詳見第 5 節）。
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. 我們收集哪些資料</h2>
        <p>
          <strong>我們自身不收集任何個人識別資訊。</strong>{" "}
          Lock In
          不要求註冊、不需要帳號，我們也不會主動收集你的 email、姓名、位置或聯絡人（第三方 SDK 的資料收集見第 5 節）。
        </p>
        <p>
          你在使用 Lock In 過程中產生的下列資料，<strong>全部只儲存在你的裝置本機</strong>
          （透過 iOS 的 AsyncStorage 與 App Group），我們與任何第三方都無法存取：
        </p>
        <ul>
          <li>你設定的鎖定承諾與期限；</li>
          <li>你自訂的稱呼與個人目標文字；</li>
          <li>
            你選取要限制的 App——但請注意，我們拿到的是 Apple 加密過的
            <strong>不透明權杖（token）</strong>，並非 App 名稱或 icon（詳見第 3 節）；
          </li>
          <li>你的「手滑紀錄」（例如嘗試開啟被鎖 App 的次數等自我覺察用途的統計）。</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>3. Screen Time / FamilyControls 的使用與限制</h2>
        <p>
          Lock In 透過 Apple 的系統框架 <strong>Screen Time（螢幕使用時間）</strong> 與{" "}
          <strong>FamilyControls</strong> 來達成 App
          攔截功能。當你要限制某些 App 時，iOS 會要求你授權，之後由系統的
          Shield 機制在你開啟被鎖 App 時進行攔截。
        </p>
        <div className={styles.callout}>
          <p>
            <strong>重要的技術限制：</strong>透過這些 Apple
            系統框架，我們取得的是 Apple <strong>加密過的不透明權杖（opaque token）</strong>。
            這代表在技術上，Lock In 的程式碼<strong>根本無法得知</strong>你選了哪個 App
            的名稱、bundle id 或 icon，<strong>也無法讀取任何 App 的內容或使用情形</strong>。
            我們能做的僅是請系統攔截你自己選定的項目。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>4. 資料如何儲存與保護</h2>
        <p>
          你在 App 內設定的資料皆<strong>只儲存在你的裝置本機</strong>，不會上傳到我們的伺服器（我們沒有自有伺服器）；第三方 SDK 的資料傳輸見第 5 節。
          由於這些資料僅存在本機，當你在 App 內清除資料，或將 Lock In
          從裝置上解除安裝時，相關資料即會一併被清除。
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. 第三方服務</h2>
        <p>
          <strong>本 App 使用下列第三方服務：</strong>
        </p>
        <ul>
          <li>
            <strong>Firebase Analytics（Google）</strong>：收集匿名的 App
            使用行為統計（例如功能使用次數、當機資訊），用於了解使用狀況並改善產品。這些資料經彙整後不用於識別你個人身分。
          </li>
          <li>
            <strong>Google AdMob（Google）</strong>：於 App 內顯示廣告。依 iOS 的{" "}
            <strong>App Tracking Transparency（ATT）</strong> 機制，若你
            <strong>同意追蹤</strong>，你的裝置識別碼等資料可能用於
            <strong>個人化廣告</strong>；若你<strong>不同意</strong>，我們僅投放
            <strong>非個人化廣告</strong>。你可隨時於「設定 → 隱私權與安全性 →
            追蹤」變更授權。
          </li>
        </ul>
        <p>
          這兩項服務由 Google 提供，其資料處理適用 Google 的隱私權政策：
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://policies.google.com/privacy
          </a>
          。透過這些 SDK
          傳輸的資料僅限分析與廣告用途，我們不會用它來識別你在 App
          內設定的鎖定承諾、目標或個人內容——那些資料仍只保存在你的裝置本機（見第
          2、4 節）。
        </p>
        <p>
          若未來提供付費訂閱，付款將透過 <strong>Apple App Store</strong>
          處理，付款與信用卡資訊完全由 Apple
          處理，我們不會接觸到你的付款資料。若我們日後導入其他會影響隱私的第三方服務，我們會事先更新本政策。
        </p>
      </section>

      <section className={styles.section}>
        <h2>6. 兒童隱私</h2>
        <p>
          Lock In 並非特別針對兒童設計，我們不會刻意收集兒童的個人資料。由於本 App
          本身不收集任何個人識別資訊，也不需要帳號，因此我們不會針對任何年齡層蒐集個資。
        </p>
      </section>

      <section className={styles.section}>
        <h2>7. 你的權利</h2>
        <p>
          因為你的資料只存在你的裝置本機，你隨時可以完全掌控它：你可以在 App
          內清除資料，或直接將 Lock In 解除安裝，即可刪除全部相關資料。無需聯絡我們、也無需等待處理。
        </p>
      </section>

      <section className={styles.section}>
        <h2>8. 政策變更</h2>
        <p>
          我們可能會不定期更新本隱私權政策。任何變更都會發布於本頁面，並更新頂端的「生效日期」。建議你不時回來查看最新版本。
        </p>
      </section>

      <section className={styles.section}>
        <h2>9. 聯絡我們</h2>
        <p>
          若你對本隱私權政策有任何疑問，歡迎透過以下方式與我們聯絡：
        </p>
        <ul>
          <li>開發者：{DEVELOPER}</li>
          <li>
            Email：<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
          <li>
            Threads：
            <a href={THREADS_URL} target="_blank" rel="noopener noreferrer">
              {THREADS_HANDLE}
            </a>
          </li>
        </ul>
      </section>

      <footer className={styles.footer}>
        <p>© {DEVELOPER}. Lock In。</p>
      </footer>
    </>
  );
}
