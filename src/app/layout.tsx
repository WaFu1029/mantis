import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PixelWordmark } from "@/components/pixel-wordmark";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mantis Biotech",
    template: "%s - Mantis Biotech",
  },
  description: "Predictive models of human beings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-10">
        <div className="flex min-h-dvh flex-col bg-white px-4 sm:px-8">
          <SiteHeader />
          {children}
        </div>
        <div className="@container bg-white px-4 pt-12 pb-10 sm:px-8 sm:pt-20 sm:pb-16">
          <PixelWordmark />
          <SiteFooter className="mt-12 sm:mt-16" />
        </div>
        {/* This is a redesign concept, not Mantis Biotech's real site. */}
        <p
          role="note"
          className="fixed inset-x-0 bottom-0 z-50 bg-neutral-950 px-4 py-2 text-center text-[13px] font-medium text-white"
        >
          Unofficial redesign concept by Warren Fu. Not affiliated with Mantis Biotech.{" "}
          <a
            href="https://mantisbiotech.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            See the original here
          </a>
          .
        </p>
      </body>
    </html>
  );
}
