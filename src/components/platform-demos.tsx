"use client";

import {
  Camera,
  CircleCheck,
  CircleQuestionMark,
  ExternalLink,
  FileText,
  FlaskConical,
  Link2,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import { useSteps } from "@/lib/use-steps";
import { cn } from "@/lib/utils";

// Two cards from the site page of Mantis Medical, rebuilt from its launch video:
// Subject Timeline at 1:58 and Cross-System Identity at 1:50. Labels, order and
// figures follow the video, so check it before changing them. The colors are the
// site's own. Each card is a picture, so screen readers get its label instead.

const cardClass = "rounded-[8px] border border-ink/15 bg-white text-ink";
const chipClass = "rounded-[4px] bg-ink/7 px-1.5 text-[11px] leading-4 text-ink/70";
/** Parts wait their turn without moving the rest. */
const after = (step: number, start: number) => step < start && "invisible";

const SYSTEMS = {
  EDC: "bg-brand text-white",
  Lab: "bg-[#f4b6e4] text-ink",
  Imaging: "bg-[#f0fe73] text-ink",
};

const EVENTS: {
  icon: LucideIcon;
  system: keyof typeof SYSTEMS;
  title: string;
  details?: string[];
  date: string;
  status?: "warning" | "late";
}[] = [
  { icon: FileText, system: "EDC", title: "Visit 3 completed", details: ["form count: 5"], date: "Jan 7" },
  { icon: FlaskConical, system: "Lab", title: "Lab sample collected", details: ["sample id: LC-892341"], date: "Jan 8" },
  { icon: FlaskConical, system: "Lab", title: "Lab sample received at LabCorp", details: ["transit days: 2"], date: "Jan 10" },
  { icon: FlaskConical, system: "Lab", title: "Lab results reported", details: ["turnaround days: 3"], date: "Jan 13" },
  { icon: FileText, system: "EDC", title: "AE form entered", date: "Jan 14" },
  { icon: CircleQuestionMark, system: "EDC", title: "Query opened: “Missing onset date”", details: ["query id: Q-4421"], date: "Jan 15", status: "warning" },
  { icon: Camera, system: "Imaging", title: "ECG collected", details: ["vendor: Clario"], date: "Jan 17" },
  { icon: Camera, system: "Imaging", title: "ECG interpretation complete", details: ["turnaround days: 6"], date: "Jan 23" },
  { icon: CircleQuestionMark, system: "EDC", title: "Query still open (23 days)", details: ["query id: Q-4421", "age days: 23"], date: "Feb 4", status: "late" },
];

export function TimelineDemo({ className }: { className?: string }) {
  const [ref, step] = useSteps<HTMLDivElement>(EVENTS.length + 1, 350);
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Subject Timeline from Mantis Medical. Nine events from EDC, lab and imaging for one subject. The lab and imaging work is complete, but a query about a missing onset date is still open after 23 days."
      className={cn(cardClass, "p-4", className)}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[15px] leading-tight font-medium">
            Subject Timeline
          </p>
          <p className="mt-0.5 text-xs text-ink/60">
            Cross-system event history for SUBJ-001-001
          </p>
        </div>
        <ul className="flex gap-3 text-xs">
          {Object.entries(SYSTEMS).map(([label, color]) => (
            <li key={label} className="flex items-center gap-1.5">
              <span className={cn("size-2 rounded-full", color)} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <ol className="mt-3">
        {EVENTS.map(
          ({ icon: Icon, system, title, details, date, status }, i) => {
            const Status = status ? TriangleAlert : CircleCheck;
            return (
              <li
                key={title}
                className={cn(
                  "relative flex h-[41px] gap-2.5",
                  after(step, i + 1),
                )}
              >
                {i > 0 && (
                  <span className="absolute -top-[15px] left-[11px] h-[13px] w-0.5 bg-ink/12" />
                )}
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-[7px]",
                    SYSTEMS[system],
                  )}
                >
                  <Icon className="size-3" />
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "flex items-center gap-1.5 text-[13px] leading-[18px] whitespace-nowrap",
                      status === "late" && "font-semibold",
                    )}
                  >
                    {title}
                    <Status
                      className={cn(
                        "size-3.5 shrink-0",
                        status ? "fill-[#f0fe73]" : "text-brand",
                      )}
                    />
                  </p>
                  {details && (
                    <p className="mt-px flex gap-1.5">
                      {details.map((detail) => (
                        <span key={detail} className={chipClass}>
                          {detail}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xs leading-[18px] text-ink/60">{date}</p>
                  <p className="text-[11px] leading-4 uppercase">{system}</p>
                </div>
              </li>
            );
          },
        )}
      </ol>

      <p
        className={cn(
          "border-t border-ink/12 pt-2.5 text-xs leading-normal text-ink/70",
          after(step, EVENTS.length + 1),
        )}
      >
        <span className="font-medium text-ink">Cross-system insight:</span> This
        timeline reveals cross-system dependencies invisible in any single
        system. The open query is blocking data cleaning despite completed lab
        and imaging work.
      </p>
    </div>
  );
}

const MAPPINGS = [
  {
    mark: "MR",
    color: "bg-brand text-white",
    name: "Medidata Rave (EDC)",
    id: "RAVE-trial-beacon-001-site-001",
    basis: "Investigator name + address normalization",
    verified: "2026-01-10",
    match: 98,
  },
  {
    mark: "VC",
    color: "bg-ink text-white",
    name: "Veeva CTMS",
    id: "VEEVA-SITE-001",
    basis: "Site number match + PI name",
    verified: "2026-01-10",
    match: 95,
  },
  {
    mark: "L",
    color: "bg-[#f4b6e4] text-ink",
    name: "LabCorp",
    id: "S001",
    basis: "Site ID mapping table",
    verified: "2026-01-08",
    match: 92,
  },
];

export function IdentityDemo({ className }: { className?: string }) {
  const [ref, step] = useSteps<HTMLDivElement>(MAPPINGS.length + 1, 500);
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Cross-System Identity from Mantis Medical. One site’s canonical ID is mapped to Medidata Rave with a 98% match, Veeva CTMS with 95% and LabCorp with 92%."
      className={cn(cardClass, "p-4", className)}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-medium">
          <Link2 className="size-4 -rotate-45 text-ink/50" />
          Cross-System Identity
        </p>
        <span
          className={cn(
            "flex items-center gap-1 rounded-[4px] bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand",
            after(step, MAPPINGS.length + 1),
          )}
        >
          <CircleCheck className="size-3" />
          Verified
        </span>
      </div>

      <div className="mt-4 rounded-[6px] bg-ink/4 px-3 py-2.5">
        <p className="text-[11px] tracking-wide text-ink/60 uppercase">
          Mantis canonical ID
        </p>
        <p className="mt-0.5 font-mono text-[13px]">trial-beacon-001-site-001</p>
      </div>

      <p className="mt-4 text-[13px] font-medium">System Mappings</p>
      <ul className="mt-2.5 space-y-2.5">
        {MAPPINGS.map(({ mark, color, name, id, basis, verified, match }, i) => (
          <li
            key={mark}
            className={cn(
              "rounded-[6px] border border-ink/12 p-2.5",
              after(step, i + 1),
            )}
          >
            <div className="flex items-start gap-2.5">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-[4px] text-[11px] font-semibold",
                  color,
                )}
              >
                {mark}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] leading-tight font-medium">{name}</p>
                <p className="truncate font-mono text-[11px] text-ink/60">
                  {id}
                </p>
              </div>
              <span
                className={cn(
                  "rounded-[4px] px-1.5 py-0.5 text-xs font-medium whitespace-nowrap",
                  match < 95 ? "bg-[#f0fe73]" : "bg-brand/10 text-brand",
                )}
              >
                {match}% match
              </span>
              <ExternalLink className="mt-1 size-3.5 shrink-0 text-ink/50" />
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-ink/60">
              <span className="rounded-[4px] bg-ink/7 px-1.5 py-0.5 text-ink/70">
                Match basis: {basis}
              </span>
              <span>&bull;&ensp;Verified: {verified}</span>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-ink/12 pt-3 text-xs">
        <p className="text-ink/60">Reconciliation is auditable and versioned</p>
        <p className="flex gap-3 text-brand">
          <span>View History</span>
          <span>Export Audit</span>
        </p>
      </div>
    </div>
  );
}
