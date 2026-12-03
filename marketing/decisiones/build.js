#!/usr/bin/env node
// Decisiones — carrusel de pares "esto o esto".
//
// Cinco pares de opciones, cada uno con el criterio que lo resuelve debajo.
// Esa franja de criterio es lo que separa el formato de una encuesta: sin
// ella queda "¿tú de qué lado estás?", que no se guarda.
//
// RITMO: la primera versión eran cinco láminas idénticas de color plano y se
// veía monótona. Ahora alterna foto y diagrama —nunca dos iguales seguidas—
// y la portada y el cierre van a sangre completa. Lo único constante es la
// franja blanca de criterio, que es el espinazo del formato.
//
// Las fotos solo van donde ILUSTRAN de verdad. Ponerle una foto de archivo a
// "contrato largo o corto" sería relleno decorativo, que se nota más que el
// color plano.
//
//   node build.js                      → renderiza todos los posts
//   node build.js esto-o-esto-bodega   → solo uno, por id
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { C, shell, brandRow, photo, chromePath } = require("../shared/brand.js");

const CHROME = chromePath();
const W = 1080;
const H = 1350;
const CORTE = 820; // fin de la zona de pregunta, inicio de la franja blanca
const Y_TEXTO = 560; // altura de las opciones y de la "o", igual en toda lámina

// ── Piezas comunes ────────────────────────────────────────────────────────────
const badgeO = () => `
<div style="position:absolute;top:${Y_TEXTO}px;left:50%;transform:translate(-50%,-50%);
  width:112px;height:112px;border-radius:50%;background:${C.blue};
  display:flex;align-items:center;justify-content:center;border:6px solid #fff;z-index:4">
  <span style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:40px;
    color:#fff;letter-spacing:.02em">O</span>
</div>`;

const pill = (txt) => `
<div style="position:absolute;top:66px;left:50%;transform:translateX(-50%);
  background:#fff;color:${C.navy};font-family:'IBM Plex Mono',monospace;font-weight:600;
  font-size:19px;letter-spacing:.14em;text-transform:uppercase;padding:13px 26px;
  white-space:nowrap;z-index:5">${txt}</div>`;

const textoOpcion = (txt, lado) => `
<div style="position:absolute;top:${Y_TEXTO}px;${lado === "izq" ? "left:56px" : "left:604px"};
  width:420px;transform:translateY(-50%);text-align:center;z-index:3">
  <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:46px;
    color:#fff;line-height:1.14;letter-spacing:-.012em">${txt}</div>
</div>`;

// Mitad con foto: scrim general para que el texto lea en cualquier imagen, y
// un refuerzo inferior donde cae el texto.
const mitadFoto = (src, pos, lado) => `
<div style="position:absolute;top:0;${lado === "izq" ? "left:0" : "left:540px"};
  width:540px;height:${CORTE}px;overflow:hidden">
  <img src="${src}" style="position:absolute;inset:0;width:100%;height:100%;
    object-fit:cover;object-position:${pos}">
  <div style="position:absolute;inset:0;background:${C.navy};opacity:.46"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(to top,
    ${C.navy}e0 0%, ${C.navy}8c 34%, ${C.navy}1a 62%, transparent 86%)"></div>
</div>`;

const mitadPlana = (color, contenido, lado) => `
<div style="position:absolute;top:0;${lado === "izq" ? "left:0" : "left:540px"};
  width:540px;height:${CORTE}px;background:${color};overflow:hidden">${contenido}</div>`;

const criterio = (txt) => `
<div style="position:absolute;top:${CORTE}px;left:0;right:0;bottom:0;background:#fff"></div>
<div style="position:absolute;top:${CORTE + 56}px;left:72px;right:72px">
  <div style="font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:21px;
    letter-spacing:.22em;text-transform:uppercase;color:${C.blue}">Lo que decide</div>
  <div style="width:78px;height:3px;background:${C.blue};margin:20px 0 24px"></div>
  <div style="font-family:Inter,sans-serif;font-weight:300;font-size:30px;line-height:1.44;
    color:${C.navy}">${txt}</div>
</div>`;

// ── Diagramas ─────────────────────────────────────────────────────────────────
// Van donde una foto no diría nada. Son del mismo idioma que los íconos del
// sistema: trazo grueso, relleno sólido, sin degradados.
const caja = (x, y, w, h, relleno) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"
     fill="${relleno ? "#fff" : "none"}" stroke="#fff" stroke-width="3.4"/>`;

const lienzo = (contenido) => `
<div style="position:absolute;top:300px;left:50%;transform:translate(-50%,-50%)">
  <svg width="300" height="270" viewBox="0 0 300 270" fill="none">${contenido}</svg>
</div>`;

