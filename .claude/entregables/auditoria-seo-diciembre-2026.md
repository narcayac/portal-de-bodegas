# Auditoría SEO y plan de acción — Portal de Bodegas

Diciembre 2026 · Revisión técnica, de arquitectura y de contenido sobre
`www.portaldebodegas.cl`

---

## Qué se auditó, y qué no

Se revisó el sitio completo desde el código en producción: rutas, metadatos,
datos estructurados, sitemap, robots, enlazado interno, jerarquía de
encabezados y cobertura de contenido.

**No se pudo revisar el rendimiento real en búsqueda.** El conector a Search
Console está bloqueado por vencimiento del plan de Abency, así que no hay
datos de consultas, impresiones ni posiciones. Esto importa: sin esos datos
la priorización se basa en estructura y oportunidad, no en lo que ya está
funcionando. **Reactivar ese acceso debería ser el paso cero.**

Ningún volumen de búsqueda de este documento está verificado. Donde se
nombra una oportunidad de keyword, requiere validación en Keyword Planner
antes de construir nada.

---

## Lo que está bien

No hay que tocarlo, y conviene decirlo porque es la base sobre la que se
construye el resto.

- **Metadatos completos en las once rutas**, con canonical autorreferencial
  vía `pageMeta()`. Sin canonical cruzados ni accidentes de noindex.
- **Datos estructurados sólidos**: la home emite
  `Organization + LocalBusiness + RealEstateAgent` con dirección, geo y
  punto de contacto; las guías emiten `Article + FAQPage + BreadcrumbList`;
  las fichas de proyecto emiten `Place + Organization + BreadcrumbList`.
- **Sitemap limpio.** Excluye correctamente `/gracias/`,
  `/politica-de-privacidad/` y `/galpones/`, y no anida índices.
- **Trece guías publicadas**, todas con guías relacionadas enlazadas.
- **Cobertura del sinónimo "galpón"**, que en Chile es la mitad de la
  demanda real, en title de `/bodegas/` y en guía propia.
- **Sin precios en títulos, metas ni schema**, conforme a la política del
  cliente.

---

## Hallazgos, por impacto

### 1. Las cinco páginas de proyecto no tienen preguntas frecuentes

Es el hallazgo más importante. Las guías tienen FAQ con datos estructurados;
las fichas de proyecto, que son las páginas donde se convierte, no tienen ni
contenido de FAQ ni `FAQPage`.

Significa que las cinco páginas comercialmente más valiosas del sitio están
fuera de toda opción de resultado enriquecido, y que entran delgadas a
competir contra fichas de portales inmobiliarios que sí los tienen.

**Es la mayor oportunidad desatendida del sitio.**

### 2. El módulo de proyectos de las guías era estático *(corregido hoy)*

Las trece guías enlazaban siempre a los mismos tres proyectos, en el mismo
orden, sin relación con el tema de cada guía.

El pie de página ya enlazaba a los cinco en todo el sitio, así que no era un
problema de cobertura sino de **relevancia**: un enlace contextual dentro
del contenido pesa más que uno de plantilla, y el que había no respondía al
tema. Ahora la guía de terreno de acopio enlaza a Bosque Catemito —el único
recinto con acopio—, la de comparación con self-storage enlaza a Alto Las
Acacias —el tramo de 180 m² que compite con ese formato— y así.

### 3. Los hubs no declaraban ser colecciones *(corregido hoy)*

`/bodegas/` y `/guias/` no emitían `ItemList`. Un hub sin ese dato le pide a
Google que deduzca lo que podría estar declarado.

### 4. "Galpón" no tiene página indexable propia

`/galpones/` existe pero es `noindex` por ser landing de Google Ads. El
sinónimo se cubre hoy en el title de `/bodegas/` y en una guía.

Es una decisión consciente, pero conviene revisarla: en Chile "galpón en
arriendo" es lenguaje de demanda, no de oferta, y hoy compite con la mano
atada.

### 5. Solapamiento entre la home y `/bodegas/`

Ambas apuntan a la misma intención —arriendo de bodegas para empresas— con
titles muy parecidos. No es canibalización grave porque la home tiene señales
de marca que la categoría no tiene, pero conviene diferenciarlas
explícitamente: la home como marca y propuesta, `/bodegas/` como catálogo.

