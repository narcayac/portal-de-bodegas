"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { F, waUrl } from "../lib/data";
import { WhatsAppIcon } from "./ui";

// Google Ads landings: the button carries its label and shows whenever no other
// WhatsApp button of the page is on screen, so the two never overlap.
const LANDINGS = ["/galpones", "/bodegas/san-bernardo"];

/**
 * Floating WhatsApp button, mobile only — appears after scrolling down, so it
 * never shows at the same time as the hero's WhatsApp button. On desktop the
 * navbar pill (also scroll-triggered) plays this role instead; the .wa-float
 * class (globals.css) keeps this hidden above the mobile breakpoint.
 * On the Google Ads landings the rule is different (see LANDINGS).
 * Conversion tracking is automatic: TrackingEvents captures every wa.me link.
 */
export default function WhatsAppFloat() {
  const [scrolled, setScrolled] = useState(false);
  const [overForm, setOverForm] = useState(false);
  const [pageButtonInView, setPageButtonInView] = useState(true);
  const isLanding = LANDINGS.includes((usePathname() || "").replace(/\/$/, ""));
  const visible = isLanding ? !pageButtonInView : scrolled;
  // Icon only while it sits on top of the short form, so it does not cover fields.
  const showLabel = isLanding && !overForm;

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 320);
      setPageButtonInView([...document.querySelectorAll('main a[href*="wa.me"]')].some((a) => {
        const { top, bottom } = a.getBoundingClientRect();
        return bottom > 62 && top < window.innerHeight; // 62px: fixed navbar
      }));
      const box = document.querySelector("#consulta-rapida form")?.getBoundingClientRect();
      setOverForm(!!box && box.top < window.innerHeight - 10 && box.bottom > window.innerHeight - 80);
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("resize", fn);
    return () => {
      window.removeEventListener("scroll", fn);
      window.removeEventListener("resize", fn);
    };
  }, [isLanding]);

  return (
    <a
      href={waUrl("Hola, quisiera más información sobre una bodega")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="wa-float"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 90,
        width: showLabel ? "auto" : 56,
        height: showLabel ? 50 : 56,
        padding: showLabel ? "0 18px 0 14px" : 0,
        gap: 8,
        borderRadius: 28,
        fontFamily: F.body,
        fontSize: 15,
        fontWeight: 600,
        textDecoration: "none",
        backgroundColor: "#25D366",
        color: "white",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 16px rgba(37,211,102,0.45)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity .25s ease, transform .25s ease",
      }}
    >
      <WhatsAppIcon size={showLabel ? 24 : 30} />
      {showLabel && "Consultar disponibilidad"}
    </a>
  );
}
