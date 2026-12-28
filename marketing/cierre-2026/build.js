#!/usr/bin/env node
// Cierre 2026 — tres cosas que el año dejó claras.
//
// Último lunes de diciembre. No es un wrapped: ese ya se publicó y resumía el
// año en cifras. Esto mira hacia adelante y toma material de la guía de balance
// que NUNCA salió a redes: el built-to-suit como norma y el corrimiento del
// suelo industrial hacia nuevos polos.
//
// LA LÁMINA 3 NO REPITE LA CIFRA DEL AÑO, LA EXPLICA. El wrapped dijo que 6 de
// cada 10 m² en obra ya tienen contrato. Acá se dice POR QUÉ: porque construir
// a medida con contrato firmado de antemano dejó de ser la excepción. Repetir
// un dato es relleno; explicarlo es contenido nuevo.
//
// REGLAS (CLAUDE.md): texto nunca sobre la foto; una idea por lámina en
// Instagram; cierre con CTA de poco texto; ninguna lámina nos favorece siempre
// —la 4 dice que en los polos nuevos hay más espacio y mejor precio, que es
// cierto y juega en contra nuestra—; ninguna cifra contradice lib/guias.js.
//
//   node build.js  → salida/cierre-2026/ y salida/cierre-2026-linkedin/
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { C, shell, brandRow, photo, whatsappButton, chromePath } = require("../shared/brand.js");

const CHROME = chromePath();
const W = 1080, H = 1350;
const TOTAL = 5, TOTAL_LI = 5;

const cabecera = (clara) => `
<div style="position:absolute;left:0;top:0;width:${W}px;height:92px;
  background:${clara ? "#fff" : "#152a52"};border-bottom:3px solid ${C.blue};z-index:3">
  <div style="position:absolute;left:72px;top:34px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:23px;letter-spacing:.2em;color:${clara ? C.navy : "#fff"}">CIERRE 2026</div>
  <div style="position:absolute;right:72px;top:34px;font-family:'IBM Plex Mono',monospace;
    font-weight:500;font-size:23px;letter-spacing:.2em;color:${clara ? C.slate : C.blueLight}">MERCADO DE BODEGAS</div>
</div>`;

const fuente = (txt) => `
<div style="position:absolute;left:72px;bottom:170px;font-family:'IBM Plex Mono',monospace;
  font-weight:400;font-size:21px;letter-spacing:.06em;color:rgba(255,255,255,.58)">${txt}</div>`;

// ── Instagram: una idea por lámina ────────────────────────────────────────────
const laminas = [

  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:680px;overflow:hidden">
    <img class="bg" src="${photo("bosque-catemito", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}2e"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:170px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;top:112px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:22px;letter-spacing:.24em;color:#fff;background:${C.navy};
    padding:14px 22px">DICIEMBRE 2026</div>
  <div style="position:absolute;left:72px;right:72px;top:760px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:40px"></div>
    <h1 style="font-size:92px;line-height:1.02">Tres cosas<br>que 2026<br>dej&oacute; claras.</h1>
  </div>
  ${brandRow(true, `1 / ${TOTAL}`)}
</div>`),

  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(false)}
  <div style="position:absolute;left:72px;right:72px;top:230px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:72px;
      color:${C.blue};line-height:1">01</div>
    <h2 style="font-size:70px;margin-top:34px;line-height:1.1">El precio nunca<br>fue el problema.</h2>
    <div style="width:78px;height:4px;background:${C.blue};margin:44px 0 38px"></div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:36px;line-height:1.45;
      color:rgba(255,255,255,.88)">El promedio pedido se mantuvo en torno a
      <b style="font-weight:500;color:#fff">0,148 UF/m&sup2;</b> todo el a&ntilde;o.
      Lo que escase&oacute; fue el espacio, no el presupuesto.</div>
  </div>
  ${fuente("NAI Sarr&agrave; &middot; primer semestre 2026")}
  ${brandRow(true, `2 / ${TOTAL}`)}
</div>`),

  // La foto va en una banda al medio, no de fondo: así la parte de arriba
  // queda del mismo navy que la lámina 2 y ningún texto cae sobre la imagen.
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(false)}
  <div style="position:absolute;left:72px;right:72px;top:180px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:72px;
      color:${C.blue};line-height:1">02</div>
    <h2 style="font-size:70px;margin-top:30px;line-height:1.1">El built-to-suit<br>dej&oacute; de ser la excepci&oacute;n.</h2>
  </div>
  <div style="position:absolute;left:0;top:540px;width:${W}px;height:330px;overflow:hidden">
    <img class="bg" src="${photo("bosque-catemito", 4)}">
    <div style="position:absolute;inset:0;background:${C.navy}24"></div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:918px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:34px"></div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:36px;line-height:1.45;
      color:rgba(255,255,255,.9)">Por eso 6 de cada 10 m&sup2; en construcci&oacute;n ya tienen
      contrato: construir a medida con el contrato firmado de antemano pas&oacute; a ser
      la estrategia dominante.</div>
  </div>
  ${fuente("Cushman &amp; Wakefield &middot; segundo trimestre 2026")}
  ${brandRow(true, `3 / ${TOTAL}`)}