### 6. Aviso de seguridad en la dependencia

El instalador reporta que `next@14.2.5` tiene una vulnerabilidad conocida y
recomienda actualizar. No es SEO, pero es del mismo entregable técnico y
conviene atenderlo.

---

## Lo que se aplicó hoy

| Cambio | Archivo |
|---|---|
| Enlaces a proyecto contextuales por guía, con los cinco recintos cubiertos | `lib/guias.js`, `app/guias/[slug]/page.jsx` |
| `ItemList` en el hub de bodegas, con los cinco proyectos | `app/bodegas/page.jsx` |
| `ItemList` en el hub de guías, con las trece | `app/guias/page.jsx` |

Verificado con build de producción y comprobado en el HTML generado.

---

## Segunda tanda de cambios aplicados

| Cambio | Archivo |
|---|---|
| **20 preguntas frecuentes, únicas por recinto**, con `FAQPage` en las cinco fichas | `lib/data.js`, `app/bodegas/[proyecto]/page.jsx` |
| `faqSchema()` deja fuera del marcado las respuestas con precio | `components/ui.jsx` |
| Home: la marca pasa al final del title y la intención al principio | `app/page.jsx` |
| `/bodegas/` se declara catálogo —"5 Recintos en San Bernardo"— para no competir con la home | `app/bodegas/page.jsx` |
| Parche de seguridad: Next.js 14.2.5 → 14.2.35 | `package.json` |

Las veinte respuestas están entre 40 y 50 palabras, sin precios y sin
prometer disponibilidad. Verificado con build de producción: `FAQPage` con
cuatro preguntas en cada una de las cinco fichas.

### Decisión tomada sobre "galpón": no indexar `/galpones/`

**Indexar una página no afecta a Google Ads.** El Nivel de Calidad se compone
de CTR esperado, relevancia del anuncio y experiencia en la página de
destino; esa última mide relevancia, transparencia, velocidad y
navegabilidad, no si la página está en el índice. Una página con `noindex` y
una indexada, con contenido idéntico, puntúan igual. Tampoco existe
penalización por aparecer en orgánico y pagado a la vez.

Así que la decisión no depende de la campaña. Depende de la arquitectura, y
ahí la respuesta es **mantener `/galpones/` fuera del índice**: su contenido
se parece al de `/bodegas/` y `/bodegas/san-bernardo/`, y tres páginas
compitiendo por la misma intención rinden menos que una sola fuerte. Además
una landing de Ads está optimizada para convertir, no para rankear.

El sinónimo ya está bien cubierto en orgánico, y se verificó: `/bodegas/` lo
lleva en title, H1 y meta description, el FAQ general responde "¿Arriendan
galpones industriales?", y existe una guía propia. **No hace falta tocar
nada.**

### Títulos: largo corregido

Al diferenciar la home del catálogo se introdujo un title de 78 caracteres
en `/bodegas/`, que se trunca en resultados. Corregido. Y el title real de
la home se fija con un `absolute` en `app/page.jsx` que la primera pasada no
tocó — la marca seguía al principio. Estado final:

| Página | Title | Largo |
|---|---|---|
| `/` | Arriendo de Bodegas para Empresas \| Portal de Bodegas | 53 |
| `/bodegas/` | Bodegas y Galpones en Arriendo \| Portal de Bodegas | 50 |
| `/bodegas/san-bernardo/` | Bodegas en Arriendo en San Bernardo \| Portal de Bodegas | 55 |
| `/guias/` | Guías para Arrendar Bodegas Industriales \| Portal de Bodegas | 61 |

Los cuatro con intención al principio y marca al final, sin dos iguales.

### Search Console: no es automatizable desde aquí

No hay herramienta de navegador en esta sesión que el cliente pueda usar: el
Chromium disponible corre dentro del contenedor en la nube, sin forma de que
una persona vea la pantalla ni escriba en ella, y no hay extensión de
navegador ni control remoto habilitados. Abrir Search Console llegaría a la
pantalla de login y se detendría ahí.

