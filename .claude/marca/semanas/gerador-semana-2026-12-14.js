// Semana de 14/12 a 18/12/2026 — usa o CSS do gerador base
const { chromium } = require('playwright');
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/gerador-semana.js', 'utf8');
const A = '/home/user/pepereh/assets';
const OUT = __dirname + '/2026-12-14';
let css = eval('`' + src.split('const css = `')[1].split('`;\nconst logo')[0] + '`');
css += `.C .list li:before{background:#fff}.C .num{color:#fff;opacity:.9}
.C .card{margin-top:40px;padding:34px 40px;border-radius:32px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);font-weight:500;font-size:38px;line-height:1.45;color:#fff}
.C .src{font-weight:600;font-size:28px;margin-top:40px;opacity:.85}.B .src{font-weight:600;font-size:28px;margin-top:40px;color:rgba(255,255,255,.6)}
.biz{display:grid;gap:22px;margin-top:44px}.biz>div{display:flex;align-items:center;gap:28px;background:#fff;border-radius:28px;padding:22px 28px;color:#0b0b14}
.biz img{height:70px;width:190px;object-fit:contain}.biz .dark{background:#01070a;border-radius:16px;padding:4px}
.biz b{display:block;font-weight:800;font-size:32px}.biz span{font-weight:500;font-size:26px;color:#4a4a58;line-height:1.3}
.kpi{display:flex;gap:26px;align-items:baseline}.kpi em{font-style:normal;font-weight:800;font-size:150px;line-height:1;opacity:.12}`;
const logo = (l) => `<img class="logo" src="file://${A}/${l ? 'logo-white-360.png' : 'logo-wordmark.svg'}">`;
const glows = `<div class="g1"></div><div class="g2"></div>`;
const S = (style, inner, right = '', w = 1080, h = 1350, extra = '') =>
  ({ w, h, html: `<div class="s ${style} ${extra}" style="width:${w}px;height:${h}px">${style === 'B' ? glows : ''}<div class="z">${inner}</div><div class="foot">${logo(style !== 'A')}<span class="${style === 'A' ? 'accent' : ''}">${right}</span></div></div>` });
const V = (style, inner) => S(style, inner, '', 1080, 1920, 'st');
const it = {};



/* Segunda 14/12 — Segunda Digital (P2, B): Lei de Protecção de Dados em linguagem clara */
const m = 'seg14-carrossel-';
it[m + 1] = S('B', `<div class="tag grad">Segunda Digital</div><div class="h1" style="font-size:92px">Protecção de dados pessoais, em <span class="grad">linguagem clara.</span></div><div class="p">O que a Lei n.º 22/11 pede às empresas e instituições em Angola.</div>`, '<span class="grad">Deslize →</span>');
it[m + 2] = S('B', `<div class="num grad">01 · A LEI</div><div class="h2">Lei n.º 22/11, de 17 de Junho de 2011.</div><div class="card">Aplica-se a quem trata dados pessoais em Angola — nos sectores público, privado e cooperativo. Clientes, colaboradores, fornecedores: todos contam.</div>`, '<span class="page">2/6</span>');
it[m + 3] = S('B', `<div class="num grad">02 · OS PRINCÍPIOS</div><div class="h2">Dados tratados com regras:</div><ul class="list"><li>Para uma finalidade clara</li><li>Só os necessários</li><li>Exactos e actualizados</li><li>Guardados só o tempo preciso</li><li>Com transparência</li></ul>`, '<span class="page">3/6</span>');
it[m + 4] = S('B', `<div class="num grad">03 · QUEM FISCALIZA</div><div class="h2">A Agência de Protecção de Dados (APD).</div><div class="card">É a autoridade que supervisiona o cumprimento da lei — e a quem determinados tratamentos de dados devem ser comunicados.</div>`, '<span class="page">4/6</span>');
it[m + 5] = S('B', `<div class="num grad">04 · POR ONDE COMEÇAR</div><div class="h2">Quatro passos práticos:</div><ul class="list"><li>Mapear que dados recolhe e porquê</li><li>Limitar quem lhes acede</li><li>Proteger sistemas e cópias de segurança</li><li>Confirmar as obrigações junto da APD</li></ul>`, '<span class="page">5/6</span>');
it[m + 6] = S('B', `<div class="tag grad">PEPEREH</div><div class="h2">Dados protegidos são clientes com confiança.</div><div class="p">Ajudamos a organizar e proteger os sistemas da sua empresa. Para questões jurídicas, consulte sempre um advogado.</div><div class="pill">pepereh.com</div>`, '<span class="page">6/6</span>');

/* Quarta 16/12 — Tecnologia certa (P4, A): cópias de segurança */
it['qua16-imagem'] = S('A', `<div class="tag">Tecnologia certa</div><div class="h1" style="font-size:88px">E se perdesse <span class="grad">tudo amanhã?</span></div><div class="p">Avaria, roubo, ransomware ou um simples erro. A regra 3-2-1 das cópias de segurança:</div>
<ul class="list"><li><b>3</b> cópias dos dados importantes</li><li><b>2</b> suportes diferentes</li><li><b>1</b> cópia fora do escritório (ou na cloud)</li></ul><div class="p" style="font-weight:700;color:#0b0b14">E teste a recuperação de vez em quando.</div>`, 'pepereh.com');


