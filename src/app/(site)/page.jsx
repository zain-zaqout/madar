import Image from "next/image";
import {
  ArrowLeft, ArrowUpLeft, Check, ClipboardList, Compass, FileCheck2, Gauge, Headset, LayoutDashboard, MapPin, Mail, MessageCircle, Phone, Plane, Receipt, Ship, Truck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/site/Reveal";
import Calculator from "@/components/site/Calculator";
import FaqAccordion from "@/components/site/FaqAccordion";
import { FAQ } from "@/lib/faq";
import HeroSection from "@/components/site/HeroSection";

export const metadata = {
  title: { absolute: "مدار | شحن جوي وبحري وبري وتخليص جمركي بمنصة واحدة" },
  alternates: { canonical: "/" },
};

const SERVICES = [
  { n: "01", title: "الشحن البحري", icon: Ship, img: "/img/ship.webp", alt: "سفينة حاويات في عرض البحر", meta: "حتى 14 يوماً", text: "حلول اقتصادية للشحنات الكبيرة عبر الخطوط الملاحية إلى الموانئ الرئيسية.", span: "lg:col-span-7", tone: "light" },
  { n: "02", title: "الشحن الجوي", icon: Plane, img: "/img/plane.webp", alt: "طائرة شحن في الجو", meta: "خدمة سريعة: 24 ساعة", text: "للشحنات العاجلة والحساسة للوقت، مع متابعة الحالة في كل مرحلة.", span: "lg:col-span-5", tone: "navy" },
  { n: "03", title: "الشحن البري", icon: Truck, img: "/img/truck.webp", alt: "شاحنة على طريق سريع عند الغروب", meta: "2-3 أيام", text: "نقل بري للشحنات المحلية والإقليمية بين المدن والدول المدعومة.", span: "lg:col-span-5", tone: "navy" },
  { n: "04", title: "التخليص الجمركي", icon: FileCheck2, img: "/img/customs.webp", alt: "مستندات جمركية مع ختم وقلم", meta: "إدارة الوثائق", text: "متابعة المعاملات والوثائق الجمركية لتسهيل عبور الشحنات الحدود.", span: "lg:col-span-7", tone: "light" },
];

const STEPS = [
  { icon: ClipboardList, t: "أدخل بيانات الشحنة", d: "بيانات المرسل والمستلم، نوع الشحنة، الوزن والأبعاد." },
  { icon: Receipt, t: "اختر الخدمة وشاهد التكلفة", d: "تظهر التكلفة بتفاصيلها فوراً، شاملةً ضريبة القيمة المضافة." },
  { icon: LayoutDashboard, t: "تابع من لوحة التحكم", d: "قيد النقل، في المستودع، معلّقة جمركياً، أو تم التوصيل." },
  { icon: Headset, t: "تواصل مع الدعم", d: "افتح محادثة مرتبطة بشحنة محددة عند ظهور أي مشكلة." },
];

const LANDING_FAQ = FAQ.filter((_, index) => index !== 2);

const COUNTRIES = ["السعودية", "الإمارات", "الكويت", "قطر", "البحرين", "سلطنة عمان", "الأردن", "العراق"];

// Photos: MART PRODUCTION / Pexels (7709252), Tiger Lily / Pexels (4487361), Artem Podrez / Pexels (5025641).

function SectionHead({ eyebrow, title, children, dark }) {
  return (
    <div className="max-w-2xl">
      <p className={`mb-3 inline-flex items-center gap-2 text-sm font-extrabold ${dark ? "text-brand-400" : "text-brand-600"}`}>
        <span className="h-0.5 w-6 rounded bg-current" aria-hidden /> {eyebrow}
      </p>
      <h2 className={`text-3xl font-black leading-[1.25] sm:text-4xl lg:text-[44px] ${dark ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {children && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{children}</p>}
    </div>
  );
}

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: "مدار", alternateName: "Madar", url: "https://madar-express.vercel.app" },
      {
        "@type": "FAQPage",
        mainEntity: LANDING_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* ───────── HERO ───────── */}
      <HeroSection />

      {/* ───────── FACT STRIP (all verifiable from the product) ───────── */}
      <section aria-label="ما تقدمه المنصة" className="relative z-10 -mt-12 px-4 sm:px-6 lg:px-8">
        <ul className="mx-auto grid max-w-[1240px] divide-line rounded-2xl border border-line bg-surface shadow-(--shadow-md) sm:grid-cols-2 sm:divide-x-reverse lg:grid-cols-4 lg:divide-x lg:divide-x-reverse [&>li]:p-5">
          {[
            { i: Compass, t: "أربع خدمات شحن", d: "سريع، اقتصادي، بري، بحري" },
            { i: Receipt, t: "تسعير شفاف", d: "ضريبة 15% تظهر كبند مستقل" },
            { i: Gauge, t: "حالة الشحنة", d: "أربع حالات واضحة في لوحة التحكم" },
            { i: Headset, t: "دعم بالعربية", d: "محادثة مرتبطة برقم الشحنة" },
          ].map(({ i: Icon, t, d }) => (
            <li key={t} className="flex items-center gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-navy-900 text-brand-400"><Icon className="size-5" aria-hidden /></span>
              <span><span className="block font-extrabold text-navy-900">{t}</span><span className="text-sm text-muted">{d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section id="services" className="px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SectionHead eyebrow="الخدمات" title="أربع طرق للشحن، ومسار واحد واضح">
              اختر الخدمة المناسبة لوزن شحنتك وموعد وصولها، ودَع مدار يتولّى الباقي.
            </SectionHead>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {SERVICES.map((s, i) => {
              const dark = s.tone === "navy";
              return (
                <Reveal
                  key={s.n}
                  delay={(i % 2) * 90}
                  as="article"
                  className={`group relative grid overflow-hidden rounded-3xl border shadow-[0_4px_8px_-4px_rgb(15_27_51/0.06),0_18px_40px_-20px_rgb(15_27_51/0.22)] sm:grid-cols-[1fr_44%] ${s.span} ${dark ? "on-dark border-navy-800 bg-navy-900 text-white" : "border-slate-200/80 bg-white"}`}
                >
                  <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`grid size-12 place-items-center rounded-2xl ${dark ? "bg-white/10 text-brand-400" : "bg-navy-900 text-brand-400"}`}><s.icon className="size-6" aria-hidden /></span>
                        <span className={`num text-sm font-black ${dark ? "text-white/40" : "text-navy-900/30"}`}>{s.n}</span>
                      </div>
                      <h3 className={`mt-6 text-2xl font-black ${dark ? "text-white" : "text-navy-900"}`}>{s.title}</h3>
                      <p className={`mt-2 leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{s.text}</p>
                    </div>
                    <p className={`inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-extrabold ${dark ? "bg-white/10 text-white" : "bg-navy-50 text-navy-800"}`}>
                      <Check className="size-4 text-brand-500" aria-hidden /> {s.meta}
                    </p>
                  </div>
                  <div className="relative min-h-52 sm:min-h-full">
                    <Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 28vw, (min-width:640px) 40vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    <div className={`absolute inset-0 bg-linear-to-l ${dark ? "from-transparent to-navy-900/50" : "from-transparent to-black/5"} sm:bg-linear-to-r`} aria-hidden />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── PROCESS ───────── */}
      <section id="process" className="on-dark relative isolate overflow-hidden bg-navy-900 px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1240px]">
          <Reveal><SectionHead dark eyebrow="رحلة الشحنة" title="من الطلب إلى التسليم، كل خطوة أمامك">
            المنصة مبنية حول مسار الشحنة نفسه، لتعرف دائماً أين وصلت وما المطلوب منك.
          </SectionHead></Reveal>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 100} className="relative">
                <div className="flex h-16 items-center gap-5">
                  <s.icon className="size-9 text-brand-400" strokeWidth={1.5} aria-hidden />
                  <span className="num select-none text-5xl font-black tracking-tight text-white" aria-hidden>0{i + 1}</span>
                </div>
                <div className="relative my-5 flex h-3 items-center" aria-hidden>
                  <span className="relative z-10 size-2.5 rounded-full bg-brand-500 ring-4 ring-navy-900" />
                  <span className={`absolute inset-y-auto start-0 h-px w-[calc(100%+1.75rem)] bg-white/20 ${i === STEPS.length - 1 ? "hidden" : "hidden lg:block"}`} />
                </div>
                <h3 className="text-lg font-extrabold">{s.t}</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── PRICING / CALCULATOR ───────── */}
      <section id="pricing" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1240px]">
          <Reveal><SectionHead eyebrow="التسعير" title="اعرف التكلفة قبل أن تشحن">
            تفاصيل قليلة عن شحنتك، وتقدير واضح يتحدّث مباشرة.
          </SectionHead></Reveal>
          <Reveal className="mt-8"><Calculator /></Reveal>
        </div>
      </section>

      {/* ───────── WHY / COVERAGE ───────── */}
      <section id="why" className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal className="relative">
            <div className="relative aspect-[6/5] overflow-hidden rounded-3xl bg-navy-50 shadow-[0_4px_8px_-4px_rgb(15_27_51/0.06),0_18px_40px_-20px_rgb(15_27_51/0.22)] sm:aspect-[5/4] lg:aspect-[1.05]">
              <Image src="/img/warehouse-team.jpg" alt="موظفان يحملان طروداً داخل مستودع منظم" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover object-[52%_center]" />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950/60 via-transparent to-transparent" aria-hidden />
              <span className="absolute start-5 top-5 inline-flex items-center gap-2 rounded-full bg-navy-900/85 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md"><span className="size-1.5 rounded-full bg-brand-400" aria-hidden /> التفاصيل تصنع الفرق</span>
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-4 shadow-(--shadow-md) sm:inset-x-6 sm:bottom-6 sm:p-5">
                <p className="text-sm font-extrabold text-navy-900">كل التفاصيل، في مسار واحد.</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[{ icon: Receipt, label: "تسعير واضح" }, { icon: LayoutDashboard, label: "متابعة الشحنة" }, { icon: Headset, label: "دعم مرتبط" }].map(({ icon: Icon, label }, index) => (
                    <div key={label} className="relative flex flex-col items-center gap-2 text-center">
                      {index < 2 && <span className="absolute start-1/2 top-4 h-px w-full bg-slate-200" aria-hidden />}
                      <span className="relative z-10 grid size-8 place-items-center rounded-xl bg-navy-900 text-brand-400 ring-4 ring-white"><Icon className="size-4" aria-hidden /></span>
                      <span className="text-[10px] font-bold text-navy-800 sm:text-xs">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHead eyebrow="لماذا مدار" title="وضوح في التفاصيل، وثقة في التنفيذ" />
            <ul className="mt-6 space-y-1">
              {[
                { icon: Receipt, title: "تسعير قابل للتتبع", description: "ترى الوزن المحتسب، والرسوم، والضريبة كبنود مفصّلة بدل رقم نهائي غامض." },
                { icon: LayoutDashboard, title: "حالة واحدة لا تحتمل اللبس", description: "كل شحنة تحمل حالة معرّفة بالنص واللون معاً، لتعرف أين وصلت وما المطلوب منك." },
                { icon: Headset, title: "دعم مرتبط بالشحنة", description: "اختر الشحنة المعنية وموضوع المشكلة لتبدأ المحادثة بسياق كامل." },
              ].map(({ icon: Icon, title, description }, index) => (
                <li key={title} className="-mx-3 flex gap-4 rounded-2xl p-3 transition-colors duration-200 hover:bg-navy-50/70">
                  <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-2xl bg-navy-900 text-brand-400"><Icon className="size-5" strokeWidth={1.6} aria-hidden /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3"><h3 className="text-base font-extrabold text-navy-900 sm:text-lg">{title}</h3><span className="num text-xs font-bold text-navy-900/30" aria-hidden>0{index + 1}</span></div>
                    <p className="mt-1 text-sm leading-7 text-muted">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <div className="mb-5 h-px bg-slate-200" aria-hidden />
              <p className="mb-3 flex items-center gap-2 text-sm font-extrabold text-navy-800"><MapPin className="size-4 text-brand-600" aria-hidden /> الدول المتاحة حالياً في المنصة</p>
              <ul className="flex flex-wrap gap-2">
                {COUNTRIES.map((country) => <li key={country} className="rounded-full bg-navy-50 px-3 py-1.5 text-xs font-bold text-navy-800">{country}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="bg-white px-4 pb-20 pt-8 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-[1240px] gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal className="relative overflow-hidden rounded-3xl bg-navy-900 shadow-[0_4px_8px_-4px_rgb(15_27_51/0.06),0_18px_40px_-20px_rgb(15_27_51/0.22)]">
            <div className="relative aspect-[5/4] sm:aspect-[6/5]">
              <Image src="/img/customer-support.jpg" alt="موظفة دعم بسماعة تتواصل مع العملاء أمام حاسوبها" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover object-[55%_center]" />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950/95 via-navy-950/10 to-transparent" aria-hidden />
              <span className="absolute start-6 top-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-3.5 py-2 text-xs font-bold text-white shadow-(--shadow-sm)"><Headset className="size-4 text-brand-400" aria-hidden /> نفهم سؤالك، ونوضّح طريقك</span>
              <div className="absolute inset-x-6 bottom-6 text-white sm:inset-x-8 sm:bottom-8">
                <p className="text-2xl font-black leading-relaxed sm:text-3xl">كل سؤال،<br />بداية لطريق أوضح.</p>
                <p className="mt-2 text-sm text-white/75">نساعدك تفهم التفاصيل قبل أول شحنة.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <SectionHead eyebrow="الأسئلة الشائعة" title="نترك للشحن المسافات، ولأسئلتك إجابات." />
            <FaqAccordion items={LANDING_FAQ} />
            <a href="#contact" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-navy-900 transition-colors hover:text-brand-600"><MessageCircle className="size-4 text-brand-600" aria-hidden /> عندك سؤال آخر؟ خلّينا نحكي <ArrowLeft className="size-4" aria-hidden /></a>
          </Reveal>
        </div>
      </section>

      {/* ───────── CONTACT / CTA ───────── */}
      <section id="contact" className="bg-white px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[32px] bg-navy-950 shadow-[0_24px_60px_-30px_rgb(15_27_51/0.4)] lg:grid-cols-[1fr_1fr]">
          <Reveal className="on-dark flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
            <SectionHead dark eyebrow="ابدأ الآن" title="جاهز لشحنتك الأولى مع مدار؟">
              أنشئ حسابك وسعّر شحنتك في دقائق، أو خلّينا نرتّب معك التفاصيل.
            </SectionHead>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/login">ابدأ شحنتك <ArrowLeft className="size-4" aria-hidden /></Button>
              <Button href="#pricing" variant="outlineLight" className="border-0 ring-1 ring-inset ring-white/25 hover:ring-brand-400/70">جرّب الحاسبة</Button>
            </div>
            <address className="mt-10 not-italic">
              <div className="mb-4 flex items-center gap-3"><span className="h-px w-7 bg-brand-500" aria-hidden /><h3 className="text-sm font-bold text-white/65">كل رحلة تبدأ بتواصل</h3></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <a href="tel:+000009200" className="group rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <span className="flex items-center justify-between"><Phone className="size-5 text-brand-400" aria-hidden /><ArrowUpLeft className="size-4 text-white/40 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></span>
                  <span className="mt-4 block text-xs text-white/60">على بُعد مكالمة</span><span className="num mt-1 text-base font-bold">00 0000 9200</span>
                </a>
                <a href="mailto:info@madar.sa" className="group rounded-2xl bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <span className="flex items-center justify-between"><Mail className="size-5 text-brand-400" aria-hidden /><ArrowUpLeft className="size-4 text-white/40 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></span>
                  <span className="mt-4 block text-xs text-white/60">احكِ لنا عن شحنتك</span><span className="num mt-1 text-base font-bold">info@madar.sa</span>
                </a>
              </div>
              <p className="mt-5 flex items-center gap-2 text-xs text-white/55"><MapPin className="size-4 text-brand-400" aria-hidden /> الرياض، المملكة العربية السعودية</p>
            </address>
          </Reveal>
          <Reveal delay={100} className="group relative min-h-[360px] overflow-hidden lg:min-h-full">
            <Image src="/img/courier-parcel-hq.jpg" alt="مندوب توصيل مبتسم يحمل طرداً بجانب سيارة الشحن" fill quality={90} sizes="(min-width:1024px) 1024px, (min-width:640px) 100vw, 640px" className="object-cover object-[28%_center] transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-950/65 via-transparent to-transparent" aria-hidden />
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 rounded-2xl bg-navy-950/30 p-5 text-white backdrop-blur-md sm:inset-x-8 sm:bottom-8">
              <div><p className="text-xs font-semibold text-white/70">وجهات أبعد. تجربة أقرب.</p><p className="mt-1 text-xl font-extrabold">شحنتك تبدأ هنا.</p></div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-500"><Ship className="size-5" aria-hidden /></span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
