"use client";

import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { PageTitle } from "@/components/page-title";
import { MANTIS_APPLY_URL, ROLES } from "@/lib/roles";

const fieldClass =
  "w-full rounded-[4px] border border-neutral-300 bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-neutral-400 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none";
const labelClass = "block text-[15px] font-medium text-ink";
const helpClass = "mt-1.5 text-[13px] leading-relaxed text-neutral-500";
const sectionLabelClass =
  "border-b border-neutral-300 pb-2 text-[15px] font-medium text-neutral-500";

type Role = (typeof ROLES)[number];

// The role lives in the URL, where the Apply buttons put it, so the heading and
// the dropdown can't disagree. Reading it happens in the browser, inside
// Suspense, so the page can stay static.
function useRole() {
  const slug = useSearchParams().get("role");
  return ROLES.find((role) => role.slug === slug);
}

function setRole(slug: string | null) {
  if (slug) window.history.replaceState(null, "", `?role=${slug}`);
}

function Heading({ role }: { role?: Role }) {
  return <PageTitle>{role ? `Apply: ${role.title}` : "Apply"}</PageTitle>;
}

function HeadingFromUrl() {
  const role = useRole();

  // Next adds the page's own title to the head after this runs on a fresh load,
  // so watch for that and put the role back. A layout effect stops watching
  // before the next page's title arrives.
  useLayoutEffect(() => {
    const title = `${role ? `Apply: ${role.title}` : "Apply"} - Mantis Biotech`;
    function update() {
      if (document.title !== title) document.title = title;
    }
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.head, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [role]);

  return <Heading role={role} />;
}

const roleItems = ROLES.map((role) => ({ value: role.slug, label: role.title }));

// Styled after the Company dropdown in the nav.
function RoleSelect({ role }: { role?: Role }) {
  return (
    <Select.Root
      items={roleItems}
      value={role?.slug ?? null}
      onValueChange={setRole}
      required
      modal={false}
    >
      <Select.Label className={labelClass}>
        Which title are you applying for?
      </Select.Label>
      <Select.Trigger
        className={`group mt-2 flex cursor-pointer items-center justify-between gap-3 text-left data-popup-open:border-brand data-popup-open:ring-1 data-popup-open:ring-brand ${fieldClass}`}
      >
        <Select.Value
          placeholder="Choose a title"
          className="truncate data-placeholder:text-neutral-400"
        />
        <Select.Icon className="shrink-0">
          <ChevronDown
            aria-hidden
            className="size-4 transition-transform group-data-popup-open:rotate-180 motion-reduce:transition-none"
          />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          align="start"
          sideOffset={6}
          alignItemWithTrigger={false}
          className="z-50 outline-none"
        >
          <Select.Popup className="w-(--anchor-width) origin-top rounded-[8px] bg-white p-1.5 shadow-lg outline-none transition-[opacity,translate] duration-150 data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none">
            <Select.List className="flex flex-col gap-1 outline-none">
              {roleItems.map((item) => (
                <Select.Item
                  key={item.value}
                  value={item.value}
                  className="flex min-h-9 cursor-pointer items-center justify-between gap-3 rounded-[5px] px-3 py-1.5 text-sm font-medium text-ink outline-none transition-colors select-none data-highlighted:bg-ink/10"
                >
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator className="shrink-0">
                    <Check aria-hidden className="size-4 text-brand" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

function RoleSelectFromUrl() {
  return <RoleSelect role={useRole()} />;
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
          className="inline-flex h-11 items-center rounded-[4px] bg-ink px-5 text-[15px] font-medium text-white transition-colors hover:bg-ink/85"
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
      <Suspense fallback={<Heading />}>
        <HeadingFromUrl />
      </Suspense>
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
            className={`mt-2 ${fieldClass}`}
          />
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
          <button
            type="submit"
            className="inline-flex h-11 items-center rounded-[4px] bg-ink px-5 text-[15px] font-medium text-white transition-colors hover:bg-ink/85"
          >
            Send application
          </button>
        </div>
      </form>
    </>
  );
}
