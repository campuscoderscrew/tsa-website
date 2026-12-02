
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
 
import { Button } from "@/components/ui/button";
import { useGalleryTransition } from "@/components/transitions/GalleryTransitionProvider";
import { JOIN } from "@/content/join";
import JoinFaq from "@/components/join-faq/JoinFaq";
 
// Shared focus ring so every interactive element is visibly focusable.
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsa-navy-700 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
 
const MEETING_LABELS = [
  { key: "time", label: "When" },
  { key: "place", label: "Where" },
  { key: "dues", label: "Dues" },
] as const;
 
export default function JoinPage() {
  const { transitionTo } = useGalleryTransition();
 
  useEffect(() => {
    document.title = "Join · Thai Student Association at UMD";
  }, []);
 
  const { intro, gbm, steps, meeting, cta, links, privacy } = JOIN;
 
  // Only show fields the club has confirmed; otherwise fall back.
  const confirmed = MEETING_LABELS.filter(({ key }) => meeting[key]);
 
  // An empty href would render a dead button, so hide the CTA until it's set.
  const hasCta = Boolean(cta.href);
 
  // "/..." goes through the router (handles the /tsa-website/ base path);
  // everything else (mailto, Instagram, form URL) is a plain link.
  const isInternal = cta.href.startsWith("/");
  const ctaClass = `inline-flex min-h-11 items-center justify-center rounded-full bg-tsa-red-600 px-6 py-3 text-base font-bold text-tsa-cream-100 transition-colors hover:bg-tsa-red-700 ${focusRing}`;
 
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative min-h-dvh bg-background font-manrope text-zinc-900"
    >
      {/* Top bar copied from GalleryPage: fixed, with a separate Home button */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 w-full">
        <div className="pointer-events-auto w-full bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-md">
          {/* Same width/padding as the content below so the button lines up */}
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-3 sm:py-4 md:px-10">
            <Button
              size="sm"
              variant="secondary"
              render={
                <button
                  type="button"
                  aria-label="Go back to home page"
                  onClick={() => transitionTo("/")}
                />
              }
              className="rounded-full bg-tsa-navy-700 text-tsa-cream-100 [:hover,[data-pressed]]:bg-tsa-navy-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Button>
          </div>
        </div>
      </header>
 
      <div className="mx-auto w-full max-w-3xl px-6 pb-10 pt-[calc(6rem+env(safe-area-inset-top))] sm:pb-14 sm:pt-[calc(7rem+env(safe-area-inset-top))] md:px-10">
        {/* Intro: pill + h1, answers "can I just show up?" first */}
        <section aria-labelledby="join-heading">
          <div className="mb-4 inline-flex rounded-full border border-zinc-300 bg-background px-4 py-1.5 text-sm font-medium text-zinc-700">
            Join
          </div>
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
 
        {/* Steps: a real sequence, so an ordered list is accurate */}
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
 
        {/* The one call to action (hidden until its link is set) */}
        {hasCta && (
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
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {privacy && (
              <p className="mt-3 max-w-xl text-sm text-zinc-600">{privacy}</p>
            )}
          </div>
        )}
 
        {/* Secondary links (Instagram, Discord, ...) */}
        {links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex min-h-11 items-center text-base font-semibold underline decoration-zinc-400 underline-offset-4 hover:decoration-zinc-900 ${focusRing}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

      <section aria-labelledby="faq-heading" className="mt-14">
        <h2
          id="faq-heading"
          className="text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          Questions
        </h2>
        <JoinFaq />
      </section>
      </div>
    </main>
  );
}
 