</div>`),

  () => shell(`
<div class="slide" style="background:#fff">
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:230px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:72px;
      color:${C.blue};line-height:1">03</div>
    <h2 style="font-size:70px;margin-top:34px;line-height:1.1;color:${C.navy}">El suelo se<br>corri&oacute; de mapa.</h2>
    <div style="width:78px;height:4px;background:${C.blue};margin:44px 0 38px"></div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:36px;line-height:1.45;
      color:${C.slate}">El suelo industrial habilitado se agot&oacute; en las comunas consolidadas
      y el desarrollo nuevo se fue a Noviciado, La Farfana y Acceso Sur.</div>
    <div style="margin-top:38px;padding-top:30px;border-top:2px solid ${C.navy}">
      <div style="font-family:Inter,sans-serif;font-weight:500;font-size:33px;line-height:1.4;
        color:${C.navy}">Si tu operaci&oacute;n puede moverse a un polo nuevo, ah&iacute; vas a encontrar
        m&aacute;s espacio y mejor precio. Si necesitas estar en el sector consolidado,
        lo que hay es lo que ya est&aacute; construido.</div>
    </div>
  </div>
  <div style="position:absolute;left:72px;bottom:170px;font-family:'IBM Plex Mono',monospace;
    font-weight:400;font-size:21px;letter-spacing:.06em;color:${C.slate}">PORTAL INNOVA &middot; 2026</div>
  ${brandRow(false, `4 / ${TOTAL}`)}
</div>`),

  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:10px;background:${C.blue}"></div>
  <div style="position:absolute;left:72px;right:72px;top:10px;bottom:150px;
    display:flex;flex-direction:column;justify-content:center">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:23px;
      letter-spacing:.24em;color:${C.blueLight}">SAN BERNARDO &middot; TRATO DIRECTO</div>
    <h1 style="font-size:84px;margin-top:34px;line-height:1.04">&iquest;Necesitas<br>una bodega?</h1>
    <h1 style="font-size:84px;line-height:1.04;color:${C.blueLight};margin-top:12px">Conversemos.</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:33px;line-height:1.45;
      color:rgba(255,255,255,.84);margin-top:36px">Cinco recintos, de 180 a 14.000 m&sup2;.<br>
      Sin comisi&oacute;n de corretaje.</div>
    <div style="margin-top:-8px">${whatsappButton("Escr&iacute;benos")}</div>
  </div>
  ${brandRow(true, `${TOTAL} / ${TOTAL}`)}
</div>`),
];

