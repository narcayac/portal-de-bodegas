#!/usr/bin/env node
// Wrapped — resumen anual del mercado, una cifra por lámina.
//
// Hereda el idioma de ../informes/ (cabecera, fuente al pie por lámina, cifra
// grande) pero invierte la jerarquía: acá el número ES la lámina, y el texto
// lo interpreta. Es el formato de diciembre y solo sirve en diciembre.
//
// REGLA DE ESTE FORMATO: ninguna cifra puede contradecir lo ya publicado en
// lib/guias.js. Ver README — se cayeron tres láminas por esto.
//
//   node build.js            → salida/wrapped-2026/
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { C, shell, brandRow, photo, chromePath } = require("../shared/brand.js");

const CHROME = chromePath();
const W = 1080;
const H = 1350;
const TOTAL = 7;

// ── Piezas ────────────────────────────────────────────────────────────────────
const cabecera = (oscura) => `
<div style="position:absolute;left:0;top:0;width:${W}px;height:92px;
  background:${oscura ? "rgba(255,255,255,.08)" : C.navy};
  border-bottom:3px solid ${C.blue}">
  <div style="position:absolute;left:72px;top:34px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:23px;letter-spacing:.2em;color:#fff">2026 WRAPPED</div>
  <div style="position:absolute;right:72px;top:34px;font-family:'IBM Plex Mono',monospace;
    font-weight:500;font-size:23px;letter-spacing:.2em;color:${C.blueLight}">MERCADO DE BODEGAS</div>
</div>`;

// La atribución no es letra chica: es parte de lo que se publica.
const fuente = (txt, oscura) => `
<div style="position:absolute;left:72px;right:72px;top:1148px;height:1px;
  background:${oscura ? "rgba(255,255,255,.22)" : C.border}"></div>
<div style="position:absolute;left:72px;right:72px;top:1168px;font-family:'IBM Plex Mono',monospace;
  font-weight:500;font-size:22px;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;
  overflow:hidden;color:${oscura ? "rgba(255,255,255,.6)" : C.slate}">Fuente: ${txt}</div>`;

const rotulo = (txt, oscura) => `
<div style="position:absolute;left:72px;top:150px;font-family:'IBM Plex Mono',monospace;
  font-weight:600;font-size:24px;letter-spacing:.2em;text-transform:uppercase;
  color:${oscura ? C.blueLight : C.blue}">${txt}</div>`;

const cifra = (txt, size, oscura) => `
<div style="position:absolute;left:72px;right:72px;top:216px">
  <div style="font-family:Fraunces,Georgia,serif;font-weight:700;font-size:${size}px;
    line-height:.96;letter-spacing:-.035em;color:${oscura ? "#fff" : C.navy}">${txt}</div>
</div>`;

const lectura = (top, txt, oscura, size = 32) => `
<div style="position:absolute;left:72px;right:72px;top:${top}px">
  <div style="font-family:Inter,sans-serif;font-weight:300;font-size:${size}px;line-height:1.44;
    color:${oscura ? "rgba(255,255,255,.88)" : "#2d3c52"}">${txt}</div>
</div>`;

// ── Gráficos ──────────────────────────────────────────────────────────────────
// Línea plana: el precio del año no se movió, y eso se ve mejor que se lee.
const lineaPlana = (top) => `
<div style="position:absolute;left:72px;right:72px;top:${top}px">
  <svg width="936" height="120" viewBox="0 0 936 120" fill="none">
    <line x1="8" y1="62" x2="928" y2="62" stroke="${C.border}" stroke-width="2" stroke-dasharray="6 8"/>
    <polyline points="40,66 216,62 392,63 568,60 744,61 896,60" fill="none"
      stroke="${C.blue}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${[40, 216, 392, 568, 744, 896].map((x, i) => `<circle cx="${x}" cy="${[66,62,63,60,61,60][i]}" r="7" fill="${C.blue}"/>`).join("")}
    <text x="40" y="106" font-family="IBM Plex Mono" font-size="21" fill="${C.slate}">ENE</text>
    <text x="856" y="106" font-family="IBM Plex Mono" font-size="21" fill="${C.slate}">DIC</text>
  </svg>
</div>`;

