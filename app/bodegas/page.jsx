import Link from "next/link";
import { C, F, W, HREF, SITE, PROJECTS, m2, FAQ_GENERAL } from "../../lib/data";
import { SectionLabel, JsonLd, faqSchema, breadcrumbSchema, EquipGrid } from "../../components/ui";
import { ProjectImage } from "../../components/ProjectImage";
import FaqAccordion from "../../components/Faq";
import { BtnWA } from "../../components/Buttons";
import { pageMeta } from "../../lib/seo";

// Esta página es el catálogo: ordena los cinco recintos por TAMAÑO y USO.
// La página de /bodegas/san-bernardo/ responde la intención geográfica
// ("bodegas san bernardo"). Separarlas evita que compitan entre sí por la
// misma consulta, que es lo que venía pasando según Search Console.
export const metadata = pageMeta({
  title: "Bodegas Industriales para Empresas",
  description:
    "Cinco recintos de bodegas industriales en arriendo, de 180 a 14.000 m². Elige por el tamaño de tu operación: pyme, empresa en crecimiento, nave única o centro de distribución.",
  path: "/bodegas/",
});

// Guía de elección por metraje. Es el contenido propio de esta página: ninguna
// otra del sitio ordena los recintos por tamaño de operación.
const POR_TAMANO = [
  ["180 – 720 m²", "alto-las-acacias", "Alto Las Acacias", "Primera bodega industrial formal. Pymes y e-commerce que salen de una casa o un subarriendo."],
  ["450 – 1.900 m²", "inversiones-duramet", "Duramet", "El rango más ancho en un solo recinto: consolidar hoy y crecer por tramos sin mudarse."],
  ["623 – 1.266 m²", "el-barrancon", "El Barrancón", "Vías extra anchas y patios dimensionados para camión grande, con salidas todos los días."],
  ["1.551 m² · nave única", "acacias-seis", "Acacias Seis", "Planta libre sin divisiones, para racks largos, líneas de picking o manufactura liviana."],
  ["360 – 14.000 m² · modular", "bosque-catemito", "Bosque Catemito", "Módulos combinables y terreno para construir hasta 30.000 m² a medida."],
  ["2.000 – 40.000 m² · a cielo abierto", "bosque-catemito", "Bosque Catemito", "Terreno de acopio nivelado y compactado, para contenedores, maquinaria, áridos o madera."],
];

