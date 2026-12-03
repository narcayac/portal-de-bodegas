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

1. **Portada** — foto a sangre con "Esto / esto" encima, y abajo el título.
2. a 6. **Un par por lámina** — las dos opciones arriba, con la "o" al
   centro; abajo, en blanco, "lo que decide".
3. **Cierre** — foto a sangre y la pregunta de vuelta al lector.

La mitad blanca es deliberada: separa la pregunta (arriba, oscura) de la
respuesta (abajo, unificada, clara). Es lo único constante entre láminas.

## El ritmo: foto, diagrama, foto, diagrama

La primera versión eran cinco láminas idénticas de color plano, cambiando
solo las palabras. Se veía monótona y con razón.

Ahora **la zona de pregunta alterna foto y diagrama, y nunca se repite dos
láminas seguidas**. Con portada y cierre a sangre completa, la secuencia de
las siete queda: foto, diagrama, foto, diagrama, foto, diagrama, foto.

Eso obliga a un detalle de orden: hay dos pares con foto y tres con
diagrama, así que **el carrusel tiene que abrir con un par de diagrama**.
Si se abre con foto, los dos diagramas sobrantes quedan pegados al final.
Si se agrega o quita un par, hay que rehacer la cuenta.

### Fotos solo donde ilustran

"Techo o patio" tiene foto porque hay una imagen de carga a la intemperie y
otra de nave techada: la foto *es* el argumento. "Contrato largo o corto" no
tiene foto porque ninguna imagen del banco dice eso, y ponerle una de
archivo sería relleno decorativo — que se nota más que el color plano.

Los diagramas son del mismo idioma que los íconos del sistema: trazo
grueso, relleno sólido, sin degradados.

## El cierre no pide WhatsApp

Pide seguir. Es contenido de mercado, que según el informe de
`../analytics/` llega mayoritariamente a gente que no sigue la cuenta —el
59,9% de las views vienen de no seguidores, casi todas por Explorar. A esa
persona pedirle una conversación de venta es un salto demasiado grande: el
enlace de la bio recibió un clic en noventa días. El WhatsApp queda para el
contenido de propiedad, donde el lector ya está tibio.

## Dos piezas, un contenido

`build.js` produce **dos salidas distintas del mismo contenido**:

| Carpeta | Para | Tratamiento |
|---|---|---|
| `salida/<id>/` | Instagram | Carrusel "esto o esto": pantalla partida, la "o" al centro, ritmo de foto y diagrama |
| `salida/<id>-linkedin/` | LinkedIn | Documento de fichas: cada decisión con sus dos ramas (*si pasa esto, entonces aquello*) y la nota de criterio |

**Instagram pregunta; LinkedIn entrega la herramienta.** Esa es la diferencia
que justifica publicar las dos: si fueran la misma pieza con otro logo, no
habría razón para hacerlo. El de LinkedIn es una ficha aplicable a la propia
operación, que es lo que se guarda en esa plataforma.

Las ramas van en panel y no sueltas sobre el fondo: a texto pelado la ficha
dejaba un hueco muerto al medio.

**El documento también lleva ritmo.** La primera versión tenía las cinco
fichas idénticas y se veía tan monótona como el carrusel antes de las fotos.
Ahora cada ficha abre con una banda visual de 330 px —foto o diagrama, los
mismos del carrusel y en el mismo orden—, así que la secuencia completa
alterna igual: foto, diagrama, foto, diagrama, foto, diagrama, foto.

## La voz es siempre tú

Ni en Instagram ni en LinkedIn se habla de usted. Una versión del post se
escribió en usted con el argumento de que el lector de LinkedIn es más
senior; es un error: rompe la voz del resto de las piezas y suena a otra
empresa. Tú en todo, en las láminas y en el texto.

Ojo con el alcance: desde la página de empresa esto va a llegar a poca
gente. Publicado desde un perfil personal rinde bastante más, y tanto el
documento como el texto sirven igual.

El texto que acompaña al documento está en
`salida/<id>-linkedin/texto-del-post.txt`.

## Cómo generar

```bash
npm i playwright                   # solo la primera vez
../shared/fuentes.sh               # genera ../shared/fonts.css (no versionado)
node build.js                      # renderiza todos los posts
node build.js esto-o-esto-bodega   # solo uno, por id

node ../shared/pdf.js salida/esto-o-esto-bodega esto-o-esto-bodega.pdf
```
