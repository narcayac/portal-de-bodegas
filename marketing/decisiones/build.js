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

// Los diagramas se guardan como contenido crudo del SVG: el carrusel y el
// documento los colocan distinto, así que el envoltorio lo pone cada uno.
const diagIG = (contenido) => `
<div style="position:absolute;top:300px;left:50%;transform:translate(-50%,-50%)">
  <svg width="300" height="270" viewBox="0 0 300 270" fill="none">${contenido}</svg>
</div>`;

const diagLI = (contenido) => `
<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)">
  <svg width="200" height="180" viewBox="0 0 300 270" fill="none">${contenido}</svg>
</div>`;

// Suelo: seis bultos a piso, ancho y bajo.
const D_SUELO = (`
  ${[0, 1, 2, 3, 4, 5].map((i) => caja(16 + (i % 3) * 92, 150 + Math.floor(i / 3) * 56, 76, 46, i < 3)).join("")}
  <line x1="6" y1="256" x2="294" y2="256" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);

// Altura: los mismos seis bultos apilados, con los largueros del rack.
const D_ALTURA = (`
  ${[0, 1, 2, 3, 4, 5].map((i) => caja(92 + (i % 2) * 62, 38 + Math.floor(i / 2) * 72, 54, 46, i < 2)).join("")}
  ${[0, 1, 2].map((i) => `<line x1="80" y1="${90 + i * 72}" x2="220" y2="${90 + i * 72}" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`).join("")}
  <line x1="80" y1="30" x2="80" y2="256" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="220" y1="30" x2="220" y2="256" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="6" y1="256" x2="294" y2="256" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);

// Plazo largo: una barra continua.
const D_PLAZO_LARGO = (`
  <rect x="16" y="112" width="268" height="52" rx="4" fill="#fff"/>
  <line x1="16" y1="196" x2="284" y2="196" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="16" y1="186" x2="16" y2="206" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <line x1="284" y1="186" x2="284" y2="206" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`);

