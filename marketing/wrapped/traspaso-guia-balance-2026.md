# Traspaso — material del Wrapped 2026 para la guía de balance anual

Documento de contexto para escribir en otra conversación una guía web de
balance del año en `lib/guias.js`. Todo lo de acá está verificado contra lo
ya publicado; las advertencias del final no son opcionales.

## La tesis

**2026: el año en que las bodegas se arrendaron antes de construirse.**

El precio no se movió y la demanda incluso se desaceleró, pero el 61,5% de
la superficie en obra ya tiene contrato firmado. El problema del mercado
dejó de ser cuánto cuesta y pasó a ser si queda dónde entrar.

## Las cinco cifras del carrusel

| Dato | Valor | Fuente | Período |
|---|---|---|---|
| Precio promedio pedido | 0,148 UF/m² al mes | Cushman & Wakefield | sostenido en 2026 |
| Vacancia centros de bodegaje RM | 3,69% → 3,59% | NAI Sarrà | primer semestre 2026 |
| Vacancia clase A / clase B | 1,21% / 5,95% | NAI Sarrà | primer semestre 2026 |
| Superficie en construcción | 681.932 m², de los cuales 419.632 comprometidos (61,5%) | Cushman & Wakefield | segundo trimestre 2026 |
| Minibodega vs industrial | 31,7% y 0,356 UF/m² contra 3,59% y 0,148 | NAI Sarrà | primer semestre 2026 |
| Cuello de botella | Falta de suelo industrial habilitado | Revista Logistec | octubre 2026 |

## Material que NO entró en el carrusel y sí sirve para una guía

Una guía larga aguanta lo que una lámina no. Esto está verificado al mismo
nivel que lo anterior:

- **El giro de la absorción.** Cushman & Wakefield registró −29.070 m² de
  absorción neta en el primer trimestre y +27.804 m² en el segundo. El
  acumulado a junio quedó en −1.266 m². **Ojo: contradice la guía de
  septiembre** (ver advertencias).
- **Dónde se absorbió.** El submercado Ruta 5 Norte concentró 44.818 m²,
  cerca del 73% de toda la superficie absorbida del semestre, según NAI
  Sarrà. Ya publicado en la guía de octubre, y marcado ahí como corrección
  al informe anterior.
- **Bodegas flex, el formato que creció.** Absorción de 80.114 m² en el
  primer semestre, un alza de 244%, con la vacancia bajando a 9,05% y
  precio pedido entre 0,18 y 0,20 UF/m². **No está publicado en ninguna
  guía** — es el mejor material nuevo disponible.
- **Escala regional.** Santiago marcó un récord de 379 mil m² en
  construcción y se ubica como la quinta ciudad de la región con mayor
  superficie en obra.
- **Proyección.** CBRE proyecta el ingreso de unos 388.000 m² durante 2026.
  Ya publicado en la guía de octubre.
- **Causa estructural.** La escasez de terrenos y las exigencias
  regulatorias están frenando la expansión logística en la capital
  (Revista Logistec, octubre 2026; Buildings).

## Lo que ya está publicado y hay que respetar

Guías del año en `lib/guias.js`: `mercado-bodegas-santiago-agosto-2026`,
`-septiembre-2026`, `-octubre-2026`. La guía nueva debería enlazarlas como
`related` y ellas a la nueva.

Cifras ya publicadas que la guía nueva no puede contradecir:

- **Septiembre**: vacancia "entre 4% y 5% en 2026, tras un peak cercano al
  7% durante 2025" (CBRE, Colliers, C&W). Precio promedio pedido "ronda las
  0,15 UF/m²", 0,147 según el Marketbeat del primer trimestre de C&W. Clase
  B cerrando en torno a 0,12 UF/m² y clase A nueva hasta 0,20 UF/m², ambos
  **valores efectivos**. Y la frase "la absorción se mantuvo positiva".
- **Octubre**: vacancia industrial 3,59%, clase A 1,21%, clase B 5,95% (NAI
  Sarrà, primer semestre). Minibodegas 31,7% a 0,356 UF/m². Promedio de
  mercado 0,148 UF/m² sostenido durante 2026. Ruta 5 Norte con el 73% de la
  absorción.
- **Todas**: el valor propio es 0,13 UF/m² en los cinco recintos, y el
  mercado con ese equipamiento se transa entre 0,12 y 0,18 UF/m².

## Advertencias — esto es lo importante

**1. Las vacancias no son comparables entre consultoras.** Para el mismo
mercado y el mismo semestre hay cifras de 0,3% (C&W, sobre un inventario de
2,74 millones de m²), 3,59% (NAI Sarrà) y 4,2% (C&W, otro corte). No es que
una esté mal: miden universos distintos. **Nunca ponerlas una al lado de la
otra sin explicar la diferencia**, y preferir la serie que ya se publicó —
NAI Sarrà — para mantener continuidad.

**2. La absorción negativa del primer trimestre contradice a septiembre.**
Septiembre publicó "la absorción se mantuvo positiva"; el dato de C&W para
el primer trimestre es −29.070 m². Ninguna es falsa: una habla de tendencia
anual y la otra de un trimestre. Si la guía usa el dato trimestral, **tiene
que explicar el matiz explícitamente**, como hizo la guía de octubre con el
tema del norte. Si no se va a explicar, no se usa.

**3. No mezclar precio pedido con precio efectivo.** Septiembre publicó
valores efectivos (0,12 clase B, hasta 0,20 clase A nueva). Las cifras
trimestrales de C&W son precios pedidos (0,154 clase A, 0,148 clase B).
Puestos juntos sin aclarar parecen inconsistentes.

**4. Los datos duros llegan al primer semestre de 2026.** No hay tercer
trimestre publicado accesible. Una guía de balance anual tiene que
declararlo, igual que lo hace la portada del carrusel.

**5. No se accedió a los informes originales.** Todas las cifras provienen
de la cobertura de prensa especializada de los reportes de NAI Sarrà y
Cushman & Wakefield — agendalogistica.cl, g5noticias.cl, revistalogistec.com,
diarioestrategia.cl, buildings.company. La red de la sesión bloquea los
medios chilenos, así que no se pudo verificar en el documento fuente. **El
61,5% conviene confirmarlo en el Marketbeat del segundo trimestre antes de
publicar**, porque es el dato que sostiene la tesis y es el único que no
estaba publicado antes.

**6. No prometer cadencia mensual.** Se publicaron informes de agosto,
septiembre y octubre: tres, no todos los meses. La fórmula que se dejó en
las piezas es "Analizamos el mercado industrial de la Región Metropolitana.
Cada cifra, con su fuente." No usar "publicamos lo que encontramos": suena
amateur y está descartado.

## Piezas ya producidas

`marketing/wrapped/salida/wrapped-2026/`: siete láminas, PDF, caption de
Instagram (1.127 caracteres) y post de LinkedIn (1.843). La guía web sería
la pata que falta, y lo normal en esta cuenta es que **la guía se publique
primero y el contenido social la resuma** — así las cifras y las fuentes
viven en un solo lugar.
