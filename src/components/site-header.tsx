import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import markBlue from "@/assets/mark-blue.svg";
import wordmark from "@/assets/wordmark-white.png";
import { SiteNav } from "@/components/site-nav";

const focusClass =
  "outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

export function SiteHeader() {
  return (
    <header className="relative z-20 flex h-(--header-height) shrink-0 items-center justify-center px-4 sm:px-8">
      <div className="flex h-12 w-full items-center justify-between rounded-[8px] bg-ink pr-1.5 pl-2.5 md:w-auto md:justify-start">
        <Link
          href="/"
          className={`flex shrink-0 items-center gap-2 rounded-[5px] ${focusClass}`}
        >
          <Image
            src={markBlue}
            alt=""
            width={28}
            height={28}
            className="size-7 rounded-[5px]"
          />
          <Image src={wordmark} alt="Mantis" className="h-3.5 w-auto" />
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