const r2 = [
  `<div class="tag">Tecnologia certa</div><div class="h1" style="font-size:112px">E se perdesse <span class="grad">tudo amanhã?</span></div>`,
  `<div class="h1" style="font-size:104px">Avaria. Roubo. Ransomware. Um simples erro.</div>`,
  `<div class="num accent">REGRA 3-2-1</div><div class="h1" style="font-size:150px">3</div><div class="p" style="font-size:52px">cópias dos dados importantes</div>`,
  `<div class="num accent">REGRA 3-2-1</div><div class="h1" style="font-size:150px">2</div><div class="p" style="font-size:52px">suportes diferentes</div>`,
  `<div class="num accent">REGRA 3-2-1</div><div class="h1" style="font-size:150px">1</div><div class="p" style="font-size:52px">cópia fora do escritório (ou na cloud)</div>`,
  `<div class="h1" style="font-size:96px">E teste a <span class="grad">recuperação.</span></div><div class="p" style="font-size:44px">think big. · pepereh.com</div>`,
];
r2.forEach((x, i) => it[`qua16-reel-cena-${i + 1}`] = V('A', x));

/* Quinta 17/12 — Reel «Em 30 segundos» da Segunda Digital (B) */
const reel = [
  `<div class="tag grad">Em 30 segundos</div><div class="h1" style="font-size:108px">Protecção de dados <span class="grad">pessoais.</span></div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Lei n.º 22/11</div>`,
  `<div class="num grad">01</div><div class="h1" style="font-size:104px">Aplica-se a quem trata dados em Angola.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Público, privado e cooperativo.</div>`,
  `<div class="num grad">02</div><div class="h1" style="font-size:104px">Finalidade clara.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Só os dados necessários.</div>`,
  `<div class="num grad">03</div><div class="h1" style="font-size:104px">Quem fiscaliza: a APD.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Agência de Protecção de Dados.</div>`,
  `<div class="num grad">04</div><div class="h1" style="font-size:104px">Comece por mapear os seus dados.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Que dados, porquê e quem acede.</div>`,
  `<div class="h1" style="font-size:96px">Dados protegidos, <span class="grad">clientes com confiança.</span></div><div class="p" style="font-size:44px;color:rgba(255,255,255,.75)">think big. · pepereh.com</div>`,
];
reel.forEach((x, i) => it[`qui17-reel-cena-${i + 1}`] = V('B', x));

/* Sexta 18/12 — Think big (P5, C): valor «Compromisso com Angola» */
it['sex18-imagem'] = S('C', `<div class="tag">Os nossos valores</div><div class="h1" style="font-size:104px">Compromisso com Angola.</div><div class="card">Contribuímos para o desenvolvimento económico e tecnológico do país — com soluções criadas aqui, para chegar mais longe.</div>`, 'think big.');

/* Stories */
it['seg14-story-sondagem'] = V('B', `<div class="tag grad">Pergunta rápida</div><div class="h1">A sua empresa sabe que <span class="grad">dados pessoais</span> guarda?</div><div class="sticker">Espaço para o autocolante<br>«SONDAGEM»: Sim / Nem por isso</div>`);
it['ter15-story-pergunta'] = V('A', `<div class="tag">Queremos saber</div><div class="h1">Onde guarda as <span class="grad">cópias de segurança</span> da sua empresa?</div><div class="sticker">Espaço para o autocolante<br>«PERGUNTAS»</div>`);
it['qua16-story-dica'] = V('C', `<div class="tag">Dica rápida</div><div class="h1">Um backup que nunca foi testado é só uma esperança.</div><div class="p" style="font-size:48px;font-weight:700">Teste a recuperação.</div><div class="sticker" style="border-color:rgba(255,255,255,.6);color:#fff">Partilhe aqui a publicação de hoje</div>`);
it['qui17-story-faq'] = V('B', `<div class="tag grad">Pergunta frequente</div><div class="h1">Fazem manutenção depois da <span class="grad">entrega?</span></div><div class="p" style="font-size:50px;font-weight:700;color:#fff">Sim. Prestamos suporte e manutenção após a entrega.</div>`);
it['sex18-story-valores'] = V('C', `<div class="tag">Os nossos valores</div><div class="h1">Compromisso com Angola.</div><div class="p" style="font-size:48px;font-weight:700">Conheça os 7 valores da PEPEREH.</div><div class="sticker" style="border-color:rgba(255,255,255,.6);color:#fff">Espaço para o autocolante<br>«LINK» → pepereh.com/#missao</div>`);

(async () => {
  const b = await chromium.launch();
  for (const [n, s] of Object.entries(it)) {
    const p = await b.newPage({ viewport: { width: s.w, height: s.h } });
    const f = `${__dirname}/tmp-${n}.html`;
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${s.html}</body></html>`);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${OUT}/${n}.png` }); fs.unlinkSync(f); await p.close();
  }
  await b.close();
  console.log(Object.keys(it).length, 'imagens');
})();
