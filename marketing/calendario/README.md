# Calendario — el diciembre operativo

Secuela del Wrapped, no repetición. El Wrapped dijo **qué pasó** en 2026; esta
pieza dice **qué hacer** con eso, y sólo tiene sentido en diciembre.

```
node build.js
```

Genera dos versiones:

- `salida/diciembre-operativo/` — 8 láminas 1080×1350 para carrusel de Instagram
- `salida/diciembre-operativo-linkedin/` — 6 láminas + PDF para documento de LinkedIn

## Las reglas que gobiernan esta pieza

**Ninguna cifra puede contradecir lo ya publicado.** Las tres que se usan —1,21%
de vacancia clase A, 61,5% / 6 de cada 10 m² comprometidos, 3,59% general— están
en la guía de balance 2026, ya en producción. Es la misma regla que costó tres
láminas en el Wrapped.

**No se inventa una estadística sobre enero.** No existe un dato publicado de
cuánto se detiene el mercado en enero. Lo que sí se puede decir es lo observable
—vacaciones, equipos reducidos, obras detenidas— y se dice como observación. La
lámina de LinkedIn lo deja explícito: *"No es un dato de mercado, es el
calendario."*

**Ninguna lámina puede favorecernos siempre.** Por eso existe la lámina 6 en
Instagram y la 5 en LinkedIn: *cuándo no conviene apurarse*. Sin ella la pieza es
venta por urgencia, que es exactamente lo contrario de "las fuentes a la vista".
Es la misma regla que nos obligó a cambiar el par 2 de "esto o esto".

**Ritmo en Instagram:** foto, diagrama, cifra, foto, diagrama, lámina clara, foto.
Nunca dos láminas del mismo tipo seguidas.

**LinkedIn no es la misma pieza.** Cinco láminas en vez de siete, con banda de
dato a la izquierda y desarrollo a la derecha: la audiencia es el jefe de
operaciones que ya sabe qué es la vacancia, lee más texto y quiere el
razonamiento, no el gancho. Las dos columnas comparten centro vertical.

**Nunca "usted".** En LinkedIn se tutea siempre.

## Textos

- `salida/diciembre-operativo/instagram-caption.txt`
- `salida/diciembre-operativo-linkedin/texto-del-post.txt`
- `salida/diciembre-operativo-linkedin/primer-comentario.txt` — el enlace a la
  guía va en el primer comentario, no en el cuerpo: en LinkedIn un enlace en el
  post reduce el alcance.

## Correcciones aplicadas el 17 de diciembre

**El texto no puede ir sobre la foto.** La primera versión ponía los titulares
encima de la imagen con un degradado detrás. Nati lo rechazó por ilegible, y
tenía razón: en la lámina 4 el título blanco caía sobre cielo despejado y sobre
una nave blanca. Un degradado no resuelve esto, porque depende de qué haya en la
foto. Ahora la foto ocupa una banda con borde duro y **todo el texto va sobre
navy sólido**. Afecta a las láminas 1, 4 y 7 de Instagram y la 1 de LinkedIn.

**"Publicamos lo que encontramos" queda descartado.** Suena amateur. La fórmula
vigente es *"Analizamos el mercado industrial de la Región Metropolitana. Cada
cifra, con su fuente."* Se corrigió también en `../wrapped/` y `../decisiones/`,
que arrastraban la frase.

Las dos reglas quedaron en el `CLAUDE.md` del repositorio para que no se vuelvan
a perder entre conversaciones.

## Segunda corrección del 18 de diciembre

**La línea de autoridad sale de las láminas.** El cierre decía "Analizamos el
mercado industrial de la Región Metropolitana. Cada cifra, con su fuente." Esa
frase es correcta, pero en la lámina ocupa espacio sin decir nada nuevo: quien
llegó hasta el final ya vio las fuentes al pie de cada cifra. **Vive en el
caption, no en la pieza.**

**Cada versión cierra con una lámina de CTA.** Instagram pasa de 7 a 8 láminas y
LinkedIn de 5 a 6. La lámina de CTA tiene poco texto a propósito: una pregunta
corta —"¿Marzo es tu fecha?"—, una línea de respaldo y **una sola acción**.
WhatsApp en Instagram, el dominio en LinkedIn, donde la conversación empieza en
el post y no en el teléfono.

El cierre argumental sigue siendo la lámina anterior. La de CTA no argumenta:
sólo da dónde golpear.

## Tercera corrección del 18 de diciembre

**Instagram tenía densidad de LinkedIn.** La pieza se escribió una vez y se
adaptó el formato, no el contenido: cada lámina llevaba titular, párrafo de
apoyo, línea de conclusión y, en la de "cuándo no apurarse", una descripción
bajo cada viñeta. Eso funciona en un documento de LinkedIn, que se lee; no en un
carrusel de Instagram, que se desliza.

Instagram se reescribió con **una idea por lámina**: el titular es el contenido
y el desarrollo vive en el caption. Medido sobre las láminas renderizadas
—incluyendo cabecera, fuente y fila de marca, igual en ambas versiones—:

| | Palabras |
|---|---:|
| Instagram, versión anterior | 455 |
| **Instagram, versión actual** | **190** |
| LinkedIn (sin cambios) | 470 |

LinkedIn quedó igual a propósito. Son 2,5 veces más texto que Instagram, y está
bien: es otra audiencia y otro gesto de lectura.

## Los captions no repiten las láminas

Una vez que las láminas llevan los titulares, el caption tiene otro trabajo:
explicar el mecanismo y hablarle a quien lo está viviendo. Si repite las
mismas frases, sobra.

**Instagram** abre con la situación, no con el dato: *"Nadie quiere ver bodegas
en diciembre."* Explica qué se siente buscar con 1,21% disponible —visitas
cuatro recintos, tres no sirven, el que servía se arrendó la semana pasada— y
aclara de entrada que **no estamos diciendo que el precio vaya a subir**: en
2026 no se movió. Eso es importante, porque sin esa aclaración la pieza se lee
como urgencia inventada.

**LinkedIn** entra por otro lado completamente distinto al del documento: en
logística se planifica todo con lead time menos el metro cuadrado. El dato de
mercado sostiene el argumento, pero el tema es de planificación, no de mercado.

Las dos versiones terminan con una pregunta real, no retórica.

**Hashtags.** Tres en LinkedIn, al final y en línea aparte. Los posts anteriores
usaban cuatro o cinco; LinkedIn ya no usa hashtags para distribuir en el feed, así
que a partir de cierto número sólo agregan ruido. Se eligen los que calzan con el
ángulo del post, no los de siempre: acá, los tres de planificación y cadena de
suministro. En Instagram sí siguen sirviendo y se mantienen seis.
