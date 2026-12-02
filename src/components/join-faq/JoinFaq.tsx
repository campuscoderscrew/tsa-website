import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";

import { JOIN } from "@/content/join";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tsa-navy-700 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function JoinFaq() {
  const { faq } = JOIN;
  const { hash, key } = useLocation();
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    // Only match FAQ entries, not any element that happens to share the id.
    const item = listRef.current?.querySelector<HTMLDetailsElement>(
      `details[id="${CSS.escape(id)}"]`,
    );
    if (!item) return;

    item.open = true;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    item.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    item.querySelector<HTMLElement>("summary")?.focus({ preventScroll: true });
  }, [hash, key]);

  if (faq.length === 0) return null;

  return (
    <div ref={listRef} className="mt-5 space-y-3">
      {faq.map((entry) => (
        <details
          key={entry.id}
          id={entry.id}
          className="group scroll-mt-28 rounded-2xl bg-white ring-1 ring-black/10"
        >
          <summary
            className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 text-base font-bold tracking-tight sm:px-5 sm:text-lg [&::-webkit-details-marker]:hidden ${focusRing}`}
          >
            <span>{entry.question}</span>
            {/* Decorative state indicator; no animation under reduced motion */}
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className="px-4 pb-4 text-base leading-6 text-zinc-700 sm:px-5">
            {entry.answer}
          </p>
        </details>
      ))}
    </div>
  );
}