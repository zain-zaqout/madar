"use client";

import { Select } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";

export function MadarSelect({ value, onValueChange, options, ...props }) {
  return (
    <Select.Root dir="rtl" value={String(value)} onValueChange={onValueChange}>
      <Select.Trigger {...props} className="quote-select flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-white px-3.5 text-start text-sm text-ink ring-1 ring-inset ring-slate-200 outline-none focus-visible:ring-2 focus-visible:ring-navy-700">
        <span className="min-w-0 truncate"><Select.Value /></span>
        <Select.Icon><ChevronDown className="size-4 shrink-0 text-muted" aria-hidden /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content position="popper" sideOffset={8} collisionPadding={12} className="z-[100] max-h-[var(--radix-select-content-available-height)] w-[var(--radix-select-trigger-width)] min-w-52 overflow-hidden rounded-2xl bg-white p-1.5 text-sm text-navy-900 shadow-[0_12px_40px_-12px_rgb(15_27_51/0.3)] ring-1 ring-slate-200">
          <Select.Viewport>
            {options.map(({ value: option, label, hint }) => (
              <Select.Item key={option} value={String(option)} className="relative flex cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-3 outline-none transition-colors data-[highlighted]:bg-navy-50 data-[state=checked]:bg-navy-900 data-[state=checked]:text-white">
                <span className="min-w-0 flex-1"><Select.ItemText>{label}</Select.ItemText>{hint && <span className="mt-0.5 block text-xs opacity-65">{hint}</span>}</span>
                <Select.ItemIndicator><Check className="size-4 text-brand-400" aria-hidden /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