// ── LinkedIn: banda de dato a la izquierda, desarrollo a la derecha ───────────
const BANDA = 348;
const liCabecera = `
<div style="position:absolute;left:0;top:0;width:${W}px;height:88px;background:${C.navy};
  border-bottom:3px solid ${C.blue};z-index:3">
  <div style="position:absolute;left:64px;top:32px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:22px;letter-spacing:.2em;color:#fff">CIERRE 2026</div>
  <div style="position:absolute;right:64px;top:32px;font-family:'IBM Plex Mono',monospace;
    font-weight:500;font-size:22px;letter-spacing:.2em;color:${C.blueLight}">MERCADO DE BODEGAS</div>
</div>`;

const liFicha = (n, { kicker, dato, unidad, pie, titulo, parrafos, cierre }) => shell(`
<div class="slide" style="background:#fff">
  ${liCabecera}
  <div style="position:absolute;left:0;top:88px;bottom:0;width:${BANDA}px;background:${C.navy}">
   <div style="position:absolute;left:0;right:0;top:0;bottom:150px;display:flex;align-items:center">
    <div style="padding:0 36px 0 52px">
      <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:19px;
        letter-spacing:.18em;color:${C.blueLight};line-height:1.5">${kicker}</div>
      <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:${dato.length > 6 ? 62 : 96}px;
        color:#fff;line-height:1;letter-spacing:-.02em;margin-top:28px">${dato}<span
        style="font-size:42px;color:${C.blueLight}">${unidad}</span></div>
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
  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:620px;overflow:hidden">
    <img class="bg" src="${photo("bosque-catemito", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}2e"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:150px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;top:104px;font-family:'IBM Plex Mono',monospace;
    font-weight:700;font-size:21px;letter-spacing:.22em;color:#fff;background:${C.navy};
    padding:14px 22px">DICIEMBRE 2026 &middot; MERCADO INDUSTRIAL RM</div>
  <div style="position:absolute;left:72px;right:72px;top:690px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:36px"></div>
    <h1 style="font-size:68px;line-height:1.06">Lo que 2026 deja<br>sobre la mesa<br>para 2027</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:30px;line-height:1.45;
      color:rgba(255,255,255,.84);margin-top:30px">Tres lecturas del a&ntilde;o que cambian c&oacute;mo
      conviene planificar el espacio.</div>
  </div>
  ${brandRow(true, `1 / ${TOTAL_LI}`)}
</div>`),

  () => liFicha(2, {
    kicker: "PRECIO PROMEDIO<br>PEDIDO", dato: "0,148", unidad: " UF/m&sup2;",
    pie: "NAI Sarr&agrave;, primer semestre 2026. Sin variaci&oacute;n relevante en todo el a&ntilde;o.",
    titulo: "El precio nunca fue el problema",
    parrafos: [
      "Quien entr&oacute; a 2026 esperando que la escasez empujara los valores al alza no lo vio. El promedio pedido se mantuvo estable los doce meses.",
      "Lo que se movi&oacute; fue la disponibilidad. Y eso cambia la naturaleza del problema: un alza de precio se absorbe en el presupuesto, la falta de espacio no se absorbe en ninguna parte.",
    ],
    cierre: "Presupuestar bien no sirve de nada si no hay qu&eacute; arrendar.",
  }),

  () => liFicha(3, {
    kicker: "SUPERFICIE EN OBRA<br>YA COMPROMETIDA", dato: "61,5", unidad: "%",
    pie: "Cushman &amp; Wakefield, segundo trimestre 2026. 681.932 m&sup2; en obra, 419.632 comprometidos.",
    titulo: "El built-to-suit dej&oacute; de ser la excepci&oacute;n",
    parrafos: [
      "Que seis de cada diez metros cuadrados en construcci&oacute;n ya tengan contrato no es una casualidad estad&iacute;stica: es la consecuencia de que construir a medida con el contrato firmado de antemano pas&oacute; a ser la estrategia dominante del mercado.",
      "Para una operaci&oacute;n con metraje o plazo que lo justifiquen, eso cambia el orden de los pasos: primero se define lo que se necesita y despu&eacute;s se construye, en vez de buscar entre lo que existe.",
    ],
    cierre: "La oferta futura, en buena parte, ya tiene due&ntilde;o antes de existir.",
  }),

  () => liFicha(4, {
    kicker: "POLOS NUEVOS DE<br>DESARROLLO", dato: "3", unidad: "",
    pie: "Noviciado, La Farfana y Acceso Sur. An&aacute;lisis de Portal Innova, 2026.",
    titulo: "El suelo se corri&oacute; de mapa",
    parrafos: [
      "La escasez no viene de falta de demanda sino del alto valor y la falta de suelo industrial habilitado en las comunas consolidadas de la Regi&oacute;n Metropolitana. El desarrollo nuevo se desplaz&oacute; a polos que hace cinco a&ntilde;os casi no exist&iacute;an.",
      "<b style=\"font-weight:600;color:${C.navy}\">Y esto juega en las dos direcciones.</b> Si tu operaci&oacute;n puede moverse a un polo nuevo, vas a encontrar m&aacute;s espacio y probablemente mejor precio. Si necesitas estar en el sector consolidado &mdash;por tus clientes, por tus rutas o por tu gente&mdash;, lo que hay es lo que ya est&aacute; construido.",
    ],
    cierre: "La pregunta de 2027 no es cu&aacute;nto cuesta, es d&oacute;nde puedes estar.",
  }),

  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:10px;background:${C.blue}"></div>
  <div style="position:absolute;left:72px;right:72px;top:10px;bottom:150px;
    display:flex;flex-direction:column;justify-content:center">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:22px;
      letter-spacing:.24em;color:${C.blueLight}">SAN BERNARDO &middot; TRATO DIRECTO</div>
    <h1 style="font-size:80px;margin-top:34px;line-height:1.04">&iquest;Necesitas<br>una bodega?</h1>
    <h1 style="font-size:80px;line-height:1.04;color:${C.blueLight};margin-top:12px">Conversemos.</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:32px;line-height:1.45;
      color:rgba(255,255,255,.84);margin-top:36px">Cinco recintos, de 180 a 14.000 m&sup2;.<br>
      Arriendo directo con el propietario.</div>
    <div style="display:inline-flex;align-self:flex-start;align-items:center;background:${C.blue};
      padding:28px 46px;margin-top:56px">
      <span style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:36px;
        color:#fff;letter-spacing:-.01em">portaldebodegas.cl</span>
    </div>
  </div>
  ${brandRow(true, `${TOTAL_LI} / ${TOTAL_LI}`)}
</div>`),
];

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME });
  const page = await browser.newPage({ viewport: { width: W, height: H } });

  const dir = path.join(__dirname, "salida", "cierre-2026");
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < laminas.length; i++) {
    await page.setContent(laminas[i](), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dir, `slide-${String(i + 1).padStart(2, "0")}.png`) });
  }

  const dirLi = path.join(__dirname, "salida", "cierre-2026-linkedin");
  fs.mkdirSync(dirLi, { recursive: true });
  for (let i = 0; i < laminasLi.length; i++) {
    await page.setContent(laminasLi[i](), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dirLi, `slide-${String(i + 1).padStart(2, "0")}.png`) });
  }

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
  await page.pdf({ path: path.join(dirLi, "cierre-2026-linkedin.pdf"),
    width: `${W}px`, height: `${H}px`, printBackground: true, pageRanges: `1-${laminasLi.length}` });

  await browser.close();
  console.log(`✓ Instagram — ${laminas.length} láminas en salida/cierre-2026/`);
  console.log(`✓ LinkedIn  — ${laminasLi.length} láminas + PDF en salida/cierre-2026-linkedin/`);
})();
