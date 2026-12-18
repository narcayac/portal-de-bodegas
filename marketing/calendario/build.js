#!/usr/bin/env node
// Calendario — el diciembre operativo.
//
// Secuela del Wrapped, no repetición. El Wrapped dijo QUÉ pasó en 2026; esta
// pieza dice QUÉ HACER con eso, y tiene sentido sólo en diciembre.
//
// REGLA HEREDADA DEL WRAPPED: ninguna cifra puede contradecir lo ya publicado
// en lib/guias.js. Las tres que se usan acá (1,21% clase A, 61,5% / 6 de cada
// 10 m², 3,59% general) están en la guía de balance 2026, ya en producción.
//
// LO QUE NO SE HACE ACÁ: inventar una estadística sobre enero. No existe un
// dato publicado de "cuánto se detiene el mercado en enero". Lo que sí se
// puede decir es lo observable —vacaciones, equipos reducidos, obras
// detenidas— y se dice como observación, no como cifra.
//
// REGLA DE LA MARCA: ninguna lámina puede favorecernos siempre. Por eso la 6
// dice cuándo NO conviene apurarse. Sin ella la pieza es venta por urgencia,
// que es justo lo contrario de "las fuentes a la vista".
//
// RITMO: foto, diagrama, cifra, foto, diagrama, clara, foto. Nunca dos
// láminas del mismo tipo seguidas.
//
//   node build.js   → salida/diciembre-operativo/
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { C, shell, brandRow, photo, whatsappButton, chromePath } = require("../shared/brand.js");

const CHROME = chromePath();
const W = 1080;
const H = 1350;
const TOTAL = 8;

// ── Piezas comunes ────────────────────────────────────────────────────────────
const cabecera = (oscura) => `
<div style="position:absolute;left:0;top:0;width:${W}px;height:92px;
  background:${oscura ? "rgba(255,255,255,.08)" : C.navy};
  border-bottom:3px solid ${C.blue};z-index:3">
  <div style="position:absolute;left:72px;top:34px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:23px;letter-spacing:.2em;color:#fff">DICIEMBRE 2026</div>
  <div style="position:absolute;right:72px;top:34px;font-family:'IBM Plex Mono',monospace;
    font-weight:500;font-size:23px;letter-spacing:.2em;color:${C.blueLight}">EL AÑO OPERATIVO</div>
</div>`;

const fuente = (txt) => `
<div style="position:absolute;left:72px;bottom:170px;font-family:'IBM Plex Mono',monospace;
  font-weight:400;font-size:21px;letter-spacing:.06em;color:rgba(255,255,255,.58)">${txt}</div>`;

const fuenteClara = (txt) => `
<div style="position:absolute;left:72px;bottom:170px;font-family:'IBM Plex Mono',monospace;
  font-weight:400;font-size:21px;letter-spacing:.06em;color:${C.slate}">${txt}</div>`;

