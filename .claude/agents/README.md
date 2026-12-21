# Equipo de agentes — Portal de Bodegas

11 agentes especializados + 1 archivo de contexto compartido, más el pack de 13 agentes de
construcción y revisión web de [`narcayac/Websites`](https://github.com/narcayac/websites)
(instalado como archivos sueltos en esta carpeta — ver sección abajo).

## Cómo usarlos

**En Claude Code:** copia esta carpeta a `.claude/agents/` en la raíz del proyecto. Se invocan por nombre (`> usa el agente seo-specialist para...`) o Claude los selecciona solo según la descripción.

**En Claude.ai / Proyectos:** sube los archivos al Project Knowledge y pide "actúa como el agente X".

**Como prompt suelto:** copia el contenido de un archivo (sin el frontmatter) y pégalo como instrucción de sistema.

> `_contexto-cliente.md` no es un agente. Es la fuente única de verdad que todos los demás leen. Si cambia un dato del negocio, se cambia ahí y en ningún otro lado.

## Roster

| Agente | Capa | Responde a |
|---|---|---|
| `cmo` | Dirección | Qué hacemos, en qué orden, con cuánto |
| `seo-specialist` | Orgánico | Arquitectura, keywords, on-page, schema, técnico |
| `organic-specialist` | Orgánico | Contenido, copy, GBP, reseñas, redes |
| `paid-specialist` | Pagado | Mix de canales, presupuesto, escalamiento |
| `sem-specialist` | Pagado | Estrategia de búsqueda pagada |
| `google-ads-specialist` | Pagado | Operación de la plataforma, CSV, mantención |
| `google-analytics-specialist` | Medición | GA4, eventos, atribución, reportes |
| `website-specialist` | Producto | Roadmap, requisitos, arquitectura de conversión |
| `website-designer` | Producto | Sistema visual, componentes, responsive |
| `website-developer` | Producto | Implementación Next.js, schema, eventos, deploy |
| `qa-specialist` | Control | Última verificación antes de publicar |

## Límites entre los que se confunden

El error más común es superponer los tres agentes de pagado. Quedaron separados por capa:

```
paid-specialist        ¿Cuánto va a búsqueda vs. retargeting vs. LinkedIn?
      ↓
sem-specialist         ¿Qué campañas, qué intenciones, qué landings?
      ↓
google-ads-specialist  ¿Cómo se construye eso en la plataforma, sin errores?
```

Y en orgánico:
```
seo-specialist       arquitectura, técnico, blueprints  →  qué debe existir
organic-specialist   contenido, GBP, reseñas            →  qué dice y cómo suena
```

Y en sitio:
```
website-specialist   requisitos y prioridades  →  qué se construye y por qué
website-designer     sistema visual y specs    →  cómo se ve y se comporta
website-developer    Next.js                   →  cómo se construye
```

## Flujos típicos

**Página nueva:**
`seo-specialist` (blueprint) → `organic-specialist` (copy) → `website-designer` (spec visual) → `website-developer` (implementación) → `qa-specialist` (verificación) → publicar

**Campaña nueva:**
`paid-specialist` (presupuesto) → `sem-specialist` (estrategia) → `google-analytics-specialist` (medición primero) → `google-ads-specialist` (construcción) → `qa-specialist` (checklist pre-lanzamiento) → lanzar

**Reporte mensual al directorio:**
`google-analytics-specialist` (datos) → `cmo` (interpretación y recomendación) → `qa-specialist` (revisión pre-envío)

## Pack de construcción y revisión web (`narcayac/Websites`)

13 agentes de la agencia, pensados para cualquier stack (Astro, Next.js, WordPress) — no son
específicos de Portal de Bodegas. Documentación completa de cómo se combinan entre sí en el
[`README` del repo de origen](https://github.com/narcayac/websites/blob/main/README.md).

**Construcción:** `cms-contenido`, `copy-web`, `ui-designer`, `frontend-builder`,
`animaciones-motion`, `formularios-integraciones`.
**Revisión y lanzamiento:** `responsive-qa`, `accesibilidad-a11y`, `seo-tecnico`,
`performance-cwv`, `analitica-tracking`, `deploy-check`, `migracion-relanzamiento`.

Se actualizan editando `.claude/agents/` en ese repo — para traer cambios nuevos, repetir el
`cp` de los archivos de ahí a esta carpeta (o instalar como plugin: ver su README).

### Dónde se solapan con los agentes de este proyecto

No fusioné ni borré ningún agente — ambos sets conviven tal cual. Mientras tanto, si una
descripción empata, Claude puede elegir cualquiera de los dos. Usa esta guía:

| Situación | Usa |
|---|---|
| Sistema visual / tokens / specs de **este** sitio (navy, Fraunces, los componentes ya existentes) | `website-designer` |
| Crítica de UI o sistema de diseño genérico, sin el contexto de marca ya establecido | `ui-designer` |
| Implementar o modificar algo en **este** Next.js (ya conoce `lib/seo.js`, `components/ui.jsx`, etc.) | `website-developer` |
| Maquetar algo nuevo detectando el stack desde cero, o si `website-developer` no alcanza a cubrirlo (formularios, animaciones) | `frontend-builder`, `formularios-integraciones`, `animaciones-motion` |
| Arquitectura SEO, keywords, blueprints on-page de **este** sitio | `seo-specialist` |
| Auditoría técnica puntual (metadatos, Schema.org, sitemap, canonicals) | `seo-tecnico` |
| Verificación final pre-publicación (marca, contenido, coherencia) | `qa-specialist` |
| Auditorías técnicas específicas antes de lanzar (responsive, a11y, Core Web Vitals, tracking, checklist de deploy) | `responsive-qa`, `accesibilidad-a11y`, `performance-cwv`, `analitica-tracking`, `deploy-check` |

## Reglas que comparten todos

1. Nunca publicar, insinuar ni estimar precios.
2. Inversión publicitaria siempre separada de honorarios.
3. Nada se lanza sin medición verificada.
4. Nada se publica sin pasar por `qa-specialist`.
5. Ningún cambio de URL sin plan de redirección 301.
6. Estética institucional B2B. Nunca "startup SaaS".
