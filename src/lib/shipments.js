// Shipment domain: statuses, seed data, migration of legacy records, pricing rules.
// Persistence is browser localStorage (this build has no backend/database).

export const STORAGE_KEY = "madar.shipments.v2";
const LEGACY_KEY = "shipments";

export const STATUSES = {
  transit: { label: "قيد النقل", tone: "info", order: 1 },
  warehouse: { label: "في المستودع", tone: "neutral", order: 2 },
  customs: { label: "معلّقة (جمارك)", tone: "warning", order: 3 },
  delivered: { label: "تم التوصيل", tone: "success", order: 4 },
};

const LEGACY_STATUS = {
  "قيد النقل": "transit",
  "في المستودع": "warehouse",
  "معلقة (جمارك)": "customs",
  "تم التوصيل": "delivered",
};

const day = 86400000;

export function seedShipments(now = Date.now()) {
  const iso = (offsetDays) => new Date(now + offsetDays * day).toISOString();
  return [
    { id: "MD-88291", from: "شنغهاي", to: "الرياض", status: "transit", eta: iso(2), createdAt: iso(-9), updatedAt: iso(-0.01), demo: true },
    { id: "MD-77201", from: "لندن", to: "دبي", status: "customs", eta: iso(4), createdAt: iso(-6), updatedAt: iso(-0.05), demo: true },
    { id: "MD-11932", from: "نيويورك", to: "جدة", status: "delivered", eta: null, createdAt: iso(-14), updatedAt: iso(-1), demo: true },
    { id: "MD-44092", from: "طوكيو", to: "الدمام", status: "warehouse", eta: iso(6), createdAt: iso(-3), updatedAt: iso(-0.17), demo: true },
  ];
}

function migrate(raw) {
  const [from, to] = String(raw.route || "").split("←").map((s) => s.trim());
  const status = LEGACY_STATUS[raw.status] || "transit";
  const stamp = new Date().toISOString();
  return {
    id: raw.id,
    from: from || "—",
    to: to || "—",
    status,
    eta: null,
    createdAt: stamp,
    updatedAt: stamp,
  };
}

export function loadShipments() {
  try {
    const v2 = localStorage.getItem(STORAGE_KEY);
    if (v2) {
      const parsed = JSON.parse(v2);
      if (Array.isArray(parsed)) return parsed;
    }
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed) && parsed.length) {
        const out = parsed.filter((r) => r && r.id).map(migrate);
        saveShipments(out);
        return out;
      }
    }
  } catch {
    /* corrupted storage — fall through to seed */
  }
  const seed = seedShipments();
  saveShipments(seed);
  return seed;
}

export function saveShipments(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

/* ---------------- pricing (existing business rules, preserved) ----------------
   volumetric kg  = ceil(L × W × H / 5000)
   chargeable kg  = max(volumetric, actual)
   base price     = chargeable × quantity × category rate
   express fee    = 20% of base (service "سريع")
   VAT            = 15% of base
   total          = base + express fee + VAT                                         */
export const CATEGORY_RATE = {
  "بضائع عامة": 5,
  "أدوية ومواد طبية": 10,
  "أثاث ومفروشات": 15,
  "معدات وآلات ثقيلة": 20,
  "مواد غذائية/سريعة التلف": 25,
};

export const SERVICES = [
  { id: 1, key: "economy", label: "اقتصادي", eta: "3-5 أيام" },
  { id: 2, key: "express", label: "سريع", eta: "24 ساعة" },
  { id: 3, key: "land", label: "بري", eta: "2-3 أيام" },
  { id: 4, key: "sea", label: "بحري", eta: "14 يوماً" },
];

export function calcPrice({ length, width, height, weight, quantity, category, service }) {
  const L = Number(length), W = Number(width), H = Number(height);
  const actual = Number(weight), qty = Number(quantity);
  if (![L, W, H, actual, qty].every((n) => Number.isFinite(n) && n > 0)) {
    return { volumetric: 0, chargeable: 0, base: 0, express: 0, vat: 0, total: 0, valid: false };
  }
  const volumetric = Math.ceil((L * W * H) / 5000);
  const chargeable = Math.max(volumetric, actual);
  const base = chargeable * qty * (CATEGORY_RATE[category] ?? 0);
  const express = service === 2 ? base * 0.2 : 0;
  const vat = base * 0.15;
  return { volumetric, chargeable, base, express, vat, total: base + express + vat, valid: true };
}

export function newTrackingId(existing = []) {
  const taken = new Set(existing.map((s) => s.id));
  for (let i = 0; i < 50; i++) {
    const id = `MD-${Math.floor(10000 + Math.random() * 90000)}`;
    if (!taken.has(id)) return id;
  }
  return `MD-${Date.now().toString().slice(-6)}`;
}
