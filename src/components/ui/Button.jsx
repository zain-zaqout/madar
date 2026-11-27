import { cva } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-bold transition-[background,box-shadow,transform,color] duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-brand-500 text-white shadow-[0_1px_0_rgb(255_255_255/0.25)_inset,0_6px_16px_-6px_rgb(242_106_27/0.7)] hover:bg-brand-600",
        navy: "bg-navy-900 text-white hover:bg-navy-800",
        secondary: "bg-surface text-ink border border-line-strong hover:bg-surface-2 hover:border-navy-700/40",
        ghost: "text-navy-800 hover:bg-navy-50",
        danger: "bg-danger text-white hover:bg-[#8f1f14]",
        "danger-soft": "bg-danger-bg text-danger hover:bg-[#fbd9d4]",
        light: "bg-white text-navy-900 hover:bg-brand-50",
        outlineLight: "border border-white/30 text-white hover:bg-white/10",
      },
      size: {
        sm: "min-h-9 px-3.5 text-sm",
        md: "min-h-11 px-5 text-[15px]",
        lg: "min-h-13 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({ className, variant, size, loading, disabled, children, href, ...props }) {
  const cls = cn(buttonStyles({ variant, size }), className);
  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