// Suelo: seis bultos a piso, ancho y bajo.
const diagSuelo = lienzo(`
  ${[0, 1, 2, 3, 4, 5].map((i) => caja(16 + (i % 3) * 92, 150 + Math.floor(i / 3) * 56, 76, 46, i < 3)).join("")}
  <line x1="6" y1="256" x2="294" y2="256" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);

// Altura: los mismos seis bultos apilados, con los largueros del rack.
const diagAltura = lienzo(`
  ${[0, 1, 2, 3, 4, 5].map((i) => caja(92 + (i % 2) * 62, 38 + Math.floor(i / 2) * 72, 54, 46, i < 2)).join("")}
  ${[0, 1, 2].map((i) => `<line x1="80" y1="${90 + i * 72}" x2="220" y2="${90 + i * 72}" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`).join("")}
  <line x1="80" y1="30" x2="80" y2="256" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="220" y1="30" x2="220" y2="256" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="6" y1="256" x2="294" y2="256" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);

// Plazo largo: una barra continua.
const diagPlazoLargo = lienzo(`
  <rect x="16" y="112" width="268" height="52" rx="4" fill="#fff"/>
  <line x1="16" y1="196" x2="284" y2="196" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="16" y1="186" x2="16" y2="206" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="284" y1="186" x2="284" y2="206" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`);

