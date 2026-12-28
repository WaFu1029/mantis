"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import markBlue from "@/assets/mark-blue.svg";
import wordmarkDark from "@/assets/wordmark-dark.png";
import wordmarkLight from "@/assets/wordmark-light.png";
import { SiteNav } from "@/components/site-nav";
import { cn } from "@/lib/utils";

// Pages that open on brand blue get the light bar. All others are off white
// at the top and get the dark one.
const COLORED_PAGES = ["/", "/brand-assets"];

const focusClass =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-ink";

export function SiteHeader() {
  // The GitHub Pages copy ends its paths in a slash.
  const page = usePathname().replace(/(.)\/$/, "$1");
  const dark = !COLORED_PAGES.includes(page);

  return (
    <header
      className={cn(
        "relative z-20 flex h-(--header-height) shrink-0 items-center justify-center px-4 sm:px-8",
        dark && "dark",
      )}
    >
      <div className="flex h-12 w-full items-center justify-between rounded-[8px] bg-white px-1.5 md:w-auto dark:bg-ink md:justify-start">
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
          <Image
            src={dark ? wordmarkLight : wordmarkDark}
            alt="Mantis"
            className="h-4 w-auto"
          />
        </Link>

        <SiteNav dark={dark} className="ml-5 hidden md:block" />

        <Link
          href="/demo"
          className={`group inline-flex h-9 items-center gap-2 rounded-[5px] bg-brand px-4 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-brand/85 md:ml-5 ${focusClass}`}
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
