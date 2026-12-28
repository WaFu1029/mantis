import Link from "next/link";
import { BackedBy } from "@/components/backed-by";
import { ClimbSection } from "@/components/climb-section";
import { CustomerBar } from "@/components/customer-bar";
import { DotRunners } from "@/components/dot-runners";
import { DotTransition } from "@/components/dot-transition";
import { Findings } from "@/components/findings";
import { PlatformSection } from "@/components/platform-section";
import { VisionSection } from "@/components/vision-section";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Pulled up under the header, so the color runs to the top of the page. */}
      <section className="relative -mt-(--header-height) flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-brand px-10 pt-(--header-height) pb-[calc(var(--header-height)+14vh)] text-center sm:px-20">
        <BackedBy className="relative z-10 mb-5" />
        <h1 className="relative z-10 text-[clamp(1.9rem,3.5vw,3.5rem)] leading-[1.05] font-heading font-normal tracking-[-0.03em] text-white">
          <span className="block whitespace-nowrap">Predictive models of</span>
          <span className="block whitespace-nowrap">human beings</span>
        </h1>
        <p className="relative z-10 mt-4 max-w-xl text-base leading-normal text-balance text-white">
          Mantis builds living digital twins of human physiology and behavior,
          so care teams, coaches and researchers can make better decisions.
        </p>
        <Link
          href="/manifesto"
          className="group relative z-10 mt-6 inline-flex h-9 w-fit items-center gap-2 rounded-[4px] bg-white px-4 text-sm font-medium text-brand transition-colors hover:bg-white/90"
        >
          Read our manifesto
          <span
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5"
          >
            &rarr;
          </span>
        </Link>
        {/* Rounded to the 8px dot grid, so no row is cut off at the bottom. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[round(down,39%,8px)]">
          <DotTransition className="size-full text-[#f4b6e4]" />
          <DotRunners className="absolute bottom-0 left-1/2 -translate-x-1/2" />
        </div>
      </section>

      <CustomerBar />
      <Findings />
      <VisionSection />
      <PlatformSection />
      <ClimbSection />
    </main>
  );
}
