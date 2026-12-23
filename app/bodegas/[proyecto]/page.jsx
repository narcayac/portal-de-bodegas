import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  C, F, W, HREF, SITE, PROJECTS, getProject, m2, PROJECT_SPECS, ADDRESSES, mapEmbed, FAQ_PROYECTO,
  PERFIL_PROYECTO, SPECS_PROYECTO,
} from "../../../lib/data";
import { SectionLabel, JsonLd, breadcrumbSchema, faqSchema } from "../../../components/ui";
import FaqAccordion from "../../../components/Faq";
import { ProjectImage } from "../../../components/ProjectImage";
import { ProjectGallery } from "../../../components/ProjectGallery";
import { BtnWA } from "../../../components/Buttons";
import { pageMeta } from "../../../lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ proyecto: p.id }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const project = getProject(params.proyecto);
  if (!project) return {};
  return pageMeta({
    title: project.title,
    description: project.description,
    path: `/bodegas/${project.id}/`,
  });
}

export default async function ProjectPage(props) {
  const params = await props.params;
  const project = getProject(params.proyecto);
  if (!project) notFound();
  const faqs = FAQ_PROYECTO[project.id] || [];
  const perfil = PERFIL_PROYECTO[project.id];
  const specsPropias = SPECS_PROYECTO[project.id] || [];

  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const related = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);
  const surface = project.min === project.max ? m2(project.min) : `${m2(project.min)} – ${m2(project.max)}`;
  const address = ADDRESSES[project.id];

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": ["Place", "RealEstateListing"],
    name: project.name,
    url: `${SITE.url}/bodegas/${project.id}/`,
    description: project.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESSES[project.id],
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ADDRESSES[project.id]}, San Bernardo, Región Metropolitana, Chile`)}`,
    parentOrganization: {
      "@type": "Organization",
      name: "Portal de Bodegas",
      url: SITE.url,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE.url}/bodegas/${project.id}/`,
      availability: "https://schema.org/InStock",
      businessFunction: "https://schema.org/LeaseOut",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "0.13",
        priceCurrency: "CLF",
        unitText: "m² al mes",
      },
    },
  };

  return (
    <div style={{ paddingTop: 62 }}>
      <JsonLd data={breadcrumbSchema([
        { name: "Inicio", item: `${SITE.url}/` },
        { name: "Bodegas", item: `${SITE.url}/bodegas/` },
        { name: "San Bernardo", item: `${SITE.url}/bodegas/san-bernardo/` },
        { name: project.name, item: `${SITE.url}/bodegas/${project.id}/` },
      ])} />
      <JsonLd data={placeSchema} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}

      {/* Breadcrumb */}
      <div style={{ padding: "12px 40px", borderBottom: `0.5px solid ${C.border}`, scrollMarginTop: 72 }}>
        <div style={{ ...W, padding: 0, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <Link href={HREF.bodegas} style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textDecoration: "none" }}>Bodegas</Link>
          <ChevronRight size={11} color={C.slateLight} aria-hidden="true" />
          <Link href={HREF.sanBernardo} style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textDecoration: "none" }}>San Bernardo</Link>
          <ChevronRight size={11} color={C.slateLight} aria-hidden="true" />
          <span style={{ fontFamily: F.body, fontSize: 12, color: C.navy, fontWeight: 500 }}>{project.name}</span>
        </div>
      </div>

      {/* Photo gallery (interiors + exteriors) */}
      <div style={{ ...W, paddingTop: 24, paddingBottom: 8 }}>
        <ProjectGallery projectId={project.id} alt={project.alt} count={project.photos || 3} />
      </div>

      {/* Project header: H1 left, m² right */}
      <div style={{ borderBottom: `0.5px solid ${C.border}`, borderTop: `0.5px solid ${C.border}` }}>
        <div style={{ ...W, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, padding: "28px 40px" }}>
          <div>
            <div style={{ fontFamily: F.body, fontSize: 11, color: C.slate, textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: 10 }}>
              San Bernardo · Región Metropolitana
            </div>
            <h1 style={{ fontFamily: F.head, fontWeight: 800, fontSize: "clamp(28px,3.5vw,44px)", color: C.navy, margin: 0, letterSpacing: "-0.01em" }}>
              {project.min === project.max
                ? `${project.name}: bodega de ${m2(project.min)} en San Bernardo`
                : `${project.name}: bodegas de ${project.min.toLocaleString("es-CL")} a ${m2(project.max)} en San Bernardo`}
            </h1>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: F.body, fontSize: 11, color: C.slate, textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: 6 }}>Superficie disponible</div>
            <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: "clamp(24px,3vw,38px)", color: C.blue, lineHeight: 1 }}>
              {surface}
            </div>
          </div>
        </div>
      </div>

      {/* Two-column: spec sheet | CTA sidebar */}
      <div className="pdp-grid" style={{ ...W, display: "grid", gridTemplateColumns: "1fr 300px", alignItems: "start", padding: "0 40px" }}>
        {/* Left: data sheet */}
        <div style={{ padding: "40px 40px 40px 0", borderRight: `0.5px solid ${C.border}` }}>
          {project.about && (
            <p style={{ fontFamily: F.body, fontSize: 15, color: C.slate, lineHeight: 1.75, margin: "0 0 36px", maxWidth: 680 }}>
              {project.about}
            </p>
          )}

          {perfil && (
            <section style={{ margin: "0 0 44px", maxWidth: 680 }}>
              <h2 style={{ fontFamily: F.head, fontWeight: 600, fontSize: 24, color: C.navy, margin: "0 0 6px", letterSpacing: "-0.01em" }}>
                Para qué operación sirve {project.name}
              </h2>
              <p style={{ fontFamily: F.head, fontWeight: 600, fontSize: 16, color: C.blue, lineHeight: 1.5, margin: "0 0 20px" }}>
                {perfil.resumen}
              </p>
              {perfil.parrafos.map((t, i) => (
                <p key={i} style={{ fontFamily: F.body, fontSize: 15, color: C.slate, lineHeight: 1.75, margin: "0 0 16px" }}>{t}</p>
              ))}

              <div className="perfil-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 28 }}>
                <div style={{ borderTop: `2px solid ${C.navy}`, paddingTop: 14 }}>
                  <h3 style={{ fontFamily: F.body, fontSize: 12, color: C.navy, textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 600, margin: "0 0 12px" }}>
                    Encaja bien si
                  </h3>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {perfil.encaja.map((t, i) => (
                      <li key={i} style={{ display: "flex", gap: 9, marginBottom: 10 }}>
                        <span style={{ color: C.blue, fontSize: 14, lineHeight: 1.5, flexShrink: 0 }} aria-hidden="true">—</span>
                        <span style={{ fontFamily: F.body, fontSize: 14, color: C.slate, lineHeight: 1.55 }}>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ borderTop: `2px solid ${C.border}`, paddingTop: 14 }}>
                  <h3 style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 600, margin: "0 0 12px" }}>
                    Conviene conversarlo antes si
                  </h3>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {perfil.conversar.map((t, i) => (
                      <li key={i} style={{ display: "flex", gap: 9, marginBottom: 10 }}>
                        <span style={{ color: C.slateLight, fontSize: 14, lineHeight: 1.5, flexShrink: 0 }} aria-hidden="true">—</span>
                        <span style={{ fontFamily: F.body, fontSize: 14, color: C.slate, lineHeight: 1.55 }}>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          <h2 style={{ fontFamily: F.head, fontWeight: 600, fontSize: 24, color: C.navy, margin: "0 0 4px", letterSpacing: "-0.01em" }}>Equipamiento del proyecto</h2>
          <div style={{ fontFamily: F.body, fontSize: 13, color: C.slate, marginBottom: 24 }}>Ficha técnica y superficie disponible.</div>

          {[...PROJECT_SPECS, ...specsPropias].map(([key, val]) => (
            <div key={key} style={{ display: "grid", gridTemplateColumns: "160px 1fr", padding: "13px 0", borderBottom: `0.5px solid ${C.border}` }}>
              <span style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textTransform: "uppercase", letterSpacing: "0.07em", paddingTop: 1 }}>{key}</span>
              <span style={{ fontFamily: F.body, fontSize: 14, color: C.navy, fontWeight: 500 }}>{val}</span>
            </div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", padding: "13px 0", borderBottom: `0.5px solid ${C.border}` }}>
            <span style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textTransform: "uppercase", letterSpacing: "0.07em", paddingTop: 1 }}>Valor</span>
            <span style={{ fontFamily: F.head, fontSize: 15, color: C.blue, fontWeight: 700 }}>Desde 0,13 UF/m² al mes</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", padding: "13px 0", borderBottom: (project.flexible || project.expandM2) ? `0.5px solid ${C.border}` : `1px solid ${C.navy}` }}>
            <span style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textTransform: "uppercase", letterSpacing: "0.07em", paddingTop: 1 }}>Disponible</span>
            <span style={{ fontFamily: F.head, fontSize: 15, color: C.blue, fontWeight: 700 }}>{surface}</span>
          </div>
          {project.flexible && (
            <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", padding: "13px 0", borderBottom: project.expandM2 ? `0.5px solid ${C.border}` : `1px solid ${C.navy}` }}>
              <span style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textTransform: "uppercase", letterSpacing: "0.07em", paddingTop: 1 }}>Modalidad</span>
              <span style={{ fontFamily: F.body, fontSize: 14, color: C.navy, fontWeight: 500 }}>En módulos o como gran superficie</span>
            </div>
          )}
          {project.expandM2 && (
            <div style={{ display: "grid", gridTemplateColumns: "160px 1fr", padding: "13px 0", borderBottom: `1px solid ${C.navy}` }}>
              <span style={{ fontFamily: F.body, fontSize: 12, color: C.slate, textTransform: "uppercase", letterSpacing: "0.07em", paddingTop: 1 }}>Ampliable</span>
              <span style={{ fontFamily: F.body, fontSize: 14, color: C.navy, fontWeight: 500 }}>hasta {m2(project.expandM2)} construibles</span>
            </div>
          )}

          {/* Open-air storage yard (projects with openYard, e.g. Bosque Catemito) */}
          {project.openYard && (
            <div style={{ marginTop: 36, padding: "22px 24px", backgroundColor: C.bgAlt, borderLeft: `3px solid ${C.blue}` }}>
              <div style={{ fontFamily: F.body, fontSize: 11, color: C.slate, textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: 8 }}>
                También disponible en este proyecto
              </div>
              <h2 style={{ fontFamily: F.head, fontWeight: 700, fontSize: 20, color: C.navy, margin: "0 0 10px", letterSpacing: "-0.01em" }}>
                {project.openYard.title}
              </h2>
              <p style={{ fontFamily: F.body, fontSize: 14, color: C.slate, lineHeight: 1.65, margin: "0 0 16px", maxWidth: 620 }}>
                {project.openYard.desc}
              </p>
              <BtnWA msg={project.openYard.wa}>Consultar por terreno</BtnWA>
            </div>
          )}

          {/* Location + map */}
          <div style={{ marginTop: 40 }}>
            <h2 style={{ fontFamily: F.head, fontWeight: 600, fontSize: 24, color: C.navy, margin: "0 0 14px", letterSpacing: "-0.01em" }}>Ubicación y accesos</h2>
            <div style={{ fontFamily: F.body, fontSize: 15, color: C.navy, fontWeight: 500 }}>{address}</div>
            <div style={{ fontFamily: F.body, fontSize: 13, color: C.slate, marginBottom: 16 }}>San Bernardo · Región Metropolitana</div>
            <div style={{ border: `0.5px solid ${C.border}`, overflow: "hidden" }}>
              <iframe
                title={`Mapa de ${project.name}`}
                src={mapEmbed(address)}
                width="100%" height="320"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, San Bernardo, Región Metropolitana, Chile`)}`}
              target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", marginTop: 12, fontFamily: F.body, fontSize: 13, color: C.blue, fontWeight: 600, textDecoration: "none" }}>
              Ver en Google Maps →
            </a>
          </div>
        </div>

        {/* Right: CTA panel */}
        <div style={{ padding: "40px 0 40px 36px", position: "sticky", top: 70 }}>
          <h2 style={{ fontFamily: F.head, fontWeight: 700, fontSize: 17, color: C.navy, margin: "0 0 20px" }}>Cotiza tu espacio en {project.name}</h2>
          <div style={{ padding: "16px 0", borderTop: `0.5px solid ${C.border}`, borderBottom: `0.5px solid ${C.border}`, marginBottom: 20 }}>
            <div style={{ fontFamily: F.body, fontSize: 11, color: C.slate, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 5 }}>Superficie disponible</div>
            <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 22, color: C.blue }}>{surface}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
            <BtnWA msg={project.wa} full>Contáctanos ahora</BtnWA>
          </div>
          <div style={{ borderTop: `0.5px solid ${C.border}`, paddingTop: 20 }}>
            {["Trato directo · sin intermediarios", "Respuesta al instante por WhatsApp", "Consulta sin compromiso"].map((t) => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <div aria-hidden="true" style={{ color: C.blue, fontSize: 15, lineHeight: 1 }}>—</div>
                <span style={{ fontFamily: F.body, fontSize: 12.5, color: C.slate, lineHeight: 1.5 }}>{t}</span>
              </div>
            ))}
          </div>
          {/* Guides for deciding — internal links from money pages to guides */}
          <div style={{ borderTop: `0.5px solid ${C.border}`, paddingTop: 20, marginTop: 10 }}>
            <div style={{ fontFamily: F.body, fontSize: 11, color: C.slate, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Guías para decidir</div>
            {[
              ["¿Cuánto cuesta arrendar una bodega?", "/guias/precio-arriendo-bodega-san-bernardo/"],
              ["¿Cuántos m² necesitas?", "/guias/cuantos-metros-cuadrados-necesita-tu-bodega/"],
              ["Checklist antes de firmar", "/guias/checklist-arrendar-bodega-industrial/"],
            ].map(([t, href]) => (
              <Link key={href} href={href} style={{ display: "block", fontFamily: F.body, fontSize: 12.5, color: C.blue, textDecoration: "none", padding: "3px 0" }}>{t} →</Link>
            ))}
          </div>
        </div>
      </div>

      {/* Preguntas frecuentes del recinto — propias, no las generales del sitio */}
      {faqs.length > 0 && (
        <section style={{ padding: "8px 0 56px" }}>
          <div style={{ ...W }}>
            <FaqAccordion items={faqs} />
          </div>
        </section>
      )}

      {/* Related projects */}
      <section style={{ padding: "0 40px 64px" }}>
        <div style={{ ...W, padding: 0, paddingTop: 48 }}>
          <SectionLabel>Otros proyectos disponibles</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ border: `0.5px solid ${C.border}` }}>
            {related.map((p, i) => {
              const shade = PROJECTS.findIndex((x) => x.id === p.id);
              return (
                <Link key={p.id} href={HREF.proyecto(p.id)} style={{ textDecoration: "none", borderRight: i < 2 ? `0.5px solid ${C.border}` : "none", display: "block" }}>
                  <ProjectImage projectId={p.id} height={100} alt={p.alt} showStatus={false} />
                  <div style={{ padding: "14px 16px", borderTop: `0.5px solid ${C.border}` }}>
                    <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 14, color: C.navy, marginBottom: 3 }}>{p.name}</div>
                    <div style={{ fontFamily: F.head, fontWeight: 600, fontSize: 13, color: C.blue, marginBottom: 8 }}>
                      {p.min === p.max ? m2(p.min) : `${m2(p.min)} – ${m2(p.max)}`}
                    </div>
                    <span style={{ fontFamily: F.body, fontSize: 11.5, color: C.navy, borderBottom: `1px solid ${C.navy}`, paddingBottom: 1 }}>Ver proyecto →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
