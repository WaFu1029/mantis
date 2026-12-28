"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DotEdge } from "@/components/dot-edge";

/** Room kept above a footer link that gets keyboard focus, in px. */
const ROOM_ABOVE = 16;
/** Room kept below it, enough to clear the concept banner. */
const ROOM_BELOW = 96;

/**
 * The end of the home page. A full-screen call to action lifts away with the
 * scroll and uncovers the footer, which holds still behind it. The panel's
 * bottom edge breaks up into dots, which scroll away with it. With reduced
 * motion the footer just follows the panel, and on all other pages the footer
 * stands alone.
 */
export function FooterReveal({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? <Reveal>{children}</Reveal> : children;
}

function Reveal({ children }: { children: React.ReactNode }) {
  const holderRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = holderRef.current;
    const panel = panelRef.current;
    const footer = footerRef.current;
    if (!holder || !panel || !footer) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

    // The browser counts a link behind the panel as on screen, so tabbing to
    // one would not scroll to it. Lift the panel clear of it.
    const onFocus = ({ target }: FocusEvent) => {
      if (reducedMotion.matches || !(target instanceof HTMLElement)) return;
      requestAnimationFrame(() => {
        // The footer moves with the page until the panel fills the window, so
        // a jump from far above can take a second pass.
        for (let pass = 0; pass < 3; pass++) {
          const edge = panel.getBoundingClientRect().bottom;
          const { top, bottom } = target.getBoundingClientRect();
          // In a window shorter than the footer, a link can also be too low.
          // Then the panel has to go before the footer moves.
          const below = bottom + ROOM_BELOW - window.innerHeight;
          const covered = edge + ROOM_ABOVE - top;
          const distance =
            below > 0
              ? Math.max(0, edge) + below
              : Math.min(covered, Math.max(0, edge));
          if (distance <= 0) break;
          window.scrollBy({ top: distance, behavior: "instant" });
        }
      });
    };

    const resize = new ResizeObserver(() => {
      holder.style.setProperty("--footer-height", `${footer.offsetHeight}px`);
    });
    resize.observe(footer);
    footer.addEventListener("focusin", onFocus);
    return () => {
      resize.disconnect();
      footer.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div ref={holderRef} className="relative isolate">
      <div ref={panelRef} className="pointer-events-none relative z-10">
        <section
          aria-labelledby="closing-title"
          className="pointer-events-auto flex min-h-lvh flex-col items-center justify-center bg-brand px-10 py-24 text-center text-white sm:px-20"
        >
          <h2
            id="closing-title"
            className="max-w-xl font-heading text-[clamp(1.9rem,3.5vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance"
          >
            See what&rsquo;s coming before it happens.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-normal text-balance">
            Book a demo and see a living digital twin at work.
          </p>
          <Link
            href="/demo"
            className="group mt-8 inline-flex h-9 items-center gap-2 rounded-[4px] bg-white px-4 text-sm font-medium text-brand transition-colors hover:bg-white/90"
          >
            Book a demo
            <span
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5"
            >
              &rarr;
            </span>
          </Link>
        </section>
        <DotEdge className="text-brand motion-reduce:bg-ink" />
      </div>

      {/* Held against the bottom of the window. A footer taller than the window
          is held by its top edge instead, and scrolls on once the panel has
          gone. */}
      <div
        ref={footerRef}
        className="motion-safe:sticky motion-safe:bottom-[min(0px,100dvh-var(--footer-height,100dvh))]"
      >
        {children}
      </div>
    </div>
  );
}
