// Semana de 07/12 a 11/12/2026 — usa o CSS do gerador base
const { chromium } = require('playwright');
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/gerador-semana.js', 'utf8');
const A = '/home/user/pepereh/assets';
const OUT = __dirname + '/2026-12-07';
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


/* Segunda 07/12 — Segunda Digital (P2, B): interoperabilidade explicada */
const m = 'seg07-carrossel-';
it[m + 1] = S('B', `<div class="tag grad">Segunda Digital</div><div class="h1" style="font-size:96px"><span class="grad">Interoperabilidade</span>, explicada de forma simples.</div><div class="p">A palavra difícil por trás dos serviços digitais que funcionam.</div>`, '<span class="grad">Deslize →</span>');
it[m + 2] = S('B', `<div class="num grad">01 · O PROBLEMA</div><div class="h2">Os mesmos dados, pedidos várias vezes.</div><div class="card">Cada entidade tem o seu sistema. Quando não comunicam, é o cidadão ou a empresa que leva os papéis de um balcão para o outro.</div>`, '<span class="page">2/6</span>');
it[m + 3] = S('B', `<div class="num grad">02 · O QUE É</div><div class="h2">Sistemas diferentes a falar a mesma língua.</div><div class="card">Interoperabilidade é a capacidade de sistemas distintos trocarem informação entre si — de forma automática, segura e com regras claras.</div>`, '<span class="page">3/6</span>');
it[m + 4] = S('B', `<div class="num grad">03 · COMO FUNCIONA</div><div class="h2">Três peças essenciais:</div><ul class="list"><li>Regras comuns sobre que dados se trocam</li><li>Ligações seguras entre sistemas (APIs)</li><li>Controlo de quem acede a quê</li></ul>`, '<span class="page">4/6</span>');
it[m + 5] = S('B', `<div class="num grad">04 · NA SUA EMPRESA</div><div class="h2">Também se aplica dentro de casa:</div><ul class="list"><li>Facturação ligada ao stock</li><li>Vendas ligadas à contabilidade</li><li>Menos registos em duplicado e menos erros</li></ul>`, '<span class="page">5/6</span>');
it[m + 6] = S('B', `<div class="tag grad">PEPEREH</div><div class="h2">Temos experiência em interoperabilidade e Janelas Únicas.</div><div class="p">Os seus sistemas comunicam entre si? Fale connosco.</div><div class="pill">pepereh.com</div>`, '<span class="page">6/6</span>');

/* Quarta 09/12 — Gestão que funciona (P3, A): processos que custam dinheiro */
const k = [
  ['Repete-se à mão', 'A mesma informação é escrita em vários sítios — papel, folha de cálculo, sistema.'],
  ['Depende de uma só pessoa', 'Se essa pessoa faltar, o processo pára.'],
  ['Ninguém sabe em que ponto está', 'Para saber o estado de um pedido é preciso telefonar ou perguntar.'],
  ['Os erros repetem-se', 'Facturas corrigidas, encomendas trocadas, retrabalho todas as semanas.'],
  ['Demora mais do que devia', 'O cliente espera dias por algo que podia levar horas.'],
];
it['qua09-carrossel-1'] = S('A', `<div class="big">5</div><div class="tag">Gestão que funciona</div><div class="h1">5 sinais de que um processo está a <span class="grad">custar dinheiro.</span></div><div class="p">Reconhece algum na sua empresa?</div>`, 'Deslize →');
k.forEach(([t, d], i) => it[`qua09-carrossel-${i + 2}`] = S('A', `<div class="big">${i + 1}</div><div class="num accent">SINAL ${i + 1}</div><div class="h2">${t}</div><div class="p">${d}</div>`, `<span class="page">${i + 2}/7</span>`));
it['qua09-carrossel-7'] = S('A', `<div class="tag">Por onde começar</div><div class="h2">Escolha um processo e desenhe-o numa folha.</div><div class="p">Quem faz, o quê, quando e com que ferramenta. Só isso já mostra onde se perde tempo. Depois, decide-se o que simplificar ou automatizar.</div><div class="p" style="font-weight:700;color:#0b0b14">Guarde · Partilhe com a sua equipa</div>`, '<span class="page">7/7</span>');

