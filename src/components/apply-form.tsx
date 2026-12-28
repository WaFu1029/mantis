"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { MANTIS_APPLY_URL, ROLES } from "@/lib/roles";

const fieldClass =
  "w-full rounded-[4px] border border-neutral-300 bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-neutral-400 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none";
const labelClass = "block text-[15px] font-medium text-ink";
const helpClass = "mt-1.5 text-[13px] leading-relaxed text-neutral-500";
const sectionLabelClass =
  "border-b border-neutral-300 pb-2 text-[15px] font-medium text-neutral-500";

function RoleSelect({ slug }: { slug?: string | null }) {
  const role = ROLES.find((option) => option.slug === slug) ?? ROLES[0];
  return (
    <select
      id="title"
      required
      defaultValue={role.slug}
      className={`mt-2 ${fieldClass}`}
    >
      {ROLES.map((option) => (
        <option key={option.slug} value={option.slug}>
          {option.title}
        </option>
      ))}
    </select>
  );
}

// Reading the URL happens in the browser, so the page can stay static.
function RoleSelectFromUrl() {
  return <RoleSelect slug={useSearchParams().get("role")} />;
}

function Confirmation() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-4xl font-normal tracking-tight text-ink outline-none sm:text-5xl"
      >
        You haven&apos;t applied yet
      </h1>
      <p className="mt-5 text-[17px] leading-relaxed text-ink">
        This site is a design concept and isn&apos;t run by Mantis. Your answers
        and résumé weren&apos;t sent or saved anywhere. To be considered for the
        job, apply on Mantis&apos;s own site.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={MANTIS_APPLY_URL}
          className="inline-flex h-11 items-center rounded-[4px] bg-neutral-950 px-5 text-[15px] font-medium text-white transition-colors hover:bg-neutral-800"
        >
          Apply on Mantis&apos;s site
        </a>
        <Link
          href="/open-roles"
          className="text-[15px] text-brand underline hover:no-underline"
        >
          Back to open roles
        </Link>
      </div>
    </div>
  );
}

