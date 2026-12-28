import Image from "next/image";
import type { Metadata } from "next";
import { GeistPixelCircle } from "geist/font/pixel/circle";
import { ColorBands, type ColorBand } from "@/components/color-bands";
import { PageTitle } from "@/components/page-title";

export const metadata: Metadata = {
  title: "Brand Assets",
};

const WORDMARK = { width: 795, height: 192 };

// Files in public/ need the base path when the site is served from a
// subfolder (the GitHub Pages copy lives under /mantis).
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

// The site's palette, top to bottom in the Colors panel.
const COLORS: ColorBand[] = [
  { name: "Off-white", hex: "#F5F5F7", light: true },
  { name: "Blue", hex: "#3763C8" },
  { name: "Pink", hex: "#F4B6E4", light: true },
  { name: "Yellow", hex: "#F0FE73", light: true },
  { name: "Near-black", hex: "#1A181D" },
];

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-4"
    >
      <path d="M12 3v11" />
      <path d="m7.5 10 4.5 4.5 4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </svg>
  );
}

// A download control that appears on hover -- and on keyboard focus, so it is
// reachable without a pointer. Sits in a tile marked `group relative`.
function DownloadHover({
  href,
  fileLabel,
  tone,
}: {
  href: string;
  fileLabel: string;
  tone: "dark" | "light";
}) {
  return (
    <a
      href={href}
      download
      className={`absolute top-3 right-3 rounded-[4px] p-1.5 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        tone === "dark"
          ? "text-white outline-white hover:bg-white/15"
          : "text-ink outline-brand hover:bg-neutral-900/10"
      }`}
    >
      <DownloadIcon />
      <span className="sr-only">Download {fileLabel}</span>
    </a>
  );
}

// The mark in each color, on its background. Stacked in one column beside the fonts.
const MARKS: {
  color: string;
  file: string;
  tone: "dark" | "light";
  className: string;
}[] = [
  {
    color: "white",
    file: "/brand/mantis-mark-white.svg",
    tone: "dark",
    className: "bg-brand",
  },
  {
    color: "blue",
    file: "/brand/mantis-mark-glyph-blue.svg",
    tone: "light",
    className: "border border-neutral-300",
  },
];

// The typefaces, in a box three squares wide and two tall. The two main ones
// are two squares wide, with room to show their letters.
const FONTS = [
  {
    name: "Geist Serif",
    wide: true,
    className: "bg-[#f4b6e4] font-heading text-ink",
    weights: [{ name: "Regular", className: "font-normal" }],
  },
  {
    name: "Geist Mono",
    wide: false,
    className: "bg-ink font-mono text-white",
    weights: [],
  },
  {
    name: "Geist Pixel",
    wide: false,
    className: `bg-[#f0fe73] text-ink ${GeistPixelCircle.className}`,
    weights: [],
  },
  {
    name: "Geist Sans",
    wide: true,
    className: "bg-brand font-sans text-[#f0fe73]",
    weights: [
      { name: "Regular", className: "font-normal" },
      { name: "Medium", className: "font-medium" },
    ],
  },
];

const LETTERS = ["ABCDEFGHIJKLM", "NOPQRSTUVWXYZ", "abcdefghijklm", "nopqrstuvwxyz", "0123456789"];

