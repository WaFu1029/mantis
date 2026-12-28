import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DotClimber } from "@/components/dot-climber";

export function ClimbSection() {
  return (
    <section
      aria-labelledby="climb-title"
      // Rounded to the 8px dot grid, so no row of the cliff is cut off.
      className="relative flex flex-col bg-white text-ink lg:min-h-[round(up,100dvh,8px)] lg:justify-center"
    >
      <div className="px-10 py-20 sm:px-20 lg:w-1/2 lg:pr-0">
        <h2
          id="climb-title"
          className="max-w-xl font-heading text-[clamp(1.9rem,3.5vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance"
        >
          Let’s climb this mountain together.
        </h2>
        <p className="mt-5 max-w-md text-base leading-normal text-pretty">
          Mantis is solving some of the greatest problems in digital health. We
          would love for you to join us.
        </p>
        <Link
          href="/demo"
          className="group mt-8 inline-flex h-9 items-center gap-2 rounded-[5px] bg-brand px-4 text-sm font-medium whitespace-nowrap text-white outline-none transition-colors hover:bg-brand/85 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          Book a demo
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <DotClimber className="h-[480px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-1/2" />
    </section>
  );
}