// ── Láminas · Instagram ───────────────────────────────────────────────────────
// UNA IDEA POR LÁMINA. La primera versión era una pieza de LinkedIn puesta en
// Instagram: párrafo de apoyo, línea de conclusión y descripción bajo cada
// viñeta. En el teléfono eso no se lee, se desliza. Acá el titular ES el
// contenido y el desarrollo vive en el caption, que es donde va quien lo quiere.
const laminas = [

  // 1 · Portada
  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:660px;overflow:hidden">
    <img class="bg" src="${photo("el-barrancon", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}33"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:160px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;top:112px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:22px;letter-spacing:.24em;color:#fff;
    background:${C.navy};padding:14px 22px">DICIEMBRE 2026</div>
  <div style="position:absolute;left:72px;right:72px;top:740px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:40px"></div>
    <h1 style="font-size:104px;line-height:1.0">Marzo se<br>decide en<br>diciembre.</h1>
  </div>
  ${brandRow(true, `1 / ${TOTAL}`)}
</div>`),

  // 2 · El calendario — el diagrama es el mensaje, sin párrafo
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:200px">
    <h2 style="font-size:62px;margin:0">Entre hoy y marzo<br>hay dos meses<br>que no cuentan.</h2>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:600px">
    ${[
      ["DIC", "Se decide", true],
      ["ENE", "Se detiene", false],
      ["FEB", "Se detiene", false],
      ["MAR", "Se opera", true],
    ].map(([mes, estado, activo], i) => `
      <div style="display:flex;align-items:center;gap:30px;margin-bottom:${i === 3 ? 0 : 30}px">
        <div style="width:148px;height:104px;flex:none;border:3px solid ${activo ? C.blue : "rgba(255,255,255,.22)"};
          background:${activo ? C.blue : "transparent"};display:flex;align-items:center;justify-content:center">
          <span style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:36px;
            letter-spacing:.1em;color:${activo ? "#fff" : "rgba(255,255,255,.5)"}">${mes}</span>
        </div>
        <div style="flex:1;height:${activo ? 10 : 4}px;background:${activo ? C.blue : "rgba(255,255,255,.18)"}"></div>
        <div style="width:250px;flex:none;font-family:Inter,sans-serif;font-weight:${activo ? 600 : 300};
          font-size:34px;color:${activo ? "#fff" : "rgba(255,255,255,.52)"}">${estado}</div>
      </div>`).join("")}
  </div>
  ${brandRow(true, `2 / ${TOTAL}`)}
</div>`),

  // 3 · La cifra
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:300px">
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:300px;color:#fff;
      line-height:.9;letter-spacing:-.03em">1,21<span style="font-size:170px">%</span></div>
    <div style="width:78px;height:4px;background:${C.blue};margin:52px 0 40px"></div>
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:52px;color:#fff;
      line-height:1.18">De las bodegas clase A,<br>eso quedaba disponible.</div>
  </div>
  ${fuente("NAI Sarr&agrave; &middot; primer semestre 2026")}
  ${brandRow(true, `3 / ${TOTAL}`)}
</div>`),

  // 4 · 6 de cada 10
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:0;top:92px;width:${W}px;height:330px;overflow:hidden">
    <img class="bg" src="${photo("bosque-catemito", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}26"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:110px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:520px">
    <div style="display:flex;gap:16px">
      ${Array.from({ length: 10 }, (_, i) => `
        <div style="flex:1;height:112px;background:${i < 6 ? C.blue : "transparent"};
          border:3px solid ${i < 6 ? C.blue : "rgba(255,255,255,.38)"}"></div>`).join("")}
    </div>
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:58px;color:#fff;
      line-height:1.16;margin-top:60px">6 de cada 10 m&sup2;<br>en construcci&oacute;n<br>ya tienen due&ntilde;o.</div>
  </div>
  ${fuente("Cushman &amp; Wakefield &middot; segundo trimestre 2026")}
  ${brandRow(true, `4 / ${TOTAL}`)}
</div>`),

  // 5 · Buscar vs negociar — las barras hablan solas
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:290px">
    ${[
      ["NEGOCIAR", 24, C.blueLight],
      ["BUSCAR", 100, C.blue],
    ].map(([t, ancho, color], i) => `
      <div style="margin-bottom:${i === 0 ? 86 : 0}px">
        <div style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:30px;
          letter-spacing:.2em;color:${color};margin-bottom:26px">${t}</div>
        <div style="height:84px;width:${ancho}%;background:${color}"></div>
      </div>`).join("")}
  </div>
  <div style="position:absolute;left:72px;right:72px;top:790px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:40px"></div>
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:62px;color:#fff;
      line-height:1.16">El precio se negocia.<br>La disponibilidad no.</div>
  </div>
  ${brandRow(true, `5 / ${TOTAL}`)}
</div>`),

  // 6 · Cuándo no apurarse — tres líneas, sin desarrollo
  () => shell(`
<div class="slide" style="background:#fff">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:92px;background:#fff;
    border-bottom:3px solid ${C.blue}">
    <div style="position:absolute;left:72px;top:34px;font-family:'IBM Plex Mono',monospace;
      font-weight:700;font-size:23px;letter-spacing:.2em;color:${C.navy}">DICIEMBRE 2026</div>
    <div style="position:absolute;right:72px;top:34px;font-family:'IBM Plex Mono',monospace;
      font-weight:500;font-size:23px;letter-spacing:.2em;color:${C.slate}">EL A&Ntilde;O OPERATIVO</div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:210px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:23px;
      letter-spacing:.22em;color:${C.blue}">LA OTRA CARA</div>
    <h2 style="font-size:66px;color:${C.navy};margin-top:28px">No te apures si&hellip;</h2>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:520px">
    ${[
      "Tu contrato vence reci&eacute;n en el segundo semestre.",
      "Todav&iacute;a no sabes cu&aacute;nto vas a crecer.",
      "Lo que necesitas es construcci&oacute;n a medida.",
    ].map((t, i) => `
      <div style="padding:38px 0;border-top:${i === 0 ? `2px solid ${C.navy}` : `1px solid ${C.border}`}">
        <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:44px;
          color:${C.navy};line-height:1.22">${t}</div>
      </div>`).join("")}
  </div>
  ${brandRow(false, `6 / ${TOTAL}`)}
</div>`),

  // 7 · Cierre — el titular, solo
  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:680px;overflow:hidden">
    <img class="bg" src="${photo("inversiones-duramet", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}26"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:150px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:770px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:40px"></div>
    <h1 style="font-size:78px">Si marzo es tu fecha,<br>diciembre es tu mes.</h1>
  </div>
  ${brandRow(true, `7 / ${TOTAL}`)}
