import type { Metadata } from "next";
import { ContentsPanel } from "@/components/contents-panel";
import { Formula } from "@/components/formula";
import { PageTitle } from "@/components/page-title";

export const metadata: Metadata = {
  title: "Manifesto",
  description:
    "Mantis is building the infrastructure layer for the world’s most accurate digital twins of human beings.",
};

const CONTENTS = [
  { id: "observation", label: "The observation" },
  { id: "theory", label: "The theory" },
  { id: "why-nobody", label: "Why nobody has built it" },
  { id: "what-mantis-is", label: "What Mantis is" },
  { id: "healthcare-first", label: "Why healthcare first" },
  { id: "horizon", label: "The horizon" },
];

const APPENDIX_CONTENTS = [
  { id: "regimes", label: "A. The three regimes of human behavior" },
  { id: "worked-example", label: "B. A worked example of the actionable window" },
  { id: "evidence", label: "C. Empirical evidence" },
  { id: "sources", label: "Sources" },
];

const CONTENTS_GROUPS = [CONTENTS, APPENDIX_CONTENTS];

// Section headings are the size of the body text, set apart by the serif, its
// weight and space. Geist Serif has no medium, so a hairline stroke thickens the
// regular to match.
const headingClass =
  "scroll-mt-24 font-heading text-[17px] leading-relaxed font-normal text-ink [-webkit-text-stroke:0.025em_currentColor]";
const bodyClass = "text-[17px] leading-relaxed text-ink";
const leadInClass = "font-medium text-ink";
const labelClass =
  "text-xs font-medium tracking-widest text-neutral-500 uppercase";

function Journal({ children }: { children: React.ReactNode }) {
  return <em className="not-italic text-ink">{children}</em>;
}

type Source = {
  authors: string;
  /** Title and link are left out when we have no page that backs the figure. */
  title?: string;
  href?: string;
  journal?: string;
  details: string;
  supports: string;
};

// Numbered in this order; <Cite n={1} /> in the text points at the first one.
const SOURCES: Source[] = [
  {
    authors: "DataReportal, We Are Social & Meltwater",
    title:
      "Daily time spent using the internet among online users in the United States as of 3rd quarter 2024, by device",
    href: "https://www.statista.com/statistics/1454707/internet-time-spent-by-device/",
    details: "Statista (2025)",
    supports:
      "U.S. internet users average 6 hours 40 minutes online per day, about 40% of waking hours.",
  },
  {
    authors: "Reinsel, Gantz & Rydning",
    title: "The Digitization of the World: From Edge to Core",
    href: "https://www.seagate.com/files/www-content/our-story/trends/files/dataage-idc-report-final.pdf",
    details: "IDC white paper, sponsored by Seagate (2018, data refreshed 2020)",
    supports:
      "A projected 4,909 digital interactions per connected person per day by 2025.",
  },
  {
    authors: "IDC / Statista",
    details: "(2024–2025)",
    supports:
      "About 402.7 million TB of new data created daily (~147–180 ZB per year).",
  },
  {
    authors: "OpenVault",
    title: "Average Broadband Usage on Pace for 700 GB/Month in 2024; 1 TB by 2028",
    href: "https://openvault.com/average-broadband-usage-on-pace-for-700-gb-month-in-2024-1-tb-by-2028/",
    details: "Broadband Insights, Q4 2023 (2024)",
    supports: "The average U.S. broadband household uses 641 GB per month.",
  },
  {
    authors: "Song, Qu, Blumm & Barabási",
    title: "Limits of Predictability in Human Mobility",
    href: "https://doi.org/10.1126/science.1177170",
    journal: "Science",
    details: "327, 1018–1021 (2010)",
    supports: "A 93% upper bound on the predictability of individual mobility.",
  },
  {
    authors: "Kosinski, Stillwell & Graepel",
    title:
      "Private traits and attributes are predictable from digital records of human behavior",
    href: "https://doi.org/10.1073/pnas.1218772110",
    journal: "PNAS",
    details: "110, 5802–5805 (2013)",
    supports: "Facebook Likes predict sensitive personal traits.",
  },
  {
    authors: "Youyou, Kosinski & Stillwell",
    title:
      "Computer-based personality judgments are more accurate than those made by humans",
    href: "https://doi.org/10.1073/pnas.1418680112",
    journal: "PNAS",
    details: "112, 1036–1040 (2015)",
    supports: "Computer models judge personality better than friends and family.",
  },
  {
    authors: "Mishra et al.",
    title: "Pre-symptomatic detection of COVID-19 from smartwatch data",
    href: "https://doi.org/10.1038/s41551-020-00640-6",
    journal: "Nature Biomedical Engineering",
    details: "4, 1208–1220 (2020)",
    supports:
      "Smartwatches pick up signs of illness before symptoms (Snyder Lab, Stanford).",
  },
];