// Plazo corto: tres tramos con espacio entre medio.
const D_PLAZO_CORTO = (`
  ${[0, 1, 2].map((i) => `<rect x="${16 + i * 94}" y="112" width="74" height="52" rx="4"
     fill="${i === 0 ? "#fff" : "none"}" stroke="#fff" stroke-width="3.4"/>`).join("")}
  ${[0, 1, 2].map((i) => `<line x1="${16 + i * 94}" y1="196" x2="${90 + i * 94}" y2="196"
     stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`).join("")}`);

// Cliente: muchos destinos dispersos alrededor de un punto.
const D_CLIENTE = (`
  <circle cx="150" cy="138" r="21" fill="#fff"/>
  ${[[52, 58], [248, 64], [38, 196], [252, 200], [150, 36], [150, 244]].map(
    ([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#fff" stroke-width="3.4"/>
      <line x1="150" y1="138" x2="${x}" y2="${y}" stroke="#fff" stroke-width="2.6"
        stroke-dasharray="7 7" stroke-linecap="round"/>`).join("")}`);

// Ruta: un eje recto y el recinto colgando de él.
const D_RUTA = (`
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
      : mitadPlana(C.slate, diagIG(par.a.diagrama), "izq") +
        mitadPlana(C.navy, diagIG(par.b.diagrama), "der");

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

// ── Documento de LinkedIn ─────────────────────────────────────────────────────
// Mismo contenido, otro tratamiento. Instagram pregunta; LinkedIn entrega la
// herramienta: cada decisión como ficha con sus dos ramas ("si pasa esto,
// entonces aquello"). Sin pantalla partida y sin la "o" — si fuera la misma
// pieza con otro logo, no habría razón para publicar las dos.
// Las ramas van en panel y no sueltas sobre el fondo: a texto pelado la ficha
// dejaba un hueco muerto al medio de la lámina.
const rama = (etiqueta, cond, luego) => `
<div style="background:rgba(255,255,255,.055);border-left:4px solid ${C.blue};
  padding:24px 30px 26px;margin-top:26px">
  <div style="font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:20px;
    letter-spacing:.2em;text-transform:uppercase;color:${C.blueLight}">${etiqueta}</div>
  <div style="font-family:Inter,sans-serif;font-weight:400;font-size:31px;line-height:1.32;
    color:#fff;margin-top:14px">${cond}</div>
  <div style="font-family:Inter,sans-serif;font-weight:300;font-size:28px;line-height:1.36;
    color:${C.blueLight};margin-top:14px">&rarr;&nbsp; ${luego}</div>
</div>`;

const liPortada = (p, total) =>
  shell(`
<div class="slide">
  <img src="${photo(p.portada.id, p.portada.n)}" style="position:absolute;inset:0;
    width:100%;height:100%;object-fit:cover;object-position:${p.portada.pos}">
  <div style="position:absolute;inset:0;background:${C.navy};opacity:.68"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(to top,
    ${C.navy}f5 0%, ${C.navy}cc 32%, ${C.navy}66 60%, transparent 86%)"></div>
  <div style="position:absolute;left:72px;right:72px;top:420px">
    <div class="eyebrow">Gu&iacute;a de criterios</div>
    <div class="rule"></div>
    <h1 style="font-size:72px">Cinco decisiones<br>antes de arrendar<br>una bodega</h1>
    <div class="sub" style="margin-top:30px">
      Ninguna tiene respuesta universal. Todas tienen un criterio que las resuelve.
    </div>
  </div>
  ${brandRow(true, `1 / ${total}`)}
</div>`);

// Banda visual superior. Misma lógica de ritmo que el carrusel: foto donde la
// imagen es el argumento, diagrama donde no. Sin ella las cinco fichas se ven
// iguales entre sí, que fue el reparo de la primera versión.
const BANDA = 330;

const bandaLI = (par) => {
  const mitad = (contenido, lado) => `
    <div style="position:absolute;top:0;${lado === "izq" ? "left:0" : "left:540px"};
      width:540px;height:${BANDA}px;overflow:hidden;${
        par.tipo === "diagrama" ? `background:${lado === "izq" ? C.slate : C.navy}` : ""
      }">${contenido}</div>`;

  const foto = (f) => `
    <img src="${photo(f.id, f.n)}" style="position:absolute;inset:0;width:100%;height:100%;
      object-fit:cover;object-position:${f.pos}">
    <div style="position:absolute;inset:0;background:${C.navy};opacity:.34"></div>`;

  return (
    (par.tipo === "foto"
      ? mitad(foto(par.a.foto), "izq") + mitad(foto(par.b.foto), "der")
      : mitad(diagLI(par.a.diagrama), "izq") + mitad(diagLI(par.b.diagrama), "der")) +
    `<div style="position:absolute;top:${BANDA}px;left:0;right:0;height:5px;background:${C.blue}"></div>`
  );
};

const liFicha = (par, n, total) =>
  shell(`
<div class="slide">
  <div style="position:absolute;inset:0;background:
    radial-gradient(130% 85% at 16% 0%, #0d2444 0%, ${C.navy} 62%)"></div>
  ${bandaLI(par)}
  <div style="position:absolute;left:72px;right:72px;top:${BANDA + 56}px">
    <div class="eyebrow">Decisi&oacute;n ${String(n - 1).padStart(2, "0")} de 05</div>
    <div class="rule" style="margin:22px 0 28px"></div>
    <h2 style="font-size:44px;margin-top:0">${par.li.pregunta}</h2>
    ${rama("Si", par.li.a.cond, par.li.a.luego)}
    ${rama("Si en cambio", par.li.b.cond, par.li.b.luego)}
    <div style="border-top:1px solid rgba(255,255,255,.18);margin-top:28px;padding-top:22px;
      font-family:Inter,sans-serif;font-weight:300;font-size:22px;line-height:1.42;
      color:rgba(255,255,255,.62)">${par.li.nota}</div>
  </div>
  ${brandRow(true, `${n} / ${total}`)}
</div>`);

const liCierre = (p, total) =>
  shell(`
<div class="slide">
  <img src="${photo(p.cierre.id, p.cierre.n)}" style="position:absolute;inset:0;
    width:100%;height:100%;object-fit:cover;object-position:${p.cierre.pos}">
  <div style="position:absolute;inset:0;background:${C.navy};opacity:.7"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(to top,
    ${C.navy}f5 0%, ${C.navy}cc 32%, ${C.navy}66 60%, transparent 86%)"></div>
  <div style="position:absolute;left:72px;right:72px;top:400px">
    <div class="eyebrow">Portal de Bodegas &middot; San Bernardo</div>
    <div class="rule"></div>
    <h1 style="font-size:62px">&iquest;Cu&aacute;l de las cinco<br>se discute m&aacute;s<br>en tu operaci&oacute;n?</h1>
    <div class="sub" style="margin-top:30px">
      Cinco recintos propios desde 180 m&sup2;, con trato directo con el propietario.
      Seguimos el mercado industrial de la RM y publicamos lo que encontramos.
    </div>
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
    "Seguimos el mercado industrial de la Regi&oacute;n Metropolitana y publicamos lo " +
    "que encontramos, con las fuentes a la vista. S&iacute;guenos para el pr&oacute;ximo informe.",
  pares: [
    {
      tema: "Suelo o altura",
      li: {
        pregunta: "&iquest;M&aacute;s metros cuadrados,<br>o m&aacute;s altura &uacute;til?",
        a: { cond: "Tu carga apila y la rotaci&oacute;n permite racking",
             luego: "La altura rinde m&aacute;s capacidad por peso de arriendo" },
        b: { cond: "Manejas bultos no apilables o de rotaci&oacute;n muy alta",
             luego: "Manda el suelo: necesitas frente de picking, no niveles" },
        nota: "Referencia: 4 a 6 metros de altura libre bastan para bodegaje simple; para racks selectivos, 8 o m&aacute;s.",
      },
      tipo: "diagrama",
      a: { txt: "M&aacute;s metros<br>cuadrados", diagrama: D_SUELO },
      b: { txt: "M&aacute;s altura<br>&uacute;til", diagrama: D_ALTURA },
      criterio:
        "La altura libre bajo cercha define cu&aacute;ntas posiciones de rack montas. Para " +
        "bodegaje simple bastan 4 a 6 metros; para racks selectivos, 8 o m&aacute;s. M&aacute;s " +
        "altura es m&aacute;s capacidad sin pagar m&aacute;s suelo.",
    },
    {
      tema: "Techo o patio",
      li: {
        pregunta: "&iquest;Todo bajo techo,<br>o afuera lo que aguante?",
        a: { cond: "Tu inventario es mercader&iacute;a sensible a la intemperie",
             luego: "Todo bajo techo, y el patio solo para maniobra" },
        b: { cond: "Guardas contenedores, maquinaria, &aacute;ridos o materiales",
             luego: "Esa carga sale al patio y libera bodega para lo que s&iacute; necesita techo" },
        nota: "La pregunta no es cu&aacute;ntos metros necesitas, sino qu&eacute; porcentaje de tu inventario necesita estar bajo techo.",
      },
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
      li: {
        pregunta: "&iquest;Contrato largo con mejor precio,<br>o corto con flexibilidad?",
        a: { cond: "Tu operaci&oacute;n es estable y el volumen es previsible",
             luego: "El plazo largo se paga en mejor canon" },
        b: { cond: "Est&aacute;s creciendo r&aacute;pido o tu demanda es estacional",
             luego: "La flexibilidad vale m&aacute;s que el descuento" },
        nota: "El plazo es la moneda con la que se negocia el canon: estabilidad para el propietario, precio para el arrendatario.",
      },
      tipo: "diagrama",
      a: { txt: "Contrato largo,<br>mejor precio", diagrama: D_PLAZO_LARGO },
      b: { txt: "Contrato corto,<br>m&aacute;s flexible", diagrama: D_PLAZO_CORTO },
      criterio:
        "El plazo es la moneda con la que se negocia el canon. Operaci&oacute;n estable, plazo " +
        "largo. Creciendo r&aacute;pido, la flexibilidad vale m&aacute;s que el descuento.",
    },
    {
      tema: "Hoy o en dos a&ntilde;os",
      li: {
        pregunta: "&iquest;Los metros de hoy,<br>o los que vas a necesitar?",
        a: { cond: "Tu crecimiento es incierto o va a m&aacute;s de tres a&ntilde;os",
             luego: "Arrienda lo de hoy y no pagues metros que no usas" },
        b: { cond: "Tienes un plan de crecimiento con fechas",
             luego: "Conviene el recinto que te deje crecer sin cambiar de direcci&oacute;n" },
        nota: "Mudarse cuesta bastante m&aacute;s que arrendar metros de m&aacute;s durante un tiempo &mdash; pero solo si el crecimiento ocurre.",
      },
      tipo: "foto",
      a: { txt: "Los metros<br>de hoy", foto: { id: "alto-las-acacias", n: 1, pos: "50% 54%" } },
      b: { txt: "Los de dentro<br>de dos a&ntilde;os", foto: { id: "alto-las-acacias", n: 4, pos: "50% 52%" } },
      criterio:
        "Mudarse cuesta m&aacute;s que arrendar metros de m&aacute;s. Pero solo si de verdad " +
        "vas a crecer. La pregunta real es si puedes crecer sin cambiar de direcci&oacute;n.",
    },
    {
      tema: "Cliente o ruta",
      li: {
        pregunta: "&iquest;Cerca del cliente,<br>o cerca de la carretera?",
        a: { cond: "Tu costo est&aacute; en el &uacute;ltimo kil&oacute;metro: despachos chicos y dispersos",
             luego: "Manda la cercan&iacute;a al cliente" },
        b: { cond: "Tu costo est&aacute; en los camiones: recepci&oacute;n consolidada, despacho por volumen",
             luego: "Manda el acceso a ruta" },
        nota: "Cuenta los viajes de cada tipo durante un mes antes de decidir. La intuici&oacute;n suele equivocarse ac&aacute;.",
      },
      tipo: "diagrama",
      a: { txt: "Cerca<br>del cliente", diagrama: D_CLIENTE },
      b: { txt: "Cerca de<br>la carretera", diagrama: D_RUTA },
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

  const render = async (laminas, dir) => {
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < laminas.length; i++) {
      await page.setContent(laminas[i], { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: path.join(dir, `slide-${String(i + 1).padStart(2, "0")}.png`),
      });
    }
  };

  for (const p of posts) {
    const total = p.pares.length + 2;

    // Instagram: carrusel "esto o esto", con ritmo de foto y diagrama.
    const ig = [
      slidePortada(p, total),
      ...p.pares.map((par, i) => slidePar(par, i + 2, total)),
      slideCierre(p, total),
    ];
    await render(ig, path.join(__dirname, "salida", p.id));
    console.log(`✓ Instagram — ${ig.length} láminas en salida/${p.id}/`);

    // LinkedIn: documento de fichas, mismo contenido y otro tratamiento.
    const li = [
      liPortada(p, total),
      ...p.pares.map((par, i) => liFicha(par, i + 2, total)),
      liCierre(p, total),
    ];
    await render(li, path.join(__dirname, "salida", `${p.id}-linkedin`));
    console.log(`✓ LinkedIn  — ${li.length} láminas en salida/${p.id}-linkedin/`);
  }

  await browser.close();
})();
