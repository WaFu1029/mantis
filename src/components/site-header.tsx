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
    <header className="flex h-(--header-height) shrink-0 items-center justify-center">
      <div className="flex h-16 w-full items-center justify-between rounded-[10px] bg-ink pr-2 pl-3 md:w-auto md:justify-start">
        <Link
          href="/"
          className={`flex shrink-0 items-center gap-3 rounded-[6px] ${focusClass}`}
        >
          <Image
            src={markBlue}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-[6px]"
          />
          <Image src={wordmark} alt="Mantis" className="h-[18px] w-auto" />
        </Link>

        <SiteNav className="ml-12 hidden md:block" />

        <Link
          href="/demo"
          className={`group inline-flex h-12 items-center gap-3 rounded-[6px] bg-brand px-5 font-medium whitespace-nowrap text-white transition-colors hover:bg-brand/85 md:ml-12 ${focusClass}`}
        >
          Book a demo
          <ArrowRight
            aria-hidden
            className="size-[18px] transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </header>
  );
}