**La vía práctica es la exportación manual**: Search Console → Rendimiento →
Exportar. Con ese archivo se puede priorizar por rendimiento real.

### Una contradicción entre documentos, sin resolver

El archivo del rol `seo-specialist` dice: *"Nunca incluyas precios en titles,
metas, FAQs, schema ni copy. Es política del cliente."*

El archivo `_contexto-cliente.md`, que se declara **fuente única de verdad**,
dice lo contrario: *"Precio de referencia PÚBLICO (aprobado por el cliente):
desde 0,13 UF/m²/mes. Se usa en sitio, guías y anuncios."*

Hoy seis guías llevan el precio en su meta description, y por lo tanto en el
`description` del `Article`. **No lo cambié**, por dos razones: el contexto
de cliente tiene precedencia declarada, y sacar el precio de la meta de la
guía de precios probablemente baje el CTR justo en la consulta donde mejor
compite.

Sí apliqué el criterio estricto en un caso: las respuestas con precio quedan
**fuera del `FAQPage`** aunque siguen visibles en la página. Un precio en
resultado enriquecido es una obligación de exactitud que se envejece sola.

**Hay que reconciliar los dos documentos.** Mientras no se haga, cada agente
que lea el del rol va a intentar borrar precios que el cliente aprobó.

## Estrategia: tres apuestas

### A. Engordar las páginas que convierten

Hoy el contenido vive en las guías y la conversión en las fichas de
proyecto, pero las fichas son delgadas. La apuesta es convertirlas en
páginas de aterrizaje completas: preguntas frecuentes propias, contenido
único por recinto y datos estructurados a la altura.

No es escribir más por escribir: es que la página que recibe la intención
transaccional pueda sostenerla.

### B. Long tail geográfica y por superficie

La Fase 2 ya definida —`/zona-sur/` y páginas por tramo de m²— sigue siendo
correcta. En este mercado el volumen es bajo y la conversión está en la cola
larga: quien busca "bodega 500 m² San Bernardo" está mucho más cerca de
arrendar que quien busca "bodegas industriales".

Antes de construirlas hay que validar volúmenes en Keyword Planner y
asegurar que cada una pueda sostener contenido único. Una página por tramo
que repita la misma plantilla con otro número es una página que no debería
existir.

### C. Explotar el activo que nadie más tiene

Los informes de mercado son el único contenido del sitio que **nadie más en
el rubro publica**. Es lo que puede ganar enlaces de prensa especializada y
autoridad de dominio, que es lo que falta para competir con los portales.

El balance anual que ya está preparado es la pieza natural para empujar
esto.

---

## Backlog priorizado

| # | Táctica | Impacto | Esfuerzo | Depende de |
|---|---|---|---|---|
| 0 | Reactivar Search Console vía Abency o acceso directo | Alto | Bajo | Decisión comercial |
| 1 | FAQ propias en las cinco fichas de proyecto, con `FAQPage` | Alto | Medio | Aprobación de copy |
| 2 | Publicar la guía de balance 2026 y enlazarla desde las tres mensuales | Alto | Medio | Verificar cifras |
| 3 | Contenido único por recinto en cada ficha, más allá del párrafo actual | Alto | Alto | Copy |
| 4 | Decidir qué hacer con "galpón" indexable | Medio | Bajo | Decisión |
| 5 | Diferenciar title y H1 de home contra `/bodegas/` | Medio | Bajo | — |
| 6 | Validar volúmenes y construir `/zona-sur/` | Medio | Alto | Keyword Planner |
| 7 | Páginas por tramo de m² | Medio | Alto | Validación previa |
| 8 | Actualizar Next.js por el aviso de seguridad | — | Bajo | — |

---

## Lo que necesita decisión antes de seguir

1. **Acceso a Search Console.** Sin eso se prioriza a ciegas.
2. **"Galpón" indexable:** ¿se libera `/galpones/` del noindex y se separa la
   landing de Ads, o se mantiene la cobertura actual vía `/bodegas/` y guía?
3. **FAQ de proyecto:** hacen falta cuatro o cinco preguntas únicas por
   recinto. Repetir las mismas en los cinco sería peor que no tenerlas.
