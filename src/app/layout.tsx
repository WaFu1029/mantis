import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistSerifRegular } from "geist/font/serif/regular";
import { ConceptBanner } from "@/components/concept-banner";
import { FooterReveal } from "@/components/footer-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { conceptBannerScript } from "@/lib/concept-banner";
import "./globals.css";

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
      // The banner script below adds an attribute to this element.
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistSerifRegular.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        // Some browser extensions add an attribute here before React loads.
        suppressHydrationWarning
        className="min-h-full flex flex-col"
      >
        <script dangerouslySetInnerHTML={{ __html: conceptBannerScript }} />
        <div className="flex min-h-dvh flex-col bg-white">
          <SiteHeader />
          {children}
        </div>
        <FooterReveal>
          <SiteFooter />
        </FooterReveal>
        <ConceptBanner />
      </body>
    </html>
  );
}
