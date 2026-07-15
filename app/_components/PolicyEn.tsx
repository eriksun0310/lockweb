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
      <h1 className={styles.title}>AppLock Privacy Policy</h1>
      <p className={styles.effective}>
        Effective date: <time dateTime={EFFECTIVE_DATE}>July 15, 2026</time>
      </p>

      <section className={styles.section}>
        <h2>1. Introduction</h2>
        <p>
          AppLock is an iOS app lock that helps you hold yourself accountable and
          stay focused on the time you have already invested. We take your
          privacy seriously: AppLock runs entirely on your device. There is no
          backend server, and all of your data stays on your own device — nothing
          is uploaded or transmitted elsewhere.
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. What Data We Collect</h2>
        <p>
          <strong>We do not collect any personally identifiable information.</strong>{" "}
          AppLock has no sign-up and no accounts, and it does not collect your
          email, name, location, contacts, or device identifiers.
        </p>
        <p>
          The following data you create while using AppLock is{" "}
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
          AppLock uses Apple&apos;s system frameworks{" "}
          <strong>Screen Time</strong> and <strong>FamilyControls</strong> to
          intercept apps. When you choose apps to restrict, iOS asks for your
          authorization, and the system&apos;s Shield mechanism then intercepts a
          locked app when you try to open it.
        </p>
        <div className={styles.callout}>
          <p>
            <strong>Important technical limitation:</strong> Through these Apple
            frameworks, what we receive is an Apple-encrypted{" "}
            <strong>opaque token</strong>. This means AppLock&apos;s code{" "}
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
          All data is <strong>stored only on your device</strong> and is never
          uploaded to any server (we don&apos;t operate one). Because the data
          lives only on your device, clearing it inside the app or uninstalling
          AppLock deletes the associated data along with it.
        </p>
      </section>

      <section className={styles.section}>
        <h2>5. Third-Party Services</h2>
        <p>
          <strong>
            AppLock currently contains no third-party analytics or tracking SDKs.
          </strong>
        </p>
        <p>
          If the free version adds advertising in the future, or if we offer a paid
          subscription, payments will be processed through the{" "}
          <strong>Apple App Store</strong>. Payment and credit-card information is
          handled entirely by Apple; we never have access to your payment data.
          Should we later introduce any privacy-affecting third-party service (such
          as advertising or subscription management), we will update this policy
          beforehand.
        </p>
      </section>

      <section className={styles.section}>
        <h2>6. Children&apos;s Privacy</h2>
        <p>
          AppLock is not designed specifically for children, and we do not
          knowingly collect personal data from children. Because the app collects
          no personally identifiable information and requires no account, it does
          not gather personal data from users of any age.
        </p>
      </section>

      <section className={styles.section}>
        <h2>7. Your Rights</h2>
        <p>
          Because your data exists only on your device, you are always in full
          control of it. You can clear your data inside the app or simply
          uninstall AppLock to delete all associated data — no need to contact us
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
        <p>© {DEVELOPER}. AppLock.</p>
      </footer>
    </>
  );
}
