"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ClimbSection } from "@/components/climb-section";

/** Room kept above a footer link that gets keyboard focus, in px. */
const ROOM_ABOVE = 16;
/** Room kept below it, enough to clear the concept banner. */
const ROOM_BELOW = 96;

/**
 * The end of the home page. Its last section lifts away with the scroll and
 * uncovers the footer, which holds still behind it. With reduced motion the
 * footer just follows the section, and on all other pages the footer stands
 * alone.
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
      // A clicked link is in view already, and moving now would undo the scroll
      // that the click itself starts.
      if (!target.matches(":focus-visible")) return;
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
      <div ref={panelRef} className="relative z-10">
        <ClimbSection />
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
