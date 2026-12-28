import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/page-title";
import { ROLES } from "@/lib/roles";

export const metadata: Metadata = {
  title: "Open Roles",
  description:
    "Mantis is hiring its first commercial person in New York, under whichever of four titles fits you best.",
};

const headingClass =
  "font-heading text-2xl font-normal tracking-tight text-ink sm:text-[1.75rem]";
const bodyClass = "text-sm leading-relaxed text-ink";

export default function OpenRolesPage() {
  return (
    <main className="flex flex-1 flex-col bg-white px-10 pt-10 pb-24 sm:px-20">
      <div className="mt-2 grid gap-x-12 gap-y-9 lg:grid-cols-[2fr_3fr]">
        {/* Stays in view while the roles scroll past it. */}
        <div className="self-start lg:sticky lg:top-12">
          <PageTitle>
            Get hired by the end of the week
          </PageTitle>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink">
            We have one opening: the first person to sell Mantis. This position
            is listed under four titles with the same work, requirements, and
            pay.
          </p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink">
            Apply under the one that sounds like you.
          </p>
        </div>

        <section aria-label="Roles">
          <ul className="divide-y divide-neutral-300">
            {ROLES.map((role) => (
              <li
                key={role.title}
                className="py-7 first:pt-0 last:pb-0 lg:first:pt-1.5"
              >
                <h2 className={headingClass}>{role.title}</h2>
                <p className="mt-2 text-[13px] text-neutral-500">
                  New York, hybrid, full-time
                </p>
                <p className="mt-0.5 text-[13px] text-neutral-500">
                  $85,000 to $110,000 base, plus uncapped 15% commission
                </p>
                <p className={`mt-3.5 max-w-xl ${bodyClass}`}>
                  {role.description}
                </p>
                <Link
                  href={`/apply?role=${role.slug}`}
                  aria-label={`Apply as ${role.title}`}
                  className="mt-4 inline-block rounded-[4px] bg-brand px-3 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Apply
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
