// lib/salesiq.ts
type Extra = Record<string, string | number | boolean | null | undefined>;

const COOKIE_MAX_AGE_DAYS = 90;

function setCookie(name: string, value: string, days = COOKIE_MAX_AGE_DAYS) {
  if (typeof document === "undefined") return;
  const exp = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${exp}; SameSite=Lax`;
}
function getCookie(name: string) {
  if (typeof document === "undefined") return "";
  const m = document.cookie.split("; ").find((c) => c.startsWith(name + "="));
  return m ? decodeURIComponent(m.split("=")[1]) : "";
}

function getParam(name: string) {
  if (typeof window === "undefined") return "";
  const url = new URL(window.location.href);
  return url.searchParams.get(name) || "";
}

export function identifyVisitorToSalesIQ(
  name?: string,
  email?: string,
  phone?: string,
  extra?: Extra
) {
  try {
    // @ts-ignore
    const siq = (globalThis as any)?.$zoho?.salesiq;
    if (!siq || !siq.visitor) return;
    if (name) siq.visitor.name(name);
    if (email) siq.visitor.email(email); // must match CRM lead email
    if (phone) siq.visitor.phone(phone);
    if (extra && typeof siq.visitor.addInfo === "function") {
      siq.visitor.addInfo(extra);
    }
  } catch {
    /* no-op */
  }
}

const KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
] as const;

type Attribution = Record<(typeof KEYS)[number] | "referrer", string>;

/**
 * Call this on every page view (e.g., in a small client component mounted in layout).
 * - Saves FIRST-TOUCH into cookies (if not already present)
 * - Saves LAST-TOUCH into sessionStorage (overwrites each page view)
 */
export function primeAttributionOnLoad() {
  if (typeof window === "undefined") return;

  const fromUrl: Partial<Attribution> = {};
  KEYS.forEach((k) => {
    const v = getParam(k);
    if (v) fromUrl[k] = v;
  });

  // Most reliable referrer we have at page view time
  const ref = document.referrer || "";
  if (ref) fromUrl.referrer = ref;

  const hasAnyUtm =
    Object.keys(fromUrl).some((k) => k.startsWith("utm_")) || !!fromUrl.gclid;

  // LAST-TOUCH (always overwrite this session)
  try {
    sessionStorage.setItem("last_touch_attribution", JSON.stringify(fromUrl));
  } catch {}

  // FIRST-TOUCH (write once; don’t overwrite if cookie already exists)
  if (hasAnyUtm || !getCookie("ft_initialized")) {
    const first: Attribution = {
      utm_source: getCookie("utm_source") || (fromUrl.utm_source ?? ""),
      utm_medium: getCookie("utm_medium") || (fromUrl.utm_medium ?? ""),
      utm_campaign: getCookie("utm_campaign") || (fromUrl.utm_campaign ?? ""),
      utm_term: getCookie("utm_term") || (fromUrl.utm_term ?? ""),
      utm_content: getCookie("utm_content") || (fromUrl.utm_content ?? ""),
      gclid: getCookie("gclid") || (fromUrl.gclid ?? ""),
      referrer: getCookie("referrer") || (fromUrl.referrer ?? ""),
    };

    // Only set cookies if new values are provided OR not initialized yet
    Object.entries(first).forEach(([k, v]) => {
      if (v) setCookie(k, v);
    });
    setCookie("ft_initialized", "1"); // marker
  }
}

/**
 * Get the best available attribution when submitting:
 * Prefer LAST-TOUCH (session) → then FIRST-TOUCH (cookies) → then live URL/referrer.
 */
export function getAttributionForSubmit(): Attribution {
  if (typeof window === "undefined")
    return {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_term: "",
      utm_content: "",
      gclid: "",
      referrer: "",
    };

  let fromSession: Partial<Attribution> = {};
  try {
    const raw = sessionStorage.getItem("last_touch_attribution");
    if (raw) fromSession = JSON.parse(raw);
  } catch {}

  const fromCookies: Partial<Attribution> = {};
  KEYS.forEach((k) => (fromCookies[k] = getCookie(k)));
  fromCookies.referrer = getCookie("referrer");

  const live: Partial<Attribution> = {};
  KEYS.forEach((k) => {
    const v = getParam(k);
    if (v) live[k] = v;
  });
  live.referrer = document.referrer || "";

  const pick = (k: keyof Attribution) =>
    (fromSession[k] as string) ||
    (fromCookies[k] as string) ||
    (live[k] as string) ||
    "";

  return {
    utm_source: pick("utm_source"),
    utm_medium: pick("utm_medium"),
    utm_campaign: pick("utm_campaign"),
    utm_term: pick("utm_term"),
    utm_content: pick("utm_content"),
    gclid: pick("gclid"),
    referrer: pick("referrer"),
  };
}
