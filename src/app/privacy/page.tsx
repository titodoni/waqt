import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy · waqt. Prayer Times & Focus",
  description:
    "waqt. has no accounts, no ads and no analytics. What you log stays on your phone.",
};

const EMAIL = "tito@asmorodonitito.my.id";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-9 border-t border-[var(--border)] pt-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2 space-y-3 text-[var(--text-muted)]">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[680px] px-5 py-12 leading-relaxed">
      <Link href="/" className="text-sm text-[var(--accent)] underline-offset-4 hover:underline">
        ← waqt.
      </Link>
      <h1 className="mt-6 font-[family-name:var(--font-serif)] text-4xl">
        waqt<span className="text-[var(--accent)]">.</span> Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        Effective December 10, 2026 · App: waqt. Prayer Times & Focus (<code>id.waqt.app</code>)
        <br />
        Developer: AOS Studio (titodoni) · Contact:{" "}
        <a className="text-[var(--accent)] underline" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </p>

      <Section title="Short version">
        <p className="text-lg text-[var(--text)]">
          waqt. has no accounts, no ads and no analytics. What you log stays on your phone. The app
          sends your coordinates to two public services only to give you prayer times and nearby
          masjid.
        </p>
      </Section>

      <Section title="What stays on your device">
        <p>
          Your settings, chosen apps, prayer log, rest days, streaks, snoozes and focus sessions are
          stored locally on your phone. We do not receive them. Uninstalling the app deletes them.
        </p>
      </Section>

      <Section title="What leaves your device">
        <ul className="list-disc space-y-2 ps-5">
          <li>
            <b className="text-[var(--text)]">Prayer times:</b> your latitude and longitude (or the
            city you enter) and the calculation method are sent to the Aladhan API (
            <code>api.aladhan.com</code>).
          </li>
          <li>
            <b className="text-[var(--text)]">Nearby masjid and musholla:</b> your coordinates are
            sent to OpenStreetMap Overpass servers to find places nearby.
          </li>
          <li>
            <b className="text-[var(--text)]">Quran verses and Hadith:</b> fetched at runtime from{" "}
            <code>quranenc.com</code> and <code>hadeethenc.com</code> (no personal data is sent)
            and cached locally on your device.
          </li>
          <li>
            <b className="text-[var(--text)]">Qibla:</b> calculated on the phone. Nothing is sent.
          </li>
        </ul>
        <p>
          These services receive your IP address and coordinates under their own policies. We do not
          run a server that stores them and we do not link them to you. You can decline location
          permission and enter a city instead.
        </p>
      </Section>

      <Section title="Usage Access and prayer pause">
        <p>
          To show the prayer pause when you open a distracting app during a prayer window, waqt.
          uses Android&apos;s <b className="text-[var(--text)]">Usage Access</b> (
          <code>PACKAGE_USAGE_STATS</code>) — <b className="text-[var(--text)]">not</b> an
          Accessibility Service. It checks{" "}
          <b className="text-[var(--text)]">only the package name of the app in front</b> during
          active prayer windows and stops automatically outside prayer times. It cannot read text,
          messages, passwords or anything on screen, and it launches its own full-screen pause
          screen instead of drawing a floating overlay over other apps (&quot;display over other
          apps&quot; is used only so Android permits launching the pause screen from the
          background). The foreground app name is checked on the device in memory and is never
          stored or sent. You can switch both off in Android Settings at any time.
        </p>
      </Section>

      <Section title="Permissions">
        <p>
          Location (prayer times, Qibla, nearby masjid), Usage Access and Display over other apps
          (detects chosen apps during prayer windows and opens the prayer pause), notifications and
          exact alarms (reminders at the adhan time and waking Prayer Guard at prayer time),
          foreground service (runs only during active prayer windows), battery optimization
          exemption (optional, so the system does not delay prayer windows), boot completed
          (restores reminders), vibration.
        </p>
      </Section>

      <Section title="Sharing, sale, children">
        <p>
          We do not sell or share personal data, and we do not show ads. The app is not directed to
          children under 13.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          Deny or revoke location, notification, usage access, and display-over-other-apps
          permissions in Android Settings. Delete everything by uninstalling or clearing app
          storage.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          If this policy changes, the new version will be published on this page with a new
          effective date.
        </p>
      </Section>
    </main>
  );
}
