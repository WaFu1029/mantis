"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

/**
 * A link to a section, such as `/#vision`. When the address already ends in
 * that hash, Next.js doesn't scroll, and the page opened after that starts
 * scrolled down. So a repeat click skips the navigation and only scrolls.
 */
export function SectionLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
}) {
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        const { hash } = window.location;
        const section =
          hash && href.endsWith(hash)
            ? document.getElementById(hash.slice(1))
            : null;
        if (!section) return;
        event.preventDefault();
        section.scrollIntoView();
      }}
    />
  );
}
