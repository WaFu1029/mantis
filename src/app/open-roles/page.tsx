import type { Metadata } from "next";
import Link from "next/link";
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
  "font-heading text-3xl font-normal tracking-tight text-ink sm:text-4xl";
const bodyClass = "text-[17px] leading-relaxed text-ink";
const rowClass =
  "grid gap-x-12 gap-y-6 border-t border-neutral-300 py-10 lg:grid-cols-[2fr_3fr]";

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={`list-disc space-y-2 pl-5 marker:text-neutral-400 ${bodyClass}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function OpenRolesPage() {
  return (
    <main className="flex flex-1 flex-col bg-white px-10 pt-10 pb-24 sm:px-20">
      <h1 className="mt-2 font-heading text-5xl font-normal tracking-tight text-ink sm:text-7xl">
        Get hired by the end of the week
      </h1>
      <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink sm:text-2xl">
        We have one opening: the first person to sell Mantis. It’s listed under
        four titles with the same work, requirements, and pay, so apply under
        the one that sounds like you.
      </p>

      <section aria-label="Roles" className="mt-16">
        <ul>
          {ROLES.map((role) => (
            <li key={role.title} className={rowClass}>
              <div>
                <h2 className={headingClass}>{role.title}</h2>
                <p className="mt-3 text-[15px] text-neutral-500">
                  New York, hybrid, full-time
                </p>
              </div>
              <div className="max-w-2xl">
                <p className={bodyClass}>{role.description}</p>
                <Link
                  href={`/apply?role=${role.slug}`}
                  aria-label={`Apply as ${role.title}`}
                  className="mt-5 inline-block rounded-[4px] bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Apply
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={rowClass}>
        <h2 className={headingClass}>Pay</h2>
        <p className={`max-w-2xl ${bodyClass}`}>
          $85,000 to $110,000 base, depending on experience, plus an uncapped
          15% commission on the first year of every contract you close.
        </p>
      </section>

      <section className={rowClass}>
        <h2 className={headingClass}>What you’ll do</h2>
        <div className="max-w-2xl">
          <BulletList items={DUTIES} />
        </div>
      </section>

      <section className={rowClass}>
        <h2 className={headingClass}>What you need</h2>
        <div className="max-w-2xl">
          <BulletList items={REQUIREMENTS} />
        </div>
      </section>

      <section className={rowClass}>
        <h2 className={headingClass}>How we hire</h2>
        <ol className="grid max-w-2xl gap-x-10 gap-y-7 sm:grid-cols-2">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <h3 className="text-[17px] font-medium text-ink">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <p className={`border-t border-neutral-300 pt-10 ${bodyClass}`}>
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
