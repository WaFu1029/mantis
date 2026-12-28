import type { ReactNode } from "react";
import { DotHalo } from "@/components/dot-halo";
import { IssueDemo } from "@/components/issue-demo";
import { IdentityDemo, TimelineDemo } from "@/components/platform-demos";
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
          className="absolute top-1/2 left-1/2 h-[calc(100%+3rem)] w-[calc(100%+3rem)] max-w-[1160px] -translate-1/2"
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
        <Panel
          title="Trace every issue to its source"
          text="Open a category to see the sites, the records and the exact checks that failed."
          halo="#f4b6e4"
          className="lg:col-span-2"
        >
          {/* Tall enough for the open list, so the page below stays put. */}
          <div className="relative w-full max-w-[880px] lg:min-h-[830px]">
            <IssueDemo />
          </div>
        </Panel>
        <Panel
          title="Follow every subject"
          text="EDC, lab and imaging events share one timeline, so you can see what no single system shows."
          halo="#f0fe73"
        >
          <TimelineDemo className="relative w-full max-w-[500px]" />
        </Panel>
        <Panel
          title="Match sites across systems"
          text="Each system has its own ID for the same site. Mantis maps them to one ID and scores every match."
          halo="#3763c8"
        >
          <IdentityDemo className="relative w-full max-w-[500px]" />
        </Panel>
      </div>
    </section>
  );
}
