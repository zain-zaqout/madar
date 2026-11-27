"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export default function FaqAccordion({ items }) {
  const [opened, setOpened] = useState(0);
  const id = useId();
  return (
    <div className="mt-7 space-y-3">
      {items.map((item, index) => {
        const open = opened === index;
        return (
          <div key={item.q} className={`overflow-hidden rounded-2xl ring-1 ring-inset transition-[background,box-shadow] duration-300 ${open ? "bg-navy-900 ring-navy-900 shadow-[0_12px_30px_-18px_rgb(15_27_51/0.35)]" : "bg-white ring-slate-200/80"}`}>
            <h3><button type="button" id={`${id}-question-${index}`} aria-expanded={open} aria-controls={`${id}-answer-${index}`} onClick={() => setOpened(open ? null : index)} className={`flex min-h-16 w-full cursor-pointer items-center gap-3 px-4 py-4 text-start text-sm font-extrabold transition-colors sm:gap-4 sm:px-5 sm:text-base ${open ? "text-white" : "text-navy-900"}`}>
              <span className={`num text-xs font-semibold ${open ? "text-brand-400" : "text-subtle"}`}>0{index + 1}</span>
              <span className="flex-1">{item.q}</span>
              <span className={`grid size-8 shrink-0 place-items-center rounded-xl transition-[transform,background,color] duration-300 ${open ? "rotate-45 bg-white/10 text-brand-400" : "bg-navy-50 text-navy-800"}`}><Plus className="size-4" aria-hidden /></span>
            </button></h3>
            <div id={`${id}-answer-${index}`} role="region" aria-labelledby={`${id}-question-${index}`} aria-hidden={!open} inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="min-h-0 overflow-hidden"><p className="px-5 pb-5 text-sm leading-7 text-white/75 sm:ps-14 sm:pe-12">{item.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
