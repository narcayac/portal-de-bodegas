#!/usr/bin/env node
// Decisiones — carrusel de pares "esto o esto".
//
// Comparte la familia visual de ../versus/ (pantalla partida, colores planos,
// sin foto) pero es otro formato: cinco pares en vez de una comparación, y
// cada par trae debajo el criterio que lo resuelve.
//
// Esa franja de criterio es lo que separa el formato de una encuesta. Sin
// ella queda "¿tú de qué lado estás?", que no se guarda. Con ella el lector
// se lleva algo aunque no conteste, y el guardado es la señal que importa
// en B2B.
//
//   node build.js                      → renderiza todos los posts
//   node build.js esto-o-esto-bodega   → solo uno, por id
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { C, shell, brandRow, chromePath } = require("../shared/brand.js");

const CHROME = chromePath();
const W = 1080;
const H = 1350;
const CORTE = 820; // donde termina la pantalla partida y empieza el criterio

// ── Piezas ────────────────────────────────────────────────────────────────────
const partida = () => `
  <div style="position:absolute;top:0;left:0;width:540px;height:${CORTE}px;background:${C.slate}"></div>
  <div style="position:absolute;top:0;left:540px;width:540px;height:${CORTE}px;background:${C.navy}"></div>`;

// La "o" central: mismo gesto que el badge VS de ../versus/, con la letra
// que corresponde a este formato.
const badgeO = (y) => `
<div style="position:absolute;top:${y}px;left:50%;transform:translate(-50%,-50%);
  width:112px;height:112px;border-radius:50%;background:${C.blue};
  display:flex;align-items:center;justify-content:center;border:6px solid #fff;z-index:2">
  <span style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:40px;
    color:#fff;letter-spacing:.02em">O</span>
</div>`;

const pill = (txt) => `
<div style="position:absolute;top:66px;left:50%;transform:translateX(-50%);
  background:#fff;color:${C.navy};font-family:'IBM Plex Mono',monospace;font-weight:600;
  font-size:19px;letter-spacing:.14em;text-transform:uppercase;padding:13px 26px;
  white-space:nowrap;z-index:3">${txt}</div>`;

const opcion = (txt, lado) => `
<div style="position:absolute;top:${Math.round(CORTE / 2)}px;${lado === "izq" ? "left:60px;width:420px" : "left:600px;width:420px"};
  transform:translateY(-50%);text-align:center">
  <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:48px;
    color:#fff;line-height:1.14;letter-spacing:-.012em">${txt}</div>
</div>`;

// La franja de criterio va en blanco: separa visualmente la pregunta (arriba,
// partida, oscura) de la respuesta (abajo, unificada, clara).
const criterio = (txt) => `
<div style="position:absolute;top:${CORTE}px;left:0;right:0;bottom:0;background:#fff"></div>
<div style="position:absolute;top:${CORTE + 56}px;left:72px;right:72px">
  <div style="font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:21px;
    letter-spacing:.22em;text-transform:uppercase;color:${C.blue}">Lo que decide</div>
  <div style="width:78px;height:3px;background:${C.blue};margin:20px 0 24px"></div>
  <div style="font-family:Inter,sans-serif;font-weight:300;font-size:30px;line-height:1.44;
    color:${C.navy}">${txt}</div>
</div>`;

// ── Láminas ───────────────────────────────────────────────────────────────────
const slidePortada = (p) =>
  shell(`
<div class="slide">
  ${partida()}
  ${badgeO(Math.round(CORTE / 2))}
  <div style="position:absolute;top:${Math.round(CORTE / 2)}px;left:60px;width:420px;
    transform:translateY(-50%);text-align:center">
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:86px;
      color:#fff;letter-spacing:-.02em">Esto</div>
  </div>
  <div style="position:absolute;top:${Math.round(CORTE / 2)}px;left:600px;width:420px;
    transform:translateY(-50%);text-align:center">
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:86px;
      color:#fff;letter-spacing:-.02em">esto</div>
  </div>
  <div style="position:absolute;top:${CORTE}px;left:0;right:0;bottom:0;background:#fff"></div>
  <div style="position:absolute;top:${CORTE + 52}px;left:72px;right:72px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:21px;
      letter-spacing:.22em;text-transform:uppercase;color:${C.blue}">${p.kicker}</div>
    <div style="width:78px;height:3px;background:${C.blue};margin:20px 0 24px"></div>
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:52px;
      color:${C.navy};line-height:1.1;letter-spacing:-.015em">${p.titulo}</div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:28px;line-height:1.42;
      color:${C.slate};margin-top:20px">${p.bajada}</div>
  </div>
  ${brandRow(false, `1 / ${p.pares.length + 2}`)}
</div>`);

const slidePar = (par, n, total) =>
  shell(`
<div class="slide">
  ${partida()}
  ${pill(`${String(n - 1).padStart(2, "0")} &middot; ${par.tema}`)}
  ${opcion(par.a, "izq")}
  ${opcion(par.b, "der")}
  ${badgeO(Math.round(CORTE / 2))}
  ${criterio(par.criterio)}
  ${brandRow(false, `${n} / ${total}`)}
</div>`);

