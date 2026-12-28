"use client";

import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const companyLinks = [
  { label: "Brand Assets", href: "/brand-assets" },
  { label: "Open Roles", href: "/open-roles" },
  { label: "Manifesto", href: "/manifesto" },
];

const itemClass =
  "rounded-[4px] text-sm font-medium whitespace-nowrap text-ink outline-none transition-colors hover:text-ink/60 focus-visible:text-ink/60 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export function SiteNav({ className }: { className?: string }) {
  return (
    <NavigationMenu.Root aria-label="Main" className={className}>
      <NavigationMenu.List className="flex items-center gap-7">
        <NavigationMenu.Item>
          <NavigationMenu.Link
            render={<Link href="/#vision" />}
            className={cn(itemClass, "block")}
          >
            Vision
          </NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            className={cn(
              itemClass,
              "group flex cursor-pointer items-center gap-1 data-popup-open:text-ink/60",
            )}
          >
            Company
            <ChevronDown
              aria-hidden
              className="size-3.5 transition-transform group-data-popup-open:rotate-180 motion-reduce:transition-none"
            />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="p-1.5">
            <ul className="flex flex-col">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <NavigationMenu.Link
                    closeOnClick
                    render={<Link href={link.href} />}
                    className="block rounded-[5px] px-3 py-2 text-sm font-medium whitespace-nowrap text-ink outline-none transition-colors hover:bg-ink/10 focus-visible:bg-ink/10 focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {link.label}
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          align="start"
          alignOffset={-18}
          sideOffset={22}
          className="z-50 before:absolute before:inset-x-0 before:-top-5.5 before:h-5.5"
        >
          <NavigationMenu.Popup className="min-w-40 origin-top rounded-[8px] bg-white shadow-lg ring-1 ring-ink/10 transition-[opacity,translate] duration-150 data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
