import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className, tone = "dark", showWord = true, size = 36 }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src="/img/mark.svg" alt="" width={size} height={size} priority unoptimized />
      {showWord && (
        <span className="flex flex-col leading-none">
          <span className={cn("text-xl font-black tracking-tight", tone === "dark" ? "text-navy-900" : "text-white")}>مدار</span>
          <span className={cn("num mt-0.5 text-[10px] font-bold uppercase tracking-[0.28em]", tone === "dark" ? "text-brand-600" : "text-brand-400")}>Madar</span>
        </span>
      )}
    </span>
  );
}
