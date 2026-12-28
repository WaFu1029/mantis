"use client";

import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { SectionLink } from "@/components/section-link";
import { cn } from "@/lib/utils";

const companyLinks = [
  { label: "Brand Assets", href: "/brand-assets" },
  { label: "Open Roles", href: "/open-roles" },
  { label: "Manifesto", href: "/manifesto" },
];

// Shared by the bar and the dropdown, so their boxes match.
const itemClass =
  "flex h-9 items-center rounded-[5px] px-3 text-sm font-medium whitespace-nowrap text-ink outline-none transition-colors hover:bg-ink/10 focus-visible:bg-ink/10 focus-visible:ring-2 focus-visible:ring-brand dark:text-white dark:hover:bg-white/15 dark:focus-visible:bg-white/15 dark:focus-visible:ring-white";

export function SiteNav({
  dark,
  className,
}: {
  /** The dropdown opens outside the header, so it has to be told. */
  dark: boolean;
  className?: string;
}) {
  return (
    <NavigationMenu.Root aria-label="Main" className={className}>
      <NavigationMenu.List className="flex items-center gap-1">
        <NavigationMenu.Item>
          <NavigationMenu.Link
            render={<SectionLink href="/#vision" />}
            className={itemClass}
          >
            Vision
          </NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            className={cn(
              itemClass,
              "group cursor-pointer gap-1 data-popup-open:bg-ink/10 dark:data-popup-open:bg-white/15",
            )}
          >
            Company
            <ChevronDown
              aria-hidden
              className="size-3.5 transition-transform group-data-popup-open:rotate-180 motion-reduce:transition-none"
            />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="p-1.5">
            <ul className="flex flex-col gap-1">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <NavigationMenu.Link
                    closeOnClick
                    render={<Link href={link.href} />}
                    className={itemClass}
                  >
                    {link.label}
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Link
            href="https://joinparva.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(itemClass, "gap-1")}
          >
            Parva
            <ArrowUpRight aria-hidden className="size-3.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          align="start"
          sideOffset={12}
          className={cn(
            "z-50 before:absolute before:inset-x-0 before:-top-3 before:h-3",
            dark && "dark",
          )}
        >
          <NavigationMenu.Popup className="min-w-40 origin-top rounded-[8px] bg-white shadow-lg dark:bg-ink transition-[opacity,translate] duration-150 data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
