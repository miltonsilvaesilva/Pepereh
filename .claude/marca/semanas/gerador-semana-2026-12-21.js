// Semana de 21/12 a 25/12/2026 — usa o CSS do gerador base
const { chromium } = require('playwright');
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/gerador-semana.js', 'utf8');
const A = '/home/user/pepereh/assets';
const OUT = __dirname + '/2026-12-21';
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




/* Segunda 21/12 — Segunda Digital (P2, B): facturação electrónica para todas as empresas (notícia aprovada de 13/12, fonte: Mercado) */
const m = 'seg21-carrossel-';
it[m + 1] = S('B', `<div class="tag grad">Segunda Digital</div><div class="h1" style="font-size:90px">Facturação electrónica para <span class="grad">todas as empresas.</span></div><div class="p">A partir de 1 de Janeiro de 2027. O que muda e como se preparar.</div>`, '<span class="grad">Deslize →</span>');
it[m + 2] = S('B', `<div class="num grad">01 · O QUE MUDA</div><div class="h2">Facturas electrónicas, comunicadas em tempo real à AGT.</div><div class="card">Abrange as empresas dos regimes geral e simplificado do IVA, a partir de 1 de Janeiro de 2027.</div>`, '<span class="page">2/6</span>');
it[m + 3] = S('B', `<div class="num grad">02 · ATÉ AGORA</div><div class="h2">Só os grandes contribuintes e os fornecedores do Estado.</div><div class="card">Obrigados desde 1 de Janeiro de 2026, ao abrigo do Regime Jurídico das Facturas (Decreto Presidencial n.º 71/25).</div>`, '<span class="page">3/6</span>');
it[m + 4] = S('B', `<div class="num grad">03 · O QUE É PRECISO</div><div class="h2">Três requisitos:</div><ul class="list"><li>Software de facturação certificado pela AGT</li><li>Comunicação dos dados em tempo real</li><li>Registo de cada estabelecimento</li></ul>`, '<span class="page">4/6</span>');
it[m + 5] = S('B', `<div class="num grad">04 · PREPARE-SE JÁ</div><div class="h2">Antes de 1 de Janeiro:</div><ul class="list"><li>Confirme o seu enquadramento</li><li>Reveja o software actual</li><li>Garanta internet em cada ponto de venda</li><li>Forme quem factura</li></ul>`, '<span class="page">5/6</span>');
it[m + 6] = S('B', `<div class="tag grad">PEPEREH</div><div class="h2">Facturação ligada ao stock e à contabilidade.</div><div class="p">Leia o artigo completo em pepereh.com/noticias. Confirme sempre as suas obrigações junto da AGT ou do seu contabilista.</div><div class="pill">pepereh.com</div>`, '<span class="page">6/6</span>');

/* Quarta 23/12 — Gestão que funciona (P3, A): planear 2027 numa página */
const k = [
  ['Onde estamos', 'O que correu bem em 2026, o que correu mal e porquê. Três linhas chegam.'],
  ['Onde queremos chegar', 'No máximo três objectivos para 2027. Claros, com número e prazo.'],
  ['Como vamos lá chegar', 'Para cada objectivo, duas ou três iniciativas concretas.'],
  ['Como vamos medir', 'Um indicador por objectivo, acompanhado todos os meses.'],
  ['Quem e quando', 'Cada iniciativa com um responsável e uma data.'],
];
it['qua23-carrossel-1'] = S('A', `<div class="big">1</div><div class="tag">Gestão que funciona</div><div class="h1">Planeie 2027 <span class="grad">numa página.</span></div><div class="p">Cinco perguntas para começar o ano com rumo.</div>`, 'Deslize →');
k.forEach(([t, d], i) => it[`qua23-carrossel-${i + 2}`] = S('A', `<div class="big">${i + 1}</div><div class="num accent">PERGUNTA ${i + 1}</div><div class="h2">${t}</div><div class="p">${d}</div>`, `<span class="page">${i + 2}/7</span>`));
it['qua23-carrossel-7'] = S('A', `<div class="tag">Conclusão</div><div class="h2">Um plano simples que se cumpre vale mais do que um plano perfeito na gaveta.</div><div class="p">Reveja a página todos os meses e ajuste o que for preciso.</div><div class="p" style="font-weight:700;color:#0b0b14">Guarde · Partilhe com a sua equipa</div>`, '<span class="page">7/7</span>');

