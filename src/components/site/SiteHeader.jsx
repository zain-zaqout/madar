"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { ArrowLeft, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { LINKS } from "@/lib/nav";

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-300",
        solid ? "bg-white shadow-[0_1px_0_var(--line)]" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="مدار — الصفحة الرئيسية">
          <Logo tone={solid ? "dark" : "light"} size={38} />
        </Link>

        <nav aria-label="روابط الصفحة" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-3.5 py-2 text-[15px] font-bold transition-colors",
                solid ? "text-navy-800 hover:bg-navy-50" : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/login" size="md" variant={solid ? "primary" : "light"} className="hidden sm:inline-flex">
            تسجيل الدخول
            <ArrowLeft className="size-4" aria-hidden />
          </Button>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                aria-label="فتح القائمة"
                className={cn("grid size-11 cursor-pointer place-items-center rounded-xl lg:hidden", solid ? "text-navy-900 hover:bg-navy-50" : "text-white hover:bg-white/10")}
              >
                <Menu className="size-6" aria-hidden />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[90] bg-navy-950/60 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
              <Dialog.Content className="fixed inset-y-0 start-0 z-[91] flex w-[min(22rem,90vw)] flex-col bg-navy-950 text-white outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-right on-dark">
                <Dialog.Title className="sr-only">القائمة</Dialog.Title>
                <Dialog.Description className="sr-only">روابط أقسام الصفحة وتسجيل الدخول</Dialog.Description>
                <div className="flex h-[72px] items-center justify-between px-5">
                  <Logo tone="light" size={34} />
                  <Dialog.Close asChild>
                    <button aria-label="إغلاق" className="grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-white/10"><X className="size-6" aria-hidden /></button>
                  </Dialog.Close>
                </div>
                <nav aria-label="روابط الصفحة" className="flex flex-1 flex-col gap-1 px-4 py-4">
                  {LINKS.map((l) => (
                    <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3.5 text-lg font-bold hover:bg-white/10">
                      {l.label}
                    </a>
                  ))}
                </nav>
                <div className="p-5">
                  <Button href="/login" size="lg" className="w-full">تسجيل الدخول</Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
