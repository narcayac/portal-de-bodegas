// Video — Lo que no aparece en el precio por metro.
//
// Contenido propio: el punto 9 del checklist publicado ("costos totales, no
// solo el canon") nunca había salido a redes, y es el más útil de los diez.
//
// POR QUÉ FUNCIONA SIENDO CONTRARIA A NUESTRO INTERÉS: hace que cualquier
// arriendo —el nuestro incluido— se vea más caro que su titular de UF/m². Es
// la regla de no favorecernos siempre, y es lo que hace que se guarde.
//
// LÍMITE DURO: la pieza dice QUÉ PREGUNTAR, nunca CUÁNTO. No hay cifras
// publicadas de gastos comunes, garantías ni habilitación, y en Chile el IVA
// del arriendo y las contribuciones dependen del inmueble y del contrato.
//
// SEGUNDA VERSIÓN. La primera apilaba siete líneas a 2,1 s con nombre en 50 px
// y pregunta en 36 px, sobre fondo plano. Nati: "apenas se lee: muy rápido,
// letra pequeña, poca foto". Las tres cosas eran ciertas y venían del mismo
// error: tratar un reel como una lámina de carrusel. Un carrusel se lee al
// ritmo del lector; un video se lee al ritmo del video.
//
//   · CINCO preguntas en vez de siete, a 3,6 s cada una en vez de 2,1 s.
//     Las dos que salen —seguros y contribuciones— viven en el caption.
//   · Una pregunta por pantalla, no una lista que se apila. Nombre en 86 px
//     y pregunta en 52 px: en un teléfono de 400 px de ancho son unos 32 y
//     19 px reales.
//   · Foto en todas, no sólo en la apertura. Cada pregunta tiene su banda de
//     imagen de un recinto distinto, y el texto va sobre navy sólido.
//   · Al final, las cinco juntas: es el cuadro que se captura en pantalla.
//
// Mecánica de build.js: DOM una vez, window.render(t) por cuadro.
// Formato: 1080x1920 (9:16). 24 fps.
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { C, FONTS, photo, chromePath } = require("../shared/brand.js");

const W = 1080, H = 1920, FPS = 24;
const BANDA = 940;      // alto de la banda de foto
const PASO = 3.6;       // segundos por pregunta

// Cinco, no siete. Cada una con la foto del recinto que la ilustra.
const PREGUNTAS = [
  ["El canon",        "&iquest;Est&aacute; en UF o en pesos?",                    ["alto-las-acacias", 1]],
  ["Gastos comunes",  "&iquest;Qu&eacute; incluyen y c&oacute;mo se reparten?",   ["el-barrancon", 2]],
  ["Garant&iacute;a", "&iquest;Cu&aacute;ntos meses, y c&oacute;mo se devuelve?", ["inversiones-duramet", 2]],
  ["Reajuste",        "&iquest;Cada cu&aacute;nto, y contra qu&eacute; &iacute;ndice?", ["bosque-catemito", 3]],
  ["Habilitaci&oacute;n", "&iquest;Qu&eacute; falta para mover la primera caja?", ["acacias-seis", 2]],
];

const T = {
  apertura: [0.0,  4.6],
  preguntas:[4.6,  4.6 + PREGUNTAS.length * PASO],
};
T.resumen = [T.preguntas[1], T.preguntas[1] + 3.8];
T.vuelta  = [T.resumen[1], T.resumen[1] + 4.2];
T.cierre  = [T.vuelta[1], T.vuelta[1] + 4.0];
const DUR = T.cierre[1];

const banda = (id, [cat, n]) => `
  <div style="position:absolute;left:0;top:0;width:${W}px;height:${BANDA}px;overflow:hidden">
    <img id="${id}" src="${photo(cat, n)}" style="position:absolute;left:50%;top:50%;width:${W}px;
      height:${BANDA}px;object-fit:cover;transform:translate(-50%,-50%) scale(1.08);
      transform-origin:center center">
    <div style="position:absolute;left:0;right:0;bottom:0;height:200px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>`;

