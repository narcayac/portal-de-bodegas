// ── Cookie consent (Google Consent Mode v2 — "Advanced" mode) ───────────────
//
// Advanced mode means the Google tag (components/GoogleAnalytics.jsx) loads
// right away on every visit, but every consent signal starts out "denied" —
// set in that component's very first gtag() call, before any 'config' call.
// With everything denied, gtag.js does not set advertising/analytics cookies
// and does not store any identifier; Google Ads may still receive a limited,
// cookieless, non-identifying ping for conversion modeling, same as it would
// for a visitor with cookies blocked by their browser. No personal data is
// involved either way — see lib/tracking.js, trackEvent()/trackConversion()
// never send names, emails, phone numbers, or anything from page_path.
//
// This file only ever flips those signals to "granted" after an explicit
// "Aceptar" click, and remembers the visitor's choice in localStorage so the
// banner (components/CookieConsentBanner.jsx) doesn't reappear on every page.
// Rejecting does nothing here — denied is already the default.

export const CONSENT_KEY = "pdb_cookie_consent"; // localStorage value: "accepted" | "rejected"
// Custom event the footer's "Preferencias de cookies" link dispatches to
// bring the banner back after the visitor already chose once.
export const REOPEN_EVENT = "pdb:open-cookie-preferences";

const GRANTED = {
  ad_storage: "granted",
  analytics_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
};

function pushConsentUpdate(values) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  // Prefer the real gtag() stub (defined by GoogleAnalytics's inline script);
  // fall back to pushing the raw command so this can never throw even if
  // that script hasn't run yet for some reason.
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", values);
  } else {
    window.dataLayer.push(["consent", "update", values]);
  }
}

/** Reads the visitor's previously stored choice, or null if none yet. */
export function getStoredConsent() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function storeConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked (private mode, cookies disabled): the banner will just
    // show again next visit — a safe failure mode, nothing breaks.
  }
}

/** Visitor accepted: grant every signal (call again on reload to re-apply
 *  the stored choice, since Consent Mode defaults to "denied" every load). */
export function acceptConsent() {
  storeConsent("accepted");
  pushConsentUpdate(GRANTED);
}

/** Visitor rejected: nothing to grant — the "denied" default stands. Still
 *  recorded so the banner does not ask again. */
export function rejectConsent() {
  storeConsent("rejected");
}

/** Footer link: forget the stored choice and bring the banner back so the
 *  visitor can change their mind at any time. */
export function reopenConsentBanner() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Nothing to remove / storage blocked — the banner will just show again.
  }
  window.dispatchEvent(new Event(REOPEN_EVENT));
}
