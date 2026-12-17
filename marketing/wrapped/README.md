# Wrapped — resumen anual del mercado

Formato de diciembre: una cifra por lámina, el año del mercado industrial
en cinco números. Hereda el idioma de `../informes/` —cabecera, fuente al
pie por lámina, cifra grande— pero invierte la jerarquía: acá el número
**es** la lámina y el texto lo interpreta.

| Post | Estado |
|---|---|
| Wrapped 2026 | `salida/wrapped-2026/` |

## La regla que define este formato

**Ninguna cifra puede contradecir lo que ya se publicó en `lib/guias.js`.**

Un resumen anual se lee junto a los informes mensuales del mismo año. Si una
cifra no calza, el lector no concluye que la nueva es mejor: concluye que no
hay que creerle a ninguna.

En la primera versión se cayeron tres láminas por esto:

1. **El sur como motor de la absorción.** Cushman & Wakefield atribuye la
   absorción del segundo trimestre a los submercados Sur y Norponiente. Pero
   el informe de octubre ya había publicado, y marcado como corrección
   explícita, que el submercado Ruta 5 Norte concentró cerca del 73% de la
   absorción del semestre según NAI Sarrà. Publicarlo habría contradicho una
   corrección propia de seis semanas antes.
2. **La vacancia de Cushman (3,83% y 0,29% clase A).** Octubre publicó las
   de NAI Sarrà: 3,59% general y 1,21% clase A. Son universos distintos;
   usar las otras habría hecho ver las publicadas como equivocadas.
3. **La absorción negativa del primer trimestre (−29.070 m²).** Septiembre
   publicó que "la absorción se mantuvo positiva". Ninguna es falsa —una es
   tendencia anual y la otra un trimestre— pero el contraste se vería mal.

También se descartó el desglose de precio por clase: septiembre publicó
valores **efectivos** (clase B cerrando en 0,12, clase A hasta 0,20) y las
cifras del segundo trimestre son **pedidos**.

Antes de armar un Wrapped nuevo, leer las guías de mercado del año y cotejar
cifra por cifra.

## No prometer una cadencia que no existe

El cierre decía "seguimos el mercado todos los meses". Se publicaron informes
de agosto, septiembre y octubre: tres, no todos. En una pieza cuyo argumento
entero es el rigor de las cifras, una sobrepromesa en la última lámina se
lleva puesto lo anterior.

La fórmula no debe comprometer frecuencia. La primera versión decía
*"publicamos lo que encontramos"*, que Nati descartó por sonar amateur: da la
imagen de alguien que tropieza con los datos, no de alguien que los analiza.
La fórmula vigente es *"Analizamos el mercado industrial de la Región
Metropolitana. Cada cifra, con su fuente."* Se corrigió también en
`../decisiones/` y `../calendario/`, que arrastraban la frase anterior.

La lámina de cierre pasó además de ser un CTA genérico a dejar una
conclusión —qué significa el año para 2027—, con el seguimiento colgando de
ahí. Una última lámina que solo pide seguir desperdicia el único momento en
que el lector ya recorrió todo el argumento.

## El ritmo

Alterna foto, blanco y navy, y no repite dos láminas iguales seguidas:
foto, blanco, navy, blanco, navy, foto, navy. Es la misma lección de
`../decisiones/`: un carrusel de siete láminas con el mismo tratamiento se
ve monótono por bueno que sea el contenido.

La lámina de "6 de cada 10 m²" lleva los diez bloques **en una sola fila**.
En dos filas de cinco, la primera queda completa y se lee como "todos", que
es lo contrario del dato.

## Declarar el corte

Los datos duros llegan al primer semestre de 2026; no hay tercer trimestre
publicado accesible. La portada lo dice: *"con datos publicados hasta el
primer semestre de 2026"*. Un resumen anual que en realidad cubre medio año
y no lo declara es un problema de credibilidad, no de diseño.

Las cifras provienen de la cobertura de prensa especializada de los informes
de NAI Sarrà y Cushman & Wakefield; no se accedió a los documentos
originales porque la red de la sesión bloquea los medios chilenos. Conviene
confirmar el 61,5% en el Marketbeat antes de publicar.

## Cómo generar

```bash
../shared/fuentes.sh      # genera ../shared/fonts.css (no versionado)
node build.js             # → salida/wrapped-2026/

node ../shared/pdf.js salida/wrapped-2026 wrapped-2026.pdf
```
