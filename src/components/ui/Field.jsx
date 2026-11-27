"use client";
import { useId } from "react";
import { cn } from "@/lib/utils";

export const inputBase =
  "w-full min-h-11 rounded-xl border bg-surface px-3.5 text-[15px] text-ink placeholder:text-subtle transition-[border,box-shadow] duration-150 hover:border-navy-700/40 focus-visible:border-brand-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-muted read-only:bg-surface-2";

export function Field({ label, hint, error, required, children, className, id: idProp }) {
  const auto = useId();
  const id = idProp || auto;
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-bold text-navy-800">
          {label}
          {required && <span className="ms-1 text-danger" aria-hidden>*</span>}
        </label>
      )}
      {typeof children === "function" ? children({ id, "aria-describedby": describedBy, "aria-invalid": !!error || undefined }) : children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-[13px] text-muted">{hint}</p>
      )}
      {error && (
        <p id={`${id}-err`} role="alert" className="text-[13px] font-semibold text-danger">{error}</p>
      )}
    </div>
  );
}

export function Input({ className, error, ltr, ...props }) {
  return (
    <input
      className={cn(inputBase, error ? "border-danger" : "border-line-strong", ltr && "text-left [direction:ltr]", className)}
      {...props}
    />
  );
}

export function Select({ className, error, children, ...props }) {
  return (
    <select
      className={cn(inputBase, "appearance-none bg-[length:16px] bg-[position:left_14px_center] bg-no-repeat pe-3.5 ps-10", error ? "border-danger" : "border-line-strong", className)}
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235f6573' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}
      {...props}
    >
      {children}
    </select>
  );
}

export function Textarea({ className, error, ...props }) {
  return <textarea className={cn(inputBase, "py-2.5", error ? "border-danger" : "border-line-strong", className)} {...props} />;
}
