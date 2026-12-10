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
            <b className="text-[var(--text)]">Qibla:</b> calculated on the phone. Nothing is sent.
          </li>
        </ul>
        <p>
          These services receive your IP address and coordinates under their own policies. We do not
          run a server that stores them and we do not link them to you. You can decline location
          permission and enter a city instead.
        </p>
      </Section>

      <Section title="Accessibility Service and overlay">
        <p>
          To show the prayer pause, waqt. uses an Android Accessibility Service. It reads{" "}
          <b className="text-[var(--text)]">only the package name of the app in front</b> and is
          declared with <code>canRetrieveWindowContent=&quot;false&quot;</code>, so it cannot read
          text, messages, passwords or anything on screen. It does not click, type or change
          anything. The package name is compared on the device with your chosen list and is never
          stored or sent. The &quot;display over other apps&quot; permission is used only to draw
          the pause. You can switch both off in Android Settings at any time.
        </p>
      </Section>

      <Section title="Permissions">
        <p>
          Location (prayer times, Qibla, nearby masjid), notifications and exact alarms (reminders
          at the adhan time), foreground service (keeps the guard running), battery optimization
          exemption (optional, so the system does not stop the guard), boot completed (restores
          reminders), vibration.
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
          Deny or revoke location, notification and accessibility access in Android Settings. Delete
          everything by uninstalling or clearing app storage.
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