/* Quinta 10/12 — Reel «Em 30 segundos» (A) do carrossel de quarta */
const reel = [
  `<div class="tag">Em 30 segundos</div><div class="h1" style="font-size:104px">5 sinais de que um processo está a <span class="grad">custar dinheiro.</span></div>`,
  `<div class="num accent">1</div><div class="h1" style="font-size:110px">Repete-se à mão</div><div class="p" style="font-size:48px">A mesma informação, em vários sítios.</div>`,
  `<div class="num accent">2</div><div class="h1" style="font-size:110px">Depende de uma só pessoa</div><div class="p" style="font-size:48px">Se ela falta, tudo pára.</div>`,
  `<div class="num accent">3</div><div class="h1" style="font-size:104px">Ninguém sabe em que ponto está</div><div class="p" style="font-size:48px">Só telefonando.</div>`,
  `<div class="num accent">4</div><div class="h1" style="font-size:110px">Os erros repetem-se</div><div class="p" style="font-size:48px">Retrabalho todas as semanas.</div>`,
  `<div class="num accent">5</div><div class="h1" style="font-size:110px">Demora mais do que devia</div><div class="p" style="font-size:48px">Dias, em vez de horas.</div>`,
  `<div class="h1" style="font-size:96px">Comece por desenhar <span class="grad">um processo.</span></div><div class="p" style="font-size:44px">think big. · pepereh.com</div>`,
];
reel.forEach((x, i) => it[`qui10-reel-cena-${i + 1}`] = V('A', x));

/* Sexta 11/12 — Reel P1 (B): mito «um sistema novo resolve tudo» */
const r2 = [
  `<div class="tag grad">Mito ou realidade?</div><div class="h1" style="font-size:112px">«Um sistema novo <span class="grad">resolve tudo.</span>»</div>`,
  `<div class="num grad">MITO</div><div class="h1" style="font-size:104px">Um sistema não corrige um processo confuso.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Só o torna mais rápido.</div>`,
  `<div class="num grad">01</div><div class="h1" style="font-size:104px">Primeiro, o problema.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">O que está a correr mal — e porquê?</div>`,
  `<div class="num grad">02</div><div class="h1" style="font-size:104px">Depois, o processo.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">Simplificar antes de digitalizar.</div>`,
  `<div class="num grad">03</div><div class="h1" style="font-size:104px">Só então, a tecnologia.</div><div class="p" style="font-size:48px;color:rgba(255,255,255,.75)">E as pessoas preparadas para a usar.</div>`,
  `<div class="h1" style="font-size:96px">Do problema à <span class="grad">execução.</span></div><div class="p" style="font-size:44px;color:rgba(255,255,255,.75)">think big. · pepereh.com</div>`,
];
r2.forEach((x, i) => it[`sex11-reel-cena-${i + 1}`] = V('B', x));

/* Stories */
it['seg07-story-sondagem'] = V('B', `<div class="tag grad">Pergunta rápida</div><div class="h1" style="font-size:100px">Já ouviu falar de <span class="grad">interoperabilidade?</span></div><div class="sticker">Espaço para o autocolante<br>«SONDAGEM»: Sim / Agora já</div>`);
it['ter08-story-pergunta'] = V('A', `<div class="tag">Queremos saber</div><div class="h1">Que tarefa repete <span class="grad">todas as semanas</span> e gostava de automatizar?</div><div class="sticker">Espaço para o autocolante<br>«PERGUNTAS»</div>`);
it['qua09-story-partilha'] = V('C', `<div class="tag">Novo carrossel</div><div class="h1">Um processo está a custar-lhe dinheiro?</div><div class="p" style="font-size:48px;font-weight:700">5 sinais para reconhecer.</div><div class="sticker" style="border-color:rgba(255,255,255,.6);color:#fff">Partilhe aqui o carrossel de hoje</div>`);
it['qui10-story-faq'] = V('B', `<div class="tag grad">Pergunta frequente</div><div class="h1">Trabalham fora de <span class="grad">Luanda?</span></div><div class="p" style="font-size:50px;font-weight:700;color:#fff">Sim. Em todo o território angolano.</div>`);
it['sex11-story-whatsapp'] = V('C', `<div class="tag">Fale connosco</div><div class="h1">Tem um processo que precisa de mudar?</div><div class="p" style="font-size:48px;font-weight:700">Conte-nos o problema. Nós ajudamos a resolver.</div><div class="sticker" style="border-color:rgba(255,255,255,.6);color:#fff">Espaço para o autocolante<br>«LINK» → pepereh.com/#contacto</div>`);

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
