import styles from "../policy.module.css";

const DEVELOPER = "ptalk";
const CONTACT_EMAIL = "connect.ptalk@gmail.com";
const THREADS_HANDLE = "@ptalk.design";
const THREADS_URL = "https://www.threads.net/@ptalk.design";
// 生效日期 (effective date)
const EFFECTIVE_DATE = "2026-07-15";

export default function PolicyEn() {
  return (
    <>
      <h1 className={styles.title}>Lock In Privacy Policy</h1>
      <p className={styles.effective}>
        Effective date: <time dateTime={EFFECTIVE_DATE}>July 15, 2026</time>
      </p>

      <section className={styles.section}>
        <h2>1. Introduction</h2>
        <p>
          Lock In is an iOS app lock that helps you hold yourself accountable and
          stay focused on the time you have already invested. We take your
          privacy seriously: Lock In runs on your device with no proprietary
          backend server, and your <strong>core data such as lock commitments and
          goals</strong> stays on your own device — it is not uploaded or
          transmitted elsewhere. (The app additionally uses Firebase and AdMob for
          anonymous analytics and ads — see Section 5.)
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. What Data We Collect</h2>
        <p>
          <strong>We ourselves do not collect any personally identifiable information.</strong>{" "}
          Lock In has no sign-up and no accounts, and we do not directly collect
          your email, name, location, or contacts (for data collected by
          third-party SDKs, see Section 5).
        </p>
        <p>
          The following data you create while using Lock In is{" "}
          <strong>stored only on your device</strong> (via iOS AsyncStorage and an
          App Group). Neither we nor any third party can access it:
        </p>
        <ul>
          <li>The lock commitments and durations you set;</li>
          <li>The nickname and personal goals you enter;</li>
          <li>
            The apps you choose to restrict — but note that what we receive is an
            Apple-encrypted <strong>opaque token</strong>, not the app&apos;s name
            or icon (see Section 3);
          </li>
          <li>
            Your &quot;slip&quot; records (e.g., how often you tried to open a
            locked app), kept purely for your own self-awareness.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>3. Use and Limits of Screen Time / FamilyControls</h2>
        <p>
          Lock In uses Apple&apos;s system frameworks{" "}
          <strong>Screen Time</strong> and <strong>FamilyControls</strong> to
          intercept apps. When you choose apps to restrict, iOS asks for your
          authorization, and the system&apos;s Shield mechanism then intercepts a
          locked app when you try to open it.
        </p>
        <div className={styles.callout}>
          <p>
            <strong>Important technical limitation:</strong> Through these Apple
            frameworks, what we receive is an Apple-encrypted{" "}
            <strong>opaque token</strong>. This means Lock In&apos;s code{" "}
            <strong>technically cannot know</strong> which app you selected — not
            its name, bundle id, or icon — and{" "}
            <strong>cannot read any app&apos;s content or usage</strong>. All we
            can do is ask the system to intercept the items you selected yourself.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2>4. How Data Is Stored and Protected</h2>
        <p>
          The data you set inside the app is <strong>stored only on your
          device</strong> and is never uploaded to our servers (we don&apos;t
          operate a proprietary one); for data transmitted by third-party SDKs,
          see Section 5. Because this data lives only on your device, clearing it
          inside the app or uninstalling Lock In deletes the associated data along
          with it.
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. Third-Party Services</h2>
        <p>
          <strong>This app uses the following third-party services:</strong>
        </p>
        <ul>
          <li>
            <strong>Firebase Analytics (Google):</strong> Collects anonymous,
            aggregated app-usage statistics (e.g., feature usage counts, crash
            information) to help us understand how the app is used and improve it.
            This aggregated data is not used to identify you personally.
          </li>
          <li>
            <strong>Google AdMob (Google):</strong> Displays ads inside the app.
            Under iOS <strong>App Tracking Transparency (ATT)</strong>, if you{" "}
            <strong>grant tracking permission</strong>, identifiers such as your
            device advertising ID may be used for{" "}
            <strong>personalized ads</strong>; if you <strong>decline</strong>, we
            serve only <strong>non-personalized ads</strong>. You can change this
            at any time under Settings → Privacy &amp; Security → Tracking.
          </li>
        </ul>
        <p>
          Both services are provided by Google, and their data handling is subject
          to Google&apos;s Privacy Policy:{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://policies.google.com/privacy
          </a>
          . Data transmitted through these SDKs is used only for analytics and
          advertising — it is never used to identify the lock commitments, goals,
          or personal content you set inside the app; that data still stays only on
          your device (see Sections 2 and 4).
        </p>
        <p>
          If we offer a paid subscription in the future, payments will be processed
          through the <strong>Apple App Store</strong>. Payment and credit-card
          information is handled entirely by Apple; we never have access to your
          payment data. Should we later introduce any other privacy-affecting
          third-party service, we will update this policy beforehand.
        </p>
      </section>

      <section className={styles.section}>
        <h2>6. Children&apos;s Privacy</h2>
        <p>
          Lock In is not designed specifically for children, and we do not
          knowingly collect personal data from children. Because the app itself
          collects no personally identifiable information and requires no account,
          we do not gather personal data from users of any age.
        </p>
      </section>

      <section className={styles.section}>
        <h2>7. Your Rights</h2>
        <p>
          Because your data exists only on your device, you are always in full
          control of it. You can clear your data inside the app or simply
          uninstall Lock In to delete all associated data — no need to contact us
          or wait for processing.
        </p>
      </section>

      <section className={styles.section}>
        <h2>8. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will be
          posted on this page, and the &quot;Effective date&quot; at the top will
          be updated. We encourage you to revisit this page periodically for the
          latest version.
        </p>
      </section>

      <section className={styles.section}>
        <h2>9. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us:
        </p>
        <ul>
          <li>Developer: {DEVELOPER}</li>
          <li>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
          <li>
            Threads:{" "}
            <a href={THREADS_URL} target="_blank" rel="noopener noreferrer">
              {THREADS_HANDLE}
            </a>
          </li>
        </ul>
      </section>

      <footer className={styles.footer}>
        <p>© {DEVELOPER}. Lock In.</p>
      </footer>
    </>
  );
}
