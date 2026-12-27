// 튜빙앱 소개 페이지 생성: node tube-bend/_build/build.cjs → tube-bend/index.html(ko), tube-bend/en/index.html(en)
// Google Play 에 공개되면 LIVE 를 true 로 바꾸고 다시 실행 (설치 버튼이 생김)
const fs=require('fs'),path=require('path');
const LIVE=false;
const B='https://gua091016.github.io/tube-bend/';
const T={
ko:{url:B,lang:'ko',up:'',home:'../',brand:'코리아피터',other:['en/','English'],
title:'튜브 벤딩 계산 앱 | 마킹 위치·게인·절단 길이 - 튜브 밴딩 마킹',
desc:'튜브 벤딩 마킹 위치, 게인, 절단 길이를 계산하는 핸드 밴더용 앱. 아이소로 그리고 센터값만 넣으면 옵셋·롤링까지 계산하고 3D로 확인합니다. 벤딩 공식도 정리했습니다.',
h1:'튜브 밴딩 마킹',lead:'아이소로 튜브 라인을 그리고 센터값만 넣으면, 핸드 밴더로 접을 마킹 위치를 시작 끝 기준으로 한 번에 계산합니다. 밴딩 각도와 돌림 방향, 절단 길이까지 함께 나옵니다.',
soon:'Google Play 곧 출시',play:'Google Play에서 설치',badges:['3/16"–1 1/4" · 6–30 mm','16개 언어 · mm / inch','광고 없음'],
sh:'앱 화면',shots:[['sketch','그리고 센터값 넣기','아이소 화면에 손가락으로 그립니다.'],['result','통마킹 결과','시작 끝에서 잰 위치와 절단 길이.'],['3d','접기 전에 3D 확인','빨간 띠가 마킹 위치입니다.'],['job','여러 줄 모아보기','한 작업에 모아 간섭을 봅니다.'],['gather','간격 맞추기','여러 줄을 일정한 간격으로.'],['fan','부채꼴 벤딩','모서리를 도는 다발 마킹.']],
fh:'기능',f:[['아이소 스케치',['손가락으로 그으면 아이소 6방향으로 정렬','선을 눌러 센터 길이(꼭짓점~꼭짓점) 입력','22.5° · 45° · 67.5° 기울기와 롤링 구간','대각 · 진행 · 옵셋 중 하나만 입력']],['통마킹 계산',['시작 끝 기준 마킹 위치와 간격','밴딩 각도 · 돌림(U자 · Z자 · 90°)','절단 길이와 줄어드는 길이(게인)','피팅 체결 최소 직관 경고']],['밴더 보정',['0 눈금 맞춤 · 각도 눈금 맞춤','기성품 밴더 표 내장','시험 밴딩 값으로 내 밴더 보정']],['여러 줄 작업',['프로젝트와 일괄 제작표','줄 간섭 확인','간격 맞추기 · 부채꼴 벤딩 · 다발']]],
gh:'튜브 벤딩 공식: 게인과 절단 길이',gp:['튜브를 접으면 모서리를 꺾지 않고 둥글게 돌아가기 때문에, 센터값을 모두 더한 길이보다 실제 튜브가 짧아도 됩니다. 이 차이가 게인(줄어드는 길이)입니다.'],
gt:[['밴딩 각도','게인(중심 반경 R 기준)','R 30 mm일 때'],['90°','약 0.429 × R','약 12.9 mm'],['45°','약 0.043 × R','약 1.3 mm']],gf:'게인 = 2 × R × tan(각도 ÷ 2) − R × 각도(라디안)  ·  절단 길이 = 센터값 합계 − 게인 합계',
oh:'옵셋 벤딩 길이',ot:[['각도','대각 센터 길이','진행 길이'],['22.5°','옵셋 × 2.613','옵셋 × 2.414'],['45°','옵셋 × 1.414','옵셋 × 1.000'],['67.5°','옵셋 × 1.082','옵셋 × 0.414']],on:'예: 옵셋 180 mm를 45°로 넘기면 대각 센터 길이는 254.6 mm입니다. 표의 값은 계산상 치수이고, 실제 값은 밴더와 튜브 재질에 따라 달라지니 시험 밴딩으로 확인하세요.',
qh:'자주 묻는 질문',q:[['무료로 쓸 수 있나요?','처음 3일은 모든 기능을 무료로 체험합니다(자동 결제 없음). 이후에는 매주 5개 라인까지 마킹을 무료로 계산할 수 있고, Pro는 월 구독 · 연 구독 · 평생 1회 구매 중에서 고릅니다.'],['인터넷이 없어도 되나요?','계산은 휴대폰 안에서 합니다. 무료 체험 확인과 결제, 업데이트 확인에는 인터넷이 필요합니다.'],['다른 회사 밴더도 되나요?','기성품 밴더 표가 들어 있고, 목록에 없는 밴더는 시험 밴딩 값을 넣어 내 밴더로 보정할 수 있습니다.']],
ph:'그린 라인과 입력한 치수, 밴더 설정은 휴대폰 안에만 저장됩니다. 서버에는 무료 체험을 한 번만 드리기 위한 암호화된 기기 값과 체험 시작 시각만 남습니다.',pv:'개인정보처리방침',tm:'이용약관',anchor:''},
en:{url:B+'en/',lang:'en',up:'../',home:'../../',brand:'KOREA FITTER',other:['../','한국어'],
title:'Tube Bending Calculator App | Bend Marks, Gain & Cut Length',
desc:'Tube bending calculator for hand benders. Draw the tubing in isometric, enter center lengths and get bend marks, gain, offsets and cut length, then check it in 3D. Formulas included.',
h1:'Tube Bending Calculator',lead:'Draw the tube run in isometric and enter the center-to-center lengths. The app gives every bend mark measured from one end, with bend angle, rotation and cut length, before you make the first bend.',
soon:'Coming soon to Google Play',play:'Get it on Google Play',badges:['3/16"–1 1/4" · 6–30 mm','16 languages · inch / mm','No ads'],
sh:'Screens',shots:[['sketch','Sketch and enter lengths','Draw with a finger on the isometric grid.'],['result','All marks at once','Measured from one end, with cut length.'],['3d','Check it in 3D','Red bands show the marks.'],['job','Many lines in one job','See them together and check clearance.'],['gather','Gather lines','Bring lines to an even spacing.'],['fan','Fan bending','Marks for bundles turning a corner.']],
fh:'Features',f:[['Isometric sketch',['Lines snap to 6 isometric directions','Tap a line to enter its center length','22.5° / 45° / 67.5° offsets and rolling offsets','Enter travel, run or offset and get the rest']],['Bend marks',['Mark positions measured from one end','Bend angle and rotation (U, Z, 90°)','Cut length with bend gain worked out','Warning for short straights at fittings']],['Bender settings',['Align to the 0 mark or the degree mark','Tables for common hand benders built in','Correct your own bender from a trial bend']],['Multiple lines',['Projects and fabrication list','Clearance check between lines','Gather lines, fan bending and bundles']]],
gh:'Tube bending gain formula and cut length',gp:['A bend follows a radius instead of a sharp corner, so the tube needed is shorter than the sum of the center-to-center lengths. That difference is the gain.'],
gt:[['Bend angle','Gain (R = centerline radius)','With R = 1"'],['90°','about 0.429 × R','about 0.43"'],['45°','about 0.043 × R','about 0.04"']],gf:'Gain = 2 × R × tan(angle ÷ 2) − R × angle (radians)  ·  Cut length = sum of center lengths − total gain',
oh:'Offset bend multipliers',ot:[['Angle','Travel (center to center)','Run'],['22.5°','offset × 2.613','offset × 2.414'],['45°','offset × 1.414','offset × 1.000'],['67.5°','offset × 1.082','offset × 0.414']],on:'Example: a 7" offset at 45° has a travel of 9.9". These are calculated dimensions. Real bends vary with the bender and tube material, so confirm with a trial bend.',
qh:'Questions',q:[['Is it free?','All features are free to try for the first 3 days, with no automatic charge. After that you can calculate marks for 5 lines a week for free. Pro is available monthly, yearly or as a one-time lifetime purchase.'],['Does it work offline?','Calculations run on your phone. Internet is needed to verify the free trial, make a purchase and check for updates.'],['Will it work with my bender?','Tables for common hand benders are built in. If yours is not listed, enter the result of a trial bend to correct it.']],
ph:'Your sketches, dimensions and bender settings stay on your phone. The only server record is an encrypted device value and the trial start time, used to give the free trial once per device.',pv:'Privacy policy',tm:'Terms of use',anchor:'#en'}};
const e=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const table=t=>`<div class="tw"><table><thead><tr>${t[0].map(c=>`<th>${e(c)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map(c=>`<td>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const css=`:root{--ink:#142235;--muted:#566473;--line:#dce6ef;--paper:#f3f5f7;--surface:#fff;--blue:#1d5c8f;--deep:#0d2236;--accent:#f2a93b}
*{box-sizing:border-box}body{margin:0;color:var(--ink);background:var(--paper);font-family:"Pretendard Variable",Pretendard,system-ui,-apple-system,"Segoe UI","Noto Sans KR",sans-serif;line-height:1.65;word-break:keep-all;-webkit-font-smoothing:antialiased}
img{max-width:100%;height:auto;display:block}a{color:var(--blue)}.wrap{width:min(1080px,calc(100% - 32px));margin:0 auto}
.topbar{min-height:64px;display:flex;align-items:center;justify-content:space-between}.topbar a{color:var(--ink);text-decoration:none;font-weight:800}.topbar .other{font-size:.9rem;font-weight:600;border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 14px}
.hero{background:linear-gradient(120deg,#1d5c8f,var(--deep));color:#fff;border-radius:24px;padding:44px 40px 0;display:grid;grid-template-columns:1.25fr .75fr;gap:32px;overflow:hidden}
.hero .txt{padding-bottom:44px}.hero .ic{width:76px;height:76px;border-radius:18px;margin-bottom:18px}.hero h1{margin:0;font-size:clamp(1.9rem,4.4vw,2.8rem);line-height:1.2;letter-spacing:-.02em}.hero p{margin:14px 0 0;opacity:.9;max-width:52ch}
.hero .ph{align-self:end;height:400px;overflow:hidden;border-radius:26px 26px 0 0;border:8px solid #050b12;border-bottom:0;max-width:280px;margin:0 auto;background:#fff}
.cta{display:inline-block;margin-top:24px;background:var(--accent);color:#1b1203;font-weight:800;padding:12px 22px;border-radius:12px;text-decoration:none}
.badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}.badges span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:5px 12px;font-size:.88rem}
section{margin-top:52px}h2{font-size:1.45rem;margin:0 0 16px;letter-spacing:-.02em}h3{margin:0 0 8px;font-size:1.05rem}
.shots{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.shots figure{margin:0;background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden}.shots img{width:100%}.shots figcaption{padding:14px 16px;border-top:1px solid var(--line);font-size:.93rem;color:var(--muted)}.shots b{display:block;color:var(--ink);font-size:1rem}
.groups{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.box{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px 22px}.box h3{color:var(--blue)}.box ul{margin:0;padding-left:18px;color:var(--muted)}
.box p{margin:0 0 12px}.box p:last-child{margin:0}.f{background:var(--paper);border-radius:10px;padding:12px 14px;font-weight:600}.tw{overflow-x:auto;margin:0 0 12px}table{border-collapse:collapse;width:100%;font-size:.95rem}th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);white-space:nowrap}th{color:var(--muted);font-weight:600}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}.qa{display:grid;gap:12px}.muted{color:var(--muted)}footer{margin:52px 0 36px;color:var(--muted);font-size:.9rem}footer a{margin-left:12px}
@media(max-width:820px){.hero{grid-template-columns:1fr;padding:32px 24px 0}.hero .txt{padding-bottom:0}.hero .ph{height:320px;max-width:240px}.shots{grid-template-columns:1fr 1fr;gap:12px}.groups,.two{grid-template-columns:1fr}}`;
for(const k of ['ko','en']){const t=T[k],u=t.up;
const play=`https://play.google.com/store/apps/details?id=com.gua091016.tubebend&referrer=${encodeURIComponent('utm_source=koreafitter_website&utm_medium=referral&utm_campaign=tube_bend_website&utm_content='+k)}`;
const faq={'@context':'https://schema.org','@type':'FAQPage',mainEntity:t.q.map(([a,b])=>({'@type':'Question',name:a,acceptedAnswer:{'@type':'Answer',text:b}}))};
const html=`<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.title)}</title>
<meta name="description" content="${e(t.desc)}">
<link rel="canonical" href="${t.url}">
<link rel="alternate" hreflang="ko" href="${B}">
<link rel="alternate" hreflang="en" href="${B}en/">
<link rel="alternate" hreflang="x-default" href="${B}en/">
<meta property="og:type" content="website">
<meta property="og:title" content="${e(t.title)}">
<meta property="og:description" content="${e(t.desc)}">
<meta property="og:url" content="${t.url}">
<meta property="og:image" content="${B}assets/${k}_3d.jpg">
<link rel="icon" href="${u}icon.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(faq)}</script>
<script src="/ga.js?v=29a1aad3b03e" defer></script>
</head>
<body>
<div class="wrap">
<div class="topbar"><a href="${t.home}">${t.brand}</a><a class="other" href="${t.other[0]}">${t.other[1]}</a></div>
<header class="hero"><div class="txt"><img class="ic" src="${u}icon.png" alt="" width="76" height="76"><h1>${e(t.h1)}</h1><p>${e(t.lead)}</p>
${LIVE?`<a class="cta" href="${e(play)}" target="_blank" rel="noopener">${t.play}</a>`:`<span class="cta">${t.soon}</span>`}
<div class="badges">${t.badges.map(b=>`<span>${e(b)}</span>`).join('')}</div></div>
<div class="ph"><img src="${u}assets/${k}_3d.jpg" alt="${e(t.shots[2][1])}" width="600" height="1185"></div></header>
<main>
<section><h2>${t.sh}</h2><div class="shots">${t.shots.map(([f,a,b])=>`<figure><img src="${u}assets/${k}_${f}.jpg" alt="${e(a)}" width="600" height="1185" loading="lazy"><figcaption><b>${e(a)}</b>${e(b)}</figcaption></figure>`).join('\n')}</div></section>
<section><h2>${t.fh}</h2><div class="groups">${t.f.map(([a,l])=>`<div class="box"><h3>${e(a)}</h3><ul>${l.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`).join('\n')}</div></section>
<section><h2>${e(t.gh)}</h2><div class="box">${t.gp.map(p=>`<p>${e(p)}</p>`).join('')}<p class="f">${e(t.gf)}</p>${table(t.gt)}</div></section>
<section><h2>${e(t.oh)}</h2><div class="box">${table(t.ot)}<p class="muted">${e(t.on)}</p></div></section>
<section><h2>${t.qh}</h2><div class="qa">${t.q.map(([a,b])=>`<div class="box"><h3>${e(a)}</h3><p>${e(b)}</p></div>`).join('\n')}</div></section>
<section class="box"><p class="muted">${e(t.ph)}</p></section>
</main>
<footer>© ${t.brand} · <a href="mailto:gua091016@gmail.com">gua091016@gmail.com</a><a href="${u}privacy.html${t.anchor}">${t.pv}</a><a href="${u}terms.html${t.anchor}">${t.tm}</a></footer>
</div>
</body>
</html>
`;
const out=path.join(__dirname,'..',k==='en'?'en':'','index.html');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,html);console.log(out,html.length);}
