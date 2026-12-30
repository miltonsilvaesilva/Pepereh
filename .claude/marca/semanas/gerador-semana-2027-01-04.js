// Semana de 04/01 a 08/01/2027 — usa o CSS do gerador base
const { chromium } = require('playwright');
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/gerador-semana.js', 'utf8');
const A = '/home/user/pepereh/assets';
const OUT = __dirname + '/2027-01-04';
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





/* Segunda 04/01 — Segunda Digital (P2, B): pagamentos digitais, o que as empresas precisam de saber.
   Único número: notícia aprovada de 06/12/2026 (fonte: Expansão). */
const m = 'seg04-carrossel-';
it[m + 1] = S('B', `<div class="tag grad">Segunda Digital</div><div class="h1" style="font-size:96px">Pagamentos digitais: <span class="grad">o que a sua empresa precisa de saber.</span></div>`, '<span class="grad">Deslize →</span>');
it[m + 2] = S('B', `<div class="num grad">01 · O CONTEXTO</div><div class="h2">Os angolanos pagam cada vez mais em digital.</div><div class="card">A rede Multicaixa movimentou 43,6 biliões de kwanzas nos primeiros nove meses de 2026, mais 34,4% do que no ano anterior.</div><div class="src">Fonte: Expansão</div>`, '<span class="page">2/6</span>');
it[m + 3] = S('B', `<div class="num grad">02 · ACEITAR</div><div class="h2">Dê ao cliente várias formas de pagar.</div><ul class="list"><li>TPA (cartão)</li><li>Pagamento pelo telemóvel</li><li>Referência e transferência</li></ul>`, '<span class="page">3/6</span>');
it[m + 4] = S('B', `<div class="num grad">03 · LIGAR</div><div class="h2">Cada pagamento ligado à factura e ao stock.</div><div class="card">Menos conferências à mão, menos erros e a caixa fechada em minutos.</div>`, '<span class="page">4/6</span>');
it[m + 5] = S('B', `<div class="num grad">04 · PROTEGER</div><div class="h2">Segurança em primeiro lugar.</div><ul class="list"><li>Só entidades autorizadas pelo BNA</li><li>Acessos com verificação em dois passos</li><li>Equipa treinada contra fraudes</li></ul>`, '<span class="page">5/6</span>');
it[m + 6] = S('B', `<div class="tag grad">PEPEREH</div><div class="h2">Pagamentos, facturação e gestão a falar entre si.</div><div class="p">Experiência em pagamentos digitais e interoperabilidade. Fale connosco.</div><div class="pill">pepereh.com</div>`, '<span class="page">6/6</span>');

/* Quarta 06/01 — Gestão que funciona (P3, A): 5 erros comuns de gestão em PME */
const k = [
  ['Misturar o dinheiro da empresa com o pessoal', 'Contas separadas desde o primeiro dia.'],
  ['Não saber quanto custa cada produto ou serviço', 'Sem custos claros, o preço é um palpite.'],
  ['Gerir sem números', 'Vendas, margem e caixa, acompanhados todos os meses.'],
  ['Tudo depende do dono', 'Processos escritos e tarefas delegadas.'],
  ['Adiar a digitalização', 'Comece pelo processo que mais tempo consome.'],
];
it['qua06-carrossel-1'] = S('A', `<div class="big">5</div><div class="tag">Gestão que funciona</div><div class="h1">5 erros comuns de gestão <span class="grad">em PME.</span></div><div class="p">E como evitá-los em 2027.</div>`, 'Deslize →');
k.forEach(([t, d], i) => it[`qua06-carrossel-${i + 2}`] = S('A', `<div class="big">${i + 1}</div><div class="num accent">ERRO ${i + 1}</div><div class="h2">${t}</div><div class="p">${d}</div>`, `<span class="page">${i + 2}/7</span>`));
it['qua06-carrossel-7'] = S('A', `<div class="tag">Conclusão</div><div class="h2">Corrigir um erro de cada vez já faz diferença.</div><div class="p">Qual destes reconhece na sua empresa? Conte-nos nos comentários.</div><div class="p" style="font-weight:700;color:#0b0b14">Guarde · Partilhe com a sua equipa</div>`, '<span class="page">7/7</span>');

/* Quinta 07/01 — Reel «Em 30 segundos» (A) do carrossel de quarta */
const ra = [
  `<div class="tag">Em 30 segundos</div><div class="h1" style="font-size:112px">5 erros de gestão <span class="grad">em PME.</span></div>`,
  ...k.map(([t, d], i) => `<div class="num accent">ERRO ${i + 1}</div><div class="h1" style="font-size:96px">${t}.</div><div class="p" style="font-size:48px">${d}</div>`),
  `<div class="h1" style="font-size:100px">Um erro de cada vez. <span class="grad">Já faz diferença.</span></div><div class="p" style="font-size:44px">think big. · pepereh.com</div>`,
];
ra.forEach((x, i) => it[`qui07-reel-cena-${i + 1}`] = V('A', x));

/* Sexta 08/01 — Reel P1 (B): as perguntas que fazemos antes de propor */
const q = [['Qual é o problema real?', 'Não o sintoma.'], ['Quem o sente no dia a dia?', 'Ouvimos quem usa.'], ['O que já existe e funciona?', 'Aproveitar antes de substituir.'], ['Como vamos medir o sucesso?', 'Um resultado concreto, combinado no início.']];
const rb = [
  `<div class="tag grad">Do problema à execução</div><div class="h1" style="font-size:104px">As perguntas que fazemos <span class="grad">antes de propor.</span></div>`,
  ...q.map(([t, d], i) => `<div class="num grad">0${i + 1}</div><div class="h1" style="font-size:104px">${t}</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">${d}</div>`),
  `<div class="h1" style="font-size:96px">Primeiro perceber. <span class="grad">Depois propor.</span></div><div class="p" style="font-size:44px;color:rgba(255,255,255,.75)">think big. · pepereh.com</div>`,
];
rb.forEach((x, i) => it[`sex08-reel-cena-${i + 1}`] = V('B', x));

/* Stories */
it['seg04-story-sondagem'] = V('B', `<div class="tag grad">Pergunta rápida</div><div class="h1">A sua empresa já aceita <span class="grad">pagamentos pelo telemóvel?</span></div><div class="sticker">Espaço para o autocolante<br>«SONDAGEM»: Sim / Ainda não</div>`);
it['ter05-story-bastidores'] = V('C', `<div class="tag">Bastidores</div><div class="h1" style="font-size:104px">De volta ao trabalho.</div><div class="p" style="font-size:48px;font-weight:700">Novos projectos, a mesma ambição. think big.</div>`);
it['qua06-story-quiz'] = V('A', `<div class="tag">Queremos saber</div><div class="h1">Qual é o maior desafio de gestão <span class="grad">na sua empresa?</span></div><div class="sticker">Espaço para o autocolante<br>«PERGUNTAS»</div>`);
it['qui07-story-partilha'] = V('C', `<div class="tag">Em 30 segundos</div><div class="h1" style="font-size:104px">5 erros de gestão em PME.</div><div class="sticker" style="border-color:rgba(255,255,255,.6);color:#fff">Partilhe aqui o vídeo de hoje</div>`);
it['sex08-story-faq'] = V('B', `<div class="tag grad">Perguntas frequentes</div><div class="h1" style="font-size:96px">Fazem manutenção <span class="grad">depois da entrega?</span></div><div class="p" style="font-size:48px;color:rgba(255,255,255,.8)">Sim. Prestamos suporte e manutenção após a entrega.</div>`);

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
