"use client";

import { C, F, W, HREF } from "../lib/data";
import { BtnPrimary } from "../components/Buttons";

export default function Error({ reset }) {
  return (
    <section style={{ paddingTop: 62 }}>
      <div style={{ ...W, padding: "120px 40px 140px", textAlign: "center" }}>
        <h1 style={{ fontFamily: F.head, fontWeight: 800, fontSize: 30, color: C.navy, marginBottom: 14 }}>
          Algo salió mal
        </h1>
        <p style={{ fontFamily: F.body, fontSize: 16, color: C.slate, maxWidth: 460, margin: "0 auto 32px", lineHeight: 1.7 }}>
          Tuvimos un problema al cargar esta página. Intenta de nuevo o vuelve al inicio.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => reset()}
            style={{
              fontFamily: F.body, fontSize: 14, fontWeight: 600, color: "white",
              backgroundColor: C.blue, border: "none", borderRadius: 4,
              padding: "12px 24px", cursor: "pointer",
            }}
          >
            Reintentar
          </button>
          <BtnPrimary href={HREF.home}>Volver al inicio</BtnPrimary>
        </div>
      </div>
    </section>
  );
}
