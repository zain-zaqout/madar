import Image from "next/image";
import { ArrowDown, ArrowLeft, Check, Compass, MapPin, Ship } from "lucide-react";
import { Button } from "@/components/ui/Button";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-title" className={`on-dark relative isolate overflow-hidden bg-navy-950 text-white ${styles.hero}`}>
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-8 px-4 pb-24 pt-28 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:pb-28 md:pt-32 lg:min-h-[780px] lg:gap-16 lg:px-8">
        <div className={styles.intro}>
          <p className="mb-7 inline-flex items-center gap-2.5 rounded-full bg-white/5 px-4 py-2 text-xs font-bold text-white/80 ring-1 ring-inset ring-white/10 sm:text-sm">
            <Compass className="size-4 text-brand-400" aria-hidden />
            جوي · بحري · بري · تخليص جمركي
          </p>
          <h1 id="hero-title" className="text-[clamp(2.65rem,5vw,4.5rem)] font-black leading-[1.22] tracking-tight">
            شحنتك أبعد.
            <br />
            <span className="text-brand-400">وتفاصيلها أقرب.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
            من أول تقدير للتكلفة، حتى وصول شحنتك. مدار تجمع الشحن والمتابعة والدعم في تجربة واحدة، لتعرف خطوتك القادمة دائماً.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Button href="/login" size="lg" className="min-w-0 px-3 text-sm sm:px-7 sm:text-base">ابدأ شحنتك <ArrowLeft className="size-4" aria-hidden /></Button>
            <Button href="#pricing" variant="outlineLight" size="lg" className="min-w-0 border-0 bg-white/5 px-3 text-sm ring-1 ring-inset ring-white/25 hover:ring-white/40 sm:px-7 sm:text-base">قدّر التكلفة</Button>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-white/65 sm:text-sm" aria-label="مزايا تجربة مدار">
            {["تكلفة مفصّلة", "متابعة واضحة", "دعم بالعربية"].map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-brand-400" aria-hidden />{item}</li>
            ))}
          </ul>
          <a href="#services" className="mt-7 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-white/50 transition-colors hover:text-white">
            <ArrowDown className="size-3.5" aria-hidden /> تعرّف على طرق الشحن مع مدار
          </a>
        </div>

        <div className={`relative mx-auto w-full max-w-[520px] ${styles.visual}`}>
          <div className="relative aspect-[1.8] overflow-hidden rounded-3xl bg-navy-800 ring-1 ring-inset ring-white/10 md:aspect-[1.1] lg:aspect-[1.12]">
            <Image src="/assets/image/Hero.jpg" alt="رافعات وحاويات في ميناء شحن بحري" fill priority quality={90} sizes="(min-width:1280px) 700px, (min-width:1024px) 650px, (min-width:768px) 480px, 100vw" className="object-cover object-[35%_center]" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-navy-950/10" aria-hidden />
            <span className="absolute start-5 top-5 flex items-center gap-2 rounded-full bg-navy-950/70 px-3.5 py-2 text-[11px] font-bold text-white backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-brand-400" aria-hidden /> مسافات أبعد. مسار أوضح.
            </span>
            <div className="absolute end-5 top-5 grid size-10 place-items-center rounded-2xl bg-brand-500 text-white shadow-(--shadow-sm) sm:size-12"><Ship className="size-5 sm:size-6" strokeWidth={1.6} aria-hidden /></div>
          </div>

          <div className="relative mx-3 -mt-16 rounded-3xl bg-white p-5 text-navy-900 shadow-[0_18px_50px_-20px_rgb(0_0_0/0.45)] sm:mx-5 sm:-mt-20 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold text-muted">مثال توضيحي لتتبّع الشحنة</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-info-bg px-2.5 py-1 text-[10px] font-extrabold text-info"><span className="size-1.5 rounded-full bg-current" aria-hidden />قيد النقل</span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="num text-xl font-black tracking-tight sm:text-2xl">MD-88291</p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-muted"><Ship className="size-3.5 text-brand-600" aria-hidden /> شحن بحري</span>
            </div>
            <div className="mt-4 flex items-center gap-3 text-sm font-extrabold">
              <span>شنغهاي</span>
              <span className="relative h-px flex-1 bg-slate-200" aria-hidden>
                <span className="absolute inset-y-0 start-0 w-3/5 bg-brand-500" />
                <span className="absolute start-[55%] top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full bg-white"><Ship className="size-4 text-brand-600" /></span>
              </span>
              <span className="flex items-center gap-1"><MapPin className="size-3.5 text-brand-600" aria-hidden /> الرياض</span>
            </div>
            <ol className="mt-6 grid grid-cols-4 gap-1 text-center text-[10px] font-bold text-muted sm:text-[11px]" aria-label="مراحل المثال التوضيحي">
              {["تأكيد الطلب", "المستودع", "قيد النقل", "التسليم"].map((label, index) => (
                <li key={label} className={index < 3 ? "text-navy-900" : ""}>
                  <span className={`mx-auto mb-2 grid size-5 place-items-center rounded-full ${index < 2 ? "bg-navy-900 text-white" : index === 2 ? "bg-brand-500 text-white" : "bg-navy-50 text-subtle"}`} aria-hidden>
                    {index < 2 ? <Check className="size-3" strokeWidth={2.5} /> : <span className="size-1.5 rounded-full bg-current" />}
                  </span>
                  {label}
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-4 text-center text-[10px] font-semibold tracking-wide text-white/40">من إنشاء الشحنة، إلى متابعة تفاصيلها. في مكان واحد.</p>
        </div>
      </div>
    </section>
  );
}
