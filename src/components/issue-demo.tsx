"use client";

import { ChevronRight, ExternalLink, Link2, X } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useSteps } from "@/lib/use-steps";
import { cn } from "@/lib/utils";

// Issue Attribution Analysis from Mantis Medical, rebuilt from its launch video
// (2:38 to 3:02). Labels, order and figures follow the video, so check it before
// changing them. Site names are made up and the colors are the site's own.
//
// The video opens one path: Query Resolution, its first site, that site's first
// record, then the failed checks. Only that path opens here too.

// The three largest of the five categories in the video, so the card has room to
// breathe. The totals still count all five.
const CATEGORIES = [
  { name: "Query Resolution", note: "Unresolved data queries", share: 72, count: 1700, color: "bg-[#f0fe73] text-ink" },
  { name: "Data Quality", note: "Data completeness and accuracy issues", share: 18, count: 420, color: "bg-[#f4b6e4] text-ink" },
  { name: "Protocol Compliance", note: "High risk scores indicating compliance issues", share: 8, count: 187, color: "bg-brand text-white" },
];
const MOST = CATEGORIES[0].count;

const SITES = [
  { number: "040", name: "Lakeside Research Hospital", queries: 122, points: 37 },
  { number: "055", name: "Northgate Clinical Research Institute", queries: 107, points: 32 },
  { number: "034", name: "Harbor Health Sciences Center", queries: 99, points: 30 },
  { number: "009", name: "Summit Research Hospital", queries: 96, points: 29 },
];

const RECORDS = [
  { issue: "Missing vital signs data - Subject 001, Visit Day 1", fields: 3, date: "Feb 4" },
  { issue: "Adverse event grade inconsistency - Subject 004, Visit Day 14", fields: 2, date: "Feb 2" },
  { issue: "Concomitant medication dates unclear - Subject 003, Visit Day 27", fields: 2, date: "Jan 31" },
  { issue: "Lab value out of range - needs verification - Subject 002, Visit Day 40", fields: 2, date: "Jan 29" },
];

const FIELDS = ["systolic_bp", "diastolic_bp", "temperature"];

/** Steps the bars take to fill, then steps between one opening and the next. */
const FILL = 5;
const PAUSE = 7;
const LEVELS = 3;

/** A row that opens. Rows off the video's path show the arrow but stay shut. */
function Row({
  open,
  onToggle,
  className,
  children,
}: {
  open?: boolean;
  onToggle?: () => void;
  className?: string;
  children: ReactNode;
}) {
  const content = (
    <>
      <ChevronRight
        aria-hidden
        className={cn(
          "mt-0.5 size-3.5 shrink-0",
          onToggle ? "text-ink/70" : "text-ink/25",
          open && "rotate-90",
        )}
      />
      {children}
    </>
  );
  const rowClass = cn("flex w-full items-start gap-2 text-left", className);
  return onToggle ? (
    <button
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className={cn(
        rowClass,
        "cursor-pointer rounded-[6px] outline-none hover:bg-ink/4 focus-visible:ring-2 focus-visible:ring-brand",
      )}
    >
      {content}
    </button>
  ) : (
    <div className={rowClass}>{content}</div>
  );
}

function Inspection() {
  return (
    <div className="border-t border-ink/12 bg-[#f0fe73]/25 p-2">
      <div className="flex justify-between text-xs font-medium">
        <p>Data Inspection Results:</p>
        <p className="flex items-center gap-1">
          <X aria-hidden className="size-3" />
          {FIELDS.length} failed
        </p>
      </div>
      {FIELDS.map((field) => (
        <dl
          key={field}
          className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 rounded-[6px] border border-ink/25 bg-white px-2.5 py-1.5 text-xs"
        >
          <dt className="flex items-center gap-1 text-ink/60">
            <X aria-hidden className="size-3 text-ink" />
            Field:
          </dt>
          <dd className="font-mono">vital_signs.{field}</dd>
          <dt className="text-ink/60">Expected:</dt>
          <dd>Required per protocol</dd>
          <dt className="text-ink/60">Actual:</dt>
          <dd>
            <span className="bg-[#f0fe73] px-1 font-semibold">NULL</span>
          </dd>
          <dt className="text-ink/60">Rule:</dt>
          <dd className="font-mono">NOT NULL check on Visit Day 14</dd>
          <dt className="text-ink/60">Checked:</dt>
          <dd>Jan 7, 04:10 PM</dd>
        </dl>
      ))}
    </div>
  );
}

