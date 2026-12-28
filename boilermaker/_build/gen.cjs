// 제관 계산기 소개 페이지 생성: 저장소 루트에서 node boilermaker/_build/gen.cjs
// ko = template.html, 나머지 언어 = text.json(스토어 등록정보 문구)으로 boilermaker/<언어>/index.html
const fs = require('fs'), path = require('path');
const M = require('../../_build/more-tools.cjs'), text = require('./text.json');
const DIR = path.join(__dirname, '..'), B = 'https://gua091016.github.io/boilermaker/';
const tpl = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8').replace(/\r\n/g, '\n');
const css = tpl.match(/<style>[\s\S]*?<\/style>/)[0];
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const T = {
  en: { t: 'Boilermaker Layout Calculator App | Cone Development, Dished Head Nozzles, Chord to Arc', d: 'Android layout calculator for boilermakers and plate fabricators: cone and reducer flat patterns, square to round, dished head nozzle openings, chord to arc, lobster-back elbows, tank volume and weight. PDF and 1:1 DXF.', h: 'Boilermaker Layout Calculator', play: 'Get it on Google Play', ads: 'No ads · 16 languages', priv: 'Privacy policy', scr: 'Screens', alt: ['Cone and square-to-round input', 'Shell and head nozzle input', 'Head nozzle cut table', 'Square to round flat pattern', 'Branch cut and run-pipe hole'] },
  ja: { t: '製缶展開図アプリ｜コーン展開・鏡板ノズル・弦長→弧長 計算', d: '製缶・板金の展開計算Androidアプリ。コーン・レジューサ・角→丸の展開図、鏡板ノズル穴、弦長→弧長のケガキ、エビ曲げエルボ、タンク容量、重量まで36種。PDFと1:1 DXF出力。', h: '製缶計算機：展開図とケガキ', play: 'Google Play で入手', ads: '広告なし · 16言語', priv: 'プライバシーポリシー', scr: '画面', alt: ['コーンと角→丸の入力', '胴板と鏡板ノズルの入力', '鏡板ノズルのカット表', '角→丸の展開図', '枝管カットと主管の穴'] },
  es: { t: 'Calculadora de pailería y calderería | Desarrollo de conos y trazado en lámina', d: 'App Android para paileros y caldereros: desarrollo de conos y reducciones, cuadrado a redondo, boquillas en tapas, cuerda a arco, codos segmentados, volumen de tanques y peso. PDF y DXF 1:1.', h: 'Pailería y calderería: desarrollo y trazado', play: 'Disponible en Google Play', ads: 'Sin anuncios · 16 idiomas', priv: 'Política de privacidad', scr: 'Pantallas', alt: ['Datos de cono y cuadrado a redondo', 'Datos de virola y boquilla en tapa', 'Tabla de corte de la boquilla', 'Desarrollo de cuadrado a redondo', 'Corte de derivación y agujero en el tubo'] },
  pt: { t: 'Calculadora de caldeiraria | Planificação de cone, redução e traçagem em chapa', d: 'App Android para caldeireiros: planificação de cones e reduções, quadrado para redondo, bocal no tampo, corda para arco, curva gomada, volume de tanque e peso de chapa. PDF e DXF 1:1.', h: 'Caldeiraria: planificação e traçagem', play: 'Disponível no Google Play', ads: 'Sem anúncios · 16 idiomas', priv: 'Política de privacidade', scr: 'Telas', alt: ['Dados de cone e quadrado para redondo', 'Dados de costado e bocal no tampo', 'Tabela de corte do bocal', 'Planificação de quadrado para redondo', 'Corte da derivação e furo no tubo'] },
  de: { t: 'Blechabwicklung App | Kegel abwickeln, Stutzen im Boden, Sehne → Bogen', d: 'Android-App für Behälter- und Apparatebau: Kegel- und Reduzierungsabwicklung, eckig auf rund, Stutzenlöcher in Böden, Sehne in Bogenlänge, Segmentbogen, Behälterinhalt und Gewicht. PDF und 1:1-DXF.', h: 'Blechabwicklung und Anriss im Behälterbau', play: 'Jetzt bei Google Play', ads: 'Keine Werbung · 16 Sprachen', priv: 'Datenschutzerklärung', scr: 'Bildschirme', alt: ['Eingabe für Kegel und eckig → rund', 'Eingabe für Mantel und Stutzen im Boden', 'Schnitttabelle für den Stutzen', 'Abwicklung eckig → rund', 'Abzweigschnitt und Loch im Hauptrohr'] },
  fr: { t: 'Application chaudronnerie | Développé de cône, traçage et piquages sur fond', d: 'Application Android pour chaudronniers : développé de cône et de réduction, carré → rond, tubulure sur fond bombé, corde → arc, coude à segments, volume de réservoir et poids. PDF et DXF 1:1.', h: 'Chaudronnerie : développés et traçage', play: 'Disponible sur Google Play', ads: 'Sans publicité · 16 langues', priv: 'Politique de confidentialité', scr: 'Écrans', alt: ['Saisie du cône et du carré → rond', 'Saisie de la virole et de la tubulure sur fond', 'Table de coupe de la tubulure', 'Développé carré → rond', 'Coupe du piquage et trou dans le tube'] },
};
const nav = cur => '    <div class="lang">\n' + ['ko', ...M.LANGS.boiler].map(l => `      <a href="/boilermaker/${l === 'ko' ? '' : l + '/'}" hreflang="${l}" lang="${l}"${l === cur ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('\n') + '\n    </div>';
const li = s => { const i = s.indexOf(' — '); return `<li>${i > 0 ? `<b>${e(s.slice(0, i))}</b>${e(s.slice(i))}` : e(s)}</li>`; };
fs.writeFileSync(path.join(DIR, 'index.html'), tpl.replace('<!--ALT-->', M.alternates('boiler')).replace('<!--LANG-->', nav('ko')));
for (const l of M.LANGS.boiler) {
  const t = T[l], x = text[l], m = M.links(l, 'boiler'), url = `${B}${l}/`;
  const free = x.sec[x.sec.length - 1], secs = x.sec.slice(0, -1);
  const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: t.h, operatingSystem: 'Android', applicationCategory: 'UtilitiesApplication', inLanguage: l, description: t.d, url, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } };
  const html = `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.t)}</title>