</div>`),

  // 8 · CTA — poco texto, una sola acción.
  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:10px;background:${C.blue}"></div>
  <div style="position:absolute;left:72px;right:72px;top:10px;bottom:150px;
    display:flex;flex-direction:column;justify-content:center">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:23px;
      letter-spacing:.24em;color:${C.blueLight}">SAN BERNARDO &middot; TRATO DIRECTO</div>
    <h1 style="font-size:92px;margin-top:34px">&iquest;Marzo es<br>tu fecha?</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:33px;line-height:1.45;
      color:rgba(255,255,255,.84);margin-top:34px">Cinco recintos, de 180 a 14.000 m&sup2;.<br>
      Sin comisi&oacute;n de corretaje.</div>
    <div style="margin-top:-8px">${whatsappButton("Escr&iacute;benos")}</div>
  </div>
  ${brandRow(true, `${TOTAL} / ${TOTAL}`)}
</div>`),
];

// ── Versión LinkedIn ──────────────────────────────────────────────────────────
// No es la misma pieza con otro pie. En LinkedIn la audiencia es el jefe de
// operaciones que ya sabe qué es la vacancia: lee más texto y quiere el
// razonamiento, no el gancho. Cinco láminas en vez de siete, cada una con una
// banda de datos a la izquierda y el desarrollo a la derecha.
const BANDA = 348; // ancho de la columna de dato
const TOTAL_LI = 6;

const liCabecera = `
<div style="position:absolute;left:0;top:0;width:${W}px;height:88px;background:${C.navy};
  border-bottom:3px solid ${C.blue};z-index:3">
  <div style="position:absolute;left:64px;top:32px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:22px;letter-spacing:.2em;color:#fff">EL DICIEMBRE OPERATIVO</div>
  <div style="position:absolute;right:64px;top:32px;font-family:'IBM Plex Mono',monospace;
    font-weight:500;font-size:22px;letter-spacing:.2em;color:${C.blueLight}">2026</div>
</div>`;

