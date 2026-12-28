import Link from "next/link";
import { BackedBy } from "@/components/backed-by";
import { VisionSection } from "@/components/vision-section";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Pulled up under the header, so the color runs to the top of the page. */}
      <section className="relative -mt-(--header-height) flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-brand-light px-10 py-(--header-height) text-center sm:px-20">
        <BackedBy className="relative z-10 mb-5" />
        <h1 className="relative z-10 text-[clamp(1.9rem,3.5vw,3.5rem)] leading-[1.05] font-heading font-normal tracking-[-0.03em] text-ink">
          <span className="block whitespace-nowrap">Predictive models of</span>
          <span className="block whitespace-nowrap">human beings</span>
        </h1>
        <p className="relative z-10 mt-4 max-w-xl text-base leading-normal text-balance text-ink">
          Mantis builds living digital twins of human physiology and behavior,
          forecast to the horizon where a decision still has to be made.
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
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0.5px,transparent_0.5px)] [background-position:right_bottom] [background-size:5.4px_9px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[linear-gradient(to_top,rgba(255,158,96,0.92)_0%,rgba(255,140,120,0.8)_18%,rgba(238,120,158,0.62)_38%,rgba(168,118,214,0.34)_62%,rgba(120,120,230,0)_100%)]"
        />
      </section>

      <VisionSection />
    </main>
  );
}
