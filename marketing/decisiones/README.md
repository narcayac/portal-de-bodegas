# Decisiones — carruseles de pares "esto o esto"

Cinco pares de opciones, cada uno con el criterio que lo resuelve. Comparte
la familia visual de `../versus/` —pantalla partida, colores planos, sin
foto— pero es otro formato: siete láminas en vez de tres, y la mitad
inferior de cada lámina es blanca.

| Post | Estado |
|---|---|
| Esto o esto — cinco decisiones de bodega | `salida/esto-o-esto-bodega/` |

## La regla del formato

**Ningún par puede tener una respuesta que siempre favorezca a Portal de
Bodegas.** Esto no es escrúpulo: es lo que hace que el formato funcione.

La primera versión de este carrusel traía el par "1.500 m² sin columnas o
1.800 m² con columnas". Falló por dos lados. Primero, todas las naves de la
red son de planta libre —está en `FAQ_GENERAL` de `lib/data.js`—, así que
el par insinuaba que alguna tiene columnas. Y segundo, el criterio siempre
aterrizaba en la opción que ofrecemos. Un par cocinado se nota, y arrastra
la credibilidad de los otros cuatro.

Se reemplazó por "suelo o altura", cuyo criterio sale de la guía
`cuantos-metros-cuadrados-necesita-tu-bodega` y a veces juega en contra.

## Por qué cada par lleva su criterio

Sin la franja de criterio esto es una encuesta: "¿tú de qué lado estás?".
Las encuestas no se guardan. Con el criterio el lector se lleva algo aunque
no conteste, y en B2B el guardado es la señal que más vale —las audiencias
profesionales guardan carruseles a tasa bastante mayor que cualquier otro
formato.

## Estructura

1. **Portada** — pantalla partida con "Esto / esto", y abajo el título.
2. a 6. **Un par por lámina** — las dos opciones arriba en pantalla
   partida, con la "o" al centro; abajo, en blanco, "lo que decide".
3. **Cierre** — navy, y la pregunta de vuelta al lector.

La mitad blanca es deliberada: separa la pregunta (arriba, partida, oscura)
de la respuesta (abajo, unificada, clara).

## El cierre no pide WhatsApp

Pide seguir. Es contenido de mercado, que según el informe de
`../analytics/` llega mayoritariamente a gente que no sigue la cuenta —el
59,9% de las views vienen de no seguidores, casi todas por Explorar. A esa
persona pedirle una conversación de venta es un salto demasiado grande: el
enlace de la bio recibió un clic en noventa días. El WhatsApp queda para el
contenido de propiedad, donde el lector ya está tibio.

## El par de LinkedIn

`salida/<id>/linkedin-post.txt` **no es el caption de este carrusel**: es un
post de texto independiente que toma las mismas cinco decisiones y las
responde largo. Instagram pregunta, LinkedIn responde. Se publican el mismo
día y no se pisan.

Ojo con el alcance: desde la página de empresa ese post va a llegar a poca
gente. Publicado desde un perfil personal rinde bastante más y el texto
sirve igual.

## Cómo generar

```bash
npm i playwright                   # solo la primera vez
../shared/fuentes.sh               # genera ../shared/fonts.css (no versionado)
node build.js                      # renderiza todos los posts
node build.js esto-o-esto-bodega   # solo uno, por id

node ../shared/pdf.js salida/esto-o-esto-bodega esto-o-esto-bodega.pdf
```
