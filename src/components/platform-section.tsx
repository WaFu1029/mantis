import type { ReactNode } from "react";
import { DotHalo } from "@/components/dot-halo";
import {
  CausesDemo,
  IdentityDemo,
  TimelineDemo,
} from "@/components/platform-demos";
import { cn } from "@/lib/utils";

function Panel({
  title,
  text,
  halo,
  className,
  children,
}: {
  title: string;
  text: string;
  halo: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[8px] bg-white p-8 sm:p-10",
        className,
      )}
    >
      <h3 className="font-heading text-2xl leading-tight tracking-tight">
        {title}
      </h3>
      <p className="mt-3 max-w-sm text-[15px] leading-normal text-pretty">
        {text}
      </p>
      <div className="relative mt-10 flex flex-1 items-center justify-center py-10">
        <DotHalo
          color={halo}
          className="absolute top-1/2 left-1/2 h-full w-full max-w-[880px] -translate-1/2"
        />
        {children}
      </div>
    </article>
  );
}

export function PlatformSection() {
  return (
    <section
      aria-labelledby="platform-title"
      className="bg-[#e6e6eb] px-10 py-20 text-ink sm:px-20 sm:py-28"
    >
      <h2
        id="platform-title"
        className="max-w-3xl font-heading text-[clamp(1.9rem,3.5vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance"
      >
        See the whole trial in one place.
      </h2>
      <p className="mt-5 max-w-md text-base leading-normal text-pretty">
        Mantis connects the systems a clinical trial runs on, so finding an
        answer takes one search instead of a data project.
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="relative lg:col-span-2">
          <Panel
            title="Follow every patient"
            text="Visits, lab samples and scans share one timeline, so you can see what is holding things up."
            halo="#f4b6e4"
          >
            <TimelineDemo className="relative w-full max-w-[560px]" />
          </Panel>
          {/* Stays in view while the panel scrolls past. */}
          <div className="pointer-events-none absolute inset-0 hidden xl:block">
            <p className="sticky top-6 ml-auto flex h-52 w-56 rounded-[8px] bg-brand p-6 font-heading text-xl leading-snug tracking-tight text-white">
              Mantis works with the systems your trial already uses.
            </p>
          </div>
        </div>
        <Panel
          title="Match records across systems"
          text="Each system has its own ID for the same site. Mantis links them and shows how sure it is of every match."
          halo="#3763c8"
        >
          <IdentityDemo className="relative w-full max-w-[400px]" />
        </Panel>
        <Panel
          title="Trace a delay to its cause"
          text="Start with the biggest problem and open it up, down to the one reading that is missing."
          halo="#f0fe73"
        >
          <CausesDemo className="relative w-full max-w-[400px]" />
        </Panel>
      </div>
    </section>
  );
}
