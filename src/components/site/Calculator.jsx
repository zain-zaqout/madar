"use client";
import { useMemo, useState } from "react";
import { ArrowLeft, Calculator as CalcIcon } from "lucide-react";
import { CATEGORY_RATE, SERVICES, calcPrice } from "@/lib/shipments";
import { formatNumber, formatSAR } from "@/lib/format";
import { Field, Input } from "@/components/ui/Field";
import { MadarSelect } from "@/components/site/MadarSelect";
import { Button } from "@/components/ui/Button";

const num = (v) => v.replace(/[^\d.]/g, "");

export default function Calculator() {
  const [f, setF] = useState({ category: "بضائع عامة", service: 1, weight: "10", length: "40", width: "30", height: "30", quantity: "1" });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: k === "service" ? Number(e.target.value) : ["category"].includes(k) ? e.target.value : num(e.target.value) }));
  const r = useMemo(() => calcPrice(f), [f]);
  const svc = SERVICES.find((s) => s.id === f.service);

  return (
    <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_4px_8px_-4px_rgb(15_27_51/0.06),0_18px_40px_-20px_rgb(15_27_51/0.22)] lg:grid-cols-[1.2fr_1fr]">
      <form className="quote-form grid grid-cols-2 content-start gap-4 p-5 sm:p-7" onSubmit={(e) => e.preventDefault()} aria-label="حاسبة تكلفة الشحن">
        <div className="col-span-2 mb-1 flex items-center justify-between gap-2 border-b border-slate-100 pb-4"><h3 className="flex items-center gap-2 text-sm font-extrabold text-navy-900 sm:text-base"><CalcIcon className="size-5 text-brand-600" aria-hidden /> تفاصيل شحنتك</h3><span className="text-[11px] text-muted">تقدير بدون التزام</span></div>
        <Field label="نوع الشحنة">
          {(p) => (
            <MadarSelect {...p} value={f.category} onValueChange={(category) => setF((s) => ({ ...s, category }))} options={Object.keys(CATEGORY_RATE).map((c) => ({ value: c, label: c }))} />
          )}
        </Field>
        <Field label="الخدمة">
          {(p) => (
            <MadarSelect {...p} value={f.service} onValueChange={(service) => setF((s) => ({ ...s, service: Number(service) }))} options={SERVICES.map((s) => ({ value: s.id, label: s.label, hint: s.eta }))} />
          )}
        </Field>
        <Field label="الوزن الفعلي (كجم)">{(p) => <Input {...p} inputMode="decimal" ltr value={f.weight} onChange={set("weight")} />}</Field>
        <Field label="عدد الطرود">{(p) => <Input {...p} inputMode="numeric" ltr value={f.quantity} onChange={set("quantity")} />}</Field>
        <fieldset className="col-span-2 grid min-w-0 grid-cols-3 gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
          <legend className="px-2 text-xs font-bold text-muted">أبعاد الطرد الواحد</legend>
          <Field label="الطول (سم)">{(p) => <Input {...p} inputMode="decimal" ltr value={f.length} onChange={set("length")} />}</Field>
          <Field label="العرض (سم)">{(p) => <Input {...p} inputMode="decimal" ltr value={f.width} onChange={set("width")} />}</Field>
          <Field label="الارتفاع (سم)">{(p) => <Input {...p} inputMode="decimal" ltr value={f.height} onChange={set("height")} />}</Field>
        </fieldset>
        <p className="col-span-2 text-xs leading-6 text-muted">نحتسب الوزن الفعلي أو الحجمي، أيهما أكبر. جميع الأبعاد بالسنتيمتر.</p>
      </form>

      <div className="on-dark relative flex flex-col justify-between gap-5 bg-navy-900 p-5 text-white sm:p-7" aria-live="polite" aria-atomic="true">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-brand-400"><CalcIcon className="size-4" aria-hidden /> التقدير الفوري</p>
          <p className="num mt-2 text-3xl font-black tracking-tight sm:text-4xl">{r.valid ? formatSAR(r.total) : "—"}</p>
          <p className="mt-1 text-sm text-white/70">{r.valid ? `المدة المتوقعة: ${svc.eta}` : "أدخل الأوزان والأبعاد لعرض التكلفة"}</p>
        </div>
        <dl className="space-y-2 border-t border-dashed border-white/20 pt-4 text-sm">
          <Row k="الوزن المحتسب" v={r.valid ? `${formatNumber(r.chargeable)} كجم` : "—"} hint={r.valid ? `حجمي ${formatNumber(r.volumetric)} كجم` : null} />
          <Row k="سعر الشحن الأساسي" v={r.valid ? formatSAR(r.base) : "—"} />
          <Row k="رسوم الخدمة السريعة (20%)" v={r.valid ? formatSAR(r.express) : "—"} />
          <Row k="ضريبة القيمة المضافة (15%)" v={r.valid ? formatSAR(r.vat) : "—"} />
        </dl>
        <Button href="/login" variant="primary" className="w-full">
          أنشئ الشحنة الآن <ArrowLeft className="size-4" aria-hidden />
        </Button>
        <p className="text-xs leading-relaxed text-white/60">تقدير مبني على قواعد التسعير الحالية في المنصة (الوزن الحجمي = الطول × العرض × الارتفاع ÷ 5000). السعر النهائي يظهر عند إنشاء الشحنة.</p>
      </div>
    </div>
  );
}

function Row({ k, v, hint }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-white/75">{k}{hint && <span className="ms-2 text-xs text-white/50">({hint})</span>}</dt>
      <dd className="num font-bold">{v}</dd>
    </div>
  );
}
