import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { CtaPosition, PlanId, VariantId } from "./content";

export interface OrderRecord {
  id: string;
  name: string;
  whatsapp: string;
  email: string;
  plan: PlanId;
  amount: number;
  isPromoAnnual: boolean;
  status: "pending" | "paid";
  variant: VariantId;
  ctaPosition: CtaPosition;
  mayarPaymentId?: string;
  createdAt: string;
  paidAt?: string;
}

export interface UserAccountRecord {
  whatsapp: string;
  email: string;
  name: string;
  plan: PlanId;
  activeUntil: string;
  pinHash?: string;
  pinSalt?: string;
  createdAt: string;
}

export interface MagicTokenRecord {
  token: string;
  whatsapp: string;
  email: string;
  expiresAt: string;
  used: boolean;
}

interface StoreData {
  orders: Record<string, OrderRecord>;
  accounts: Record<string, UserAccountRecord>;
  magicTokens: Record<string, MagicTokenRecord>;
}

export interface PromoStatus {
  quotaLimit: number;
  paidAnnualPromoCount: number;
  remainingQuota: number;
  promoEndTimestamp: string;
  promoActive: boolean;
}

const DEFAULT_END_TIMESTAMP = "2026-12-31T23:59:59+07:00";

function getStorePath(): string {
  const localDir = path.join(process.cwd(), ".data");
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    return path.join(localDir, "store.json");
  } catch {
    return path.join("/tmp", "bantukos-store.json");
  }
}

let memoryStore: StoreData | null = null;

function readStore(): StoreData {
  if (memoryStore) return memoryStore;
  const filePath = getStorePath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf8");
      const parsed = JSON.parse(raw) as StoreData;
      memoryStore = {
        orders: parsed.orders ?? {},
        accounts: parsed.accounts ?? {},
        magicTokens: parsed.magicTokens ?? {},
      };
      return memoryStore;
    }
  } catch {
    // Fallback to empty store in memory
  }
  memoryStore = { orders: {}, accounts: {}, magicTokens: {} };
  return memoryStore;
}

function writeStore(data: StoreData): void {
  memoryStore = data;
  const filePath = getStorePath();
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Safe fallback on read-only serverless file systems
  }
}

export function normalizeWhatsapp(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("8")) {
    return `62${digits}`;
  }
  return digits;
}

export function getPromoStatus(): PromoStatus {
  const store = readStore();
  const quotaLimit = Number(process.env.PROMO_QUOTA_LIMIT || "20") || 20;
  const promoEndTimestamp = process.env.PROMO_END_TIMESTAMP || DEFAULT_END_TIMESTAMP;
  const paidAnnualPromoCount = Object.values(store.orders).filter(
    (order) => order.status === "paid" && order.isPromoAnnual
  ).length;
  const remainingQuota = Math.max(0, quotaLimit - paidAnnualPromoCount);
  const notExpired = Date.now() < new Date(promoEndTimestamp).getTime();
  const promoActive = remainingQuota > 0 && notExpired;

  return {
    quotaLimit,
    paidAnnualPromoCount,
    remainingQuota,
    promoEndTimestamp,
    promoActive,
  };
}

export function resolvePlanAmount(plan: PlanId, promoActive: boolean): {
  amount: number;
  isPromoAnnual: boolean;
} {
  if (plan === "monthly") return { amount: 35000, isPromoAnnual: false };
  if (plan === "semiannual") return { amount: 165000, isPromoAnnual: false };
  if (promoActive) return { amount: 249000, isPromoAnnual: true };
  return { amount: 299000, isPromoAnnual: false };
}

export function createOrder(input: {
  name: string;
  whatsapp: string;
  email: string;
  plan: PlanId;
  variant: VariantId;
  ctaPosition: CtaPosition;
}): OrderRecord {
  const store = readStore();
  const status = getPromoStatus();
  const { amount, isPromoAnnual } = resolvePlanAmount(input.plan, status.promoActive);
  const id = `BK-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(2)
    .toString("hex")
    .toUpperCase()}`;

  const order: OrderRecord = {
    id,
    name: input.name.trim(),
    whatsapp: normalizeWhatsapp(input.whatsapp),
    email: input.email.trim().toLowerCase(),
    plan: input.plan,
    amount,
    isPromoAnnual,
    status: "pending",
    variant: input.variant,
    ctaPosition: input.ctaPosition,
    createdAt: new Date().toISOString(),
  };

  store.orders[id] = order;
  writeStore(store);
  return order;
}

