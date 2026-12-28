import Link from "next/link";
import { Faq } from "@/components/faq";
import { Wordmark } from "@/components/wordmark";

const COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "Vision", href: "/#vision" },
      { label: "Manifesto (PDF)", href: "/manifesto" },
      { label: "Brand Assets", href: "/brand-assets" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Apply", href: "/apply" },
      { label: "Book a demo", href: "/demo" },
    ],
  },
];

const SOCIALS = [
  {
    label: "X",
    href: "https://x.com/MantisBiotech",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/mantis-labratories/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
  },
];

export function SiteFooter() {
  return (
    // Fills the screen, and grows past it when the screen is short. The extra
    // space at the bottom keeps the concept banner off the content.
    <footer className="flex min-h-dvh flex-col justify-between gap-24 bg-ink px-10 pt-20 pb-26 text-white in-data-banner-dismissed:pb-16 sm:px-20">
      <div className="flex flex-col gap-16 lg:flex-row lg:justify-between">
        {/* Tall enough for the longest answer, so opening one moves nothing. */}
        <Faq className="min-h-80 w-full max-w-lg sm:min-h-72" />

        <nav aria-label="Footer" className="flex gap-12 sm:gap-20">
          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <h2 className="text-[15px] font-medium">{column.heading}</h2>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[15px] underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* In a reversed wrap, items-start lines things up at the bottom. */}
      <div className="flex flex-wrap-reverse items-start justify-between gap-x-12 gap-y-12">
        <Link href="/">
          <Wordmark className="h-auto w-[clamp(16rem,45vw,60rem)]" />
        </Link>

        <div className="flex items-center gap-8">
          <ul className="flex items-center gap-4">
            {SOCIALS.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-opacity hover:opacity-70"
                >
                  <span className="sr-only">{social.label}</span>
                  <svg viewBox="0 0 24 24" aria-hidden className="size-5">
                    <path d={social.path} fill="currentColor" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-white/70">
            &copy; 2026 &middot; We don&apos;t sell data.
          </p>
        </div>
      </div>
    </footer>
  );
}
