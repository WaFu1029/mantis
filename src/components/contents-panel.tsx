"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Entry = { id: string; label: string };

/** How far down the window a heading must rise before its section is current. */
const READING_LINE = 0.3;

/**
 * A page's table of contents. Beside the text on wide windows, where it stays in
 * view and marks the section being read. A plain list above the text otherwise.
 */
export function ContentsPanel({
  groups,
  className,
}: {
  /** Each group is set slightly apart from the one before it. */
  groups: Entry[][];
  className?: string;
}) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const ids = groups.flat().map((entry) => entry.id);
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      setCurrent(
        ids.findLast((id) => {
          const heading = document.getElementById(id);
          return heading && heading.getBoundingClientRect().top <= line;
        }),
      );
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [groups]);

  return (
    <nav aria-label="Contents" className={className}>
      {/* On short windows the list scrolls, clear of the concept banner. */}
      <div className="lg:sticky lg:top-12 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        <p className="text-sm font-medium text-ink">Contents</p>
        {groups.map((entries) => (
          <ul key={entries[0].id} className="mt-3 space-y-2 lg:mt-4 lg:space-y-2.5">
            {entries.map((entry) => (
              <li key={entry.id}>
                <a
                  href={`#${entry.id}`}
                  aria-current={entry.id === current ? "location" : undefined}
                  className={cn(
                    "block text-sm leading-snug text-neutral-500 transition-colors hover:text-ink",
                    entry.id === current && "lg:text-brand",
                  )}
                >
                  {entry.label}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </nav>
  );
}
