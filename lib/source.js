// Where a contact came from: "ads" (the visitor clicked a Google Ads ad in the
// last 30 days) or "web" (any other visit to the site: Google organic, direct,
// property portals, social, etc.). Used to tag WhatsApp messages, emails and
// form submissions so whoever answers can tell them apart.

// Visits that arrive from a Google Ads click carry one of these URL params.
const AD_CLICK_PARAMS = ["gclid", "gbraid", "wbraid"];
const AD_VISIT_KEY = "pdb_ad_visit";
// Same as the Google Ads conversion window: a visitor who clicked an ad and
// comes back within 30 days still counts as coming from the campaign.
const AD_VISIT_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

function landedFromAd() {
  try {
    const params = new URLSearchParams(window.location.search);
    return AD_CLICK_PARAMS.some((p) => params.get(p));
  } catch {
    return false;
  }
}

/** Remember (for 30 days) that this visitor arrived from a Google Ads click. */
export function rememberAdVisit() {
  if (!landedFromAd()) return;
  try {
    window.localStorage.setItem(AD_VISIT_KEY, String(Date.now()));
  } catch {
    // Storage blocked (private mode, etc.): only the current page counts as ads.
  }
}

/** "ads" if the visitor clicked an ad in the last 30 days, otherwise "web". */
export function contactSource() {
  if (landedFromAd()) return "ads";
  try {
    const ts = Number(window.localStorage.getItem(AD_VISIT_KEY));
    if (ts && Date.now() - ts <= AD_VISIT_MAX_AGE_MS) return "ads";
  } catch {
    // Storage blocked: fall through to "web".
  }
  return "web";
}
