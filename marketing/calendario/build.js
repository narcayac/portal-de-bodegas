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

// ── Láminas ───────────────────────────────────────────────────────────────────
const laminas = [

  // 1 · Portada — la foto es una banda, el texto va sobre navy sólido.
  // REGLA: nunca texto encima de la imagen. Un cielo claro o una nave blanca
  // se comen cualquier texto blanco, por mucho degradado que se le ponga.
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
  <div style="position:absolute;left:72px;right:72px;top:706px">
    <div style="width:78px;height:4px;background:${C.blue};margin-bottom:38px"></div>
    <h1 style="font-size:76px">Si tu bodega tiene<br>que estar operando<br>en marzo, la decisi&oacute;n<br>no es de enero.</h1>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:29px;line-height:1.45;
      color:rgba(255,255,255,.78);margin-top:30px">El mercado industrial de Santiago,
      y lo que el calendario le hace a una b&uacute;squeda.</div>
  </div>
  ${brandRow(true, `1 / ${TOTAL}`)}
</div>`),

  // 2 · El calendario — diagrama
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:160px">
    <h2 style="font-size:58px;margin:0">Lo que el verano<br>le hace a una b&uacute;squeda</h2>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:28px;line-height:1.45;
      color:rgba(255,255,255,.78);margin-top:24px;max-width:860px">Enero y febrero no son meses malos.
      Son meses cortos: vacaciones, equipos reducidos, obras detenidas y decisiones que esperan a marzo.</div>
  </div>

  <div style="position:absolute;left:72px;right:72px;top:520px">
    ${[
      ["DIC", "Se decide", true],
      ["ENE", "Se detiene", false],
      ["FEB", "Se detiene", false],
      ["MAR", "Se opera", true],
    ].map(([mes, estado, activo], i) => `
      <div style="display:flex;align-items:center;gap:28px;margin-bottom:${i === 3 ? 0 : 26}px">
        <div style="width:132px;height:92px;flex:none;border:3px solid ${activo ? C.blue : "rgba(255,255,255,.22)"};
          background:${activo ? C.blue : "transparent"};display:flex;align-items:center;justify-content:center">
          <span style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:32px;
            letter-spacing:.1em;color:${activo ? "#fff" : "rgba(255,255,255,.5)"}">${mes}</span>
        </div>
        <div style="flex:1;height:${activo ? 10 : 4}px;background:${activo ? C.blue : "rgba(255,255,255,.18)"}"></div>
        <div style="width:230px;flex:none;font-family:Inter,sans-serif;font-weight:${activo ? 600 : 300};
          font-size:30px;color:${activo ? "#fff" : "rgba(255,255,255,.52)"}">${estado}</div>
      </div>`).join("")}
  </div>

  <div style="position:absolute;left:72px;right:72px;top:1010px">
    <div style="height:1px;background:rgba(255,255,255,.22);margin-bottom:26px"></div>
    <div style="font-family:Inter,sans-serif;font-weight:400;font-size:30px;line-height:1.4;color:#fff">
      Entre la decisi&oacute;n y la operaci&oacute;n hay dos meses que casi no cuentan.</div>
  </div>
  ${brandRow(true, `2 / ${TOTAL}`)}
</div>`),

  // 3 · La cifra — 1,21%
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:210px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:23px;
      letter-spacing:.22em;color:${C.blueLight}">VACANCIA CLASE A</div>
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:260px;color:#fff;
      line-height:.92;letter-spacing:-.03em;margin-top:30px">1,21<span style="font-size:150px">%</span></div>
    <div style="width:78px;height:3px;background:${C.blue};margin:44px 0 34px"></div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:33px;line-height:1.45;
      color:rgba(255,255,255,.88);max-width:880px">De cada cien bodegas de mayor est&aacute;ndar en la
      Regi&oacute;n Metropolitana, poco m&aacute;s de <b style="font-weight:500;color:#fff">una</b> estaba disponible
      al cierre del primer semestre.</div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:29px;line-height:1.45;
      color:rgba(255,255,255,.7);max-width:880px;margin-top:24px">El promedio del mercado fue 3,59%.
      El promedio esconde que lo bueno ya no est&aacute;.</div>
  </div>
  ${fuente("NAI Sarr&agrave; &middot; primer semestre 2026")}
  ${brandRow(true, `3 / ${TOTAL}`)}
</div>`),

  // 4 · 6 de cada 10 — banda de foto arriba, todo el texto sobre navy
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:0;top:92px;width:${W}px;height:330px;overflow:hidden">
    <img class="bg" src="${photo("bosque-catemito", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}26"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:110px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:470px">
    <h2 style="font-size:54px;margin:0">Y lo que se est&aacute; construyendo<br>ya tiene due&ntilde;o</h2>
    <div style="display:flex;gap:14px;margin-top:44px">
      ${Array.from({ length: 10 }, (_, i) => `
        <div style="flex:1;height:96px;background:${i < 6 ? C.blue : "transparent"};
          border:3px solid ${i < 6 ? C.blue : "rgba(255,255,255,.38)"}"></div>`).join("")}
    </div>
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:52px;color:#fff;
      line-height:1.14;margin-top:40px">6 de cada 10 m&sup2; en obra<br>ya ten&iacute;an contrato firmado</div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:29px;line-height:1.45;
      color:rgba(255,255,255,.82);margin-top:24px">681.932 m&sup2; en construcci&oacute;n,
      419.632 comprometidos. Esperar a que entre oferta nueva tampoco es un plan.</div>
  </div>
  ${fuente("Cushman &amp; Wakefield &middot; segundo trimestre 2026")}
  ${brandRow(true, `4 / ${TOTAL}`)}