export default function BodegasHub() {
  return (
    <>
      {/* ItemList: le dice a Google que esto es una colección de cinco fichas,
          no una página suelta. Sin precio, por política del cliente. */}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Bodegas y galpones en arriendo en San Bernardo",
        numberOfItems: PROJECTS.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: PROJECTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE.url}${HREF.proyecto(p.id)}`,
          name: p.name,
        })),
      }} />
      <JsonLd data={breadcrumbSchema([
        { name: "Inicio", item: `${SITE.url}/` },
        { name: "Bodegas", item: `${SITE.url}/bodegas/` },
      ])} />

      {/* White page header — same style as the home hero (navy bar / white content) */}
      <div style={{ paddingTop: 62, backgroundColor: "white" }}>
        <div style={{ ...W, padding: "52px var(--gutter, 40px) 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <Link href={HREF.home} style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textDecoration: "none" }}>Inicio</Link>
            <span aria-hidden="true" style={{ color: C.slate, fontSize: 12 }}>›</span>
            <span style={{ fontFamily: F.body, fontSize: 12, color: C.navy, fontWeight: 500 }}>Bodegas</span>
          </div>
          <h1 style={{ fontFamily: F.display, fontWeight: 800, fontSize: "clamp(34px,4.4vw,54px)", color: C.navy, letterSpacing: "-0.025em", margin: "0 0 16px", lineHeight: 1.05, maxWidth: 720 }}>
            Bodegas industriales en arriendo, por tamaño de operación
          </h1>
          <p style={{ fontFamily: F.body, fontSize: 16, color: C.slate, maxWidth: 620, lineHeight: 1.7, margin: 0 }}>
            Cinco recintos, de 180 a 14.000 m², más terreno de acopio a cielo abierto. La pregunta útil no es cuál es el mejor, sino cuál calza con el tamaño y el ritmo de tu operación. Todos están en <Link href={HREF.sanBernardo} style={{ color: C.blue, textDecoration: "underline" }}>San Bernardo</Link>, con trato directo y sin comisión de corretaje.
          </p>
          <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <BtnWA msg="Hola, quiero información sobre las bodegas disponibles">Cotiza por WhatsApp</BtnWA>
            <div>
              <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 19, color: C.navy, lineHeight: 1.2 }}>Desde 0,13 UF/m² al mes</div>
              <div style={{ fontFamily: F.body, fontSize: 12.5, color: C.slate, marginTop: 2 }}>Trato directo, sin comisión de corretaje</div>
            </div>
          </div>
        </div>
      </div>

      {/* Elegir por metraje — contenido propio de esta página */}
      <section style={{ padding: "56px 0 0" }}>
        <div style={{ ...W }}>
          <SectionLabel>Elige por el tamaño que necesitas</SectionLabel>
          <h2 style={{ fontFamily: F.head, fontWeight: 600, fontSize: 26, color: C.navy, margin: "0 0 10px", letterSpacing: "-0.015em", maxWidth: 680 }}>
            Qué recinto corresponde a cada metraje
          </h2>
          <p style={{ fontFamily: F.body, fontSize: 15, color: C.slate, lineHeight: 1.7, margin: "0 0 28px", maxWidth: 620 }}>
            Si todavía no sabes cuántos metros necesitas, parte por la{" "}
            <Link href="/guias/cuantos-metros-cuadrados-necesita-tu-bodega/" style={{ color: C.blue, textDecoration: "underline" }}>
              guía de cálculo de superficie
            </Link>. Si ya lo sabes, esta tabla te lleva directo.
          </p>
          <div style={{ borderTop: `1px solid ${C.navy}`, marginBottom: 64 }}>
            {POR_TAMANO.map(([rango, id, nombre, para], i) => (
              <Link
                key={i}
                href={HREF.proyecto(id)}
                className="tamano-fila"
                style={{
                  display: "grid", gridTemplateColumns: "230px 1fr auto", gap: 20, alignItems: "baseline",
                  padding: "18px 0", borderBottom: `0.5px solid ${C.border}`, textDecoration: "none",
                }}
              >
                <span style={{ fontFamily: F.head, fontWeight: 700, fontSize: 17, color: C.blue, lineHeight: 1.3 }}>{rango}</span>
                <span>
                  <span style={{ fontFamily: F.head, fontWeight: 600, fontSize: 15, color: C.navy, display: "block", marginBottom: 3 }}>{nombre}</span>
                  <span style={{ fontFamily: F.body, fontSize: 14, color: C.slate, lineHeight: 1.55 }}>{para}</span>
                </span>
                <span style={{ fontFamily: F.body, fontSize: 12, color: C.navy, whiteSpace: "nowrap" }}>Ver →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All projects grid */}
      <section>
        <div style={{ ...W }}>
          <SectionLabel>Los cinco recintos</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ border: `0.5px solid ${C.border}`, marginBottom: 64 }}>
            {PROJECTS.map((p, i) => (
              <Link key={p.id} href={HREF.proyecto(p.id)} style={{ textDecoration: "none", borderRight: i % 2 === 0 ? `0.5px solid ${C.border}` : "none", borderBottom: `0.5px solid ${C.border}`, display: "block" }}>
                <ProjectImage projectId={p.id} height={210} alt={p.alt} />
                <div style={{ padding: "20px 22px 22px", borderTop: `0.5px solid ${C.border}` }}>
                  <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 19, color: C.navy, marginBottom: 3 }}>{p.name}</div>
                  <div style={{ fontFamily: F.body, fontSize: 12, color: C.slate, marginBottom: 12 }}>San Bernardo · Región Metropolitana</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 18, color: C.blue }}>
                      {p.min === p.max ? m2(p.min) : `${m2(p.min)} – ${m2(p.max)}`}
                    </div>
                    <span style={{ fontFamily: F.body, fontSize: 12, color: C.navy, borderBottom: `1px solid ${C.navy}`, paddingBottom: 1 }}>Ver →</span>
                  </div>
                  <div style={{ fontFamily: F.body, fontSize: 12, color: C.slate, marginTop: 6 }}>Arriendo desde 0,13 UF/m² al mes</div>
                  {p.openYard && (
                    <div style={{ fontFamily: F.body, fontSize: 12, color: C.blue, fontWeight: 600, marginTop: 4 }}>+ Terreno para acopio al aire libre</div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section>
        <div style={{ ...W, marginBottom: 64 }}>
          <EquipGrid />
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div style={{ ...W }}>
          <FaqAccordion items={FAQ_GENERAL} />
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "64px 0 80px" }}>
        <div style={{ ...W }}>
          <div style={{ borderTop: `1px solid ${C.navy}`, paddingTop: 36, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
            <div>
              <h2 style={{ fontFamily: F.head, fontWeight: 600, fontSize: 24, color: C.navy, margin: "0 0 6px" }}>¿Te interesa alguna bodega?</h2>
              <p style={{ fontFamily: F.body, fontSize: 15, color: C.slate, margin: 0 }}>Escríbenos y te enviamos disponibilidad y una propuesta a tu medida.</p>
            </div>
            <BtnWA msg="Hola, quiero información sobre las bodegas disponibles">Escríbenos ahora</BtnWA>
          </div>
        </div>
      </section>
    </>
  );
}
