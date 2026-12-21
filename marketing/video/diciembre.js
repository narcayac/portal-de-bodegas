// Video — El diciembre operativo.
//
// Versión en movimiento de marketing/calendario/. El carrusel tiene que
// mostrar el calendario como cuatro filas quietas; acá el tiempo PASA:
// diciembre se enciende, enero y febrero se apagan al cruzar, marzo llega.
// Esa es la razón de que esta pieza exista en video y no sea el carrusel
// exportado a mp4.
//
// REGLAS QUE APLICAN (ver CLAUDE.md):
//   · El texto nunca va encima de la foto. La foto ocupa una banda y el
//     texto va sobre navy sólido.
//   · Abre en movimiento, no en foto fija. Un reel que arranca quieto se
//     lee como una foto en el feed y se pasa de largo.
//   · Ninguna pieza puede favorecernos siempre: a los 18 s hay un corte a
//     blanco con el caso en que NO conviene apurarse.
//   · Ninguna cifra puede contradecir lib/guias.js. Las dos que se usan
//     —1,21% y 3,59%— están en la guía de balance 2026, ya publicada.
//
// Mecánica heredada de build.js: el DOM se arma una vez y cada cuadro
// sólo actualiza estilos vía window.render(t).
//
// Formato: 1080x1920 (9:16). 24 fps.
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { C, FONTS, photo, chromePath } = require("../shared/brand.js");

const W = 1080, H = 1920, FPS = 24;

// ── Guion ─────────────────────────────────────────────────────────────
const T = {
  apertura:  [0.0,  3.4],   // foto retrocediendo + titular
  calendario:[3.4,  10.2],  // los cuatro meses, uno a uno
  cifra:     [10.2, 14.6],  // 1,21% contando
  barras:    [14.6, 18.6],  // buscar contra negociar
  otraCara:  [18.6, 21.0],  // corte a blanco: cuándo no apurarse
  cierre:    [21.0, 24.4],  // CTA
};
const DUR = T.cierre[1];

const FOTO = photo("el-barrancon", 1);