// Plazo corto: tres tramos con espacio entre medio.
const diagPlazoCorto = lienzo(`
  ${[0, 1, 2].map((i) => `<rect x="${16 + i * 94}" y="112" width="74" height="52" rx="4"
     fill="${i === 0 ? "#fff" : "none"}" stroke="#fff" stroke-width="3.4"/>`).join("")}
  ${[0, 1, 2].map((i) => `<line x1="${16 + i * 94}" y1="196" x2="${90 + i * 94}" y2="196"
     stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`).join("")}`);

// Cliente: muchos destinos dispersos alrededor de un punto.
const diagCliente = lienzo(`
  <circle cx="150" cy="138" r="21" fill="#fff"/>
  ${[[52, 58], [248, 64], [38, 196], [252, 200], [150, 36], [150, 244]].map(
    ([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#fff" stroke-width="3.4"/>
      <line x1="150" y1="138" x2="${x}" y2="${y}" stroke="#fff" stroke-width="2.6"
        stroke-dasharray="7 7" stroke-linecap="round"/>`).join("")}`);

// Ruta: un eje recto y el recinto colgando de él.
const diagRuta = lienzo(`
  <line x1="18" y1="86" x2="282" y2="86" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <line x1="18" y1="112" x2="282" y2="112" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  ${[0, 1, 2, 3, 4].map((i) => `<line x1="${34 + i * 58}" y1="99" x2="${66 + i * 58}" y2="99"
     stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>`).join("")}
  <line x1="150" y1="112" x2="150" y2="176" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <rect x="104" y="176" width="92" height="66" rx="3" fill="#fff"/>`);

// ── Láminas ───────────────────────────────────────────────────────────────────
const slidePortada = (p, total) =>
  shell(`
<div class="slide">
  <img src="${photo(p.portada.id, p.portada.n)}" style="position:absolute;inset:0;
    width:100%;height:${CORTE}px;object-fit:cover;object-position:${p.portada.pos}">
  <div style="position:absolute;top:0;left:0;right:0;height:${CORTE}px;
    background:${C.navy};opacity:.5"></div>
  <div style="position:absolute;top:0;left:0;right:0;height:${CORTE}px;
    background:linear-gradient(to top, ${C.navy}e6 0%, ${C.navy}80 38%, transparent 76%)"></div>
  <div style="position:absolute;top:${Y_TEXTO}px;left:56px;width:420px;
    transform:translateY(-50%);text-align:center;z-index:3">
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:84px;
      color:#fff;letter-spacing:-.02em">Esto</div>
  </div>
  <div style="position:absolute;top:${Y_TEXTO}px;left:604px;width:420px;
    transform:translateY(-50%);text-align:center;z-index:3">
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:84px;
      color:#fff;letter-spacing:-.02em">esto</div>
  </div>
  ${badgeO()}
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
  ${brandRow(false, `1 / ${total}`)}
</div>`);

const slidePar = (par, n, total) => {
  const lados =
    par.tipo === "foto"
      ? mitadFoto(photo(par.a.foto.id, par.a.foto.n), par.a.foto.pos, "izq") +
        mitadFoto(photo(par.b.foto.id, par.b.foto.n), par.b.foto.pos, "der")
      : mitadPlana(C.slate, par.a.diagrama, "izq") + mitadPlana(C.navy, par.b.diagrama, "der");

  return shell(`
<div class="slide">
  ${lados}
  ${pill(`${String(n - 1).padStart(2, "0")} &middot; ${par.tema}`)}
  ${textoOpcion(par.a.txt, "izq")}
  ${textoOpcion(par.b.txt, "der")}
  ${badgeO()}
  ${criterio(par.criterio)}
  ${brandRow(false, `${n} / ${total}`)}
</div>`);
};

const slideCierre = (p, total) =>
  shell(`
<div class="slide">
  <img src="${photo(p.cierre.id, p.cierre.n)}" style="position:absolute;inset:0;
    width:100%;height:100%;object-fit:cover;object-position:${p.cierre.pos}">
  <div style="position:absolute;inset:0;background:${C.navy};opacity:.62"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(to top,
    ${C.navy}f2 0%, ${C.navy}c4 30%, ${C.navy}66 58%, transparent 84%)"></div>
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
// favorezca a Portal de Bodegas. Ver README.
//
// ORDEN: alterna foto y diagrama. No es decorativo — es lo que evita que
// cinco láminas seguidas se vean iguales.
const ESTO_O_ESTO = {
  id: "esto-o-esto-bodega",
  nombre: "Esto o esto — cinco decisiones de bodega",
  kicker: "Esto o esto",
  titulo: "Cinco decisiones<br>que no tienen<br>respuesta obvia",
  bajada: "Y el criterio que resuelve cada una.",
  portada: { id: "el-barrancon", n: 1, pos: "50% 48%" },
  cierre: { id: "bosque-catemito", n: 1, pos: "50% 72%" },
  cierreKicker: "Esto o esto &middot; Cinco decisiones",
  cierreTitulo: "&iquest;En cu&aacute;l no<br>est&aacute;s de acuerdo?",
  cierreSub:
    "Publicamos un informe del mercado industrial de la Regi&oacute;n Metropolitana " +
    "cada mes. S&iacute;guenos para el pr&oacute;ximo.",
  pares: [
    {
      tema: "Suelo o altura",
      tipo: "diagrama",
      a: { txt: "M&aacute;s metros<br>cuadrados", diagrama: diagSuelo },
      b: { txt: "M&aacute;s altura<br>&uacute;til", diagrama: diagAltura },
      criterio:
        "La altura libre bajo cercha define cu&aacute;ntas posiciones de rack montas. Para " +
        "bodegaje simple bastan 4 a 6 metros; para racks selectivos, 8 o m&aacute;s. M&aacute;s " +
        "altura es m&aacute;s capacidad sin pagar m&aacute;s suelo.",
    },
    {
      tema: "Techo o patio",
      tipo: "foto",
      a: { txt: "Todo<br>bajo techo", foto: { id: "acacias-seis", n: 3, pos: "50% 50%" } },
      b: { txt: "Afuera lo<br>que aguante", foto: { id: "bosque-catemito", n: 4, pos: "46% 62%" } },
      criterio:
        "Contenedores, maquinaria, &aacute;ridos y materiales de construcci&oacute;n no " +
        "necesitan techo. Pag&aacute;rselo es pagar por algo que no usan &mdash; y es bodega " +
        "que le quitas a la mercader&iacute;a que s&iacute; lo necesita.",
    },
    {
      tema: "Plazo o libertad",
      tipo: "diagrama",
      a: { txt: "Contrato largo,<br>mejor precio", diagrama: diagPlazoLargo },
      b: { txt: "Contrato corto,<br>m&aacute;s flexible", diagrama: diagPlazoCorto },
      criterio:
        "El plazo es la moneda con la que se negocia el canon. Operaci&oacute;n estable, plazo " +
        "largo. Creciendo r&aacute;pido, la flexibilidad vale m&aacute;s que el descuento.",
    },
    {
      tema: "Hoy o en dos a&ntilde;os",
      tipo: "foto",
      a: { txt: "Los metros<br>de hoy", foto: { id: "alto-las-acacias", n: 1, pos: "50% 54%" } },
      b: { txt: "Los de dentro<br>de dos a&ntilde;os", foto: { id: "alto-las-acacias", n: 4, pos: "50% 52%" } },
      criterio:
        "Mudarse cuesta m&aacute;s que arrendar metros de m&aacute;s. Pero solo si de verdad " +
        "vas a crecer. La pregunta real es si puedes crecer sin cambiar de direcci&oacute;n.",
    },
    {
      tema: "Cliente o ruta",
      tipo: "diagrama",
      a: { txt: "Cerca<br>del cliente", diagrama: diagCliente },
      b: { txt: "Cerca de<br>la carretera", diagrama: diagRuta },
      criterio:
        "Si tu costo est&aacute; en el &uacute;ltimo kil&oacute;metro, manda el cliente. Si " +
        "est&aacute; en los camiones que entran y salen, manda la ruta. Cuenta los viajes de " +
        "cada tipo antes de decidir.",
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
      slidePortada(p, total),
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
