import { useEffect } from "react";
import { Link } from "react-router-dom";

import { JOIN } from "@/content/join"

// Shared focus ring so every interactive element is visibly focusable.
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsa-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const MEETING_LABELS = [
  { key: "time", label: "When" },
  { key: "place", label: "Where" },
  { key: "dues", label: "Dues" },
] as const;

export default function JoinPage() {
  useEffect(() => {
    document.title = "Join · Thai Student Association at UMD";
  }, []);

  const { intro, gbm, steps, meeting, cta } = JOIN;

  const confirmed = MEETING_LABELS.filter(({ key }) => meeting[key]);

  const isInternal = cta.href.startsWith("/");
  const ctaClass = `inline-flex min-h-11 items-center justify-center rounded-full bg-tsa-red-600 px-6 py-3 text-base font-bold text-tsa-cream-100 transition-colors hover:bg-tsa-red-700 ${focusRing}`;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-dvh bg-background font-manrope text-zinc-900"
    >
      <div className="mx-auto w-full max-w-3xl px-6 py-10 sm:py-14 md:px-10">
        <header className="mb-12 flex items-center justify-between">
          <Link
            to="/"
            className={`inline-flex min-h-11 items-center rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-black/10 ${focusRing}`}
          >
            Thai Student Association
          </Link>
        </header>

        <section aria-labelledby="join-heading">
          <h1
            id="join-heading"
            className="text-balance text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-6xl"
          >
            {intro.headline}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base font-medium leading-7 text-zinc-700 sm:text-lg">
            {intro.body}
          </p>
        </section>

        {/* GBM explainer */}
        <section aria-labelledby="gbm-heading" className="mt-14">
          <h2
            id="gbm-heading"
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            {gbm.heading}
          </h2>
          <p className="mt-3 max-w-xl text-pretty text-base leading-7 text-zinc-700">
            {gbm.body}
          </p>
        </section>

        <section aria-labelledby="steps-heading" className="mt-14">
          <h2
            id="steps-heading"
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            How to get involved
          </h2>
          <ol className="mt-5 space-y-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/10 sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-red text-sm font-bold text-surface-red-fg"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-6 text-zinc-700">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Meeting details: confirmed fields only, else fallback */}
        <section
          aria-labelledby="meeting-heading"
          className="mt-14 rounded-[26px] bg-surface-navy p-6 text-surface-navy-fg sm:p-8"
        >
          <h2
            id="meeting-heading"
            className="text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            Meeting details
          </h2>
          {confirmed.length > 0 ? (
            <dl className="mt-4 space-y-3">
              {confirmed.map(({ key, label }) => (
                <div key={key}>
                  <dt className="text-sm font-semibold opacity-80">{label}</dt>
                  <dd className="text-lg font-bold">{meeting[key]}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-lg font-semibold">{meeting.fallback}</p>
          )}
        </section>

        <div className="mt-14">
          {isInternal ? (
            <Link to={cta.href} className={ctaClass}>
              {cta.label}
            </Link>
          ) : (
            <a
              href={cta.href}
              target="_blank"
              rel="noreferrer"
              className={ctaClass}
            >
              {cta.label}
            </a>
          )}
        </div>
      </div>
    </main>
  );
}