// Lámina de dos columnas: dato a la izquierda, desarrollo a la derecha.
const liFicha = (n, { kicker, dato, unidad, pie, titulo, parrafos, cierre }) => shell(`
<div class="slide" style="background:#fff">
  ${liCabecera}
  <div style="position:absolute;left:0;top:88px;bottom:0;width:${BANDA}px;background:${C.navy}">
   <div style="position:absolute;left:0;right:0;top:0;bottom:150px;display:flex;align-items:center">
    <div style="padding:0 36px 0 52px">
      <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:19px;
        letter-spacing:.18em;color:${C.blueLight};line-height:1.5">${kicker}</div>
      <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:${dato.length > 6 ? 74 : 104}px;
        color:#fff;line-height:1;letter-spacing:-.02em;margin-top:28px">${dato}<span
        style="font-size:46px;color:${C.blueLight}">${unidad}</span></div>
      <div style="width:56px;height:3px;background:${C.blue};margin:30px 0 24px"></div>
      <div style="font-family:Inter,sans-serif;font-weight:300;font-size:22px;line-height:1.5;
        color:rgba(255,255,255,.74)">${pie}</div>
    </div>
   </div>
  </div>
  <div style="position:absolute;left:${BANDA + 56}px;right:64px;top:88px;bottom:150px;
    display:flex;flex-direction:column;justify-content:center">
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:46px;color:${C.navy};
      line-height:1.16;letter-spacing:-.01em">${titulo}</div>
    ${parrafos.map((t) => `
      <div style="font-family:Inter,sans-serif;font-weight:300;font-size:26px;line-height:1.55;
        color:${C.slate};margin-top:24px">${t}</div>`).join("")}
    ${cierre ? `
      <div style="margin-top:36px;padding-top:26px;border-top:2px solid ${C.navy}">
        <div style="font-family:Inter,sans-serif;font-weight:600;font-size:27px;line-height:1.4;
          color:${C.navy}">${cierre}</div>
      </div>` : ""}
  </div>
  <div style="position:absolute;left:${BANDA + 56}px;right:64px;bottom:72px;display:flex;
    align-items:center;justify-content:space-between">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:20px;
      letter-spacing:.14em;color:${C.slate}">PORTAL DE BODEGAS</div>
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:20px;
      letter-spacing:.14em;color:${C.slate}">${n} / ${TOTAL_LI}</div>
  </div>
</div>`);

const laminasLi = [
  // 1 · Portada — banda de foto, texto sobre navy
  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:600px;overflow:hidden">
    <img class="bg" src="${photo("el-barrancon", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}26"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:140px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;top:104px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:21px;letter-spacing:.22em;color:#fff;
    background:${C.navy};padding:14px 22px">DICIEMBRE 2026 &middot; MERCADO INDUSTRIAL RM</div>
  <div style="position:absolute;left:72px;right:72px;top:664px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:36px"></div>
    <h1 style="font-size:70px">El calendario entr&oacute;<br>a la ecuaci&oacute;n</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:30px;line-height:1.45;
      color:rgba(255,255,255,.84);margin-top:32px">Por qu&eacute; con 1,21% de vacancia en clase A,
      la fecha de la decisi&oacute;n pesa m&aacute;s que el precio.</div>
  </div>
  ${brandRow(true, `1 / ${TOTAL_LI}`)}
</div>`),

  // 2 · La vacancia
  () => liFicha(2, {
    kicker: "VACANCIA<br>CLASE A",
    dato: "1,21", unidad: "%",
    pie: "NAI Sarr&agrave;, primer semestre 2026. El promedio del mercado fue 3,59%.",
    titulo: "El promedio esconde lo que importa",
    parrafos: [
      "Clase A cerr&oacute; el semestre en 1,21% y clase B en 5,95%: casi cinco veces m&aacute;s desocupaci&oacute;n en el segmento de menor est&aacute;ndar.",
      "Si tu operaci&oacute;n necesita radier industrial, trif&aacute;sica y acceso para cami&oacute;n a diario, el mercado al que accedes no es el del 3,59%. Es el del 1,21%.",
    ],
    cierre: "Un universo de cien bodegas donde poco m&aacute;s de una est&aacute; disponible no se recorre en dos semanas.",
  }),

  // 3 · La oferta futura
  () => liFicha(3, {
    kicker: "SUPERFICIE EN OBRA<br>YA COMPROMETIDA",
    dato: "61,5", unidad: "%",
    pie: "Cushman &amp; Wakefield, segundo trimestre 2026. 681.932 m&sup2; en construcci&oacute;n, 419.632 comprometidos.",
    titulo: "Esperar a que entre oferta nueva tampoco es un plan",
    parrafos: [
      "Seis de cada diez metros cuadrados que hoy est&aacute;n en obra ya tienen contrato firmado antes de existir. La oferta futura, en buena parte, ya tiene destino.",
      "Es la se&ntilde;al m&aacute;s clara de 2026: el mercado dej&oacute; de arrendar lo construido y empez&oacute; a comprometer lo que se est&aacute; construyendo.",
    ],
    cierre: "La presi&oacute;n no se alivia sola en el primer trimestre.",
  }),

  // 4 · El calendario
  () => liFicha(4, {
    kicker: "MESES &Uacute;TILES<br>ENTRE DIC Y MAR",
    dato: "2", unidad: " de 4",
    pie: "Enero y febrero: vacaciones, equipos reducidos y obras detenidas. No es un dato de mercado, es el calendario.",
    titulo: "Buscar y negociar no duran lo mismo",
    parrafos: [
      "Negociar es una reuni&oacute;n, a veces dos: precio, plazo, garant&iacute;as. Buscar es recorrer, descartar y volver a recorrer, y con 1,21% disponible esa parte se alarga.",
      "El verano no cambia la oferta, pero s&iacute; cambia el ritmo con que se puede visitar, comparar y cerrar.",
    ],
    cierre: "El precio se negocia. La disponibilidad no.",
  }),

  // 5 · Cuándo no apurarse
  () => liFicha(5, {
    kicker: "LA OTRA<br>CARA",
    dato: "3", unidad: " casos",
    pie: "No todo el mundo necesita decidir este mes, y decirlo tambi&eacute;n es parte del trabajo.",
    titulo: "Cu&aacute;ndo esperar es lo correcto",
    parrafos: [
      "<b style=\"font-weight:600;color:${C.navy}\">Si tu contrato vence en el segundo semestre.</b> Firmar ahora es pagar dos arriendos; adelantarse cuesta m&aacute;s que esperar.",
      "<b style=\"font-weight:600;color:${C.navy}\">Si a&uacute;n no sabes cu&aacute;nto vas a crecer.</b> Un metraje elegido con prisa se corrige mud&aacute;ndose, y mudarse cuesta m&aacute;s que arrendar de m&aacute;s.",
      "<b style=\"font-weight:600;color:${C.navy}\">Si lo tuyo es construcci&oacute;n a medida.</b> Ese plazo se mide en meses de obra, no de b&uacute;squeda.",
    ],
    cierre: "La pregunta &uacute;til no es si arrendar ahora o esperar. Es cu&aacute;ndo necesitas estar operando, y contar hacia atr&aacute;s desde ah&iacute;.",
  }),

  // 6 · CTA — poco texto, una sola acción.
  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:10px;background:${C.blue}"></div>
  <div style="position:absolute;left:72px;right:72px;top:10px;bottom:150px;
    display:flex;flex-direction:column;justify-content:center">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:22px;
      letter-spacing:.24em;color:${C.blueLight}">SAN BERNARDO &middot; TRATO DIRECTO</div>
    <h1 style="font-size:82px;margin-top:34px">&iquest;Marzo es<br>tu fecha?</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:32px;line-height:1.45;
      color:rgba(255,255,255,.84);margin-top:34px">Cinco recintos, de 180 a 14.000 m&sup2;.<br>
      Arriendo directo con el propietario, sin comisi&oacute;n de corretaje.</div>
    <div style="display:inline-flex;align-self:flex-start;align-items:center;background:${C.blue};
      padding:28px 46px;margin-top:62px">
      <span style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:36px;
        color:#fff;letter-spacing:-.01em">portaldebodegas.cl</span>
    </div>
  </div>
  ${brandRow(true, `${TOTAL_LI} / ${TOTAL_LI}`)}