const html = () => `<!doctype html><html lang="es"><head><meta charset="utf-8">
<style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;background:${C.navy};overflow:hidden}
body{font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.cap{position:absolute;inset:0;width:${W}px;height:${H}px;background:${C.navy}}
.mono{font-family:'IBM Plex Mono',monospace;font-weight:700;letter-spacing:.2em}
.disp{font-family:Fraunces,Georgia,serif;font-weight:600;color:#fff;letter-spacing:-.015em}
.chip{font-size:30px;color:#fff;background:${C.navy};padding:17px 26px}
</style></head><body>

<!-- 1 · Apertura -->
<div class="cap" id="apertura">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:1060px;overflow:hidden">
    <img id="ap-foto" src="${photo("el-barrancon", 1)}" style="position:absolute;left:50%;top:50%;
      width:${W}px;height:1060px;object-fit:cover;transform-origin:center center">
    <div style="position:absolute;left:0;right:0;bottom:0;height:230px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:80px;top:128px"><span class="mono chip">ANTES DE FIRMAR</span></div>
  <div style="position:absolute;left:80px;right:80px;top:1190px" id="ap-texto">
    <div style="width:104px;height:7px;background:${C.blue};margin-bottom:48px"></div>
    <div class="disp" style="font-size:112px;line-height:1.0">El arriendo no es<br>lo que te cuesta<br>la bodega.</div>
    <div id="ap-sub" style="font-size:48px;font-weight:300;color:rgba(255,255,255,.84);
      margin-top:50px;line-height:1.35;opacity:0">Cinco preguntas antes<br>de comparar dos cotizaciones.</div>
  </div>
</div>

<!-- 2 · Las cinco preguntas, una por pantalla -->
${PREGUNTAS.map(([n, q, f], i) => `
<div class="cap" id="pq-${i}" style="opacity:0">
  ${banda(`pq-foto-${i}`, f)}
  <div style="position:absolute;left:80px;top:128px"><span class="mono chip">${i + 1} DE ${PREGUNTAS.length}</span></div>
  <div style="position:absolute;left:80px;right:80px;top:1080px" id="pq-in-${i}">
    <div class="mono" style="font-size:132px;color:${C.blue};line-height:1;letter-spacing:0">${i + 1}</div>
    <div class="disp" style="font-size:86px;line-height:1.08;margin-top:34px">${n}</div>
    <div style="width:104px;height:7px;background:${C.blue};margin:46px 0 44px"></div>
    <div style="font-size:52px;font-weight:300;color:rgba(255,255,255,.88);line-height:1.34">${q}</div>
  </div>
