import { DotArt } from "@/components/dot-art";
import { type Layer, PIN, THUMB, WATCH } from "@/lib/dot-art";
import { cn } from "@/lib/utils";

// Worded to match the papers, so check them again before changing a number.
const FINDINGS: {
  art: Layer[];
  title: string;
  text: string;
  source: string;
  href: string;
  className: string;
}[] = [
  {
    art: PIN,
    title: "Where you go is up to 93% predictable",
    text: "That’s the most any model could get right, based on three months of phone records from about 45,000 people. The limit was nearly the same for everyone.",
    source: "Song et al., Science (2010)",
    href: "https://doi.org/10.1126/science.1177170",
    className: "bg-brand text-white",
  },
  {
    art: THUMB,
    title: "300 Likes can know you better than a spouse",
    text: "With about that many Facebook Likes, a model judged personality more accurately than the average spouse did.",
    source: "Youyou et al., PNAS (2015)",
    href: "https://doi.org/10.1073/pnas.1418680112",
    className: "bg-[#f4b6e4] text-ink",
  },
  {
    art: WATCH,
    title: "A watch can notice illness before you do",
    text: "Of 25 COVID-19 cases that showed up in smartwatch data, 22 did so by the time symptoms began, four of them at least nine days early.",
    source: "Mishra et al., Nature Biomedical Engineering (2020)",
    href: "https://doi.org/10.1038/s41551-020-00640-6",
    className: "bg-white text-ink",
  },
];

export function Findings() {
  return (
    <section
      aria-labelledby="findings-title"
      // No bottom padding: the next section is the same color and brings its own.
      className="bg-ink px-10 pt-20 text-white sm:px-20 sm:pt-28"
    >
      <h2
        id="findings-title"
        className="text-center font-heading text-[clamp(1.9rem,3.5vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.03em] text-balance"
      >
        The ceiling has been measured.
      </h2>

      <ul className="mt-12 grid gap-6 lg:grid-cols-3">
        {FINDINGS.map(({ art, title, text, source, href, className }) => (
          <li
            key={href}
            className={cn(
              "flex flex-col overflow-hidden rounded-[8px]",
              className,
            )}
          >
            <DotArt layers={art} className="my-10 w-full" />
            <div className="flex flex-1 flex-col px-7 pb-7">
              <h3 className="font-heading text-2xl leading-tight tracking-tight text-balance">
                {title}
              </h3>
              <p className="mt-3 mb-6 text-[15px] leading-normal text-pretty">{text}</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto self-start rounded-[2px] text-[13px] underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                {source}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