export function IssueDemo({ className }: { className?: string }) {
  const [ref, step] = useSteps<HTMLDivElement>(FILL + LEVELS * PAUSE, 150);
  /** How many levels are open once someone has clicked. */
  const [clicked, setClicked] = useState<number | null>(null);
  const level =
    clicked ?? Math.max(0, Math.floor((step - FILL) / PAUSE));
  const progress = Math.min(1, step / FILL);
  const toggle = (at: number) => () => setClicked(level >= at ? at - 1 : at);

  const listRef = useRef<HTMLDivElement>(null);
  const recordRef = useRef<HTMLLIElement>(null);
  // Bring the opened record to the top of the list, as in the video.
  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop =
      level >= 3 ? (recordRef.current?.offsetTop ?? 0) : 0;
  }, [level]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col rounded-[8px] border border-ink/15 bg-white p-5 text-ink",
        className,
      )}
    >
      <p className="text-[15px] leading-tight font-medium">
        Issue Attribution Analysis
      </p>
      <p className="mt-0.5 text-xs text-ink/60">
        Click categories &rarr; sites &rarr; records &rarr; inspection
      </p>

      <ul className="mt-4 flex min-h-0 flex-1 flex-col gap-2.5">
        {CATEGORIES.map(({ name, note, share, count, color }, i) => (
          <li
            key={name}
            className={cn(
              "flex flex-col rounded-[6px] border border-ink/12",
              // The open one gets whatever room the others leave.
              i === 0 && level >= 1 ? "min-h-0 flex-1" : "shrink-0",
            )}
          >
            <Row
              open={i === 0 && level >= 1}
              onToggle={i === 0 ? toggle(1) : undefined}
              className="shrink-0 flex-wrap gap-y-2 px-3 pt-2.5 pb-3 text-[13px] leading-[18px]"
            >
              <span
                className={cn("mt-1 size-2.5 shrink-0 rounded-[3px]", color)}
              />
              <span className="min-w-0 flex-1 truncate">
                <span className="font-medium">{name}</span>{" "}
                <span className="text-xs text-ink/60">({note})</span>
              </span>
              <span className="text-xs text-ink/60">{share}% of issues</span>
              <span className="min-w-8 text-right font-semibold tabular-nums">
                {count}
              </span>
              <span className="block h-4 w-full rounded-[4px] bg-ink/6">
                <span
                  className={cn(
                    "flex h-full min-w-1 items-center justify-end overflow-hidden rounded-[4px] text-[11px] leading-none",
                    color,
                    count > 0 && "min-w-8 pr-1.5",
                  )}
                  style={{ width: `${(count / MOST) * progress * 100}%` }}
                >
                  {count}
                </span>
              </span>
            </Row>

            {i === 0 && level >= 1 && (
              <div className="flex min-h-0 flex-1 flex-col border-t border-ink/12 bg-ink/3 px-3 pt-2.5">
                <p className="text-xs font-medium">
                  135 sites contributing to this issue:
                </p>
                <div
                  ref={listRef}
                  tabIndex={0}
                  role="region"
                  aria-label="Contributing sites"
                  className={cn(
                    "relative mt-2 min-h-0 flex-1 overflow-y-auto rounded-[6px] pb-[23px] outline-none mask-[linear-gradient(to_bottom,black_calc(100%-20px),transparent)] focus-visible:ring-2 focus-visible:ring-brand",
                    // Scrolling a closed list always stops on whole rows.
                    level < 2 && "snap-y snap-mandatory",
                  )}
                >
                  <ul className="space-y-2">
                    {SITES.map(({ number, name, queries, points }, site) => (
                      <li
                        key={number}
                        className="snap-start rounded-[6px] border border-ink/12 bg-white"
                      >
                        <Row
                          open={site === 0 && level >= 2}
                          onToggle={site === 0 ? toggle(2) : undefined}
                          className="px-2.5 py-2 text-xs"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="font-semibold">{number}</span>
                            <span className="ml-2 text-ink/60">{name}</span>
                            <span className="mt-1 block">
                              {queries} open queries requiring resolution
                              <span className="text-ink/60">
                                {" "}
                                &bull; 16 source records
                              </span>
                            </span>
                          </span>
                          <span className="rounded-[4px] bg-ink px-1.5 py-0.5 font-medium text-white">
                            high
                          </span>
                          <span className="w-10 text-right">
                            <span className="block font-medium">+{points}</span>
                            <span className="text-ink/60">points</span>
                          </span>
                        </Row>

                        {site === 0 && level >= 2 && (
                          <div className="border-t border-ink/12 bg-ink/3 p-2">
                            <p className="flex items-center gap-1.5 text-xs font-medium">
                              <Link2
                                aria-hidden
                                className="size-3.5 -rotate-45 text-ink/50"
                              />
                              Source Records &amp; Traceability:
                            </p>
                            <ul className="mt-2 space-y-2">
                              {RECORDS.map(({ issue, fields, date }, record) => (
                                <li
                                  key={issue}
                                  ref={record === 0 ? recordRef : undefined}
                                  className="overflow-hidden rounded-[6px] border border-ink/12 bg-white"
                                >
                                  <Row
                                    open={record === 0 && level >= 3}
                                    onToggle={
                                      record === 0 ? toggle(3) : undefined
                                    }
                                    className="px-2.5 py-2 text-xs"
                                  >
                                    <span className="min-w-0 flex-1">
                                      <span className="block font-mono text-[11px]">
                                        <span className="font-semibold">
                                          QRY-{number}-1000{record}
                                        </span>{" "}
                                        &rarr;{" "}
                                        <span className="break-all text-brand">
                                          mantis-query-trial-beacon-001-site-
                                          {number}-{record + 1}
                                        </span>
                                      </span>
                                      <span className="mt-0.5 block">
                                        {issue}{" "}
                                        <span className="text-ink/60">
                                          &bull; {fields} fields checked
                                        </span>
                                      </span>
                                      <span className="mt-0.5 block text-ink/60">
                                        Medidata Rave (EDC) &bull; {date}, 04:10
                                        PM
                                      </span>
                                    </span>
                                    <ExternalLink
                                      aria-hidden
                                      className="size-3.5 shrink-0 text-ink/50"
                                    />
                                  </Row>
                                  {record === 0 && level >= 3 && <Inspection />}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      <dl className="mt-4 grid grid-cols-3 border-t border-ink/12 pt-4 text-center">
        {[
          ["Total Issues", "2349"],
          ["Sites Affected", "239"],
          ["Top Issue", "Query"],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-xs text-ink/60">{label}</dt>
            <dd className="text-lg leading-tight font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
