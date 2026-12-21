// Video — Lo que no aparece en el precio por metro.
//
// Contenido nuevo: el punto 9 del checklist publicado ("costos totales, no
// solo el canon") nunca salió a redes, y es el más útil de los diez.
//
// POR QUÉ ESTA PIEZA FUNCIONA SIENDO CONTRARIA A NUESTRO INTERÉS: hace que
// cualquier arriendo —el nuestro incluido— se vea más caro que su titular de
// UF/m². Eso es exactamente la regla de no favorecernos siempre, y es lo que
// hace que se guarde en vez de que se pase de largo. Un arrendador que te
// enseña a sumar los costos que no cotiza es el que termina ganando la visita.
//
// LÍMITE DURO: la pieza enumera QUÉ PREGUNTAR, nunca CUÁNTO. No tenemos cifras
// publicadas de gastos comunes, garantías ni habilitación, y en Chile el IVA
// del arriendo y las contribuciones dependen del inmueble y del contrato. Por
// eso cada línea es una pregunta, no un monto. Si alguna vez se agregan montos,
// tienen que venir de un documento citable.
//
// La mecánica es la de build.js: DOM una vez, window.render(t) por cuadro.
// Formato: 1080x1920 (9:16). 24 fps.
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { C, FONTS, photo, chromePath } = require("../shared/brand.js");

const W = 1080, H = 1920, FPS = 24;

// Las siete líneas que suman. El canon va primero porque es la única que
// todos cotizan; las otras seis son las que aparecen después de firmar.
const LINEAS = [
  ["El canon",        "&iquest;En UF o en pesos?",                        true],
  ["Gastos comunes",  "&iquest;Qu&eacute; incluyen y c&oacute;mo se reparten?",       false],
  ["Garant&iacute;a",       "&iquest;Cu&aacute;ntos meses, y c&oacute;mo se devuelve?",     false],
  ["Reajuste",        "&iquest;Cada cu&aacute;nto, y contra qu&eacute; &iacute;ndice?",          false],
  ["Seguros",         "&iquest;Qui&eacute;n contrata y qu&eacute; cubre exactamente?",   false],
  ["Contribuciones",  "&iquest;Las paga el propietario o t&uacute;?",             false],
  ["Habilitaci&oacute;n",   "&iquest;Qu&eacute; falta para mover la primera caja?",     false],
];

const FILA_H = 152;
const T = {
  apertura: [0.0,  4.0],
  lista:    [4.0,  19.6],   // 7 líneas × 2,1 s + remate
  vuelta:   [19.6, 24.2],   // la que juega en contra nuestra
  cierre:   [24.2, 28.0],
};
const DUR = T.cierre[1];
const FOTO = photo("alto-las-acacias", 1);

