import type { ReactNode } from "react";
import { CustomerDisclaimer } from "@/components/customer-disclaimer";
import { NbaLogo } from "@/components/nba-logo";

// Every company in this list is invented. Search a new name before adding it, so it
// doesn't belong to a real business.
const COMPANIES: { name: string; className: string; mark: ReactNode }[] = [
  {
    name: "Orrinvale",
    className: "font-heading text-2xl tracking-tight",
    mark: (
      <>
        <circle cx="9" cy="12" r="6.5" />
        <circle cx="15" cy="12" r="6.5" />
      </>
    ),
  },
  {
    name: "haldermere",
    className: "text-xl font-semibold tracking-tight",
    mark: <path d="M5 4v16M19 4v16M5 12c4-5 10 5 14 0" />,
  },
  {
    name: "Tidemoor",
    className: "text-xl font-medium italic",
    mark: <path d="M2 8c4-4 6 4 10 0s6 4 10 0M2 16c4-4 6 4 10 0s6 4 10 0" />,
  },
  {
    name: "Lumenquay",
    className: "font-mono text-lg tracking-tight",
    mark: <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" />,
  },
];

const QUOTES = [
  {
    text: "We ask the twin first, then decide which study is worth running.",
    from: "Clinical research lead, Orrinvale",
  },
  {
    text: "We can talk through a training week before anyone has to live it.",
    from: "Performance director, Tidemoor",
  },
];

export function CustomerBar() {
  return (
    <section
      aria-label="Illustrative customers"
      className="border-b border-white/15 bg-ink px-10 py-16 text-white sm:px-20 sm:py-20"
    >
      <CustomerDisclaimer />

      <ul className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
        <li>
          <NbaLogo className="h-14 w-auto" />
        </li>
        {COMPANIES.map(({ name, className, mark }) => (
          <li key={name} className={`flex items-center gap-2.5 ${className}`}>
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="size-6 fill-none stroke-current stroke-2"
            >
              {mark}
            </svg>
            {name}
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        {QUOTES.map(({ text, from }) => (
          <figure key={from}>
            <blockquote className="max-w-lg font-heading text-2xl leading-snug tracking-tight text-balance">
              &ldquo;{text}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm text-white/70">{from}</figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-12 text-sm text-white/70">
        Illustrative customers and quotes.
      </p>
    </section>
  );
}