// Dos barras: la brecha entre clase A y clase B es el dato, no los niveles.
const barras = (top) => {
  const fila = (y, etiqueta, valor, ancho, color) => `
    <div style="position:absolute;top:${y}px;left:0;right:0">
      <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:14px">
        <span style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:24px;
          letter-spacing:.14em;color:${C.blueLight}">${etiqueta}</span>
        <span style="font-family:Fraunces,Georgia,serif;font-weight:700;font-size:44px;
          color:#fff;letter-spacing:-.02em">${valor}</span>
      </div>
      <div style="height:26px;background:rgba(255,255,255,.12)">
        <div style="height:26px;width:${ancho}%;background:${color}"></div>
      </div>
    </div>`;
  return `
<div style="position:absolute;left:72px;right:72px;top:${top}px;height:260px">
  ${fila(0, "CLASE A", "1,21%", 20, C.blueLight)}
  ${fila(140, "CLASE B", "5,95%", 100, C.blue)}
</div>`;
};

// Diez bloques, seis llenos. Es la lámina que sostiene la tesis, así que el
// dato tiene que entenderse sin leer: la proporción se ve, el 61,5% no.
const bloques = (top) => `
<div style="position:absolute;left:72px;right:72px;top:${top}px">
  <svg width="936" height="128" viewBox="0 0 936 128" fill="none">
    ${Array.from({ length: 10 }, (_, i) => {
      const lleno = i < 6;
      return `<rect x="${i * 94 + 3}" y="3" width="88" height="122" rx="4"
        fill="${lleno ? C.blue : "none"}" stroke="${lleno ? C.blue : "#c2cbd8"}"
        stroke-width="4" ${lleno ? "" : 'stroke-dasharray="11 9"'}/>`;
    }).join("")}
  </svg>
</div>`;

// Dos mercados enfrentados: una columna por cada uno.
const dosColumnas = (top) => {
  const col = (lado, titulo, pct, precio, destacado) => `
    <div style="position:absolute;top:0;${lado === "izq" ? "left:0" : "left:482px"};width:454px;
      border-top:5px solid ${destacado ? C.blue : "rgba(255,255,255,.3)"};padding-top:28px">
      <div style="font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:23px;
        letter-spacing:.16em;text-transform:uppercase;color:${destacado ? C.blueLight : "rgba(255,255,255,.62)"}">${titulo}</div>
      <div style="font-family:Fraunces,Georgia,serif;font-weight:700;font-size:92px;
        color:#fff;line-height:1;letter-spacing:-.03em;margin-top:22px">${pct}</div>
      <div style="font-family:Inter,sans-serif;font-weight:300;font-size:26px;
        color:rgba(255,255,255,.72);margin-top:12px">de vacancia</div>
      <div style="font-family:Inter,sans-serif;font-weight:400;font-size:30px;
        color:#fff;margin-top:26px">${precio}</div>
      <div style="font-family:Inter,sans-serif;font-weight:300;font-size:24px;
        color:rgba(255,255,255,.6);margin-top:6px">UF/m&sup2; al mes</div>
    </div>`;
  return `
<div style="position:absolute;left:72px;right:72px;top:${top}px;height:400px">
  ${col("izq", "Minibodega", "31,7%", "0,356", false)}
  ${col("der", "Bodega industrial", "3,59%", "0,148", true)}
</div>`;
};

// ── Láminas ───────────────────────────────────────────────────────────────────
const fondoFoto = (id, n, pos, opac) => `
  <img src="${photo(id, n)}" style="position:absolute;inset:0;width:100%;height:100%;
    object-fit:cover;object-position:${pos}">
  <div style="position:absolute;inset:0;background:${C.navy};opacity:${opac}"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(to top,
    ${C.navy}f7 0%, ${C.navy}d9 30%, ${C.navy}73 58%, transparent 86%)"></div>`;

