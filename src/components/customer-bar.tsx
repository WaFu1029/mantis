import { CustomerDisclaimer } from "@/components/customer-disclaimer";
import {
  MayoClinicLogo,
  NbaLogo,
  PfizerLogo,
} from "@/components/customer-logos";

// These people are invented. Keep them unconnected to the organizations in the
// bar, which are real and haven't said anything about Mantis.
const QUOTES = [
  {
    text: "We ask the twin first, then decide which study is worth running.",
    name: "Ines Varholt",
    role: "Clinical research lead",
  },
  {
    text: "We can talk through a training week before anyone has to live it.",
    name: "Tobin Kellerast",
    role: "Head of performance",
  },
  {
    text: "It gave our team one picture of a person to argue about.",
    name: "Maren Oduvale",
    role: "Data science director",
  },
];

export function CustomerBar() {
  return (
    <section
      aria-label="Hypothetical customers"
      className="border-b border-white/15 bg-ink px-10 py-16 text-white sm:px-20 sm:py-20"
    >
      <CustomerDisclaimer />

      <ul className="flex flex-wrap items-center justify-between gap-x-10 gap-y-8">
        <li className="flex items-center gap-3">
          <NbaLogo className="h-14 w-auto" />
          <span
            aria-hidden
            className="text-3xl leading-none font-bold tracking-tight"
          >
            NBA
          </span>
        </li>
        {/* McKinsey and Cleveland Clinic are set in the site's own fonts. */}
        <li className="font-heading text-[1.7rem] leading-[1.05] tracking-tight">
          McKinsey
          <br />
          &amp; Company
        </li>
        <li>
          <MayoClinicLogo className="h-16 w-auto" />
        </li>
        <li className="text-2xl leading-none font-semibold tracking-tight">
          Cleveland Clinic
        </li>
        <li>
          <PfizerLogo className="h-10 w-auto" />
        </li>
      </ul>

      <div className="mt-14 grid gap-10 border-t border-white/15 pt-14 md:grid-cols-3">
        {QUOTES.map(({ text, name, role }) => (
          <figure key={name} className="flex flex-col justify-between gap-6">
            <blockquote className="font-heading text-2xl leading-snug tracking-tight text-balance">
              &ldquo;{text}&rdquo;
            </blockquote>
            <figcaption className="text-sm">
              {name}
              <span className="block text-white/70">{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
