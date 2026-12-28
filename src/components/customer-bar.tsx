import { CustomerDisclaimer } from "@/components/customer-disclaimer";
import {
  MayoClinicLogo,
  NbaLogo,
  PfizerLogo,
} from "@/components/customer-logos";

export function CustomerBar() {
  return (
    <section
      aria-label="Hypothetical customers"
      // No bottom padding: the next section is the same color and brings its own.
      className="bg-ink px-10 pt-12 text-white sm:px-20 sm:pt-14"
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
    </section>
  );
}
