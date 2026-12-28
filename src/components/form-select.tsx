"use client";

import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";

/** A form's dropdown, with its label. Styled after the Company menu in the nav. */
export function FormSelect({
  label,
  items,
  placeholder,
  ...props
}: {
  label: string;
  items: { value: string; label: string }[];
  placeholder?: string;
  name?: string;
  required?: boolean;
  defaultValue?: string;
  /** Pass null, not undefined, for a controlled dropdown with nothing chosen. */
  value?: string | null;
  onValueChange?: (value: string | null) => void;
}) {
  return (
    <Select.Root items={items} modal={false} {...props}>
      <Select.Label className="block text-[15px] font-medium text-ink">
        {label}
      </Select.Label>
      <Select.Trigger className="group mt-2 flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] border border-neutral-300 bg-white px-3 py-2.5 text-left text-[15px] text-ink focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none data-popup-open:border-brand data-popup-open:ring-1 data-popup-open:ring-brand">
        <Select.Value
          placeholder={placeholder}
          className="truncate data-placeholder:text-neutral-400"
        />
        <Select.Icon className="shrink-0">
          <ChevronDown
            aria-hidden
            className="size-4 transition-transform group-data-popup-open:rotate-180 motion-reduce:transition-none"
          />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          align="start"
          sideOffset={6}
          alignItemWithTrigger={false}
          className="z-50 outline-none"
        >
          <Select.Popup className="max-h-(--available-height) w-(--anchor-width) origin-top overflow-y-auto rounded-[8px] bg-white p-1.5 shadow-lg outline-none transition-[opacity,translate] duration-150 data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none">
            <Select.List className="flex flex-col gap-1 outline-none">
              {items.map((item) => (
                <Select.Item
                  key={item.value}
                  value={item.value}
                  className="flex min-h-9 cursor-pointer items-center justify-between gap-3 rounded-[5px] px-3 py-1.5 text-sm font-medium text-ink outline-none transition-colors select-none data-highlighted:bg-ink/10"
                >
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator className="shrink-0">
                    <Check aria-hidden className="size-4 text-brand" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