export default function BrandAssetsPage() {
  return (
    <main className="-mt-(--header-height) flex flex-1 flex-col bg-white px-10 pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:px-20">
      <PageTitle>
        Brand Assets
      </PageTitle>

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        {/* Each column is its artwork, then its usage note. The columns share
            two rows, so the artwork ends and the notes start level. */}
        <div className="flex flex-col gap-6 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
          <ColorBands colors={COLORS} />

          <div className="flex flex-col justify-between gap-6">
            <div className="flex max-w-prose flex-col gap-4 text-[15px] leading-relaxed text-ink">
              <p>
                Blue (#3763C8) is the main color. Off-white (#F5F5F7) and
                near-black (#1A181D) are for backgrounds and text, in place of
                pure white and black.
              </p>
              <p>
                Pink (#F4B6E4) and yellow (#F0FE73) are accents. Use them in
                small amounts, and never for text on off-white.
              </p>
            </div>
            <span className="text-[13px] font-medium text-neutral-500">
              Colors
            </span>
          </div>
        </div>

        {/* Right column: the mark, the fonts, then the wordmark. */}
        <div className="flex flex-col gap-6 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
          <div className="flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-[1fr_3fr]">
              <div className="grid grid-cols-2 sm:grid-cols-1">
                {MARKS.map(({ color, file, tone, className }) => (
                  <div
                    key={color}
                    className={`group relative flex aspect-square items-center justify-center p-4 ${className}`}
                  >
                    <Image
                      src={asset(file)}
                      alt={`Mantis mark, ${color}`}
                      width={300}
                      height={300}
                      className="h-auto w-full max-w-[110px]"
                    />
                    <DownloadHover
                      href={asset(file)}
                      fileLabel={`the ${color} mark as SVG`}
                      tone={tone}
                    />
                  </div>
                ))}
              </div>

              <div className="grid aspect-3/2 grid-cols-3 grid-rows-2 sm:aspect-auto">
                {FONTS.map(({ name, wide, className, weights }) => (
                  <div
                    key={name}
                    className={`flex flex-col justify-between p-3 xl:p-4 ${wide ? "col-span-2" : ""} ${className}`}
                  >
                    <div aria-hidden className="flex items-start justify-between">
                      <p className="text-4xl leading-none tracking-tight xl:text-7xl">
                        Aa
                      </p>
                      {wide && (
                        <div className="text-[10px] leading-snug xl:text-[13px]">
                          {LETTERS.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-baseline justify-between gap-x-3 text-[11px] xl:text-[15px]">
                      <p className="whitespace-nowrap">{name}</p>
                      {weights.length > 0 && (
                        <p className="flex gap-2 text-[11px] xl:gap-3 xl:text-[13px]">
                          {weights.map((weight) => (
                            <span key={weight.name} className={weight.className}>
                              {weight.name}
                            </span>
                          ))}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="group relative flex items-center justify-center bg-brand px-8 py-12">
              <Image
                src={asset("/brand/mantis-wordmark-white.png")}
                alt="Mantis wordmark, white"
                {...WORDMARK}
                className="h-auto w-full max-w-[420px]"
              />
              <DownloadHover
                href={asset("/brand/mantis-wordmark-white.png")}
                fileLabel="the white wordmark as PNG"
                tone="dark"
              />
            </div>

            <div className="group relative flex items-center justify-center border border-neutral-300 px-8 py-12">
              <Image
                src={asset("/brand/mantis-wordmark-blue.png")}
                alt="Mantis wordmark, brand blue"
                {...WORDMARK}
                className="h-auto w-full max-w-[420px]"
              />
              <DownloadHover
                href={asset("/brand/mantis-wordmark-blue.png")}
                fileLabel="the blue wordmark as PNG"
                tone="light"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div className="flex max-w-prose flex-col gap-4 text-[15px] leading-relaxed text-ink">
              <p>
                The logo and the wordmark can be displayed freely, including
                together.
              </p>
              <p>
                Take careful note of the notch in the &ldquo;i&rdquo; of
                &ldquo;Mantis.&rdquo; It is simple, but meaningful. Viewed from left to right, it symbolizes
                the convergence of broad, scattered observations into
                predictable patterns; viewed from top to bottom, it symbolizes
                the closing gap between prediction and reality.
              </p>
              <p>
                Geist Serif is for titles and larger headings. Geist Sans is for
                everything else. Geist Mono is for data and small labels, and
                Geist Pixel is for decoration.
              </p>
            </div>
            <span className="text-[13px] font-medium text-neutral-500">
              Logo, fonts, wordmark
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
