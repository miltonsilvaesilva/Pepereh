// Semana de 28/12/2026 a 01/01/2027/2026 — usa o CSS do gerador base
const { chromium } = require('playwright');
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/gerador-semana.js', 'utf8');
const A = '/home/user/pepereh/assets';
const OUT = __dirname + '/2026-12-28';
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





/* Segunda 28/12 — Reel P1 (B): o que significa «assumir a execução» */
const r1 = [
  `<div class="tag grad">Do problema à execução</div><div class="h1" style="font-size:104px">O que significa <span class="grad">assumir a execução?</span></div>`,
  `<div class="num grad">01</div><div class="h1" style="font-size:104px">Perceber o problema antes de propor.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Ouvir, perguntar, confirmar.</div>`,
  `<div class="num grad">02</div><div class="h1" style="font-size:104px">Um plano com prazos claros.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Combinado e por escrito.</div>`,
  `<div class="num grad">03</div><div class="h1" style="font-size:104px">Um só responsável.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Sem passar a bola.</div>`,
  `<div class="num grad">04</div><div class="h1" style="font-size:104px">Acompanhar depois da entrega.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Suporte e manutenção.</div>`,
  `<div class="h1" style="font-size:92px">Um cliente não procura um fornecedor. <span class="grad">Procura quem resolva.</span></div><div class="p" style="font-size:44px;color:rgba(255,255,255,.75)">think big. · pepereh.com</div>`,
];
r1.forEach((x, i) => it[`seg28-reel-cena-${i + 1}`] = V('B', x));

/* Quinta 31/12 — Fim de ano (P5, C) */
it['qui31-imagem'] = S('C', `<div class="tag">31 de Dezembro</div><div class="h1" style="font-size:104px">Obrigado, 2026.</div><div class="card">A clientes, parceiros e amigos: obrigado pela confiança. Em 2027, continuamos a transformar ideias em realidade.</div>`, 'think big.');
const r2 = [
  `<div class="tag">31 de Dezembro</div><div class="h1" style="font-size:130px">Obrigado, 2026.</div>`,
  `<div class="h1" style="font-size:100px">A clientes, parceiros e amigos: obrigado pela confiança.</div>`,
  `<div class="h1" style="font-size:104px">Em 2027, pensamos ainda maior.</div>`,
  `<div class="h1" style="font-size:120px">Feliz Ano Novo.</div><div class="p" style="font-size:48px;font-weight:700">think big. · pepereh.com</div>`,
];
r2.forEach((x, i) => it[`qui31-reel-cena-${i + 1}`] = V('C', x));

/* Stories */
it['seg28-story-sondagem'] = V('B', `<div class="tag grad">Pergunta rápida</div><div class="h1">Num fornecedor, o que pesa mais: <span class="grad">preço ou prazo?</span></div><div class="sticker">Espaço para o autocolante<br>«SONDAGEM»: Preço / Prazo</div>`);
it['ter29-story-pergunta'] = V('A', `<div class="tag">Queremos saber</div><div class="h1">Que processo da sua empresa quer <span class="grad">digitalizar em 2027?</span></div><div class="sticker">Espaço para o autocolante<br>«PERGUNTAS»</div>`);
it['qua30-story-dica'] = V('C', `<div class="tag">Dica rápida</div><div class="h1">Verificação em dois passos em todas as contas.</div><div class="p" style="font-size:48px;font-weight:700">Um minuto que evita muitos problemas.</div><div class="sticker" style="border-color:rgba(255,255,255,.6);color:#fff">Partilhe aqui o carrossel de hoje</div>`);
it['qui31-story-fimdeano'] = V('C', `<div class="tag">31 de Dezembro</div><div class="h1" style="font-size:112px">Obrigado, 2026.</div><div class="p" style="font-size:48px;font-weight:700">Partilhe também o vídeo de hoje.</div>`);
it['sex01-story-anonovo'] = V('B', `<div class="tag grad">1 de Janeiro</div><div class="h1" style="font-size:120px">Feliz <span class="grad">2027.</span></div><div class="p" style="font-size:48px;color:rgba(255,255,255,.8)">Ideias que se tornam realidade. think big.</div>`);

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