</div>`),

  // 5 · Buscar vs negociar — diagrama
  () => shell(`
<div class="slide" style="background:${C.navy}">
  ${cabecera(true)}
  <div style="position:absolute;left:72px;right:72px;top:170px">
    <h2 style="font-size:58px;margin:0">Las dos mitades<br>no duran lo mismo</h2>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:450px">
    ${[
      ["NEGOCIAR", 26, "Una reuni&oacute;n, a veces dos. El precio, el plazo, las garant&iacute;as.", C.blueLight],
      ["BUSCAR", 100, "Recorrer, descartar, volver a recorrer. Con 1,21% disponible, es la parte larga.", C.blue],
    ].map(([t, ancho, d, color], i) => `
      <div style="margin-bottom:${i === 0 ? 72 : 0}px">
        <div style="font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:25px;
          letter-spacing:.2em;color:${color};margin-bottom:20px">${t}</div>
        <div style="height:66px;width:${ancho}%;background:${color};"></div>
        <div style="font-family:Inter,sans-serif;font-weight:300;font-size:29px;line-height:1.42;
          color:rgba(255,255,255,.82);margin-top:22px;max-width:880px">${d}</div>
      </div>`).join("")}
  </div>
  <div style="position:absolute;left:72px;right:72px;top:1020px">
    <div style="height:1px;background:rgba(255,255,255,.22);margin-bottom:26px"></div>
    <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:42px;color:#fff;line-height:1.2">
      El precio se negocia. La disponibilidad no.</div>
  </div>
  ${brandRow(true, `5 / ${TOTAL}`)}
</div>`),

  // 6 · Cuándo NO apurarse — lámina clara
  () => shell(`
<div class="slide" style="background:#fff">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:92px;background:#fff;
    border-bottom:3px solid ${C.blue}">
    <div style="position:absolute;left:72px;top:34px;font-family:'IBM Plex Mono',monospace;
      font-weight:700;font-size:23px;letter-spacing:.2em;color:${C.navy}">DICIEMBRE 2026</div>
    <div style="position:absolute;right:72px;top:34px;font-family:'IBM Plex Mono',monospace;
      font-weight:500;font-size:23px;letter-spacing:.2em;color:${C.slate}">EL A&Ntilde;O OPERATIVO</div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:180px">
    <div style="font-family:'IBM Plex Mono',monospace;font-weight:500;font-size:23px;
      letter-spacing:.22em;color:${C.blue}">LA OTRA CARA</div>
    <h2 style="font-size:60px;color:${C.navy};margin-top:26px">Cu&aacute;ndo no conviene<br>apurarse</h2>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:470px">
    ${[
      ["Si tu contrato actual vence reci&eacute;n en el segundo semestre", "Firmar ahora es pagar dos arriendos. Esperar te sale m&aacute;s barato que adelantarte."],
      ["Si todav&iacute;a no sabes cu&aacute;nto vas a crecer", "Un metraje elegido con prisa se corrige mud&aacute;ndose, y mudarse cuesta m&aacute;s que arrendar de m&aacute;s."],
      ["Si lo que necesitas es construcci&oacute;n a medida", "Ese plazo se mide en meses de obra, no en meses de b&uacute;squeda. El calendario es otro."],
    ].map(([t, d], i) => `
      <div style="padding:30px 0;border-top:${i === 0 ? `2px solid ${C.navy}` : `1px solid ${C.border}`}">
        <div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:36px;
          color:${C.navy};line-height:1.22">${t}</div>
        <div style="font-family:Inter,sans-serif;font-weight:300;font-size:28px;line-height:1.45;
          color:${C.slate};margin-top:14px">${d}</div>
      </div>`).join("")}
  </div>
  ${fuenteClara("No todo el mundo necesita decidir este mes.")}
  ${brandRow(false, `6 / ${TOTAL}`)}
</div>`),

  // 7 · Cierre — banda de foto arriba, texto sobre navy
  () => shell(`
<div class="slide" style="background:${C.navy}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:620px;overflow:hidden">
    <img class="bg" src="${photo("inversiones-duramet", 1)}">
    <div style="position:absolute;inset:0;background:${C.navy}26"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:130px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:684px">
    <h1 style="font-size:64px">Si marzo es tu fecha,<br>diciembre es tu mes.</h1>
    <div style="width:78px;height:4px;background:${C.blue};margin:36px 0 32px"></div>
    <div style="font-family:Inter,sans-serif;font-weight:300;font-size:30px;line-height:1.45;
      color:rgba(255,255,255,.86)">No porque el precio vaya a subir
      &mdash;en 2026 no se movi&oacute;&mdash;, sino porque lo que queda disponible se mira,
      se descarta y se vuelve a mirar. Y eso toma tiempo que enero no tiene.</div>
  </div>
  ${brandRow(true, `7 / ${TOTAL}`)}
</div>`),

  // 8 · CTA — poco texto, una sola acción.
  // El cierre argumental es la 7. Esta sólo existe para que haya dónde
  // golpear. Nada de "analizamos el mercado": eso vive en el caption.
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
