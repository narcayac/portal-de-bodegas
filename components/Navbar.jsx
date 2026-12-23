"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone } from "lucide-react";
import { C, F, waUrl, HREF, PROJECTS, SITE, CONTACT_BTN } from "../lib/data";
import { LogoMark, WhatsAppIcon } from "./ui";
import ContactButton from "./ContactButton";

const W = { maxWidth: 1280, margin: "0 auto", padding: "0 40px" };
const NAV = [
  ["Inicio", HREF.home],
  ["Bodegas", HREF.bodegas],
  ["Guías", HREF.guias],
  ["Contacto", HREF.contacto],
];

// Navy navbar with white text/logo (contrasts with the white page).
const LIGHT = true;

const linkColor = (active, light = LIGHT) =>
  light ? (active ? "white" : "rgba(255,255,255,0.7)") : (active ? C.navy : C.slate);

// Hoisted outside Navbar (not redeclared every render) so its identity is
// stable across renders — see react-hooks/static-components.
function NavLink({ label, href, path, onNavigate }) {
  const active = href === "/" ? path === "/" : path.startsWith(href);
  return (
    <Link href={href} onClick={onNavigate} aria-current={active ? "page" : undefined} style={{
      fontFamily: F.body, fontSize: 13.5, fontWeight: active ? 600 : 400,
      textDecoration: "none", color: linkColor(active),
      padding: "8px 14px", letterSpacing: "0.01em", whiteSpace: "nowrap",
    }}>{label}</Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48);
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const path = pathname === "/" ? "/" : pathname.replace(/\/$/, "") + "/";
  const isHome = path === "/";
  const isBodegas = path.startsWith("/bodegas");
  const light = LIGHT;
  const closeDropdown = () => setDropOpen(false);

  const dropRef = useRef(null);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      backgroundColor: C.navy,
      borderBottom: "0.5px solid rgba(255,255,255,0.08)",
      boxShadow: "0 1px 14px rgba(1,25,67,0.25)",
      transition: "background 0.28s, box-shadow 0.28s",
    }}>
      <div style={{ ...W, display: "flex", alignItems: "center", height: 64, gap: 10 }}>
        {/* Logo */}
        <Link href={HREF.home} onClick={() => setDropOpen(false)} aria-label="Portal de Bodegas — ir al inicio" style={{ flexShrink: 0, textDecoration: "none" }}>
          <LogoMark light={light} />
        </Link>

        {/* Desktop nav (centered) */}
        <div className="hidden md:flex" style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 2 }}>
          <NavLink label="Inicio" href={HREF.home} path={path} onNavigate={closeDropdown} />
          <div ref={dropRef} style={{ position: "relative", paddingBottom: 10, marginBottom: -10 }}
            onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}
            onFocus={() => setDropOpen(true)}
            onBlur={(e) => { if (!dropRef.current?.contains(e.relatedTarget)) setDropOpen(false); }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setDropOpen(false);
                dropRef.current?.querySelector("a")?.focus();
              }
            }}>
            <Link href={HREF.bodegas} aria-haspopup="true" aria-expanded={dropOpen} style={{
              fontFamily: F.body, fontSize: 13.5, fontWeight: isBodegas ? 600 : 400, textDecoration: "none",
              color: linkColor(isBodegas), padding: "8px 14px",
              display: "flex", alignItems: "center", gap: 4,
            }}>
              Bodegas <ChevronDown size={12} aria-hidden="true" />
            </Link>
            {dropOpen && (
              <div style={{
                position: "absolute", top: "100%", left: -8,
                backgroundColor: "white", border: `0.5px solid ${C.border}`,
                boxShadow: "0 8px 28px rgba(1,25,67,0.12)", minWidth: 224, padding: "6px 0", zIndex: 300,
              }}>
                {PROJECTS.map((p) => (
                  <Link key={p.id} href={HREF.proyecto(p.id)} onClick={() => setDropOpen(false)} style={{
                    display: "block", padding: "11px 20px", textDecoration: "none",
                    fontFamily: F.body, fontSize: 13, color: C.navy,
                  }}>{p.name}</Link>
                ))}
                <div style={{ height: "0.5px", backgroundColor: C.border, margin: "4px 12px" }} />
                <Link href={HREF.bodegas} onClick={() => setDropOpen(false)} style={{
                  display: "block", padding: "11px 20px", textDecoration: "none",
                  fontFamily: F.body, fontSize: 13, color: C.blue, fontWeight: 600,
                }}>Ver todos los proyectos →</Link>
              </div>
            )}
          </div>
          <NavLink label="Guías" href={HREF.guias} path={path} onNavigate={closeDropdown} />
          <NavLink label="Contacto" href={HREF.contacto} path={path} onNavigate={closeDropdown} />
        </div>

        {/* Mobile nav — horizontally scrollable, no hamburger */}
        <div className="md:hidden nav-scroll" style={{ flex: 1, minWidth: 0, overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 2, whiteSpace: "nowrap", width: "max-content" }}>
            {NAV.map(([label, href]) => {
              const active = href === "/" ? path === "/" : path.startsWith(href);
              return (
                <Link key={href} href={href} style={{
                  fontFamily: F.body, fontSize: 13, fontWeight: active ? 600 : 400,
                  textDecoration: "none", color: linkColor(active),
                  padding: "8px 10px", whiteSpace: "nowrap",
                }}>{label}</Link>
              );
            })}
          </div>
        </div>

        {/* Phone — mobile only, always icon-only (no room to expand) */}
        <div className="md:hidden" style={{ flexShrink: 0 }}>
          <ContactButton
            variant="ghost"
            href={`tel:${SITE.phone}`}
            icon={<Phone size={CONTACT_BTN.iconSize} aria-hidden="true" />}
            label={SITE.phoneDisplay}
            ariaLabel={`Llamar a Portal de Bodegas: ${SITE.phoneDisplay}`}
            expanded={false}
          />
        </div>

        {/* Phone + WhatsApp — desktop only. Both always visible; scroll only
            changes their shape (icon-only ↔ pill) via `expanded`. WhatsApp is
            desktop-only here because WhatsAppFloat.jsx already covers mobile. */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: CONTACT_BTN.gapCluster, marginLeft: CONTACT_BTN.gapToNav, flexShrink: 0 }}>
          <ContactButton
            variant="ghost"
            href={`tel:${SITE.phone}`}
            icon={<Phone size={CONTACT_BTN.iconSize} aria-hidden="true" />}
            label={SITE.phoneDisplay}
            ariaLabel={`Llamar a Portal de Bodegas: ${SITE.phoneDisplay}`}
            expanded={scrolled}
          />
          <ContactButton
            variant="wa"
            href={waUrl("Hola, quisiera más información sobre una bodega")}
            icon={<WhatsAppIcon size={CONTACT_BTN.iconSize} />}
            label="WhatsApp"
            ariaLabel="Contactar por WhatsApp"
            expanded={scrolled}
            external
          />
        </div>
      </div>
    </nav>
  );
}
