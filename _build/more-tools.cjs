// 언어별 페이지 아래에 붙는 "다른 도구" 링크. 검색엔진이 한 페이지에서 나머지 앱 페이지를 찾아가게 한다.
// 각 앱에 그 언어 페이지가 없으면 영어 페이지로 보낸다.
const LANGS = {
  iso: ['en', 'es', 'pt', 'de', 'fr', 'id', 'ja'],
  dummy: ['en', 'ja', 'zh', 'es', 'pt', 'de', 'fr'],
  boiler: ['en', 'ja', 'es', 'pt', 'de', 'fr'],
  tube: ['en', 'ja', 'es', 'pt', 'de', 'fr', 'id'],
};
const DIR = { iso: 'pipe-iso', dummy: 'dummy-support', boiler: 'boilermaker', tube: 'tube-bend' };
const T = {
  en: ['More tools for pipe and plate work', 'Piping isometric and cut length', 'Pipe saddle cut and trunnion', 'Cone, head and plate layout', 'Tube bending marks and gain', 'Free printable pipe saddle template (PDF)'],
  ja: ['配管・製缶のほかのツール', '配管アイソメ図と切断長', '枝管サドルカット・トラニオン展開', 'コーン・鏡板・製缶展開図', 'チューブ曲げマーキング計算', 'サドル型紙PDF（無料・英語）'],
  zh: ['其他管道与钣金工具', '管道轴测图与下料长度（英文）', '马鞍口与弯头支撑展开', '锥体、封头与钣金展开（英文）', '弯管划线计算（英文）', '免费马鞍口模板 PDF（英文）'],
  es: ['Más herramientas para tubería y pailería', 'Isométricos de tubería y corte', 'Boca de pescado y trunnion', 'Desarrollo de conos y tapas', 'Marcas y ganancia para doblar tubo', 'Plantilla PDF gratis de boca de pescado (en inglés)'],
  pt: ['Mais ferramentas para tubulação e caldeiraria', 'Isométrico de tubulação e corte', 'Boca de lobo e trunnion', 'Planificação de cones e tampos', 'Marcas e ganho para dobrar tubos', 'Gabarito PDF grátis de boca de lobo (em inglês)'],
  de: ['Weitere Werkzeuge für Rohr und Blech', 'Rohrleitungs-Isometrie und Zuschnitt', 'Sattelschnitt und Trunnion', 'Kegel, Böden und Blechabwicklung', 'Biegemarken und Schnittlänge', 'Kostenlose Sattelschablone als PDF (englisch)'],
  fr: ['Autres outils pour tuyauterie et chaudronnerie', 'Isométrique de tuyauterie et coupe', 'Gueule de loup et trunnion', 'Développés de cônes et fonds', 'Repères de cintrage de tube', 'Gabarit PDF gratuit de gueule de loup (en anglais)'],
  id: ['Alat lain untuk pipa dan pelat', 'Isometrik pipa dan panjang potong', 'Potongan saddle dan trunnion (Inggris)', 'Bukaan kerucut dan pelat (Inggris)', 'Tanda tekuk tubing', 'Template saddle PDF gratis (Inggris)'],
};
function links(lang, self) {
  const t = T[lang];
  const out = ['iso', 'dummy', 'boiler', 'tube'].map((k, i) => [k, `/${DIR[k]}/${LANGS[k].includes(lang) ? lang : 'en'}/`, t[i + 1]]).filter(x => x[0] !== self);
  out.push(['saddle', '/pipe-saddle-template/', t[5]]);
  return { title: t[0], items: out.map(([, href, label]) => ({ href, label })) };
}
const alternates = k => ['ko', ...LANGS[k]].map(l => `<link rel="alternate" hreflang="${l}" href="https://gua091016.github.io/${DIR[k]}/${l === 'ko' ? '' : l + '/'}">`)
  .concat(`<link rel="alternate" hreflang="x-default" href="https://gua091016.github.io/${DIR[k]}/en/">`).join('\n');
const NAMES = { ko: '한국어', en: 'English', ja: '日本語', zh: '中文', es: 'Español', pt: 'Português', de: 'Deutsch', fr: 'Français', id: 'Indonesia' };
module.exports = { LANGS, DIR, NAMES, links, alternates };