</div>`).join("")}

<!-- 3 · Las cinco juntas: el cuadro que se captura -->
<div class="cap" id="resumen" style="opacity:0">
  <div style="position:absolute;left:80px;right:80px;top:200px">
    <div class="mono" style="font-size:30px;color:${C.blueLight}">GU&Aacute;RDALO</div>
    <div class="disp" style="font-size:76px;line-height:1.1;margin-top:30px">Las cinco, juntas.</div>
  </div>
  <div style="position:absolute;left:80px;right:80px;top:530px">
    ${PREGUNTAS.map(([n, q], i) => `
      <div style="padding:42px 0;border-top:${i === 0 ? `4px solid ${C.blue}` : "1px solid rgba(255,255,255,.22)"}">
        <div style="display:flex;align-items:baseline;gap:28px">
          <span class="mono" style="font-size:38px;color:${C.blue};width:50px;flex:none">${i + 1}</span>
          <div>
            <div class="disp" style="font-size:58px;line-height:1.1">${n}</div>
            <div style="font-size:40px;font-weight:300;color:rgba(255,255,255,.7);margin-top:12px;line-height:1.3">${q}</div>
          </div>
        </div>
      </div>`).join("")}
  </div>
</div>

<!-- 4 · La vuelta -->
<div class="cap" id="vuelta" style="opacity:0;background:#fff">
  <div style="position:absolute;left:80px;right:80px;top:620px">
    <div class="mono" style="font-size:30px;color:${C.blue}">LA VUELTA</div>
    <div class="disp" id="vu-texto" style="font-size:94px;line-height:1.1;color:${C.navy};margin-top:44px">
      Una bodega m&aacute;s cara<br>puede salir<br>m&aacute;s barata.</div>
    <div id="vu-sub" style="font-size:48px;font-weight:300;color:${C.slate};margin-top:50px;
      line-height:1.38;opacity:0">Si llega con radier alisado, trif&aacute;sica y seguridad operativa,
      no inviertes antes de mover la primera caja.</div>
  </div>
</div>

<!-- 5 · Cierre -->
<div class="cap" id="cierre" style="opacity:0">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:14px;background:${C.blue}"></div>
  <div style="position:absolute;left:80px;right:80px;top:10px;bottom:120px;
    display:flex;flex-direction:column;justify-content:center" id="cierre-in">
    <div class="mono" style="font-size:30px;color:${C.blueLight}">SAN BERNARDO &middot; TRATO DIRECTO</div>
    <div class="disp" style="font-size:106px;line-height:1.04;margin-top:46px">&iquest;Necesitas<br>una bodega?</div>
    <div class="disp" style="font-size:106px;line-height:1.04;color:${C.blueLight};margin-top:16px">Conversemos.</div>
    <div style="font-size:46px;font-weight:300;color:rgba(255,255,255,.86);margin-top:52px;line-height:1.38">
      Cinco recintos, de 180 a 14.000 m&sup2;.<br>Arriendo directo con el propietario.</div>
    <div style="display:inline-flex;align-self:flex-start;align-items:center;background:${C.blue};
      padding:36px 58px;margin-top:58px">
      <span style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:50px;color:#fff">portaldebodegas.cl</span>
    </div>
  </div>
</div>

<script>
const $ = (s) => document.querySelector(s);
const clamp = (v) => Math.max(0, Math.min(1, v));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const easeOutQuad = (p) => 1 - Math.pow(1 - p, 2);
const fade = (t, [a, b]) => Math.min(prog(t, a, a + 0.4), 1 - prog(t, b - 0.4, b));
const T = ${JSON.stringify(T)};
const N = ${PREGUNTAS.length};
const PASO = ${PASO};

window.render = (t) => {
  // 1 · apertura: la foto retrocede
  $("#apertura").style.opacity = fade(t, T.apertura);
  $("#ap-foto").style.transform = "translate(-50%,-50%) scale(" + (1.46 - 0.46 * easeOutQuad(prog(t, 0, 3.4))) + ")";
  const pt = easeOut(prog(t, 0.4, 1.5));
  $("#ap-texto").style.opacity = pt;
  $("#ap-texto").style.transform = "translateY(" + (44 * (1 - pt)) + "px)";
  $("#ap-sub").style.opacity = easeOut(prog(t, 2.4, 3.3));

  // 2 · una pregunta por pantalla, con deriva lenta sobre su foto
  for (let i = 0; i < N; i++) {
    const a = T.preguntas[0] + i * PASO;
    const b = a + PASO;
    $("#pq-" + i).style.opacity = fade(t, [a, b + 0.4]);
    const p = prog(t, a, b);
    // La foto deriva un 6% mientras la pregunta está en pantalla: sin esto
    // cada tarjeta se congela y el video vuelve a leerse como una foto.
    $("#pq-foto-" + i).style.transform = "translate(-50%,-50%) scale(" + (1.06 + 0.06 * p) + ")";
    const pe = easeOut(prog(t, a + 0.15, a + 0.95));
    $("#pq-in-" + i).style.opacity = pe;
    $("#pq-in-" + i).style.transform = "translateY(" + (40 * (1 - pe)) + "px)";
  }

  // 3 · las cinco juntas
  $("#resumen").style.opacity = fade(t, T.resumen);

  // 4 · la vuelta, en blanco
  $("#vuelta").style.opacity = fade(t, T.vuelta);
  const pv = easeOut(prog(t, T.vuelta[0] + 0.2, T.vuelta[0] + 1.0));
  $("#vu-texto").style.transform = "translateY(" + (30 * (1 - pv)) + "px)";
  $("#vu-sub").style.opacity = easeOut(prog(t, T.vuelta[0] + 1.6, T.vuelta[0] + 2.4));

  // 5 · cierre
  $("#cierre").style.opacity = Math.min(prog(t, T.cierre[0], T.cierre[0] + 0.45), 1);
  const pc = easeOut(prog(t, T.cierre[0] + 0.25, T.cierre[0] + 1.1));
  $("#cierre-in").style.opacity = pc;
  $("#cierre-in").style.transform = "translateY(" + (38 * (1 - pc)) + "px)";
};
</script></body></html>`;

(async () => {
  const outDir = path.join(__dirname, "salida");
  const frameDir = path.join(outDir, "frames-costos");
  fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });

  const browser = await chromium.launch({ executablePath: chromePath() });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.setContent(html(), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);

  const total = Math.round(DUR * FPS);
  console.log(`Renderizando ${total} cuadros (${DUR.toFixed(1)}s a ${FPS} fps, ${W}x${H})`);
  for (let f = 0; f < total; f++) {
    await page.evaluate((t) => window.render(t), f / FPS);
    await page.screenshot({ path: path.join(frameDir, `f-${String(f).padStart(4, "0")}.png`) });
    if (f % 48 === 0) process.stdout.write(`  ${f}/${total}\r`);
  }
  await browser.close();

  const mp4 = path.join(outDir, "costos-antes-de-firmar.mp4");
  execFileSync("ffmpeg", ["-y", "-framerate", String(FPS),
    "-i", path.join(frameDir, "f-%04d.png"),
    "-c:v", "libx264", "-preset", "slow", "-crf", "18",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4],
    { stdio: ["ignore", "ignore", "pipe"] });

  fs.rmSync(frameDir, { recursive: true, force: true });
  console.log(`\n✓ ${mp4}  (${Math.round(fs.statSync(mp4).size / 1024)} KB, ${DUR.toFixed(1)}s)`);
})();