// A working form that deliberately goes nowhere: this site isn't Mantis, so it
// must not collect applications. The fields have no `name`, so even a submit
// before the page's scripts load can't put answers in the URL.
export function ApplyForm({ intro }: { intro: React.ReactNode }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) return <Confirmation />;

  return (
    <>
      {intro}
      <form className="mt-12" onSubmit={handleSubmit}>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              autoComplete="name"
              className={`mt-2 ${fieldClass}`}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              className={`mt-2 ${fieldClass}`}
            />
          </div>

          <div>
            <label htmlFor="title" className={labelClass}>
              Which title are you applying for?
            </label>
            <Suspense fallback={<RoleSelect />}>
              <RoleSelectFromUrl />
            </Suspense>
          </div>
          <div>
            <label htmlFor="location" className={labelClass}>
              Where are you based?
            </label>
            <input
              id="location"
              type="text"
              required
              placeholder="e.g. Brooklyn, NY"
              aria-describedby="location-help"
              className={`mt-2 ${fieldClass}`}
            />
            <p id="location-help" className={helpClass}>
              The role is hybrid in New York — you do need to be in the city.
            </p>
          </div>
        </div>

        <h2 className={`mt-12 ${sectionLabelClass}`}>Track record</h2>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="years-total" className={labelClass}>
              Years selling — total
            </label>
            <input
              id="years-total"
              type="number"
              min="0"
              step="1"
              required
              className={`mt-2 ${fieldClass}`}
            />
          </div>
          <div>
            <label htmlFor="years-medical" className={labelClass}>
              Years in medical sales
            </label>
            <input
              id="years-medical"
              type="number"
              min="2"
              step="1"
              required
              aria-describedby="years-medical-help"
              className={`mt-2 ${fieldClass}`}
            />
            <p id="years-medical-help" className={helpClass}>
              Two years minimum for this role.
            </p>
          </div>

          <div>
            <label htmlFor="volume" className={labelClass}>
              Total volume you&apos;ve sold
            </label>
            <input
              id="volume"
              type="text"
              required
              placeholder="e.g. $4.2M across 3 years"
              aria-describedby="volume-help"
              className={`mt-2 ${fieldClass}`}
            />
            <p id="volume-help" className={helpClass}>
              Career total in dollars. An honest estimate is fine.
            </p>
          </div>
          <div>
            <label htmlFor="buyers" className={labelClass}>
              How many different buyers?
            </label>
            <input
              id="buyers"
              type="number"
              min="0"
              step="1"
              required
              aria-describedby="buyers-help"
              className={`mt-2 ${fieldClass}`}
            />
            <p id="buyers-help" className={helpClass}>
              Distinct people or accounts you&apos;ve closed, not total deals.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="sold" className={labelClass}>
            What have you sold?
          </label>
          <textarea
            id="sold"
            rows={6}
            required
            aria-describedby="sold-help"
            className={`mt-2 ${fieldClass}`}
          />
          <p id="sold-help" className={helpClass}>
            Product, buyer, deal size, cycle length. Name the hardest sale you
            ever closed and what made it hard.
          </p>
        </div>

        <div className="mt-6">
          <label htmlFor="education" className={labelClass}>
            Education
          </label>
          <input
            id="education"
            type="text"
            required
            placeholder="e.g. BS Computer Science, NYU, 2019"
            aria-describedby="education-help"
            className={`mt-2 ${fieldClass}`}
          />
          <p id="education-help" className={helpClass}>
            Your degree, field, and school. Without a computer science degree,
            describe your medical experience here.
          </p>
        </div>

        <h2 className={`mt-12 ${sectionLabelClass}`}>Résumé and video</h2>

        <div className="mt-6">
          <label htmlFor="resume" className={labelClass}>
            Résumé
          </label>
          <input
            id="resume"
            type="file"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            aria-describedby="resume-help"
            className={`mt-2 ${fieldClass} file:mr-3 file:rounded-[4px] file:border file:border-neutral-300 file:bg-ink/5 file:px-3 file:py-1 file:text-xs file:text-ink`}
          />
          <p id="resume-help" className={helpClass}>
            PDF or Word, up to 3 MB.
          </p>
        </div>

        <div className="mt-6">
          <label htmlFor="video" className={labelClass}>
            Link to your video
          </label>
          <input
            id="video"
            type="url"
            required
            placeholder="https://loom.com/share/..."
            aria-describedby="video-help"
            className={`mt-2 ${fieldClass}`}
          />
          <p id="video-help" className={helpClass}>
            One to two minutes. Make sure anyone with the link can view it.
          </p>
        </div>

        <div className="mt-10 border-t border-neutral-300 pt-6">
          <div className="flex gap-3">
            <input
              id="ad-measurement"
              type="checkbox"
              className="mt-1 size-4 shrink-0 accent-brand"
            />
            <label
              htmlFor="ad-measurement"
              className="text-[15px] leading-relaxed text-ink"
            >
              Optional — you may share a hashed, non-reversible form of my email
              address with the advertising platforms you use to measure
              recruiting campaigns.
            </label>
          </div>
          <p className={`${helpClass} ml-7`}>
            Leaving this unchecked has no effect on your application and we will
            never know which you chose while reading it.
          </p>
        </div>

        <div className="mt-8">
          <p
            id="concept-note"
            className="mb-5 text-[15px] leading-relaxed text-ink"
          >
            This is a design concept, so nothing you enter is sent or saved. To
            apply for real, use{" "}
            <a
              href={MANTIS_APPLY_URL}
              className="text-brand underline hover:no-underline"
            >
              Mantis&apos;s application page
            </a>
            .
          </p>
          <button
            type="submit"
            aria-describedby="concept-note"
            className="inline-flex h-11 items-center rounded-[4px] bg-neutral-950 px-5 text-[15px] font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Send application
          </button>
        </div>
      </form>
    </>
  );
}
