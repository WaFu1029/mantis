import { cn } from "@/lib/utils";

/** The headline at the top of a page. Shared so the pages stay the same size. */
export function PageTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={cn(
        "font-heading text-4xl font-normal tracking-tight text-balance text-ink sm:text-[2.75rem] sm:leading-[1.05]",
        className,
      )}
    >
      {children}
    </h1>
  );
}
