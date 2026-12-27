import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import markBlue from "@/assets/mark-blue.svg";
import wordmark from "@/assets/wordmark-white.png";

const navLinks = [
  { label: "Vision", href: "/#vision" },
  { label: "Open Roles", href: "/open-roles" },
  { label: "Manifesto", href: "/manifesto" },
  { label: "Brand Assets", href: "/brand-assets" },
  { label: "Apply", href: "/apply" },
];

const focusClass =
  "outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950";

export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center justify-center">
      <div className="flex h-16 w-full items-center justify-between rounded-[10px] bg-neutral-950 pr-2 pl-3 lg:w-auto lg:justify-start">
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

        <nav
          aria-label="Main"
          className="ml-12 hidden items-center gap-10 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-[4px] font-medium whitespace-nowrap text-white transition-colors hover:text-white/70 ${focusClass}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/demo"
          className={`group inline-flex h-12 items-center gap-3 rounded-[6px] bg-brand px-5 font-medium whitespace-nowrap text-white transition-colors hover:bg-brand/85 lg:ml-12 ${focusClass}`}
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