<meta name="description" content="${e(t.d)}">
<link rel="canonical" href="${url}">
${M.alternates('boiler')}
<meta property="og:type" content="website">
<meta property="og:title" content="${e(t.t)}">
<meta property="og:description" content="${e(t.d)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${B}icon.png">
<link rel="icon" href="../icon.png">
${css}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script src="/ga.js" defer></script></head>
<body>
<div class="wrap">
  <div class="topbar">
    <a class="home" href="/">KOREA FITTER</a>
${nav(l)}
  </div>

  <header class="hero">
    <img src="../icon.png" alt="">
    <div>
      <h1>${e(t.h)}</h1>
${x.intro.map(p => `      <p>${e(p)}</p>`).join('\n')}
      <div class="badges">
        <a href="https://play.google.com/store/apps/details?id=com.gua091016.boilermaker" target="_blank" rel="noopener">${e(t.play)}</a>
        <span>mm / inch</span>
        <span>${e(t.ads)}</span>
        <a href="../privacy.html">${e(t.priv)}</a>
      </div>
    </div>
  </header>

  <main>
  <section>
    <h2>${e(t.scr)}</h2>
    <div class="shots"><div class="phones">
${['cone', 'shell', 'head', 's2r', 'branch'].map((n, i) => `      <img src="../shots/${l}-${n}.webp" alt="${e(t.alt[i])}" width="540" height="960" loading="lazy">`).join('\n')}
    </div></div>
  </section>

${secs.map(s => `  <section>
    <h2>${e(s.h)}</h2>
    <div class="group"><ul>
${s.li.map(v => '      ' + li(v)).join('\n')}
    </ul></div>
  </section>`).join('\n\n')}

  <section>
    <h2>${e(free.h)}</h2>
    <div class="group">
${free.p.map(p => `      <p>${e(p)}</p>`).join('\n')}
    </div>
  </section>

  <section>
    <h2>${e(m.title)}</h2>
    <ul class="guide-links">
${m.items.map(i => `      <li><a href="${i.href}">${e(i.label)}</a></li>`).join('\n')}
    </ul>
  </section>
  </main>

  <footer>© KOREA FITTER · <a href="mailto:gua091016@gmail.com">gua091016@gmail.com</a></footer>
</div>
</body>
</html>
`;
  fs.mkdirSync(path.join(DIR, l), { recursive: true }); fs.writeFileSync(path.join(DIR, l, 'index.html'), html); console.log(l, html.length);
}
