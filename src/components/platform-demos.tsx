"use client";

import {
  Camera,
  Check,
  CircleQuestionMark,
  FileText,
  FlaskConical,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import { useSteps } from "@/lib/use-steps";
import { cn } from "@/lib/utils";

// Simplified pieces of the Mantis Medical platform, after its launch video. All
// names and numbers here are made up. Each one is a picture, so screen readers
// get its label instead of its parts.

const cardClass = "rounded-[8px] border border-ink/15 bg-white text-ink";
const chipClass =
  "rounded-[4px] bg-ink/7 px-1.5 py-0.5 text-xs text-ink/70 tabular-nums";
/** Parts wait their turn without moving the rest. */
const after = (step: number, start: number) => step < start && "invisible";

const SYSTEMS = {
  visits: { label: "Visits", className: "bg-brand text-white" },
  lab: { label: "Lab", className: "bg-[#f4b6e4] text-ink" },
  imaging: { label: "Imaging", className: "bg-[#f0fe73] text-ink" },
};

const EVENTS: {
  icon: LucideIcon;
  system: keyof typeof SYSTEMS;
  title: string;
  detail: string;
  date: string;
  alert?: boolean;
}[] = [
  { icon: FileText, system: "visits", title: "Visit 3 completed", detail: "5 forms", date: "Mar 2" },
  { icon: FlaskConical, system: "lab", title: "Lab sample collected", detail: "Sample 20418", date: "Mar 3" },
  { icon: FlaskConical, system: "lab", title: "Lab results reported", detail: "3 days", date: "Mar 6" },
  { icon: CircleQuestionMark, system: "visits", title: "Query opened: missing start date", detail: "Query 1187", date: "Mar 9" },
  { icon: Camera, system: "imaging", title: "ECG reviewed", detail: "6 days", date: "Mar 17" },
  { icon: TriangleAlert, system: "visits", title: "Query still open", detail: "21 days", date: "Mar 30", alert: true },
];

export function TimelineDemo({ className }: { className?: string }) {
  const [ref, step] = useSteps<HTMLDivElement>(EVENTS.length + 1, 500);
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Example timeline for one patient. Visits, lab samples and an ECG are done, but a question about a missing start date has been open for 21 days."
      className={cn(cardClass, "p-6", className)}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="font-medium">Subject timeline</p>
        <ul className="flex gap-4 text-xs text-ink/70">
          {Object.values(SYSTEMS).map(({ label, className }) => (
            <li key={label} className="flex items-center gap-1.5">
              <span className={cn("size-2.5 rounded-full", className)} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <ol className="mt-5">
        {EVENTS.map(({ icon: Icon, system, title, detail, date, alert }, i) => (
          <li
            key={title}
            className={cn("relative flex gap-3.5 pb-5", after(step, i + 1))}
          >
            {i > 0 && (
              <span className="absolute -top-5 left-[15px] h-5 w-0.5 bg-ink/15" />
            )}
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-[8px]",
                alert ? "bg-ink text-[#f0fe73]" : SYSTEMS[system].className,
              )}
            >
              <Icon className="size-4" />
            </span>
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1 self-center text-[15px]">
              <span className={cn(alert && "font-semibold")}>{title}</span>
              <span className={chipClass}>{detail}</span>
            </span>
            <span className="self-center text-[13px] text-ink/60 tabular-nums">
              {date}
            </span>
          </li>
        ))}
      </ol>

      <p
        className={cn(
          "rounded-[6px] bg-[#f0fe73] px-4 py-3 text-[15px] leading-snug",
          after(step, EVENTS.length + 1),
        )}
      >
        The lab and imaging work is done. One open query is holding up this
        patient&rsquo;s data.
      </p>
    </div>
  );
}

const MATCHES = [
  { name: "Trial database", id: "TDB-0482-014", basis: "Name and address", match: 98 },
  { name: "Trial management", id: "MGMT-SITE-14", basis: "Site number and lead", match: 95 },
  { name: "Central lab", id: "L-2214", basis: "Site ID table", match: 92 },
];
/** Steps each match takes to count up. */
const COUNT = 5;

export function IdentityDemo({ className }: { className?: string }) {
  const last = MATCHES.length * COUNT + 1;
  const [ref, step] = useSteps<HTMLDivElement>(last, 130);
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Example of one research site matched across three systems, with 98%, 95% and 92% match scores."
      className={cn("space-y-3", className)}
    >
      <div className={cn(cardClass, "flex items-center justify-between gap-4 p-5")}>
        <div>
          <p className="text-[13px] text-ink/60">Mantis ID</p>
          <p className="mt-0.5 font-mono text-[15px]">site-014</p>
        </div>
        <span
          className={cn(
            "flex items-center gap-1.5 rounded-full bg-brand py-1 pr-3 pl-2 text-[13px] font-medium text-white",
            after(step, last),
          )}
        >
          <Check className="size-3.5" />
          Verified
        </span>
      </div>
      <ul className={cn(cardClass, "divide-y divide-ink/10 px-5")}>
        {MATCHES.map(({ name, id, basis, match }, i) => {
          const progress = Math.min(1, Math.max(0, (step - i * COUNT) / COUNT));
          return (
            <li key={id} className={cn("py-4", progress === 0 && "invisible")}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[15px] font-medium">{name}</p>
                <p className="text-[13px] font-medium tabular-nums">
                  {Math.round(match * progress)}% match
                </p>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-4">
                <p className="font-mono text-xs text-ink/60">{id}</p>
                <span className={chipClass}>{basis}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const CAUSES = [
  { name: "Missing data", share: 65, className: "bg-brand" },
  { name: "Data quality", share: 22, className: "bg-[#f4b6e4]" },
  { name: "Protocol", share: 10, className: "bg-ink" },
  { name: "Enrollment", share: 3, className: "bg-ink/40" },
];
/** Steps the bars take to fill. */
const FILL = 6;

export function CausesDemo({ className }: { className?: string }) {
  const [ref, step] = useSteps<HTMLDivElement>(FILL + 7, 150);
  const progress = Math.min(1, step / FILL);
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Example chart of what is delaying a trial. Missing data causes 65% of issues, and opens down to one site where a blood pressure reading is empty."
      className={cn("space-y-3", className)}
    >
      <div className={cn(cardClass, "p-5")}>
        <p className="font-medium">Issues by cause</p>
        <ul className="mt-4 space-y-3">
          {CAUSES.map(({ name, share, className }) => (
            <li key={name}>
              <div className="flex justify-between text-[13px]">
                <span>{name}</span>
                <span className="tabular-nums">
                  {Math.round(share * progress)}%
                </span>
              </div>
              <div className="mt-1 h-2.5 rounded-[3px] bg-ink/7">
                <div
                  className={cn("h-full rounded-[3px]", className)}
                  style={{ width: `${share * progress}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className={cn(cardClass, "p-5", after(step, FILL + 3))}>
        <p className="text-[13px] text-ink/60">
          Missing data / Site 014 / Day 14 visit
        </p>
        <dl
          className={cn(
            "mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[13px]",
            after(step, FILL + 6),
          )}
        >
          <dt className="text-ink/60">Field</dt>
          <dd className="font-mono">systolic_bp</dd>
          <dt className="text-ink/60">Expected</dt>
          <dd>Required at this visit</dd>
          <dt className="text-ink/60">Actual</dt>
          <dd>
            <span className="rounded-[4px] bg-[#f0fe73] px-1.5 py-0.5 font-medium">
              Empty
            </span>
          </dd>
        </dl>
      </div>
    </div>
  );
}
