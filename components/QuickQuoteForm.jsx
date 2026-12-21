"use client";

import { useState } from "react";
import Link from "next/link";
import { C, F, W, HREF, METRAJES } from "../lib/data";
import { contactSource } from "../lib/source";

const USOS = ["Almacenaje", "Distribución o logística", "E-commerce", "Producción liviana", "Otro"];

const fieldStyle = (error) => ({
  border: `1px solid ${error ? "#ef4444" : C.border}`,
  borderRadius: 4, padding: "12px 12px", width: "100%", height: 48,
  fontFamily: F.body, fontSize: 16, color: C.navy, backgroundColor: "white",
});

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} style={{ display: "block", fontFamily: F.body, fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>{label}</label>
      {children}
      {error && <div id={`${id}-error`} style={{ fontFamily: F.body, fontSize: 12, color: "#dc2626", marginTop: 4 }}>{error}</div>}
    </div>
  );
}

/**
 * Short quote form for the Google Ads landings: size, use and phone only.
 * Same delivery as ContactForm (Web3Forms → email, then /gracias/, where the
 * form conversion is counted). `page` tells the client which landing it was.
 */
export default function QuickQuoteForm({ title, page }) {
  const [form, setForm] = useState({ metraje: "", uso: "", telefono: "", ok: false });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const upd = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setSubmitError("");
    const e = {};
    if (!form.metraje) e.metraje = "Selecciona un rango";
    if (!form.uso) e.uso = "Selecciona un uso";
    if (form.telefono.replace(/\D/g, "").length < 8) e.telefono = "Escribe un teléfono válido";
    if (!form.ok) e.ok = "Debes aceptar la política de privacidad";
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSending(true);
    const origen = contactSource();
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          // Web3Forms access key (public by design), same as ContactForm.
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "cd3a41fe-d3d0-424f-b18c-a7b11daf0f36",
          subject: `Consulta rápida: ${form.metraje}, ${form.uso} — Portal de Bodegas (${origen})`,
          from_name: "Portal de Bodegas",
          Origen: origen,
          Teléfono: form.telefono,
          "Superficie sugerida": form.metraje,
          Uso: form.uso,
          Página: page,
        }),
      });
      const data = await res.json();
      if (data.success) {
        window.location.assign("/gracias/");
        return;
      }
      setSubmitError("No pudimos enviar tu consulta. Inténtalo de nuevo o escríbenos por WhatsApp.");
    } catch {
      setSubmitError("No pudimos enviar tu consulta. Revisa tu conexión o escríbenos por WhatsApp.");
    }
    setSending(false);
  };

  const aria = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `qq-${k}-error` : undefined });

  return (
    <section id="consulta-rapida">
      <div style={{ ...W, marginBottom: 56 }}>
        <form onSubmit={handleSubmit} noValidate style={{ backgroundColor: "#F5F7FA", borderTop: `2px solid ${C.blue}`, padding: "28px 24px" }}>
          <h2 style={{ fontFamily: F.head, fontWeight: 700, fontSize: 22, color: C.navy, margin: "0 0 6px" }}>{title}</h2>
          <p style={{ fontFamily: F.body, fontSize: 14, color: C.slate, margin: "0 0 20px" }}>Déjanos tu teléfono y te contactamos.</p>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 16 }}>
            <Field id="qq-metraje" label="Superficie" error={errors.metraje}>
              <select id="qq-metraje" value={form.metraje} onChange={(e) => upd("metraje", e.target.value)} style={fieldStyle(errors.metraje)} {...aria("metraje")}>
                <option value="" disabled>Seleccionar</option>
                {METRAJES.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </Field>
            <Field id="qq-uso" label="Uso" error={errors.uso}>
              <select id="qq-uso" value={form.uso} onChange={(e) => upd("uso", e.target.value)} style={fieldStyle(errors.uso)} {...aria("uso")}>
                <option value="" disabled>Seleccionar</option>
                {USOS.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </Field>
            <Field id="qq-telefono" label="Teléfono" error={errors.telefono}>
              <input id="qq-telefono" type="tel" autoComplete="tel" placeholder="+56 9 1234 5678" value={form.telefono} onChange={(e) => upd("telefono", e.target.value)} style={fieldStyle(errors.telefono)} {...aria("telefono")} />
            </Field>
          </div>
          <label style={{ display: "flex", alignItems: "flex-start", gap: 10, marginTop: 18, fontFamily: F.body, fontSize: 13, color: C.slate, lineHeight: 1.5, cursor: "pointer" }}>
            {/* NOT pre-checked (Ley 19.628) */}
            <input type="checkbox" checked={form.ok} onChange={(e) => upd("ok", e.target.checked)} style={{ width: 18, height: 18, flexShrink: 0, marginTop: 1 }} {...aria("ok")} />
            <span>Acepto la <Link href={HREF.privacidad} style={{ color: C.blue, textDecoration: "underline" }}>política de privacidad</Link></span>
          </label>
          {errors.ok && <div id="qq-ok-error" style={{ fontFamily: F.body, fontSize: 12, color: "#dc2626", marginTop: 4 }}>{errors.ok}</div>}
          <button type="submit" disabled={sending} style={{ marginTop: 18, backgroundColor: sending ? C.slate : C.blue, color: "white", border: "none", borderRadius: 4, padding: "14px 28px", fontFamily: F.body, fontSize: 15, fontWeight: 600, cursor: sending ? "default" : "pointer" }}>
            {sending ? "Enviando…" : "Consultar disponibilidad"}
          </button>
          {submitError && <p role="alert" style={{ fontFamily: F.body, fontSize: 13, color: "#dc2626", margin: "12px 0 0" }}>{submitError}</p>}
        </form>
      </div>
    </section>
  );
}
