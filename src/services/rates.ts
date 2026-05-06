import type { Rates } from "../types";

const CACHE_KEY = "ft_exchange_rates";
const TTL_MS = 60 * 60 * 1000;
const ENDPOINT = "https://open.er-api.com/v6/latest/USD";

function readCache(): Rates | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Rates;
  } catch {
    return null;
  }
}

function writeCache(r: Rates): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(r));
  } catch {
    // ignore quota errors
  }
}

export type FetchResult =
  | { ok: true; rates: Rates; fromCache: boolean }
  | { ok: false; error: string; staleRates: Rates | null };

export async function fetchRates(force = false): Promise<FetchResult> {
  const cached = readCache();
  if (!force && cached && Date.now() - cached.fetchedAt < TTL_MS) {
    return { ok: true, rates: cached, fromCache: true };
  }
  try {
    const res = await fetch(ENDPOINT, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: { rates?: Record<string, number> } = await res.json();
    if (!data?.rates) throw new Error("Invalid payload");
    const rates: Rates = {
      base: "USD",
      rates: data.rates,
      fetchedAt: Date.now(),
    };
    writeCache(rates);
    return { ok: true, rates, fromCache: false };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Unknown error",
      staleRates: cached,
    };
  }
}

export const FALLBACK_RATES: Rates = {
  base: "USD",
  fetchedAt: 0,
  rates: {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 156,
    CNY: 7.25,
    IDR: 16100,
    SGD: 1.34,
    MYR: 4.68,
    THB: 36.5,
    VND: 25400,
    PHP: 58.5,
    INR: 83.5,
    KRW: 1380,
    HKD: 7.81,
    TWD: 32.4,
    AUD: 1.52,
    NZD: 1.65,
    CAD: 1.37,
    CHF: 0.88,
    SEK: 10.6,
    NOK: 10.7,
    DKK: 6.85,
    PLN: 4.0,
    CZK: 23.2,
    HUF: 360,
    RON: 4.55,
    TRY: 32.5,
    RUB: 92,
    UAH: 39.5,
    ILS: 3.7,
    AED: 3.67,
    SAR: 3.75,
    EGP: 47,
    ZAR: 18.5,
    NGN: 1480,
    BRL: 5.1,
    MXN: 17.0,
    ARS: 870,
    CLP: 950,
    COP: 4000,
    PEN: 3.78,
    PKR: 278,
    BDT: 110,
    LKR: 305,
    KZT: 460,
    UZS: 12700,
    XOF: 605,
    XAF: 605,
    GHS: 14.5,
    KES: 130,
    ETB: 57,
    MAD: 9.95,
    DZD: 134,
    TND: 3.1,
    QAR: 3.64,
    OMR: 0.385,
    KWD: 0.31,
    BHD: 0.376,
    JOD: 0.71,
    LBP: 89500,
    IRR: 42000,
    AFN: 71,
    LAK: 21000,
    KHR: 4100,
    MMK: 2100,
    MNT: 3400,
    BND: 1.34,
    BTN: 83,
    NPR: 133,
    MVR: 15.4,
    FJD: 2.25,
    PGK: 3.85,
    JMD: 156,
    DOP: 60,
    CRC: 510,
    GTQ: 7.7,
    HNL: 24.7,
    NIO: 36.7,
    PAB: 1,
    BSD: 1,
    BBD: 2,
    BMD: 1,
    BZD: 2,
    TTD: 6.78,
    UYU: 39.5,
    PYG: 7300,
    BOB: 6.91,
    HTG: 132,
    SRD: 35,
    GYD: 209,
    ANG: 1.79,
    CUP: 24,
    DJF: 178,
    KMF: 452,
    RWF: 1300,
    UGX: 3700,
    TZS: 2540,
    ZMW: 26.5,
    MZN: 64,
    AOA: 845,
    MWK: 1730,
    BIF: 2870,
    GMD: 67,
    GNF: 8580,
    SLL: 22600,
    LRD: 195,
    CVE: 102,
    STN: 22.6,
    MUR: 46.5,
    SCR: 13.4,
    MGA: 4500,
    BWP: 13.6,
    NAD: 18.5,
    SZL: 18.5,
    LSL: 18.5,
    ZWL: 322,
    ISK: 138,
    BGN: 1.8,
    HRK: 6.93,
    RSD: 108,
    MKD: 56.7,
    ALL: 92,
    BAM: 1.8,
    MDL: 17.5,
    BYN: 3.27,
    GEL: 2.7,
    AZN: 1.7,
    AMD: 387,
    TJS: 10.9,
    KGS: 89,
    TMT: 3.5,
    XPF: 110,
    CDF: 2750,
    SSP: 130,
    SDG: 600,
    LYD: 4.85,
    SYP: 13000,
    IQD: 1310,
    YER: 250,
    SOS: 571,
    ERN: 15,
    KPW: 900,
    AWG: 1.79,
    KYD: 0.83,
    FKP: 0.78,
    GIP: 0.78,
    SHP: 0.78,
    GGP: 0.78,
    JEP: 0.78,
    IMP: 0.78,
    FOK: 6.85,
    SBD: 8.4,
    VUV: 119,
    WST: 2.75,
    TOP: 2.36,
  },
};
