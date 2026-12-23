"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { C, F, HREF } from "../lib/data";
import { acceptConsent, rejectConsent, getStoredConsent, REOPEN_EVENT } from "../lib/consent";

/**
 * Cookie consent banner — bottom bar, never a modal: the rest of the site
 * stays usable while it's up. Shown only until the visitor picks one of the
 * two options (both the same size/weight on purpose — no nudging toward
 * "Aceptar"); the choice is then remembered in localStorage (see lib/consent)
 * so it doesn't ask again. A permanent link in the footer
 * (components/Footer.jsx) lets anyone revisit the choice later.
 */
export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored === "accepted") {
      // Consent Mode defaults to "denied" on every fresh page load — re-apply
      // the remembered choice right away, before showing (or not) the banner.
      acceptConsent();
    } else if (stored !== "rejected") {
      // localStorage doesn't exist during SSR, so this can't be a lazy
      // useState initializer (would mismatch the server-rendered markup).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    }
    const onReopen = () => setVisible(true);
    window.addEventListener(REOPEN_EVENT, onReopen);
    return () => window.removeEventListener(REOPEN_EVENT, onReopen);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cookie-banner-visible", visible);
  }, [visible]);

  if (!visible) return null;

  const btnBase = {
    fontFamily: F.body,
    fontSize: 13.5,
    fontWeight: 600,
    borderRadius: 4,
    padding: "11px 22px",
    cursor: "pointer",
    whiteSpace: "nowrap",
  };

  return (
    <div
      role="dialog"
      aria-label="Preferencias de cookies"
      aria-live="polite"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 200,
        backgroundColor: C.navy,
        borderTop: `1px solid rgba(255,255,255,0.12)`,
        boxShadow: "0 -8px 28px rgba(1,25,67,0.22)",
      }}
    >
      <div
        className="flex flex-col md:flex-row md:items-center"
        style={{ maxWidth: 1280, margin: "0 auto", padding: "18px var(--gutter, 40px)", gap: 16 }}
      >
        <p style={{ fontFamily: F.body, fontSize: 13.5, color: "white", lineHeight: 1.6, margin: 0, flex: 1 }}>
          Usamos cookies propias y de terceros para medir las visitas y mejorar este sitio, conforme a la Ley N.° 19.628
          sobre Protección de la Vida Privada. Puedes aceptarlas o rechazarlas; tu elección no afecta tu posibilidad de
          navegar ni de contactarnos.{" "}
          <Link href={HREF.privacidad} style={{ color: C.blueLight, textDecoration: "underline" }}>
            Política de Privacidad
          </Link>
          .
        </p>
        <div className="flex" style={{ gap: 10, flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => {
              rejectConsent();
              setVisible(false);
            }}
            style={{
              ...btnBase,
              backgroundColor: "transparent",
              color: "white",
              border: "1px solid rgba(255,255,255,0.45)",
            }}
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => {
              acceptConsent();
              setVisible(false);
            }}
            style={{
              ...btnBase,
              backgroundColor: C.blue,
              color: "white",
              border: "1px solid transparent",
            }}
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
