import Image from "next/image";
import type { Metadata } from "next";
import { ColorBands, type ColorBand } from "@/components/color-bands";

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

// A glyph on its background, with the same hover download control.
function GlyphTile({
  src,
  alt,
  href,
  fileLabel,
  tone,
  className = "",
}: {
  src: string;
  alt: string;
  href: string;
  fileLabel: string;
  tone: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={`group relative flex aspect-square items-center justify-center p-10 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={300}
        height={300}
        className="h-auto w-full max-w-[220px]"
      />
      <DownloadHover href={href} fileLabel={fileLabel} tone={tone} />
    </div>
  );
}

export default function BrandAssetsPage() {
  return (
    <main className="-mt-(--header-height) flex flex-1 flex-col bg-white px-10 pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:px-20">
      <h1 className="font-heading text-5xl font-normal tracking-tight text-ink sm:text-7xl">
        Brand Assets
      </h1>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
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

        {/* Right column: mark and wordmark, each shown on light and on brand. */}
        <div className="flex flex-col gap-6 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
          <div className="flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <GlyphTile
                src={asset("/brand/mantis-mark-white.svg")}
                alt="Mantis mark, white"
                href={asset("/brand/mantis-mark-white.svg")}
                fileLabel="the white mark as SVG"
                tone="dark"
                className="bg-brand"
              />
              <GlyphTile
                src={asset("/brand/mantis-mark-glyph-blue.svg")}
                alt="Mantis mark, brand blue"
                href={asset("/brand/mantis-mark-glyph-blue.svg")}
                fileLabel="the blue mark as SVG"
                tone="light"
                className="border border-neutral-300"
              />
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
            </div>
            <span className="text-[13px] font-medium text-neutral-500">
              Logo, wordmark
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