</div>`),
];

// ── Render ────────────────────────────────────────────────────────────────────
(async () => {
  const dir = path.join(__dirname, "salida", "diciembre-operativo");
  fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME });
  const page = await browser.newPage({ viewport: { width: W, height: H } });

  for (let i = 0; i < laminas.length; i++) {
    await page.setContent(laminas[i](), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, "0")}.png`) });
  }

  const dirLi = path.join(__dirname, "salida", "diciembre-operativo-linkedin");
  fs.mkdirSync(dirLi, { recursive: true });
  for (let i = 0; i < laminasLi.length; i++) {
    await page.setContent(laminasLi[i](), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dirLi, `slide-${String(i + 1).padStart(2, "0")}.png`) });
  }

  // PDF de la versión LinkedIn, que es como se sube un documento ahí.
  const paginas = laminasLi
    .map((f) => `<div class="pagina">${f().match(/<body>([\s\S]*)<\/body>/)[1]}</div>`)
    .join("");
  await page.setContent(
    laminasLi[0]().replace(/<body>[\s\S]*<\/body>/, `<body>${paginas}</body>`)
      .replace("</style>", `@page{size:${W}px ${H}px;margin:0}
        .pagina{width:${W}px;height:${H}px;page-break-after:always;position:relative;overflow:hidden}
        .pagina:last-child{page-break-after:auto}</style>`),
    { waitUntil: "load" }
  );
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(dirLi, "diciembre-operativo-linkedin.pdf"),
    width: `${W}px`, height: `${H}px`, printBackground: true, pageRanges: `1-${laminasLi.length}`,
  });

  await browser.close();
  console.log(`✓ Diciembre operativo — ${laminas.length} láminas en salida/diciembre-operativo/`);
  console.log(`✓ Versión LinkedIn — ${laminasLi.length} láminas + PDF en salida/diciembre-operativo-linkedin/`);
})();
