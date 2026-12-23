"use client";

import { useEffect } from "react";
import { CONV_LABEL_WHATSAPP, trackConversion, trackEvent } from "../lib/tracking";
import { contactSource, rememberAdVisit } from "../lib/source";

const SOURCE_TAG = /\n*\((ads|web)\)$/;

/**
 * Add "(ads)" or "(web)" to the end of the pre-filled WhatsApp message, so the
 * person who answers WhatsApp can tell which chats came from the Google Ads
 * campaign and which from the website.
 */
function tagWhatsAppLink(a) {
  try {
    const url = new URL(a.href);
    const text = (url.searchParams.get("text") || "").replace(SOURCE_TAG, "");
    url.searchParams.set("text", `${text}\n\n(${contactSource()})`);
    a.href = url.toString();
  } catch {
    // Malformed href: leave the link untouched.
  }
}

/** Same for email links: the subject ends with "(ads)" or "(web)". */
function tagMailtoLink(a) {
  try {
    const [address] = a.href.split("?");
    const subject = `Consulta desde portaldebodegas.cl (${contactSource()})`;
    a.href = `${address}?subject=${encodeURIComponent(subject)}`;
  } catch {
    // Leave the link untouched.
  }
}

/**
 * Site-wide click listener: any click on a WhatsApp link (wa.me) is tagged
 * with its source and fires a gtag event and a Google Ads conversion; email
 * links are tagged with their source too; phone links (tel:) fire a plain
 * GA4 event with where the click happened, so calls show up in analytics the
 * same way WhatsApp clicks do. Renders nothing.
 */
export default function TrackingEvents() {
  useEffect(() => {
    rememberAdVisit();
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href*="wa.me"], a[href^="mailto:"], a[href^="tel:"]');
      if (!a) return;
      if (a.href.startsWith("mailto:")) {
        tagMailtoLink(a);
        return;
      }
      if (a.href.startsWith("tel:")) {
        trackEvent("click_phone", { link_url: a.href, page: window.location.pathname });
        return;
      }
      tagWhatsAppLink(a);
      trackEvent("whatsapp_click", { link_url: a.href, page: window.location.pathname });
      trackConversion(CONV_LABEL_WHATSAPP);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
