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
      <h1 className={styles.title}>AppLock 隱私權政策</h1>
      <p className={styles.effective}>
        生效日期：<time dateTime={EFFECTIVE_DATE}>2026 年 7 月 15 日</time>
      </p>

      <section className={styles.section}>
        <h2>1. 前言</h2>
        <p>
          AppLock 是一款協助你自我約束、專注於「已投入時間」的 iOS
          應用程式鎖。我們高度重視你的隱私：AppLock
          採「純本機」運作，沒有後端伺服器，你的所有資料只會留在你自己的裝置上，不會上傳、不會外傳。
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. 我們收集哪些資料</h2>
        <p>
          <strong>我們不收集任何個人識別資訊。</strong>{" "}
          AppLock
          不要求註冊、不需要帳號，也不會收集你的 email、姓名、位置、聯絡人或裝置識別碼。
        </p>
        <p>
          你在使用 AppLock 過程中產生的下列資料，<strong>全部只儲存在你的裝置本機</strong>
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
          AppLock 透過 Apple 的系統框架 <strong>Screen Time（螢幕使用時間）</strong> 與{" "}
          <strong>FamilyControls</strong> 來達成 App
          攔截功能。當你要限制某些 App 時，iOS 會要求你授權，之後由系統的
          Shield 機制在你開啟被鎖 App 時進行攔截。
        </p>
        <div className={styles.callout}>
          <p>
            <strong>重要的技術限制：</strong>透過這些 Apple
            系統框架，我們取得的是 Apple <strong>加密過的不透明權杖（opaque token）</strong>。
            這代表在技術上，AppLock 的程式碼<strong>根本無法得知</strong>你選了哪個 App
            的名稱、bundle id 或 icon，<strong>也無法讀取任何 App 的內容或使用情形</strong>。
            我們能做的僅是請系統攔截你自己選定的項目。
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>4. 資料如何儲存與保護</h2>
        <p>
          所有資料皆<strong>只儲存在你的裝置本機</strong>，不會上傳到任何伺服器（我們也沒有伺服器）。
          由於資料僅存在本機，當你在 App 內清除資料，或將 AppLock
          從裝置上解除安裝時，相關資料即會一併被清除。
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. 第三方服務</h2>
        <p>
          <strong>目前 AppLock 不含任何第三方分析或追蹤 SDK。</strong>
        </p>
        <p>
          未來若免費版加入廣告、或提供付費訂閱，付款將透過 <strong>Apple App Store</strong>
          處理，付款與信用卡資訊完全由 Apple
          處理，我們不會接觸到你的付款資料。若我們日後導入任何會影響隱私的第三方服務（例如廣告或訂閱管理），我們會事先更新本政策。
        </p>
      </section>

      <section className={styles.section}>
        <h2>6. 兒童隱私</h2>
        <p>
          AppLock 並非特別針對兒童設計，我們不會刻意收集兒童的個人資料。由於本 App
          不收集任何個人識別資訊，也不需要帳號，因此不會針對任何年齡層蒐集個資。
        </p>
      </section>

      <section className={styles.section}>
        <h2>7. 你的權利</h2>
        <p>
          因為你的資料只存在你的裝置本機，你隨時可以完全掌控它：你可以在 App
          內清除資料，或直接將 AppLock 解除安裝，即可刪除全部相關資料。無需聯絡我們、也無需等待處理。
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
        <p>© {DEVELOPER}. AppLock。</p>
      </footer>
    </>
  );
}
