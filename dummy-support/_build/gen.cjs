// 더미 서포트 소개 페이지 생성: 저장소 루트에서 node dummy-support/_build/gen.cjs
// template.html + text.cjs → dummy-support/index.html(ko) 와 dummy-support/<언어>/index.html
const fs = require('fs'), path = require('path');
const M = require('../../_build/more-tools.cjs'), text = require('./text.cjs');
const DIR = path.join(__dirname, '..'), B = 'https://gua091016.github.io/dummy-support/';
const tpl = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8').replace(/\r\n/g, '\n');
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// [제목, 설명, h1]
const SEO = {
  en: ['Pipe Saddle Cut & Trunnion Calculator App | 1:1 Fishmouth Template', 'Android app for pipe fitters: saddle (fishmouth) cuts, laterals, elbow trunnions, dummy legs, H-beam supports and elbow miters. Get the layout table, a full-scale PDF wrap-around template and a 1:1 DXF.', 'Pipe saddle cut and trunnion layout, ready for the shop floor'],
  ja: ['配管展開図アプリ｜枝管サドルカット・トラニオン・エルボ角度切り', 'パイプの枝付け（サドルカット）、斜め分岐、エルボトラニオン、ダミーサポート、エルボ角度切りの展開を計算するAndroidアプリ。座標表、実寸の型紙PDF、1:1のDXFを出力します。', '枝管サドルカットとトラニオンの展開を、現場ですぐ使える形に'],
  zh: ['管道马鞍口展开计算 App｜支管、斜三通、弯头支撑 1:1 模板', '面向管工的 Android 应用：计算马鞍口（鱼嘴口）、斜支管、弯头 Trunnion、Dummy 支撑、H 型钢支撑和弯头斜切的展开，输出坐标表、1:1 PDF 模板和 DXF。', '马鞍口与弯头支撑展开，现场直接划线'],
  es: ['Calculadora de boca de pescado en tubería | Plantilla PDF 1:1 y trunnion', 'App Android para tuberos: boca de pescado (corte de silla), laterales, trunnion en codo, dummy, soportes de viga H y corte de codos. Tabla de trazado, plantilla PDF a escala real y DXF 1:1.', 'Boca de pescado y trunnion en tubería, listos para el taller'],
  pt: ['Calculadora de boca de lobo em tubo | Gabarito PDF 1:1 e trunnion', 'App Android para encanador industrial: boca de lobo (corte de sela), lateral, trunnion em curva, dummy, suporte de viga H e corte de curvas. Tabela de traçagem, gabarito PDF em escala real e DXF 1:1.', 'Boca de lobo e trunnion em tubulação, prontos para a oficina'],
  de: ['Rohrabwicklung App | Sattelschnitt, Rohrabzweig & Trunnion 1:1', 'Android-App für Rohrschlosser: Sattelschnitt am Rohrabzweig, Schrägabzweig, Trunnion am Rohrbogen, Dummy Support, H-Träger-Stütze und Bogenschnitt. Mit Koordinatentabelle, 1:1-PDF-Schablone und DXF.', 'Sattelschnitt und Trunnion abwickeln, bereit für die Werkstatt'],
  fr: ['Calcul gueule de loup et piquage tuyauterie | Gabarit PDF 1:1', 'Application Android pour tuyauteurs : gueule de loup, piquage à 90° ou oblique, trunnion sur coude, dummy, support en poutre H et coupe de coude. Table de traçage, gabarit PDF à l’échelle 1 et DXF 1:1.', "Gueule de loup et trunnion en tuyauterie, prêts pour l'atelier"],
};
const langNav = cur => '    <div class="lang" aria-label="Language">\n' + ['ko', ...M.LANGS.dummy].map(l => `      <a href="/dummy-support/${l === 'ko' ? '' : l + '/'}" hreflang="${l}" lang="${l}"${l === cur ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('\n') + '\n    </div>';
for (const l of ['ko', ...M.LANGS.dummy]) {
  let s = tpl.replace('<!--ALT-->', M.alternates('dummy')).replace('<!--LANG-->', langNav(l));
  if (l !== 'ko') {
    const d = { ...text[l], heroTitle: SEO[l][2] }, [title, desc] = SEO[l];
    s = s.replace('<html lang="ko">', `<html lang="${l}">`)
      .replace(/<title>.*?<\/title>/, `<title>${e(title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + e(desc))
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + e(title))
      .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + e(desc))
      .replace(`rel="canonical" href="${B}"`, `rel="canonical" href="${B}${l}/"`)
      .replace(`property="og:url" content="${B}"`, `property="og:url" content="${B}${l}/"`)
      .replace(/  <section class="search-guides"[\s\S]*?<\/section>\n\n/, '')
      .replace(/(data-i18n="(\w+)"[^>]*>)[^<]*/g, (m, a, k) => { if (!d[k]) throw Error(l + ' ' + k); return a + e(d[k]); })
      .replace(/href="index\.html"/, `href="/dummy-support/${l}/"`)
      .replace(/href="privacy\.html"/g, 'href="../privacy.html"')
      .replace(/src="shots\/ko-(\d+)\.webp" alt="[^"]*"/g, (_, n) => `src="../shots/${l}-${n}.webp" alt="${e({ '01': d.fact1Title, '02': d.fact2Title, '03': d.feature3Title, '04': d.saddleTitle, '05': d.lateralTitle, '06': d.trunnionTitle, '07': d.beamTitle, '08': d.feature6Title }[n])}"`)
      .replace(/url\((['"]?)(?!data|http|\/|\.\.)/g, 'url($1../')
      .replace(/src="(type_\w+\.\w+|icon\.png)"/g, 'src="../$1"');
    const alts = { straight: d.straightTitle, saddle: d.saddleTitle, lateral: d.lateralTitle, trunnion: d.trunnionTitle, beam: d.beamTitle, miter: d.miterTitle };
    s = s.replace(/(src="\.\.\/type_(\w+?)\.\w+" alt=")[^"]*/g, (_, a, k) => a + e(alts[k]));
    const m = M.links(l, 'dummy');
    s = s.replace('</main>', `  <section class="more-tools">\n    <div class="wrap">\n      <h2>${e(m.title)}</h2>\n      <ul class="guide-links">\n${m.items.map(i => `        <li><a href="${i.href}">${e(i.label)}</a></li>`).join('\n')}\n      </ul>\n    </div>\n  </section>\n</main>`);
    const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Dummy Support Calculator', operatingSystem: 'Android', applicationCategory: 'UtilitiesApplication', inLanguage: l, description: desc, url: `${B}${l}/`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } };
    s = s.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
  }
  s = s.replace(/ data-(i18n|shot)="[^"]*"/g, '');
  const out = path.join(DIR, l === 'ko' ? '' : l, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s); console.log(l, s.length);
}
