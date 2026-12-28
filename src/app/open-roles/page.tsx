import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/page-title";
import { ROLES } from "@/lib/roles";

export const metadata: Metadata = {
  title: "Open Roles",
  description:
    "Mantis is hiring its first commercial person in New York, under whichever of four titles fits you best.",
};

const DUTIES = [
  "Build, qualify, and forecast the sales pipeline.",
  "Close new business.",
  "Onboard new clients and teach them what a prediction from the twin means.",
  "Look after each account from the first outreach onward.",
];

const REQUIREMENTS = [
  "At least two years in medical sales. This one is firm.",
  "A computer science degree, or hands-on medical experience with the sales record to back it up.",
  "Your real figures: the total volume you’ve closed, and with how many different buyers.",
  "A home base in New York, with part of each week in the office.",
];

const STEPS = [
  {
    title: "Apply",
    description: "Send your numbers, your résumé, and a short video.",
  },
  {
    title: "Talk to the founder",
    description:
      "A 30-minute call about your track record and your questions, usually within a day.",
  },
  {
    title: "Sell us something",
    description:
      "One working session. You present a deal you ran, then critique our pitch.",
  },
  {
    title: "Get an offer",
    description:
      "We check references, then give you a decision and the reasons for it.",
  },
];

const headingClass =
  "font-heading text-2xl font-normal tracking-tight text-ink sm:text-[1.75rem]";
const bodyClass = "text-sm leading-relaxed text-ink";
// Shared so the intro and roles line up with the rows below them.
const columnsClass = "grid gap-x-12 lg:grid-cols-[2fr_3fr]";
const rowClass = `${columnsClass} gap-y-4 border-t border-neutral-300 py-7`;

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={`list-disc space-y-1.5 pl-4 marker:text-neutral-400 ${bodyClass}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function OpenRolesPage() {
  return (
    <main className="flex flex-1 flex-col bg-white px-10 pt-10 pb-24 sm:px-20">
      <div className={`${columnsClass} mt-2 gap-y-9 pb-7`}>
        {/* Stays in view while the roles scroll past it. */}
        <div className="self-start lg:sticky lg:top-12">
          <PageTitle>
            Get hired by the end of the week
          </PageTitle>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink">
            We have one opening: the first person to sell Mantis. It’s listed
            under four titles with the same work, requirements, and pay, so
            apply under the one that sounds like you.
          </p>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-neutral-500">
            Base pay depends on experience. Commission is on the first year of
            every contract you close.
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

      <section className={rowClass}>
        <h2 className={headingClass}>What you’ll do</h2>
        <div className="max-w-xl">
          <BulletList items={DUTIES} />
        </div>
      </section>

      <section className={rowClass}>
        <h2 className={headingClass}>What you need</h2>
        <div className="max-w-xl">
          <BulletList items={REQUIREMENTS} />
        </div>
      </section>

      <section className={rowClass}>
        <h2 className={headingClass}>How we hire</h2>
        <ol className="grid max-w-xl gap-x-8 gap-y-5 sm:grid-cols-2">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <h3 className="text-sm font-medium text-ink">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <p className={`border-t border-neutral-300 pt-7 ${bodyClass}`}>
        Questions before you apply? Write to{" "}
        <a
          href="mailto:georgia@mantisbiotech.com"
          className="text-brand underline hover:no-underline"
        >
          georgia@mantisbiotech.com
        </a>
        .
      </p>
    </main>
  );
}
