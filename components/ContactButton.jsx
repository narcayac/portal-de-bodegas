"use client";

import { useState } from "react";
import { F, CONTACT_BTN as CB } from "../lib/data";

/**
 * Shared phone / WhatsApp header control. Fixed 36px height and fixed
 * border-radius (999) in both states — only `gap` and the label's
 * max-width/opacity animate between icon-only and icon+label (pill).
 * `expanded` is controlled by the parent (Navbar) from scroll state.
 */
export default function ContactButton({ variant, href, icon, label, ariaLabel, expanded, external = false }) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);

  const palette = variant === "wa" ? CB.wa : CB.ghost;
  const bg = hover ? palette.bgHover : palette.bg;
  const boxShadow = variant === "wa" ? (hover ? CB.wa.shadowHover : CB.wa.shadow) : "none";
  const border = variant === "ghost" ? `1px solid ${hover ? CB.ghost.borderHover : CB.ghost.border}` : "none";

  const expandTransition = "gap .26s ease, max-width .26s ease, opacity .18s ease .14s";
  const collapseTransition = "opacity .12s ease, max-width .22s ease .08s, gap .22s ease .08s";

  const extraProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className="contact-btn"
      {...extraProps}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: CB.size,
        width: "auto",
        padding: `0 ${CB.pad}px`,
        gap: expanded ? CB.gapLabel : 0,
        borderRadius: CB.radius,
        backgroundColor: bg,
        border,
        boxShadow,
        color: palette.fg,
        textDecoration: "none",
        cursor: "pointer",
        transition: [
          expanded ? expandTransition : collapseTransition,
          "background-color .15s ease, border-color .15s ease, box-shadow .15s ease",
          "transform .1s ease",
        ].join(", "),
        transform: pressed ? "scale(0.97)" : "scale(1)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
    >
      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} aria-hidden="true">
        {icon}
      </span>
      <span
        style={{
          display: "inline-block",
          overflow: "hidden",
          whiteSpace: "nowrap",
          maxWidth: expanded ? CB.labelMaxWidth[variant === "wa" ? "wa" : "phone"] : 0,
          opacity: expanded ? 1 : 0,
          fontFamily: F.body,
          fontSize: 13.5,
          fontWeight: 600,
          transition: expanded ? expandTransition : collapseTransition,
        }}
      >
        {label}
      </span>
    </a>
  );
}