const slideCierre = (p, total) =>
  shell(`
<div class="slide">
  <div style="position:absolute;inset:0;background:
    radial-gradient(120% 80% at 50% 0%, #0d2444 0%, ${C.navy} 62%)"></div>
  <div style="position:absolute;left:72px;right:72px;top:400px">
    <div class="eyebrow">${p.cierreKicker}</div>
    <div class="rule"></div>
    <h1 style="font-size:66px">${p.cierreTitulo}</h1>
    <div class="sub" style="margin-top:30px">${p.cierreSub}</div>
  </div>
  ${brandRow(true, `${total} / ${total}`)}
</div>`);

// ── Contenido ─────────────────────────────────────────────────────────────────
// REGLA DEL FORMATO: ningún par puede tener una respuesta que siempre
// favorezca a Portal de Bodegas. Un par cocinado se nota y arrastra la
// credibilidad de los otros cuatro. Ver README.
const ESTO_O_ESTO = {
  id: "esto-o-esto-bodega",
  nombre: "Esto o esto — cinco decisiones de bodega",
  kicker: "Esto o esto",
  titulo: "Cinco decisiones<br>que no tienen<br>respuesta obvia",
  bajada: "Y el criterio que resuelve cada una.",
  cierreKicker: "Esto o esto &middot; Cinco decisiones",
  cierreTitulo: "&iquest;En cu&aacute;l no<br>est&aacute;s de acuerdo?",
  cierreSub:
    "Publicamos un informe del mercado industrial de la Regi&oacute;n Metropolitana " +
    "cada mes. S&iacute;guenos para el pr&oacute;ximo.",
  pares: [
    {
      tema: "Techo o patio",
      a: "Todo<br>bajo techo",
      b: "Afuera lo<br>que aguante",
      criterio:
        "Contenedores, maquinaria, &aacute;ridos y materiales de construcci&oacute;n no " +
        "necesitan techo. Pag&aacute;rselo es pagar por algo que no usan &mdash; y es bodega " +
        "que le quitas a la mercader&iacute;a que s&iacute; lo necesita.",
    },
    {
      tema: "Suelo o altura",
      a: "M&aacute;s metros<br>cuadrados",
      b: "M&aacute;s altura<br>&uacute;til",
      criterio:
        "La altura libre bajo cercha define cu&aacute;ntas posiciones de rack montas. Para " +
        "bodegaje simple bastan 4 a 6 metros; para racks selectivos, 8 o m&aacute;s. M&aacute;s " +
        "altura es m&aacute;s capacidad sin pagar m&aacute;s suelo.",
    },
    {
      tema: "Cliente o ruta",
      a: "Cerca<br>del cliente",
      b: "Cerca de<br>la carretera",
      criterio:
        "Si tu costo est&aacute; en el &uacute;ltimo kil&oacute;metro, manda el cliente. Si " +
        "est&aacute; en los camiones que entran y salen, manda la ruta. Cuenta los viajes de " +
        "cada tipo antes de decidir.",
    },
    {
      tema: "Plazo o libertad",
      a: "Contrato largo,<br>mejor precio",
      b: "Contrato corto,<br>m&aacute;s flexible",
      criterio:
        "El plazo es la moneda con la que se negocia el canon. Operaci&oacute;n estable, plazo " +
        "largo. Creciendo r&aacute;pido, la flexibilidad vale m&aacute;s que el descuento.",
    },
    {
      tema: "Hoy o en dos a&ntilde;os",
      a: "Los metros<br>de hoy",
      b: "Los de dentro<br>de dos a&ntilde;os",
      criterio:
        "Mudarse cuesta m&aacute;s que arrendar metros de m&aacute;s. Pero solo si de verdad " +
        "vas a crecer. La pregunta real es si puedes crecer sin cambiar de direcci&oacute;n.",
    },
  ],
};

const TODOS = [ESTO_O_ESTO];

// ── Render ────────────────────────────────────────────────────────────────────
(async () => {
  const filtro = process.argv[2];
  const posts = filtro ? TODOS.filter((p) => p.id === filtro) : TODOS;
  if (!posts.length) {
    console.error(`No hay post con id "${filtro}". Disponibles: ${TODOS.map((p) => p.id).join(", ")}`);
    process.exit(1);
  }

  const browser = await chromium.launch({ executablePath: CHROME });
  const page = await browser.newPage({ viewport: { width: W, height: H } });

  for (const p of posts) {
    const total = p.pares.length + 2;
    const laminas = [
      slidePortada(p),
      ...p.pares.map((par, i) => slidePar(par, i + 2, total)),
      slideCierre(p, total),
    ];
    const dir = path.join(__dirname, "salida", p.id);
    fs.mkdirSync(dir, { recursive: true });

    for (let i = 0; i < laminas.length; i++) {
      await page.setContent(laminas[i], { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: path.join(dir, `slide-${String(i + 1).padStart(2, "0")}.png`),
      });
    }
    console.log(`✓ ${p.nombre} — ${laminas.length} láminas en salida/${p.id}/`);
  }

  await browser.close();
})();