const laminas = [
  // 1 · Portada
  () => shell(`
<div class="slide">
  <img src="${photo("el-barrancon", 1)}" style="position:absolute;inset:0;width:100%;height:100%;
    object-fit:cover;object-position:50% 46%">
  <div style="position:absolute;inset:0;background:${C.navy};opacity:.46"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(to bottom,
    ${C.navy}f2 0%, ${C.navy}b3 24%, ${C.navy}33 44%, ${C.navy}26 54%, ${C.navy}b8 72%, ${C.navy}fa 88%)"></div>
  <div style="position:absolute;left:72px;right:72px;top:116px">
    <div style="font-family:Fraunces,Georgia,serif;font-weight:700;font-size:308px;
      line-height:.84;letter-spacing:-.045em;color:#fff">2026</div>
    <div style="display:flex;align-items:center;gap:22px;margin-top:26px">
      <div style="width:70px;height:4px;background:${C.blue};flex:none"></div>
      <div style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:26px;
        letter-spacing:.26em;text-transform:uppercase;color:#fff">Wrapped</div>
      <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:26px;
        letter-spacing:.2em;text-transform:uppercase;color:${C.blueLight}">Mercado de bodegas</div>
    </div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:800px">
    <h1 style="font-size:74px;line-height:1.05">El a&ntilde;o en que<br>las bodegas se arrendaron<br>antes de construirse</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:26px;line-height:1.4;
      color:rgba(255,255,255,.7);margin-top:30px">El mercado industrial de Santiago en cinco cifras
      &middot; con datos publicados hasta el primer semestre de 2026</div>
  </div>
  ${brandRow(true, `1 / ${TOTAL}`)}
</div>`),

  // 2 · El precio — blanco
  () => shell(`
<div class="slide" style="background:#fff">
  ${cabecera(false)}
  ${rotulo("01 &middot; El precio", false)}
  ${cifra("0,148", 232, false)}
  <div style="position:absolute;left:72px;top:432px;font-family:Fraunces,Georgia,serif;
    font-weight:600;font-size:52px;color:${C.blue};letter-spacing:-.02em">UF/m&sup2; al mes</div>
  ${lineaPlana(624)}
  ${lectura(872, "Sostenido durante todo 2026. El precio promedio pedido del mercado industrial no se movi&oacute; en el a&ntilde;o: la noticia de 2026 no fue cu&aacute;nto cuesta.", false, 34)}
  ${fuente("Cushman &amp; Wakefield &middot; prensa especializada", false)}
  ${brandRow(false, `2 / ${TOTAL}`)}
</div>`),

  // 3 · La vacancia — navy
  () => shell(`
<div class="slide" style="background:radial-gradient(130% 85% at 18% 0%, #0d2444 0%, ${C.navy} 64%)">
  ${cabecera(true)}
  ${rotulo("02 &middot; La vacancia", true)}
  ${cifra("3,69% &rarr; 3,59%", 118, true)}
  ${lectura(372, "La vacancia general de los centros de bodegaje de la Regi&oacute;n Metropolitana sigui&oacute; bajando. Pero el promedio esconde lo importante:", true, 30)}
  ${barras(540)}
  ${lectura(876, "Casi cinco veces m&aacute;s vacancia en clase B. En clase A, pr&aacute;cticamente no hay d&oacute;nde entrar.", true, 30)}
  ${fuente("NAI Sarr&agrave; &middot; primer semestre 2026", true)}
  ${brandRow(true, `3 / ${TOTAL}`)}
</div>`),

  // 4 · El prearriendo — blanco, la lámina clave
  () => shell(`
<div class="slide" style="background:#fff">
  ${cabecera(false)}
  ${rotulo("03 &middot; La cifra del a&ntilde;o", false)}
  ${cifra("6 de cada 10 m&sup2;", 104, false)}
  ${lectura(372, "de las bodegas que se est&aacute;n construyendo en Santiago <b style=\"font-weight:600\">ya tienen contrato firmado</b>, con la obra todav&iacute;a en pie.", false, 32)}
  ${bloques(596)}
  <div style="position:absolute;left:72px;right:72px;top:768px;font-family:'IBM Plex Mono',monospace;
    font-weight:500;font-size:25px;letter-spacing:.08em;color:${C.slate}">
    681.932 m&sup2; EN CONSTRUCCI&Oacute;N &nbsp;&middot;&nbsp; 419.632 YA COMPROMETIDOS</div>
  ${lectura(856, "Si esperabas que la oferta nueva te diera d&oacute;nde elegir, la mayor parte ya tiene due&ntilde;o.", false, 32)}
  ${fuente("Cushman &amp; Wakefield &middot; segundo trimestre 2026", false)}
  ${brandRow(false, `4 / ${TOTAL}`)}
</div>`),

  // 5 · Los dos mercados — navy
  () => shell(`
<div class="slide" style="background:radial-gradient(130% 85% at 18% 0%, #0d2444 0%, ${C.navy} 64%)">
  ${cabecera(true)}
  ${rotulo("04 &middot; Dos mercados", true)}
  ${cifra("No es el mismo<br>negocio", 68, true)}
  ${dosColumnas(452)}
  ${lectura(880, "La minibodega cerr&oacute; el semestre con casi un tercio de su superficie vac&iacute;a, a m&aacute;s del doble de precio por metro. Son dos mercados distintos, no dos tama&ntilde;os del mismo.", true, 29)}
  ${fuente("NAI Sarr&agrave; &middot; primer semestre 2026", true)}
  ${brandRow(true, `5 / ${TOTAL}`)}
</div>`),

  // 6 · El suelo — foto
  () => shell(`
<div class="slide">
  ${fondoFoto("alto-las-acacias", 4, "50% 50%", 0.56)}
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:600px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:24px;
      letter-spacing:.2em;text-transform:uppercase;color:${C.blueLight}">05 &middot; El cuello de botella</div>
    <div style="width:92px;height:4px;background:${C.blue};margin:26px 0 30px"></div>
    <h1 style="font-size:76px;line-height:1.06">Del precio<br>al suelo</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:31px;line-height:1.42;
      color:rgba(255,255,255,.88);margin-top:28px">Ya no es cu&aacute;nto cuesta ni cu&aacute;nta demanda hay.
      Es que no queda terreno industrial habilitado donde construir.</div>
  </div>
  ${fuente("Revista Logistec &middot; octubre 2026", true)}
  ${brandRow(true, `6 / ${TOTAL}`)}
</div>`),

  // 7 · Cierre
  () => shell(`
<div class="slide" style="background:radial-gradient(130% 85% at 50% 0%, #0d2444 0%, ${C.navy} 64%)">
  ${cabecera(true)}
  ${rotulo("Lo que deja para 2027", true)}
  <div style="position:absolute;left:72px;right:72px;top:224px">
    <h1 style="font-size:70px;line-height:1.06">Buscar va a tomar<br>m&aacute;s tiempo que<br>negociar</h1>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:528px">
    <div style="border-left:4px solid ${C.blue};padding-left:32px">
      <div style="font-family:Inter,sans-serif;font-weight:300;font-size:32px;line-height:1.44;
        color:rgba(255,255,255,.9)">Con la clase A en 1,21% de vacancia y la mayor parte de la obra
        nueva ya comprometida, el plazo de b&uacute;squeda dej&oacute; de ser la variable c&oacute;moda.
        El precio se negocia; la disponibilidad, no.</div>
    </div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:884px">
    <div style="height:1px;background:rgba(255,255,255,.22);margin-bottom:30px"></div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:28px;line-height:1.42;
      color:rgba(255,255,255,.76)">Seguimos el mercado industrial de la Regi&oacute;n Metropolitana
      y publicamos lo que encontramos, con las fuentes a la vista.
      <b style="font-weight:500;color:#fff">S&iacute;guenos para el pr&oacute;ximo informe.</b></div>
  </div>
  ${brandRow(true, `${TOTAL} / ${TOTAL}`)}
</div>`),
];

// ── Render ────────────────────────────────────────────────────────────────────
(async () => {
  const dir = path.join(__dirname, "salida", "wrapped-2026");
  fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME });
  const page = await browser.newPage({ viewport: { width: W, height: H } });

  for (let i = 0; i < laminas.length; i++) {
    await page.setContent(laminas[i](), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, "0")}.png`) });
  }

  await browser.close();
  console.log(`✓ Wrapped 2026 — ${laminas.length} láminas en salida/wrapped-2026/`);
})();
