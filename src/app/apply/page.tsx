import type { Metadata } from "next";
import { ApplyForm } from "@/components/apply-form";
import { MANTIS_APPLY_URL } from "@/lib/roles";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "The application form for Mantis's open roles, as a design concept.",
};

const REQUIREMENTS = [
  "At least two years in medical sales. This one is firm.",
  "A computer science degree, or hands-on medical experience with the sales record to back it up.",
  "Your real figures: the total volume you’ve closed, and with how many different buyers.",
];

export default function ApplyPage() {
  return (
    <main className="flex flex-1 flex-col bg-white px-10 pt-[8vh] pb-24 sm:px-20">
      <div className="mx-auto w-full max-w-3xl">
        <ApplyForm
          intro={
            <>
              <h1 className="font-heading text-4xl font-normal tracking-tight text-ink sm:text-5xl">
                Show us the numbers.
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-ink">
                What you&apos;ve closed is more important to us than where
                you&apos;ve worked. Have your figures ready and be specific.
                Everything here is required.
              </p>

              <p className="mt-5 text-[17px] leading-relaxed text-ink">
                This form is a design concept and doesn&apos;t send anything. To
                apply for real, use{" "}
                <a
                  href={MANTIS_APPLY_URL}
                  className="text-brand underline hover:no-underline"
                >
                  Mantis&apos;s application page
                </a>
                .
              </p>

              <p className="mt-5 text-[17px] leading-relaxed text-ink">
                Questions before you apply? Write to{" "}
                <a
                  href="mailto:georgia@mantisbiotech.com"
                  className="text-brand underline hover:no-underline"
                >
                  georgia@mantisbiotech.com
                </a>
                .
              </p>

              <section className="mt-10">
                <h2 className="font-heading text-2xl font-normal tracking-tight text-ink sm:text-[1.75rem]">
                  What you need
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px] leading-relaxed text-ink marker:text-neutral-400">
                  {REQUIREMENTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="mt-10 rounded-[4px] border border-[#FB651E] bg-[#FB651E]/5 p-5 sm:p-6">
                <h2 className="text-[15px] font-medium text-[#FB651E]">
                  Required: one to two minutes of video
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink">
                  Record up to two minutes explaining exactly why you want to
                  work for Mantis. You&apos;re applying for a sales job, so
                  treat it as one: this is the closest thing to a live pitch
                  we&apos;ll see before we meet you.
                </p>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-ink">
                  <li className="flex gap-2.5">
                    <span aria-hidden className="text-[#FB651E]">
                      &bull;
                    </span>
                    <span>
                      <strong className="font-medium text-ink">
                        Two minutes, maximum.
                      </strong>{" "}
                      One is fine. We stop watching at two.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span aria-hidden className="text-[#FB651E]">
                      &bull;
                    </span>
                    <span>
                      <strong className="font-medium text-ink">
                        Unpolished is fine.
                      </strong>{" "}
                      A phone in one take beats anything edited. We&apos;re
                      listening to how you talk, not watching a production.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span aria-hidden className="text-[#FB651E]">
                      &bull;
                    </span>
                    <span>
                      <strong className="font-medium text-ink">
                        Paste a link, don&apos;t attach a file.
                      </strong>{" "}
                      <a
                        href="https://www.loom.com"
                        className="text-[#FB651E] underline hover:no-underline"
                      >
                        Loom
                      </a>{" "}
                      is fastest — record in the browser, copy the link.
                      Unlisted YouTube, Google Drive, and Vimeo all work.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span aria-hidden className="text-[#FB651E]">
                      &bull;
                    </span>
                    <span>
                      <strong className="font-medium text-ink">
                        Check the sharing setting
                      </strong>{" "}
                      before you send. If we can&apos;t open it, we can&apos;t
                      consider it.
                    </span>
                  </li>
                </ul>
              </section>
            </>
          }
        />
      </div>
    </main>
  );
}
