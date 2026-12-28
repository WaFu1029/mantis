import Link from "next/link";
import { Faq } from "@/components/faq";
import { SectionLink } from "@/components/section-link";
import { Wordmark } from "@/components/wordmark";

// The same pages as the navbar, under the same names.
const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Vision", href: "/#vision" },
      { label: "Book a demo", href: "/demo" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Brand Assets", href: "/brand-assets" },
      { label: "Open Roles", href: "/open-roles" },
      { label: "Manifesto", href: "/manifesto" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "X", href: "https://x.com/MantisBiotech" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/mantis-labratories/",
      },
    ],
  },
];

const linkStyle = "text-[15px] underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    // Fills the screen, and grows past it when the screen is short. The extra
    // space at the bottom keeps the concept banner off the content.
    <footer className="flex min-h-dvh flex-col justify-between gap-24 bg-ink px-10 pt-20 pb-26 text-white in-data-banner-dismissed:pb-16 sm:px-20">
      {/* Both rows split in half, so the wordmark is as wide as the questions
          and the copyright line sits under the last column of links. */}
      <div className="grid gap-x-20 gap-y-16 lg:grid-cols-2">
        {/* Tall enough for the longest answer, so opening one moves nothing. */}
        <Faq className="min-h-88 sm:min-h-80" />

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-12 gap-y-10 lg:grid lg:grid-cols-3 lg:gap-x-6"
        >
          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <h2 className="text-[15px] text-white/60">{column.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map(({ label, href }) => (
                  <li key={href}>
                    {href.startsWith("/") ? (
                      <SectionLink href={href} className={linkStyle}>
                        {label}
                      </SectionLink>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkStyle}
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="grid items-end gap-x-20 gap-y-8 lg:grid-cols-2">
        <Link href="/">
          <Wordmark className="h-auto w-full max-w-xs lg:max-w-none" />
        </Link>
        <p className="text-[13px] text-white/60 lg:grid lg:grid-cols-3 lg:gap-x-6">
          <span className="lg:col-start-3">
            &copy; 2026 &middot; We don&apos;t sell data.
          </span>
        </p>
      </div>
    </footer>
  );
}