/* Quinta 24/12 — Reel «Em 30 segundos» (B) do carrossel de quarta */
const reel = [
  `<div class="tag grad">Em 30 segundos</div><div class="h1" style="font-size:112px">Planeie 2027 <span class="grad">numa página.</span></div>`,
  `<div class="num grad">1</div><div class="h1" style="font-size:110px">Onde estamos?</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">O que correu bem e mal em 2026.</div>`,
  `<div class="num grad">2</div><div class="h1" style="font-size:104px">Onde queremos chegar?</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">No máximo três objectivos.</div>`,
  `<div class="num grad">3</div><div class="h1" style="font-size:104px">Como vamos lá chegar?</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Iniciativas concretas.</div>`,
  `<div class="num grad">4</div><div class="h1" style="font-size:110px">Como vamos medir?</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Um indicador por objectivo.</div>`,
  `<div class="num grad">5</div><div class="h1" style="font-size:110px">Quem e quando?</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Responsável e data para cada passo.</div>`,
  `<div class="h1" style="font-size:96px">Simples, que se cumpre, <span class="grad">revisto todos os meses.</span></div><div class="p" style="font-size:44px;color:rgba(255,255,255,.75)">think big. · pepereh.com</div>`,
];
reel.forEach((x, i) => it[`qui24-reel-cena-${i + 1}`] = V('B', x));

/* Sexta 25/12 — Boas Festas (P5, C) */
it['sex25-imagem'] = S('C', `<div class="tag">25 de Dezembro</div><div class="h1" style="font-size:112px">Boas Festas.</div><div class="card">A equipa da PEPEREH deseja a todos os clientes, parceiros e amigos um Feliz Natal e um 2027 cheio de ideias que se tornam realidade.</div>`, 'think big.');
const r2 = [
  `<div class="tag">25 de Dezembro</div><div class="h1" style="font-size:130px">Boas Festas.</div>`,
  `<div class="h1" style="font-size:96px">Obrigado a clientes, parceiros e amigos por mais um ano.</div>`,
  `<div class="h1" style="font-size:100px">Que 2027 traga ideias que se tornam realidade.</div>`,
  `<div class="h1" style="font-size:120px">Feliz Natal.</div><div class="p" style="font-size:48px;font-weight:700">think big. · pepereh.com</div>`,
];
r2.forEach((x, i) => it[`sex25-reel-cena-${i + 1}`] = V('C', x));

/* Stories */
it['seg21-story-sondagem'] = V('B', `<div class="tag grad">Pergunta rápida</div><div class="h1">A sua empresa já emite <span class="grad">factura electrónica?</span></div><div class="sticker">Espaço para o autocolante<br>«SONDAGEM»: Sim / Ainda não</div>`);
it['ter22-story-pergunta'] = V('A', `<div class="tag">Queremos saber</div><div class="h1">Qual é o <span class="grad">grande objectivo</span> da sua empresa para 2027?</div><div class="sticker">Espaço para o autocolante<br>«PERGUNTAS»</div>`);
it['qua23-story-partilha'] = V('C', `<div class="tag">Novo carrossel</div><div class="h1">Planeie 2027 numa página.</div><div class="p" style="font-size:48px;font-weight:700">Cinco perguntas para começar o ano com rumo.</div><div class="sticker" style="border-color:rgba(255,255,255,.6);color:#fff">Partilhe aqui o carrossel de hoje</div>`);
it['qui24-story-faq'] = V('B', `<div class="tag grad">Pergunta frequente</div><div class="h1">Quanto tempo demora um <span class="grad">projecto?</span></div><div class="p" style="font-size:46px;font-weight:700;color:#fff">Depende das necessidades de cada cliente. O prazo é definido em conjunto e fica indicado na proposta.</div>`);
it['sex25-story-boasfestas'] = V('C', `<div class="tag">25 de Dezembro</div><div class="h1" style="font-size:120px">Feliz Natal.</div><div class="p" style="font-size:48px;font-weight:700">Da equipa PEPEREH, com votos de um excelente 2027.</div>`);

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
