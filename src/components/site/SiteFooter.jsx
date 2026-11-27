import Link from "next/link";
import { ArrowLeft, ArrowUp, Mail, MapPin, Ship, Plane, Truck, FileCheck2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LINKS } from "@/lib/nav";

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-navy-950 text-white/60">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xl font-extrabold text-white sm:text-2xl">مسافات أبعد، <span className="text-brand-400">بخطوات أوضح.</span></p>
          <Link href="/login" className="inline-flex min-h-11 w-fit items-center gap-3 rounded-xl bg-white/5 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10">ابدأ رحلتك مع مدار <ArrowLeft className="size-4 text-brand-400" aria-hidden /></Link>
        </div>
        <div className="h-px bg-white/10" aria-hidden />
        <div className="grid gap-x-10 gap-y-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:py-12">
          <div>
            <a href="#hero" aria-label="مدار، العودة إلى البداية"><Logo tone="light" size={44} /></a>
            <p className="mt-5 max-w-xs text-sm leading-7">نربط المسافات ونبسّط تفاصيل الشحن. من أول تقدير للتكلفة، حتى وصول شحنتك.</p>
            <p className="mt-5 flex items-center gap-2 text-xs"><MapPin className="size-4 text-brand-400" aria-hidden /> الرياض، المملكة العربية السعودية</p>
          </div>
          <nav aria-label="اكتشف مدار">
            <h2 className="mb-5 text-sm font-extrabold text-white">اكتشف مدار</h2>
            <ul className="space-y-3">{LINKS.map((l) => <li key={l.href}><a href={l.href} className="text-sm transition-colors hover:text-brand-400">{l.label}</a></li>)}</ul>
          </nav>
          <nav aria-label="خدمات مدار">
            <h2 className="mb-5 text-sm font-extrabold text-white">حلول الشحن</h2>
            <ul className="space-y-3">{[{icon: Ship, label: "الشحن البحري"}, {icon: Plane, label: "الشحن الجوي"}, {icon: Truck, label: "الشحن البري"}, {icon: FileCheck2, label: "التخليص الجمركي"}].map(({icon: Icon, label}) => <li key={label}><a href="#services" className="inline-flex items-center gap-2.5 text-sm transition-colors hover:text-brand-400"><Icon className="size-4 text-white/35" aria-hidden />{label}</a></li>)}</ul>
          </nav>
          <div>
            <h2 className="mb-5 text-sm font-extrabold text-white">خلّينا على تواصل</h2>
            <p className="text-sm leading-7">عندك استفسار عن شحنتك؟<br />نساعدك تبدأ بالخطوة المناسبة.</p>
            <a href="mailto:info@madar.sa" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-brand-400"><Mail className="size-4 text-brand-400" aria-hidden /><span className="num">info@madar.sa</span></a>
            <a href="#contact" className="mt-5 flex w-fit items-center gap-2 text-xs font-bold text-brand-400">كل قنوات التواصل <ArrowLeft className="size-3.5" aria-hidden /></a>
          </div>
        </div>
        <div className="h-px bg-white/10" aria-hidden />
        <div className="flex flex-col gap-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© <span className="num">{new Date().getFullYear()}</span> مدار للخدمات اللوجستية. جميع الحقوق محفوظة.</p>
          <div className="flex items-center justify-between gap-8"><span className="text-white/35">جوي · بحري · بري · وأكثر</span><a href="#hero" className="inline-flex min-h-9 items-center gap-2 font-bold text-white/75 transition-colors hover:text-brand-400">إلى الأعلى <span className="grid size-8 place-items-center rounded-xl bg-white/5"><ArrowUp className="size-4" aria-hidden /></span></a></div>
        </div>
      </div>
    </footer>
  );
}
