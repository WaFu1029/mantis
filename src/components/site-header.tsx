import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import markBlue from "@/assets/mark-blue.svg";
import wordmark from "@/assets/wordmark-dark.png";
import { SiteNav } from "@/components/site-nav";

const focusClass =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export function SiteHeader() {
  return (
    <header className="relative z-20 flex h-(--header-height) shrink-0 items-center justify-center px-4 sm:px-8">
      <div className="flex h-12 w-full items-center justify-between rounded-[8px] bg-white px-1.5 shadow-sm ring-1 ring-ink/10 md:w-auto md:justify-start">
        <Link
          href="/"
          className={`flex shrink-0 items-center gap-2.5 rounded-[5px] ${focusClass}`}
        >
          <Image
            src={markBlue}
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-[5px]"
          />
          <Image src={wordmark} alt="Mantis" className="h-4 w-auto" />
        </Link>

        <SiteNav className="ml-8 hidden md:block" />

        <Link
          href="/demo"
          className={`group inline-flex h-9 items-center gap-2 rounded-[5px] bg-brand px-4 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-brand/85 md:ml-8 ${focusClass}`}
        >
          Book a demo
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </header>
  );
}