const html = () => `<!doctype html><html lang="es"><head><meta charset="utf-8">
<style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;background:${C.navy};overflow:hidden}
body{font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.cap{position:absolute;inset:0;width:${W}px;height:${H}px}
.mono{font-family:'IBM Plex Mono',monospace;font-weight:700;letter-spacing:.2em}
.disp{font-family:Fraunces,Georgia,serif;font-weight:600;color:#fff;letter-spacing:-.015em}
</style></head><body>

<!-- 1 · Apertura -->
<div class="cap" id="apertura">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:1040px;overflow:hidden">
    <img id="foto" src="${FOTO}" style="position:absolute;left:50%;top:50%;width:${W}px;
      height:1040px;object-fit:cover;transform-origin:center center">
    <div style="position:absolute;left:0;right:0;bottom:0;height:220px;
      background:linear-gradient(to bottom,transparent,${C.navy})"></div>
  </div>
  <div style="position:absolute;left:0;right:0;top:1040px;bottom:0;background:${C.navy}"></div>
  <div style="position:absolute;left:84px;top:124px">
    <span class="mono" style="font-size:28px;color:#fff;background:${C.navy};padding:16px 24px">ANTES DE FIRMAR</span>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:1170px" id="ap-texto">
    <div style="width:96px;height:6px;background:${C.blue};margin-bottom:46px"></div>
    <div class="disp" style="font-size:104px;line-height:1.02">El arriendo no es<br>lo que te cuesta<br>la bodega.</div>
    <div id="ap-sub" style="font-size:42px;font-weight:300;color:rgba(255,255,255,.8);
      margin-top:44px;line-height:1.4;opacity:0">Dos cotizaciones con el mismo precio por metro
      pueden costar muy distinto.</div>
  </div>
</div>

<!-- 2 · La lista que se apila -->
<div class="cap" id="lista" style="opacity:0">
  <div style="position:absolute;left:84px;right:84px;top:170px">
    <div class="mono" style="font-size:28px;color:${C.blueLight}">LO QUE SUMA</div>
    <div class="disp" style="font-size:62px;line-height:1.1;margin-top:28px">Siete preguntas<br>antes de comparar.</div>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:470px">
    ${LINEAS.map(([n, q], i) => `
      <div id="ln-${i}" style="opacity:0;height:${FILA_H}px;display:flex;align-items:center;gap:30px;
        border-top:${i === 0 ? `3px solid ${C.blue}` : "1px solid rgba(255,255,255,.18)"}">
        <div id="num-${i}" class="mono" style="font-size:30px;color:${C.blueLight};width:56px;flex:none">${i + 1}</div>
        <div style="flex:1">
          <div id="nom-${i}" style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:50px;
            color:#fff;line-height:1.1">${n}</div>
          <div id="pre-${i}" style="font-size:36px;font-weight:300;color:rgba(255,255,255,.62);
            margin-top:10px;line-height:1.3">${q}</div>
        </div>
      </div>`).join("")}
  </div>
</div>

<!-- 3 · La vuelta: lo que juega en contra del titular barato -->
<div class="cap" id="vuelta" style="opacity:0;background:#fff">
  <div style="position:absolute;left:84px;right:84px;top:640px">
    <div class="mono" style="font-size:28px;color:${C.blue}">LA VUELTA</div>
    <div class="disp" id="vu-texto" style="font-size:88px;line-height:1.12;color:${C.navy};margin-top:40px">
      Una bodega m&aacute;s cara<br>puede salir m&aacute;s barata.</div>
    <div id="vu-sub" style="font-size:42px;font-weight:300;color:${C.slate};margin-top:46px;
      line-height:1.42;opacity:0">Si llega con radier alisado, trif&aacute;sica y seguridad operativa,
      no tienes que invertir antes de mover la primera caja.</div>
  </div>
</div>

<!-- 4 · Cierre -->
<div class="cap" id="cierre" style="opacity:0">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:12px;background:${C.blue}"></div>
  <div style="position:absolute;left:84px;right:84px;top:680px" id="cierre-in">
    <div class="mono" style="font-size:28px;color:${C.blueLight}">SAN BERNARDO &middot; TRATO DIRECTO</div>
    <div class="disp" style="font-size:96px;line-height:1.04;margin-top:44px">Pregunta las<br>siete. A nosotros<br>tambi&eacute;n.</div>
    <div style="font-size:42px;font-weight:300;color:rgba(255,255,255,.86);margin-top:46px;line-height:1.42">
      Arriendo directo con el propietario.<br>Sin comisi&oacute;n de corretaje.</div>
    <div style="display:inline-flex;align-items:center;background:${C.blue};padding:34px 56px;margin-top:60px">
      <span style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:46px;color:#fff">portaldebodegas.cl</span>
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
const N = ${LINEAS.length};
const PASO = 2.1;

window.render = (t) => {
  // 1 · apertura: la foto retrocede, el titular entra
  $("#apertura").style.opacity = fade(t, T.apertura);
  $("#foto").style.transform = "translate(-50%,-50%) scale(" + (1.46 - 0.46 * easeOutQuad(prog(t, 0, 3.2))) + ")";
  const pt = easeOut(prog(t, 0.4, 1.5));
  $("#ap-texto").style.opacity = pt;
  $("#ap-texto").style.transform = "translateY(" + (40 * (1 - pt)) + "px)";
  $("#ap-sub").style.opacity = easeOut(prog(t, 2.1, 3.0));

  // 2 · la lista se apila: cada línea entra y las anteriores se atenúan
  $("#lista").style.opacity = fade(t, T.lista);
  for (let i = 0; i < N; i++) {
    const t0 = T.lista[0] + 0.5 + i * PASO;
    const p = easeOut(prog(t, t0, t0 + 0.55));
    // La línea activa queda a plena intensidad; las ya vistas bajan a .45
    const activa = clamp(1 - prog(t, t0 + PASO, t0 + PASO + 0.5) * 0.55);
    $("#ln-" + i).style.opacity = p * activa;
    $("#ln-" + i).style.transform = "translateY(" + (26 * (1 - p)) + "px)";
    const viva = p > 0.5 && t < t0 + PASO + 0.5;
    $("#nom-" + i).style.color = viva ? "#fff" : "rgba(255,255,255,.9)";
    $("#num-" + i).style.color = viva ? "${C.blue}" : "${C.blueLight}";
  }

  // 3 · la vuelta, en blanco
  $("#vuelta").style.opacity = fade(t, T.vuelta);
  const pv = easeOut(prog(t, T.vuelta[0] + 0.2, T.vuelta[0] + 1.0));
  $("#vu-texto").style.transform = "translateY(" + (28 * (1 - pv)) + "px)";
  $("#vu-sub").style.opacity = easeOut(prog(t, T.vuelta[0] + 1.4, T.vuelta[0] + 2.2));

  // 4 · cierre
  $("#cierre").style.opacity = Math.min(prog(t, T.cierre[0], T.cierre[0] + 0.45), 1);
  const pc = easeOut(prog(t, T.cierre[0] + 0.25, T.cierre[0] + 1.1));
  $("#cierre-in").style.opacity = pc;
  $("#cierre-in").style.transform = "translateY(" + (36 * (1 - pc)) + "px)";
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
  await page.waitForTimeout(500);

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