export function attachMayarPaymentId(orderId: string, mayarPaymentId: string): void {
  const store = readStore();
  const order = store.orders[orderId];
  if (!order) return;
  order.mayarPaymentId = mayarPaymentId;
  writeStore(store);
}

function addDurationDays(baseDate: Date, plan: PlanId): string {
  const days = plan === "monthly" ? 30 : plan === "semiannual" ? 180 : 365;
  const target = new Date(baseDate.getTime() + days * 24 * 60 * 60 * 1000);
  return target.toISOString();
}

export function markOrderPaid(orderId: string): {
  order: OrderRecord | null;
  account: UserAccountRecord | null;
  magicToken: MagicTokenRecord | null;
  alreadyPaid: boolean;
} {
  const store = readStore();
  const order = store.orders[orderId];
  if (!order) {
    return { order: null, account: null, magicToken: null, alreadyPaid: false };
  }

  if (order.status === "paid") {
    return {
      order,
      account: store.accounts[order.whatsapp] ?? null,
      magicToken: null,
      alreadyPaid: true,
    };
  }

  const now = new Date();
  order.status = "paid";
  order.paidAt = now.toISOString();

  const existing = store.accounts[order.whatsapp];
  const baseStart =
    existing && new Date(existing.activeUntil) > now
      ? new Date(existing.activeUntil)
      : now;

  const account: UserAccountRecord = {
    whatsapp: order.whatsapp,
    email: order.email,
    name: order.name,
    plan: order.plan,
    activeUntil: addDurationDays(baseStart, order.plan),
    pinHash: existing?.pinHash,
    pinSalt: existing?.pinSalt,
    createdAt: existing?.createdAt ?? now.toISOString(),
  };
  store.accounts[order.whatsapp] = account;

  const token = crypto.randomBytes(24).toString("hex");
  const magicToken: MagicTokenRecord = {
    token,
    whatsapp: order.whatsapp,
    email: order.email,
    expiresAt: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
    used: false,
  };
  store.magicTokens[token] = magicToken;

  writeStore(store);
  return { order, account, magicToken, alreadyPaid: false };
}

export function getOrder(orderId: string): {
  order: OrderRecord | null;
  account: UserAccountRecord | null;
} {
  const store = readStore();
  const order = store.orders[orderId] ?? null;
  const account = order ? store.accounts[order.whatsapp] ?? null : null;
  return { order, account };
}

export function hashPin(pin: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(pin, salt, 64).toString("hex");
  return { hash, salt };
}

export function setAccountPin(whatsapp: string, pin: string): UserAccountRecord | null {
  const store = readStore();
  const normalized = normalizeWhatsapp(whatsapp);
  const account = store.accounts[normalized];
  if (!account) return null;
  const { hash, salt } = hashPin(pin);
  account.pinHash = hash;
  account.pinSalt = salt;
  writeStore(store);
  return account;
}

export function verifyWhatsappAndPin(
  whatsapp: string,
  pin: string
): UserAccountRecord | null {
  const store = readStore();
  const normalized = normalizeWhatsapp(whatsapp);
  const account = store.accounts[normalized];
  if (!account || !account.pinHash || !account.pinSalt) return null;
  const { hash } = hashPin(pin, account.pinSalt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(account.pinHash, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  return account;
}

export function issueMagicTokenByEmail(email: string): MagicTokenRecord | null {
  const store = readStore();
  const cleanEmail = email.trim().toLowerCase();
  const account = Object.values(store.accounts).find((acc) => acc.email === cleanEmail);
  if (!account) return null;

  const token = crypto.randomBytes(24).toString("hex");
  const record: MagicTokenRecord = {
    token,
    whatsapp: account.whatsapp,
    email: account.email,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    used: false,
  };
  store.magicTokens[token] = record;
  writeStore(store);
  return record;
}

export function consumeMagicToken(token: string): UserAccountRecord | null {
  const store = readStore();
  const record = store.magicTokens[token];
  if (!record || record.used) return null;
  if (Date.now() > new Date(record.expiresAt).getTime()) return null;

  record.used = true;
  writeStore(store);
  return store.accounts[record.whatsapp] ?? null;
}

export function findOrderByMayarId(mayarPaymentId: string): OrderRecord | null {
  const store = readStore();
  return (
    Object.values(store.orders).find((o) => o.mayarPaymentId === mayarPaymentId) ?? null
  );
}