function Cite({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 text-[0.65em] leading-none">
      <a
        href={`#source-${n}`}
        aria-label={`Source ${n}`}
        className="text-brand underline-offset-2 hover:underline"
      >
        {n}
      </a>
    </sup>
  );
}

export default function ManifestoPage() {
  return (
    <main className="flex flex-1 flex-col bg-white px-10 pt-[8vh] pb-24 sm:px-20">
      {/* The contents sit at the page's left margin. The first column pushes the
          text to just right of center, and never gets narrower than the contents
          plus a gap. */}
      <article className="mx-auto grid w-full max-w-3xl lg:max-w-none lg:grid-cols-[max(16rem,50%-16.5rem)_minmax(0,48rem)] lg:grid-rows-[auto_1fr]">
        <header className="lg:col-start-2">
          <PageTitle>
            Manifesto
          </PageTitle>
          <p className="mt-3 text-base text-neutral-500">July 2026</p>
          <p className="mt-8 text-xl leading-relaxed text-ink sm:text-2xl">
            Mantis is building the infrastructure layer for the world’s most
            accurate digital twins of human beings.
          </p>
        </header>

        <ContentsPanel
          groups={CONTENTS_GROUPS}
          className="mt-12 lg:col-start-1 lg:w-48 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:pt-4"
        />

        <div className="min-w-0 lg:col-start-2">
        <section className="mt-14">
          <h2 id="observation" className={headingClass}>
            The observation
          </h2>
          <p className={`mt-2 ${bodyClass}`}>
            The average American now spends roughly 40% of their waking life
            using a computer.
            <Cite n={1} /> Compounded over an adult lifetime, that is nearly
            two decades of continuous, recorded interaction with machines. By
            2025, the average connected person will generate nearly 5,000
            discrete digital interactions per day,
            <Cite n={2} /> and humanity as a whole will
            produce around 400 million terabytes of new data every 24 hours.
            <Cite n={3} />
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            For the first time in history, a person’s behavior is being
            continuously and passively documented at high resolution. Every one
            of those interactions is a measurement of a person’s state. When fed
            into the right models, measurements of the state become forecasts of
            the trajectory — a working simulation of what a unique individual
            will do next. Mantis intends to build those models.
          </p>
        </section>

        <section className="mt-14">
          <h2 id="theory" className={headingClass}>
            The theory
          </h2>
          <p className={`mt-2 ${bodyClass}`}>
            Human behavior is difficult to predict on a fully encompassing level
            because it is considered a chaotic system. A chaotic system is one
            where two nearly-identical starting states pull apart over time: an
            initial uncertainty <Formula tex="\delta_0" /> grows roughly as{" "}
            <Formula tex="\delta(t) = \delta_0 e^{\lambda t}" after="," /> where{" "}
            <Formula tex="\lambda" /> is the Lyapunov exponent. The larger{" "}
            <Formula tex="\lambda" /> is, the faster small errors blow up. Its
            reciprocal, <Formula tex="1/\lambda" after="," /> is the Lyapunov
            time: the horizon past which any forecast decays into noise no better
            than a baseline guess. Earth’s atmosphere has a Lyapunov time of
            roughly one to two weeks, which is precisely why a weather forecast
            is useless past that window.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            The core theory of the company is that the right algorithms for
            processing human behavioral data produce Lyapunov times long enough
            to yield meaningful, valuable predictions. Raw behavior is chaotic;
            the correct coarse-grainings of it are not. Currently we separate
            human behavior into three regimes:
          </p>
          <ol className={`mt-5 space-y-3 ${bodyClass}`}>
            <li className="flex gap-3">
              <span aria-hidden className="font-mono text-sm text-neutral-400">
                1
              </span>
              <span>
                <strong className={leadInClass}>Stable aggregates</strong> —
                trends, rates, and baselines that average over the chaos beneath
                them.
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="font-mono text-sm text-neutral-400">
                2
              </span>
              <span>
                <strong className={leadInClass}>Stable routines</strong> —
                habit- and constraint-anchored patterns.
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="font-mono text-sm text-neutral-400">
                3
              </span>
              <span>
                <strong className={leadInClass}>Micro-chaos</strong> — the thin
                sliver of genuine unpredictability that no one can forecast and
                no diagnostic depends on.
              </span>
            </li>
          </ol>
          <p className={`mt-5 ${bodyClass}`}>
            The questions worth answering live almost entirely in the first two
            regimes. Our moat is the ability to discover and define these
            algorithms: identifying which coarse-grained features of a person’s
            raw, chaotic data are stable, and forecasting them to the exact
            horizon at which a decision still has to be made. The full regime
            breakdown, a worked numerical example, and the peer-reviewed
            evidence quantifying each regime are in the{" "}
            <a
              href="#regimes"
              className="text-brand underline-offset-4 hover:underline"
            >
              Appendix
            </a>
            .
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            The same statistical regularities that let markets clear, insurers
            price risk, and epidemiologists model outbreaks in aggregate persist
            at the level of the single person’s own aggregates.
          </p>
        </section>

        <section className="mt-14">
          <h2 id="why-nobody" className={headingClass}>
            Why nobody has built it
          </h2>
          <p className={`mt-2 ${bodyClass}`}>
            Not for lack of data or ML talent. Massive incumbents like Google,
            Apple, and Meta each hold a deep slice of this record and employ the
            best machine learning teams on earth. Structural barriers stop them:
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>Silos.</strong> Each company sees
            only the behavior of its own products. A digital twin requires the
            integration of a person’s data across devices, platforms, and
            physiological systems. No incumbent can acquire its competitors’
            slice.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>Incentive misalignment.</strong>{" "}
            Every incumbent that holds this data monetizes it through a
            specific, narrow product: Google sells search and ads, Apple sells
            hardware, Meta sells attention. A holistic predictive model of the
            individual runs orthogonal to these direct incentives. Building it
            would mean diverting the crown-jewel data asset away from the
            justification for the company’s valuation, toward a product with
            enormous reputational exposure. No public-company executive gets
            rewarded for that trade. The model that would serve the person
            rather than the platform sits permanently outside every incumbent’s
            mandate.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            The opportunity isn’t too big for incumbents. It’s structurally
            incompatible with any company whose business is a single downstream
            use of the data.
          </p>
        </section>

        <section className="mt-14">
          <h2 id="what-mantis-is" className={headingClass}>
            What Mantis is
          </h2>
          <p className={`mt-2 ${bodyClass}`}>
            Mantis is the neutral infrastructure layer for behavioral modeling.
            It plays the same structural role OAuth plays for identity, Plaid
            plays for banking, and Stripe plays for payments: a broker that
            succeeds precisely because it doesn’t compete with either side. That
            neutrality serves as a strong moat, because it aligns our incentives
            with both the individual and the company.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            As a result, Mantis is also data-agnostic: our pipelines ingest and
            normalize any stream a person grants us (device telemetry, wearable
            physiology, digital activity, clinical records) and our models turn
            that unified record into a living, predictive twin of that
            individual’s high-inertia cognitive and physical behavior. Companies
            then request scoped, revocable access to predictions from that twin,
            the way an app requests scoped access through OAuth.
          </p>
        </section>

        <section className="mt-14">
          <h2 id="healthcare-first" className={headingClass}>
            Why healthcare first
          </h2>
          <p className={`mt-2 ${bodyClass}`}>
            We begin in medicine because it is where the value of
            individual-level prediction is highest, the permission to hold
            sensitive data is most clearly defined, and the demand is proven.
            Healthcare also imposes the strictest bar for privacy, validation,
            and accountability, so it’s a fun place to get started.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            On a more personal note, there is a 0% chance that I, as a founder,
            will ever do anything with my life other than try to improve the
            human experience. If you want to figure out a better way to predict
            purchasing behavior or advertise to consumers, go bark up another
            tree.
          </p>
        </section>

        <section className="mt-14">
          <h2 id="horizon" className={headingClass}>
            The horizon
          </h2>
          <p className={`mt-2 ${bodyClass}`}>
            Every consequential system humans build eventually gets a digital
            twin. The last and most valuable system without one is the human
            being. Mantis is that layer. We allow computers to understand and
            predict individual human behavior accurately, at the horizons that
            matter, in the service of the person being predicted.
          </p>
        </section>

        <div className="mt-20 border-t border-neutral-300 pt-10">
          <p className={labelClass}>Appendix</p>
          <h2 className="mt-4 font-heading text-3xl font-normal tracking-tight text-ink sm:text-4xl">
            Supporting theory and evidence
          </h2>
        </div>

        <section className="mt-12">
          <h3 id="regimes" className={headingClass}>
            A. The three regimes of human behavior
          </h3>
          <p className={`mt-2 ${bodyClass}`}>
            Human behavior is chaotic at the micro level while being remarkably
            stable at the level that matters for prediction. This is the same
            principle that lets thermodynamics work despite the chaos of
            individual molecules, and lets climate be forecast for decades while
            weather dies at two weeks: the trajectory of a single particle is
            unforecastable, but the temperature of the gas is rock-solid. Chaos
            at the bottom averages into stability at the top. Behavior separates
            accordingly:
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>
              Stable aggregates — the target.
            </strong>{" "}
            The coarse-grained statistics of a person’s behavior: their weekly
            average resting heart rate and how it’s trending, their typical
            sleep architecture, the rate at which they miss medications, the
            slow drift of their cognitive baseline over months. These are the
            sums, means, and trends over many underlying events — and precisely
            because they average over the chaos beneath them, they have long
            Lyapunov times and very high predictability. This is where
            diagnostics live. To flag an infection, detect cognitive decline, or
            forecast decompensation, you do not need to know what a person will
            do at 3:47 p.m. Tuesday. You need the trend, and the trend is
            stable.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>
              Stable routines — also reachable.
            </strong>{" "}
            Coarse individual behaviors anchored by habit and constraint: where
            you sleep, your commute, your spending categories. This is the
            regime the <Journal>Science</Journal> mobility work measured,
            topping out around 93% predictability.
            <Cite n={5} />
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>
              Micro-chaos — the sliver beyond today’s models.
            </strong>{" "}
            The exact word you’ll type next, one specific impulse purchase, a
            single momentary mood spike. Lyapunov times of minutes; genuinely
            unforecastable with current methods. But note what this region
            actually contains: individual, instantaneous, one-off events —
            almost none of which are what a diagnostic or a care decision
            depends on. The unpredictable part of a human being is real, but for
            the questions worth asking, it is a thin and largely irrelevant
            sliver. The signal we want survives the averaging; the noise we
            can’t yet predict washes out in it.
          </p>
        </section>

        <section className="mt-14">
          <h3 id="worked-example" className={headingClass}>
            B. A worked example of the actionable window
          </h3>
          <p className={`mt-2 ${bodyClass}`}>
            Suppose an individual’s day-to-day resting heart rate is noisy and
            effectively unpredictable at the single-day level, but its 7-day
            rolling average drifts slowly. Start from a 10% error on that
            average with an uncertainty that doubles roughly weekly, and the
            forecast stays under 50% error until <Formula tex="2^{t/7}" />{" "}
            crosses 5 — about 16 days. That is a two-week actionable window on
            the aggregate, extracted from data that looks like noise if you
            stare at any single day of it. The barrier isn’t the phenomenon —
            it’s knowing which function of the data to model, and at what
            horizon.
          </p>
        </section>

        <section className="mt-14">
          <h3 id="evidence" className={headingClass}>
            C. Empirical evidence
          </h3>
          <p className={`mt-2 ${bodyClass}`}>
            The theoretical ceiling on human predictability has been quantified,
            repeatedly, in the peer-reviewed record.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>Movement.</strong> In a landmark
            2010 <Journal>Science</Journal> study, Song, Qu, Blumm, and Barabási
            analyzed the anonymized mobility trajectories of millions of
            mobile-phone users and found a 93% theoretical upper bound on the
            predictability of an individual’s location
            <Cite n={5} /> — and, strikingly, that
            this figure barely varied across people, independent of how far they
            routinely traveled. The intuition that frequent travelers are less
            predictable turned out to be wrong; nearly everyone is about equally
            forecastable. Human movement, one of the most basic behavioral
            signals, is roughly nine-tenths determined.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>
              Personality and preference.
            </strong>{" "}
            In a 2013 <Journal>PNAS</Journal> study, Kosinski, Stillwell, and
            Graepel showed that ordinary Facebook Likes — nothing more — could
            accurately predict sexual orientation, ethnicity, religious and
            political views, intelligence, personality, substance use, and even
            whether a person’s parents had separated.
            <Cite n={6} /> A 2015 follow-up in{" "}
            <Journal>PNAS</Journal> went further: a model using a person’s Likes
            judged their personality more accurately than their coworkers,
            friends, roommates, and family, and with enough data (around 300
            Likes) rivaled the accuracy of their own spouse.
            <Cite n={7} /> Machines already
            read us better than the people closest to us do.
          </p>
          <p className={`mt-5 ${bodyClass}`}>
            <strong className={leadInClass}>Physiology.</strong> A single
            consumer smartwatch takes on the order of 250,000 physiological
            measurements per day, and that stream carries early warning of
            illness. In a 2020{" "}
            <Journal>Nature Biomedical Engineering</Journal> study from Snyder’s
            lab at Stanford, 81% of COVID-19 cases (26 of 32) showed detectable
            physiological deviations in resting heart rate, sleep, or activity.
            Where symptom onset was known, the deviations came at or before it
            in 22 of 25 cases, four of them at least nine days early.
            <Cite n={8} /> The signal that you are getting sick exists in your data
            before it exists in your awareness.
          </p>
        </section>

        <section className="mt-14">
          <h3 id="sources" className={headingClass}>
            Sources
          </h3>
          <ol className="mt-3 space-y-5 text-[15px] leading-relaxed text-ink">
            {SOURCES.map((source, index) => (
              <li
                key={source.supports}
                id={`source-${index + 1}`}
                className="flex scroll-mt-24 gap-4"
              >
                <span
                  aria-hidden
                  className="w-4 shrink-0 text-right text-neutral-500 tabular-nums"
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p>
                    {source.authors}
                    {source.title && (
                      <>
                        ,{" "}
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-brand underline-offset-4 hover:underline"
                        >
                          “{source.title},”
                        </a>
                      </>
                    )}{" "}
                    {source.journal && <em>{source.journal}</em>}{" "}
                    {source.details}
                  </p>
                  <p className="mt-0.5 text-sm text-neutral-500">
                    {source.supports}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        </div>
      </article>
    </main>
  );
}