const html = () => `<!doctype html><html lang="es"><head><meta charset="utf-8">
<style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;background:${C.navy};overflow:hidden}
body{font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.cap{position:absolute;inset:0;width:${W}px;height:${H}px}
.mono{font-family:'IBM Plex Mono',monospace;font-weight:700;letter-spacing:.2em}
.disp{font-family:Fraunces,Georgia,serif;font-weight:600;color:#fff;letter-spacing:-.015em}
#foto-marco{position:absolute;left:0;top:0;width:${W}px;height:1120px;overflow:hidden}
#foto{position:absolute;left:50%;top:50%;width:${W}px;height:1120px;object-fit:cover;
  transform-origin:center center}
#foto-fund{position:absolute;left:0;right:0;bottom:0;height:220px;
  background:linear-gradient(to bottom,transparent,${C.navy})}
.franja{position:absolute;left:0;right:0;background:${C.navy}}
</style></head><body>

<!-- ── 1 · Apertura ── -->
<div class="cap" id="apertura">
  <div id="foto-marco"><img id="foto" src="${FOTO}"><div id="foto-fund"></div></div>
  <div class="franja" style="top:1120px;bottom:0"></div>
  <div style="position:absolute;left:84px;top:132px" class="mono"
    id="ap-fecha" style="font-size:30px">
    <span style="font-size:30px;color:#fff;background:${C.navy};padding:16px 24px">DICIEMBRE 2026</span>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:1240px" id="ap-texto">
    <div style="width:96px;height:6px;background:${C.blue};margin-bottom:46px"></div>
    <div class="disp" style="font-size:118px;line-height:1.0">Marzo se<br>decide en<br>diciembre.</div>
  </div>
</div>

<!-- ── 2 · Calendario ── -->
<div class="cap" id="calendario" style="opacity:0">
  <div style="position:absolute;left:84px;right:84px;top:300px">
    <div class="mono" style="font-size:28px;color:${C.blueLight}">ENTRE HOY Y MARZO</div>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:470px">
    ${["DIC", "ENE", "FEB", "MAR"].map((m, i) => `
      <div id="mes-${i}" style="display:flex;align-items:center;gap:34px;margin-bottom:46px;opacity:0">
        <div id="caja-${i}" style="width:180px;height:132px;flex:none;border:5px solid rgba(255,255,255,.22);
          display:flex;align-items:center;justify-content:center">
          <span class="mono" id="sigla-${i}" style="font-size:46px;color:rgba(255,255,255,.5)">${m}</span>
        </div>
        <div style="flex:1;height:12px;background:rgba(255,255,255,.14);position:relative">
          <div id="linea-${i}" style="position:absolute;left:0;top:0;height:100%;width:0%;background:${C.blue}"></div>
        </div>
        <div id="rotulo-${i}" style="width:300px;flex:none;font-size:42px;font-weight:300;
          color:rgba(255,255,255,.5)">${["Se decide", "Se detiene", "Se detiene", "Se opera"][i]}</div>
      </div>`).join("")}
  </div>
  <div style="position:absolute;left:84px;right:84px;top:1290px;opacity:0" id="cal-remate">
    <div style="width:96px;height:6px;background:${C.blue};margin-bottom:40px"></div>
    <div class="disp" style="font-size:72px;line-height:1.14">Dos de esos cuatro<br>meses no cuentan.</div>
  </div>
</div>

<!-- ── 3 · La cifra ── -->
<div class="cap" id="cifra" style="opacity:0">
  <div style="position:absolute;left:84px;right:84px;top:560px">
    <div class="disp" id="num" style="font-size:300px;line-height:.9">0,00<span style="font-size:170px">%</span></div>
    <div style="width:96px;height:6px;background:${C.blue};margin:56px 0 44px"></div>
    <div class="disp" id="num-pie" style="font-size:66px;line-height:1.18;opacity:0">De las bodegas<br>clase A, eso queda<br>disponible.</div>
  </div>
  <div class="mono" style="position:absolute;left:84px;bottom:160px;font-size:26px;font-weight:400;
    letter-spacing:.06em;color:rgba(255,255,255,.55)">NAI SARR&Agrave; &middot; PRIMER SEMESTRE 2026</div>
</div>

<!-- ── 4 · Barras ── -->
<div class="cap" id="barras" style="opacity:0">
  <div style="position:absolute;left:84px;right:84px;top:520px">
    <div class="mono" style="font-size:34px;color:${C.blueLight};margin-bottom:30px">NEGOCIAR</div>
    <div style="height:104px;background:rgba(255,255,255,.1)">
      <div id="b-neg" style="width:0%;height:100%;background:${C.blueLight}"></div>
    </div>
    <div class="mono" style="font-size:34px;color:${C.blue};margin:94px 0 30px">BUSCAR</div>
    <div style="height:104px;background:rgba(255,255,255,.1)">
      <div id="b-bus" style="width:0%;height:100%;background:${C.blue}"></div>
    </div>
  </div>
  <div style="position:absolute;left:84px;right:84px;top:1240px;opacity:0" id="bar-remate">
    <div style="width:96px;height:6px;background:${C.blue};margin-bottom:40px"></div>
    <div class="disp" style="font-size:76px;line-height:1.14">El precio se negocia.<br>La disponibilidad no.</div>
  </div>
</div>

<!-- ── 5 · La otra cara, en blanco ── -->
<div class="cap" id="otracara" style="opacity:0;background:#fff">
  <div style="position:absolute;left:84px;right:84px;top:720px">
    <div class="mono" style="font-size:28px;color:${C.blue}">LA OTRA CARA</div>
    <div class="disp" id="oc-texto" style="font-size:84px;line-height:1.14;color:${C.navy};margin-top:40px">
      Salvo que tu contrato<br>venza a mitad de a&ntilde;o.</div>
    <div style="font-size:40px;font-weight:300;color:${C.slate};margin-top:44px;line-height:1.4">
      Ah&iacute; adelantarse es pagar dos arriendos.</div>
  </div>
</div>

<!-- ── 6 · Cierre ── -->
<div class="cap" id="cierre" style="opacity:0">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:12px;background:${C.blue}"></div>
  <div style="position:absolute;left:84px;right:84px;top:640px" id="cierre-in">
    <div class="mono" style="font-size:28px;color:${C.blueLight}">SAN BERNARDO &middot; TRATO DIRECTO</div>
    <div class="disp" style="font-size:118px;line-height:1.0;margin-top:44px">&iquest;Marzo es<br>tu fecha?</div>
    <div style="font-size:42px;font-weight:300;color:rgba(255,255,255,.86);margin-top:46px;line-height:1.42">
      Cinco recintos, de 180 a 14.000 m&sup2;.<br>Sin comisi&oacute;n de corretaje.</div>
    <div style="display:inline-flex;align-items:center;background:${C.blue};padding:34px 56px;margin-top:62px">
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
// Aparece y desaparece con cruces de 0,4 s
const fade = (t, [a, b]) => Math.min(prog(t, a, a + 0.4), 1 - prog(t, b - 0.4, b));

const T = ${JSON.stringify(T)};

window.render = (t) => {
  // ── 1 · apertura: la foto RETROCEDE desde un plano cerrado ──
  $("#apertura").style.opacity = fade(t, T.apertura);
  const pa = easeOutQuad(prog(t, 0, 3.0));
  $("#foto").style.transform = "translate(-50%,-50%) scale(" + (1.5 - 0.5 * pa) + ")";
  const pt = easeOut(prog(t, 0.5, 1.6));
  $("#ap-texto").style.opacity = pt;
  $("#ap-texto").style.transform = "translateY(" + (40 * (1 - pt)) + "px)";

  // ── 2 · calendario: los meses entran uno a uno ──
  $("#calendario").style.opacity = fade(t, T.calendario);
  for (let i = 0; i < 4; i++) {
    const t0 = T.calendario[0] + 0.5 + i * 1.05;
    const p = easeOut(prog(t, t0, t0 + 0.7));
    const activo = (i === 0 || i === 3);
    $("#mes-" + i).style.opacity = p;
    $("#mes-" + i).style.transform = "translateX(" + (-50 * (1 - p)) + "px)";
    // La línea se dibuja sólo en los meses que cuentan
    $("#linea-" + i).style.width = (activo ? 100 * easeOut(prog(t, t0 + 0.3, t0 + 1.0)) : 0) + "%";
    if (activo) {
      const q = easeOut(prog(t, t0 + 0.25, t0 + 0.8));
      $("#caja-" + i).style.background = "rgba(6,122,204," + q + ")";
      $("#caja-" + i).style.borderColor = "rgba(6,122,204," + (0.22 + 0.78 * q) + ")";
      $("#sigla-" + i).style.color = "rgba(255,255,255," + (0.5 + 0.5 * q) + ")";
      $("#rotulo-" + i).style.color = "rgba(255,255,255," + (0.5 + 0.5 * q) + ")";
      $("#rotulo-" + i).style.fontWeight = q > 0.5 ? 600 : 300;
    }
  }
  const pcr = easeOut(prog(t, T.calendario[0] + 4.9, T.calendario[0] + 5.7));
  $("#cal-remate").style.opacity = pcr;
  $("#cal-remate").style.transform = "translateY(" + (34 * (1 - pcr)) + "px)";

  // ── 3 · la cifra cuenta hasta 1,21 ──
  $("#cifra").style.opacity = fade(t, T.cifra);
  const pn = easeOut(prog(t, T.cifra[0] + 0.3, T.cifra[0] + 1.9));
  $("#num").innerHTML = (1.21 * pn).toFixed(2).replace(".", ",") +
    '<span style="font-size:170px">%</span>';
  const pnp = easeOut(prog(t, T.cifra[0] + 2.0, T.cifra[0] + 2.8));
  $("#num-pie").style.opacity = pnp;
  $("#num-pie").style.transform = "translateY(" + (30 * (1 - pnp)) + "px)";

  // ── 4 · las barras: negociar llega rápido y se detiene; buscar sigue ──
  $("#barras").style.opacity = fade(t, T.barras);
  $("#b-neg").style.width = (24 * easeOut(prog(t, T.barras[0] + 0.3, T.barras[0] + 0.9))) + "%";
  $("#b-bus").style.width = (100 * easeOut(prog(t, T.barras[0] + 1.0, T.barras[0] + 2.6))) + "%";
  const pbr = easeOut(prog(t, T.barras[0] + 2.6, T.barras[0] + 3.3));
  $("#bar-remate").style.opacity = pbr;
  $("#bar-remate").style.transform = "translateY(" + (34 * (1 - pbr)) + "px)";

  // ── 5 · corte a blanco ──
  $("#otracara").style.opacity = fade(t, T.otraCara);
  const po = easeOut(prog(t, T.otraCara[0] + 0.2, T.otraCara[0] + 0.9));
  $("#oc-texto").style.transform = "translateY(" + (26 * (1 - po)) + "px)";

  // ── 6 · cierre ──
  $("#cierre").style.opacity = Math.min(prog(t, T.cierre[0], T.cierre[0] + 0.45), 1);
  const pc = easeOut(prog(t, T.cierre[0] + 0.25, T.cierre[0] + 1.1));
  $("#cierre-in").style.opacity = pc;
  $("#cierre-in").style.transform = "translateY(" + (36 * (1 - pc)) + "px)";
};
</script></body></html>`;

(async () => {
  const outDir = path.join(__dirname, "salida");
  const frameDir = path.join(outDir, "frames-dic");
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

  const mp4 = path.join(outDir, "diciembre-operativo.mp4");
  execFileSync("ffmpeg", ["-y", "-framerate", String(FPS),
    "-i", path.join(frameDir, "f-%04d.png"),
    "-c:v", "libx264", "-preset", "slow", "-crf", "18",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4],
    { stdio: ["ignore", "ignore", "pipe"] });

  fs.rmSync(frameDir, { recursive: true, force: true });
  console.log(`\n✓ ${mp4}  (${Math.round(fs.statSync(mp4).size / 1024)} KB, ${DUR.toFixed(1)}s)`);
})();
