import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service · waqt. Prayer Times & Focus",
  description:
    "Terms of service, prayer time and Qibla disclaimers, and third-party data attributions for waqt.",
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

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-[680px] px-5 py-12 leading-relaxed">
      <Link href="/" className="text-sm text-[var(--accent)] underline-offset-4 hover:underline">
        ← waqt.
      </Link>
      <h1 className="mt-6 font-[family-name:var(--font-serif)] text-4xl">
        waqt<span className="text-[var(--accent)]">.</span> Terms of Service
      </h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        Effective January 1, 2027 · App: waqt. Prayer Times &amp; Focus (<code>id.waqt.app</code>)
        <br />
        Developer: AOS Studio (titodoni) · Contact:{" "}
        <a className="text-[var(--accent)] underline" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </p>

      <Section title="1. Purpose">
        <p>
          waqt. is a calm focus aid to help you pause distracting apps during prayer windows and
          track your prayer rhythm locally on your device. It is a personal tool, not a replacement
          for your own discipline or local religious authority.
        </p>
      </Section>

      <Section title="2. Prayer Times & Qibla Disclaimer">
        <p>
          Prayer times are astronomical estimates retrieved via the Aladhan API using your selected
          calculation method and location. Actual local timings may differ by a few minutes — please
          verify with your local mosque, KEMENAG, JAKIM, or recognized authority. Qibla direction
          uses your phone&apos;s magnetometer and may be affected by magnetic interference, metal
          objects, or device orientation.
        </p>
      </Section>

      <Section title="3. Best-Effort App Pause">
        <p>
          The Android prayer-window pause relies on system permissions (Usage Access, Display over
          other apps, Exact Alarms, and battery settings). OEM power managers or revoked permissions
          may delay or stop the pause. The app is provided without guarantee that every distracting
          app will be paused at all times. Web and Expo Go versions are simulations only.
        </p>
      </Section>

      <Section title="4. Third-Party Data & Attribution">
        <ul className="list-disc space-y-2 ps-5">
          <li>
            <b className="text-[var(--text)]">Nearby masjid &amp; musholla:</b> Map data ©{" "}
            <a
              className="text-[var(--accent)] underline"
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
            >
              OpenStreetMap contributors
            </a>
            , available under the Open Database License (ODbL), queried via Overpass servers.
          </li>
          <li>
            <b className="text-[var(--text)]">Prayer times:</b> Calculated via the{" "}
            <a
              className="text-[var(--accent)] underline"
              href="https://aladhan.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Aladhan API
            </a>
            .
          </li>
          <li>
            <b className="text-[var(--text)]">Quran verses &amp; Hadith:</b> Retrieved at runtime
            from{" "}
            <a
              className="text-[var(--accent)] underline"
              href="https://quranenc.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              QuranEnc.com
            </a>{" "}
            and{" "}
            <a
              className="text-[var(--accent)] underline"
              href="https://hadeethenc.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              HadeethEnc.com
            </a>{" "}
            under their respective terms.
          </li>
        </ul>
      </Section>

      <Section title="5. Privacy">
        <p>
          Your use of waqt. is also governed by our{" "}
          <Link href="/privacy" className="text-[var(--accent)] underline">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="6. No Warranty & Limitation of Liability">
        <p>
          waqt. is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of
          any kind, express or implied. To the maximum extent permitted by law, AOS Studio is not
          liable for missed prayers, missed alarms, inaccuracies in astronomical or map data, or any
          indirect damages arising from use of the app.
        </p>
      </Section>

      <Section title="7. Changes & Contact">
        <p>
          We may update these terms from time to time by publishing a revised version with a new
          effective date. Questions:{" "}
          <a className="text-[var(--accent)] underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>
      </Section>
    </main>
  );
}
