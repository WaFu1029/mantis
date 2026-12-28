"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Room kept above a footer link that gets keyboard focus, in px. */
const ROOM_ABOVE = 16;
/** Room kept below it, enough to clear the concept banner. */
const ROOM_BELOW = 96;

/**
 * The end of the home page. A full-screen call to action lifts away with the
 * scroll and uncovers the footer, which holds still behind it. Bands of color
 * trail the panel's bottom edge. With reduced motion the footer just follows
 * the panel, and on all other pages the footer stands alone.
 */
export function FooterReveal({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? <Reveal>{children}</Reveal> : children;
}

function Reveal({ children }: { children: React.ReactNode }) {
  const holderRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const bandsRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = holderRef.current;
    const panel = panelRef.current;
    const bands = bandsRef.current;
    const footer = footerRef.current;
    if (!holder || !panel || !bands || !footer) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    // --lifted: 0 while the panel still covers the window, 1 once it has left
    // through the top.
    const update = () => {
      frame = 0;
      const lifted =
        1 - panel.getBoundingClientRect().bottom / window.innerHeight;
      holder.style.setProperty(
        "--lifted",
        Math.min(1, Math.max(0, lifted)).toFixed(4),
      );
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // The browser counts a link behind the panel as on screen, so tabbing to
    // one would not scroll to it. Lift the panel and its bands clear of it.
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
          const covered = edge + bands.offsetHeight + ROOM_ABOVE - top;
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
      queue();
    });
    resize.observe(footer);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    footer.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      footer.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div ref={holderRef} className="relative isolate">
      <section
        ref={panelRef}
        aria-labelledby="closing-title"
        className="relative z-10 flex min-h-lvh flex-col items-center justify-center bg-brand px-10 py-24 text-center text-white sm:px-20"
      >
        <h2
          id="closing-title"
          className="max-w-4xl font-heading text-[clamp(2.25rem,5vw,5rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance"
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

        {/* The bands swell toward the middle of the lift and are gone at both
            ends of it. */}
        <div
          ref={bandsRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-full h-[16vh] origin-top bg-[linear-gradient(#f4b6e4_50%,#f0fe73_50%)] motion-reduce:hidden"
          style={{
            transform: "scaleY(calc(4 * var(--lifted, 0) * (1 - var(--lifted, 0))))",
          }}
        />
      </section>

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
