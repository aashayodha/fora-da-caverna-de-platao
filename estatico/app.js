/* Fora da caverna: material de apoio à aula de SSM. O aplicativo não envia nada; as respostas ficam no localStorage. */
(function () {
  'use strict';
  const CHAVE = 'caverna.v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const pagina = document.body.dataset.pagina;
  let guarda = true;
  function ler() {
    try { const d = JSON.parse(localStorage.getItem(CHAVE)); return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; }
    catch (e) { return {}; }
  }
  let dados = ler();
  if (!(dados.n >= 2 && dados.n <= 5)) dados.n = 3;
  function gravar() {
    if (!guarda) return;
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); }
    catch (e) { avisar('Não foi possível salvar neste navegador. Baixe ou imprima antes de sair.'); }
  }
  const v = (k, d) => String((d || dados)[k] || '').trim();
  let relogio;
  function avisar(t) {
    const a = $('#aviso'); a.textContent = ''; clearTimeout(relogio);
    setTimeout(() => { a.textContent = t; }, 30);
    relogio = setTimeout(() => { a.textContent = ''; }, 9000);
  }
  const ponto = t => (/[.!?…]$/.test(t) ? t : t + '.');

  /* ---------- exemplo do caso ---------- */
  const EXEMPLO = Object.assign({ n: 5 }, {
    "situacao": "o atraso na alta de Seu Benedito",
    "sombra": "Falta maqueiro.",
    "ambiente": "Direitos do Paciente, Anvisa, ANS, CFM, Cofen, LGPD e transporte",
    "e1-setor": "Decisão",
    "e1-pessoa": "Medicina",
    "e1-fala": "Dei a alta às 9h. Minha parte está feita.",
    "e1-conflito": "meta × saída",
    "e1-risco": "A saída só foi planejada no dia da alta",
    "e1-regra": "Portaria MS 3.390/2013, art. 16 (referência do SUS)",
    "e1-tipo": "r",
    "e1-fala2": "Alta às 9h, com o plano pronto na véspera.",
    "e1-acordo": "começar antes",
    "e1-barreira": "Plano de saída desde a chegada",
    "e1-trab": "15",
    "e1-esp": "225",
    "e1-trab2": "15",
    "e1-esp2": "20",
    "e2-setor": "Farmácia",
    "e2-pessoa": "Farmácia",
    "e2-fala": "A receita só chegou às 13h.",
    "e2-conflito": "pressa × conferir",
    "e2-risco": "Ninguém comparou com os remédios de casa",
    "e2-regra": "RDC Anvisa 36/2013, art. 8º, VII e XV",
    "e2-tipo": "n",
    "e2-fala2": "Conferi ontem com o médico. Nada repetido.",
    "e2-acordo": "conferir antes",
    "e2-barreira": "Remédios de casa conferidos na véspera",
    "e2-trab": "20",
    "e2-esp": "40",
    "e2-trab2": "0",
    "e2-esp2": "0",
    "e3-setor": "Fisioterapia",
    "e3-pessoa": "Fisioterapia",
    "e3-fala": "Preciso ver se anda com segurança.",
    "e3-conflito": "tempo × segurança",
    "e3-risco": "Andou no corredor sem avaliação",
    "e3-regra": "RDC Anvisa 36/2013, art. 8º, XI",
    "e3-tipo": "n",
    "e3-fala2": "Ele já treinou o banho e a escada.",
    "e3-acordo": "treinar antes",
    "e3-barreira": "Avaliação e treino na véspera",
    "e3-trab": "15",
    "e3-esp": "30",
    "e3-trab2": "0",
    "e3-esp2": "0",
    "e4-setor": "Orientação",
    "e4-pessoa": "Enfermagem",
    "e4-fala": "Falta maqueiro e só há um elevador.",
    "e4-conflito": "fila × explicação",
    "e4-risco": "Alta sem explicação nem registro dos cuidados",
    "e4-regra": "Lei 15.378/2026, art. 12, § 3º; Cofen 564/2017, art. 38",
    "e4-tipo": "n",
    "e4-fala2": "Conte para mim como vai tomar.",
    "e4-acordo": "ouvir de volta",
    "e4-barreira": "A pessoa explica com as próprias palavras",
    "e4-trab": "10",
    "e4-esp": "55",
    "e4-trab2": "20",
    "e4-esp2": "55",
    "e5-setor": "Saída",
    "e5-pessoa": "Familiar",
    "e5-fala": "Ninguém avisou a hora. Estou no trabalho.",
    "e5-conflito": "alta × trabalho",
    "e5-risco": "Família sem hora marcada e sem orientação",
    "e5-regra": "Portaria MS 3.390/2013, art. 16, I (referência do SUS)",
    "e5-tipo": "r",
    "e5-fala2": "Fui avisada ontem. Chego às 10h30.",
    "e5-acordo": "hora marcada",
    "e5-barreira": "Aviso na véspera e ligação em 48 horas",
    "e5-trab": "10",
    "e5-esp": "",
    "e5-trab2": "10",
    "e5-esp2": "",
    "porque": "Por que a saída só começa a ser planejada no dia da alta?",
    "t1": "paciente com alta assinada e ainda no leito",
    "t2": "paciente em casa, orientado e seguro",
    "w": "a alta começa na chegada, e não na assinatura",
    "c": "Ganham: paciente, família e quem espera vaga. Podem perder: quem mora sozinho e a equipe, se só receber mais tarefas",
    "a": "Medicina, farmácia, fisioterapia, enfermagem, transporte, higiene, família e plano de saúde",
    "o": "Direção técnica, gestão de leitos e gerência de enfermagem",
    "e": "Direitos do Paciente, Anvisa, vigilância sanitária, ANS, CFM, Cofen, LGPD e transporte",
    "p": "leva a pessoa com alta do leito até a sua casa, orientada e segura",
    "q": "um plano iniciado na chegada e coordenado por uma pessoa",
    "r": "protegê-la e liberar o leito para quem espera",
    "x1t": "Fixo",
    "x1h": "Alta sem explicação dos cuidados em casa",
    "x1d": "Folha simples, com letra grande, e telefone de apoio",
    "x1q": "Enfermagem e farmácia",
    "x1n": "Lei 15.378/2026, art. 12, § 3º",
    "x2t": "Fixo",
    "x2h": "Pedido ao plano de saúde sem protocolo nem prazo",
    "x2d": "Pedir cedo, com protocolo e prazo por escrito",
    "x2q": "Gestão de leitos e operadora",
    "x2n": "RN ANS 623/2024, arts. 10 e 12",
    "x3t": "Fixo",
    "x3h": "Nome e diagnóstico em grupo de mensagens",
    "x3d": "Canal oficial, com acesso controlado",
    "x3q": "Encarregado de dados e TI",
    "x3n": "Lei 13.709/2018 (LGPD), art. 46; Lei 15.378/2026, art. 15",
    "x4t": "Negociável",
    "x4h": "Um maqueiro para cinco saídas na mesma hora",
    "x4d": "Saídas em horários combinados na véspera",
    "x4q": "Coordenação da saída",
    "x4n": "RDC Anvisa 63/2011, art. 30",
    "ind": "Pessoas que explicaram os cuidados com as próprias palavras antes de sair",
    "num": "pessoas que explicaram os cuidados",
    "den": "total de altas",
    "meta": "90% ou mais, a rever após a primeira medição",
    "ind2": "Tempo entre a alta e a saída, de 420 para 120 minutos, sem aumentar os retornos em 7 dias",
    "resp": "Coordenação da saída",
    "onde": "Uma unidade, um turno",
    "quando": "Dez dias úteis",
    "parar": "os retornos em 7 dias pelo mesmo motivo aumentarem"
});
  function etapas(d) {
    const l = [];
    for (let i = 1; i <= d.n; i++) {
      const g = k => v('e' + i + '-' + k, d);
      l.push({ i, setor: g('setor') || 'Etapa ' + i, pessoa: g('pessoa') || 'Paciente', fala: g('fala'), conflito: g('conflito'), risco: g('risco'), regra: g('regra'), tipo: g('tipo') === 'n' ? 'n' : 'r', fala2: g('fala2'), acordo: g('acordo'), barreira: g('barreira') });
    }
    return l;
  }
  const temFigura = d => !!v('situacao', d) && etapas(d).some(e => e.fala || e.risco);

  /* ---------- desenho ---------- */
  const NS = 'http://www.w3.org/2000/svg', FONTE = 'Poppins, Arial, sans-serif';
  const tela = document.createElement('canvas').getContext('2d');
  function largura(t, tam, b) { tela.font = (b ? '700 ' : '400 ') + tam + 'px ' + FONTE; return tela.measureText(t).width; }
  function quebrar(t, tam, b, max) {
    const linhas = []; let l = '';
    t.split(/\s+/).forEach(p => {
      while (largura(p, tam, b) > max) {
        let k = p.length; while (k > 1 && largura(p.slice(0, k), tam, b) > max) k--;
        if (l) { linhas.push(l); l = ''; }
        linhas.push(p.slice(0, k)); p = p.slice(k);
      }
      const n = l ? l + ' ' + p : p;
      if (largura(n, tam, b) > max) { linhas.push(l); l = p; } else l = n;
    });
    if (l) linhas.push(l);
    return linhas;
  }
  function el(n, a, pai) { const e = document.createElementNS(NS, n); Object.keys(a || {}).forEach(k => e.setAttribute(k, a[k])); if (pai) pai.appendChild(e); return e; }
  /* Escreve o texto no espaço dado, diminuindo a letra só até caber. */
  function texto(g, t, x, y, w, h, o) {
    o = Object.assign({ tam: 24, min: 15, cor: '#14233b', b: false, meio: true }, o);
    let tam = o.tam, l = quebrar(t, tam, o.b, w);
    while (tam > o.min && l.length * tam * 1.25 > h) { tam--; l = quebrar(t, tam, o.b, w); }
    const topo = y + (h - l.length * tam * 1.25) / 2 + tam * 0.98;
    const e = el('text', { 'font-family': FONTE, 'font-size': tam, 'font-weight': o.b ? 700 : 400, fill: o.cor, 'text-anchor': o.meio ? 'middle' : 'start' }, g);
    l.forEach((s, i) => { el('tspan', { x: o.meio ? x + w / 2 : x, y: topo + i * tam * 1.25 }, e).textContent = s; });
  }
  const ROUPA = { Paciente: '#7a4fa3', Familiar: '#d9702b', 'Recepção': '#dca500', Enfermagem: '#0a70b8', Medicina: '#ffffff', 'Farmácia': '#dbe6f2', Fisioterapia: '#7fc4b8', Higiene: '#c98a2b', Transporte: '#5f7fa8', 'Gestão': '#33415c', 'Outra pessoa': '#0b6b5c' };
  const PELE = ['#e9b28e', '#8a5a3c', '#eab391', '#dc9d74', '#8f5d3e'], CABELO = ['#5a3825', '#1d1b1b', '#2c2c33', '#4b2b1c', '#1f1d20'];
  function boneco(g, cx, y, e, feliz) {
    const p = el('g', { transform: 'translate(' + cx + ' ' + y + ')', stroke: '#14233b', 'stroke-width': 3 }, g);
    const idoso = e.pessoa === 'Paciente', pele = PELE[(e.i - 1) % 5], cab = idoso ? '#c3c9d1' : CABELO[(e.i - 1) % 5];
    if (e.pessoa === 'Familiar' || e.pessoa === 'Outra pessoa') el('path', { d: 'M-34 0 V58 H34 V0 Z', fill: cab, stroke: 'none' }, p);
    if (idoso || e.pessoa === 'Enfermagem') el('circle', { cx: 0, cy: -38, r: 13, fill: cab, stroke: 'none' }, p);
    el('rect', { x: -11, y: 24, width: 22, height: 26, fill: pele, stroke: 'none' }, p);
    el('path', { d: 'M-55 130 C-55 72 -44 46 -14 46 H14 C44 46 55 72 55 130 Z', fill: ROUPA[e.pessoa] || '#0b6b5c' }, p);
    el('circle', { cx: 0, cy: 0, r: 31, fill: pele, stroke: 'none' }, p);
    el('path', { d: 'M-32 -2 A32 32 0 0 1 32 -2 C18 -18 -18 -18 -32 -2 Z', fill: cab, stroke: 'none' }, p);
    [-11, 11].forEach(x => el('circle', { cx: x, cy: 4, r: 3, fill: '#14233b', stroke: 'none' }, p));
    el('path', { d: feliz ? 'M-9 14 Q0 22 9 14' : 'M-9 18 Q0 11 9 18', fill: 'none', 'stroke-linecap': 'round' }, p);
    if (e.pessoa === 'Enfermagem') el('path', { d: 'M26 82 V102 M16 92 H36', stroke: '#fff', 'stroke-width': 6 }, p);
    if (e.pessoa === 'Medicina') { el('path', { d: 'M-17 48 Q0 92 17 48', fill: 'none' }, p); el('circle', { cx: 0, cy: 78, r: 6, fill: '#ffc21a' }, p); }
    if (e.pessoa === 'Recepção') el('path', { d: 'M-32 2 A32 32 0 0 1 0 -33 M-32 0 V14 Q-30 22 -18 20', fill: 'none', 'stroke-width': 4 }, p);
    if (e.pessoa === 'Farmácia') el('path', { d: 'M22 74 V104 Q28 114 34 104 V74 Z', fill: '#ffc21a' }, p);
    if (e.pessoa === 'Gestão') el('path', { d: 'M-5 48 H5 L8 84 L0 94 L-8 84 Z', fill: '#b3171d', stroke: 'none' }, p);
  }
  function marca(g, cx, cy, e, depois) {
    const c = depois ? '#0b6b5c' : e.tipo === 'n' ? '#b3171d' : '#7a5200';
    if (depois || e.tipo === 'n') el('circle', { cx, cy, r: 23, fill: c }, g); else el('rect', { x: cx - 23, y: cy - 23, width: 46, height: 46, rx: 5, fill: c }, g);
    el('text', { x: cx, y: cy + 9, 'text-anchor': 'middle', 'font-family': FONTE, 'font-size': 25, 'font-weight': 700, fill: '#fff' }, g).textContent = e.i;
  }
  const tituloFig = (d, dep) => (dep ? 'Depois da mudança: ' : 'Hoje sempre volta: ') + (v('situacao', d) || '(escreva a situação)');
  function desenhar(d, depois) {
    const W = 1600, H = depois ? 815 : 900, l = etapas(d), n = l.length, vao = 26, m = 30, bw = (W - 2 * m - (n - 1) * vao) / n, y0 = 190, bh = 548;
    const cor = depois ? '#0b6b5c' : '#0a2f5a';
    const s = el('svg', { xmlns: NS, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': tituloFig(d, depois) + '. A descrição completa está abaixo do desenho.' });
    el('rect', { width: W, height: H, fill: '#ffffff' }, s);
    texto(s, tituloFig(d, depois), m, 14, W - 2 * m, 74, { tam: 40, min: 24, b: true, cor: '#0a2f5a', meio: false });
    el('rect', { x: m, y: 100, width: W - 2 * m, height: 62, rx: 12, fill: '#eef2f7', stroke: '#4a5b73', 'stroke-width': 2, 'stroke-dasharray': '10 8' }, s);
    texto(s, 'Ambiente externo: ' + (v('ambiente', d) || '(o que obriga ou limita)'), m + 18, 102, W - 2 * m - 36, 58, { tam: 25, min: 17, meio: false });
    l.forEach((e, k) => {
      const x = m + k * (bw + vao), g = el('g', {}, s), i = 14, w = bw - 2 * i;
      el('rect', { x, y: y0, width: bw, height: bh, rx: 14, fill: depois ? '#f1f9f6' : '#f7f9fc', stroke: cor, 'stroke-width': 3 }, g);
      texto(g, e.setor, x + i, y0 + 8, w, 54, { tam: 27, min: 17, b: true, cor });
      el('rect', { x: x + i, y: y0 + 66, width: w, height: 134, rx: 16, fill: '#fff', stroke: '#14233b', 'stroke-width': 2.5 }, g);
      el('path', { d: 'M' + (x + bw / 2 - 46) + ' ' + (y0 + 199) + ' l4 22 l22 -22', fill: '#fff', stroke: '#14233b', 'stroke-width': 2.5 }, g);
      const f = depois ? e.fala2 : e.fala;
      texto(g, f ? '“' + f.replace(/^[“"]|[”"]$/g, '') + '”' : '(sem fala)', x + i + 10, y0 + 72, w - 20, 122, { tam: 25, min: 14 });
      boneco(g, x + bw / 2 - 40, y0 + 274, e, depois);
      if (e.risco || (depois && e.barreira)) marca(g, x + bw / 2 + 62, y0 + 300, e, depois);
      texto(g, depois ? (e.barreira || '(sem barreira)') : (e.risco || '(sem risco)'), x + i, y0 + 412, w, 76, { tam: 22, min: 13 });
      el('rect', { x: x + i, y: y0 + 494, width: w, height: 42, rx: 12, fill: depois ? '#d5ece5' : '#fff0c2' }, g);
      const c = depois ? e.acordo : e.conflito;
      texto(g, (depois ? 'Acordo: ' : 'Conflito: ') + (c || '?'), x + i + 6, y0 + 496, w - 12, 38, { tam: 21, min: 11, b: true, cor: depois ? '#084f44' : '#5f4000' });
      if (k < n - 1) el('path', { d: 'M' + (x + bw + 3) + ' ' + (y0 + 318) + ' l21 14 l-21 14 Z', fill: cor }, g);
    });
    const yb = y0 + bh, xa = m + bw / 2, xz = W - m - bw / 2;
    if (depois) {
      texto(s, 'Mesmo número da figura de hoje, agora com uma barreira', m, yb + 10, W - 2 * m, 50, { tam: 26, b: true, cor: '#0b6b5c' });
    } else {
      el('path', { d: 'M' + xz + ' ' + (yb + 4) + ' V' + (yb + 36) + ' H' + xa + ' V' + (yb + 22), fill: 'none', stroke: '#b3171d', 'stroke-width': 5, 'stroke-dasharray': '18 12' }, s);
      el('path', { d: 'M' + xa + ' ' + (yb + 4) + ' l-13 22 h26 Z', fill: '#b3171d' }, s);
      el('rect', { x: W / 2 - 120, y: yb + 14, width: 240, height: 44, fill: '#fff' }, s);
      texto(s, 'e volta de novo', W / 2 - 120, yb + 14, 240, 44, { tam: 26, b: true, cor: '#b3171d' });
      el('circle', { cx: m + 18, cy: 858, r: 16, fill: '#b3171d' }, s);
      texto(s, 'Norma que pode ter sido violada', m + 44, 838, 460, 40, { tam: 22, meio: false });
      el('rect', { x: 540, y: 842, width: 32, height: 32, rx: 4, fill: '#7a5200' }, s);
      texto(s, 'Risco: orientação ou norma indireta', 584, 838, 480, 40, { tam: 22, meio: false });
    }
    return s;
  }
  function linhasDescricao(d, dep) {
    return etapas(d).map(e => {
      const p = [];
      const f = dep ? e.fala2 : e.fala; if (f) p.push(e.pessoa + ' diz: “' + f + '”');
      if (dep) { if (e.acordo) p.push('Acordo: ' + e.acordo + '.'); if (e.barreira) p.push('Barreira: ' + ponto(e.barreira)); }
      else {
        if (e.conflito) p.push('Conflito: ' + e.conflito + '.');
        if (e.risco) p.push((e.tipo === 'n' ? 'Possível violação de norma: ' : 'Risco: ') + ponto(e.risco));
        if (e.regra) p.push('Regra a conferir: ' + ponto(e.regra));
      }
      return [e.setor, p.join(' ') || 'Ainda sem informação.'];
    });
  }
  function textoDescricao(d, dep) {
    return tituloFig(d, dep) + '\n' + (v('ambiente', d) ? 'Ambiente externo: ' + v('ambiente', d) + '\n' : '') + linhasDescricao(d, dep).map((x, i) => (i + 1) + '. ' + x[0] + ': ' + x[1]).join('\n') + (tempos(d, dep) ? '\n' + textoTempo(d, dep) : '') + (!dep && v('sombra', d) ? '\nA sombra, frase que todos repetem: ' + v('sombra', d) : '');
  }

  /* ---------- linha do tempo (VSM) ---------- */
  const minutos = t => (/^\d{1,4}$/.test(t) ? +t : 0);
  function tempos(d, dep) {
    const s = dep ? '2' : '', l = etapas(d).map(e => ({ i: e.i, setor: e.setor, t: minutos(v('e' + e.i + '-trab' + s, d)), w: minutos(v('e' + e.i + '-esp' + s, d)) }));
    const T = l.reduce((a, x) => a + x.t, 0), W = l.reduce((a, x) => a + x.w, 0);
    return T + W ? { l, T, W, total: T + W } : null;
  }
  function textoTempo(d, dep) {
    const x = tempos(d, dep); if (!x) return '';
    const pt = Math.round(x.T / x.total * 100), m = x.l.reduce((a, b) => (b.w > a.w ? b : a));
    return 'Linha do tempo: ' + x.total + ' minutos no total. Trabalho: ' + x.T + ' minutos (' + pt + '%). Espera: ' + x.W + ' minutos (' + (100 - pt) + '%).' + (m.w ? ' Maior espera: depois de ' + m.setor + ', ' + m.w + ' minutos.' : '');
  }
  function linhaDoTempo(d, dep) {
    const x = tempos(d, dep), outro = tempos(d, !dep), escala = Math.max(x.total, outro ? outro.total : 0), W = 1540;
    const s = el('svg', { xmlns: NS, viewBox: '0 0 1600 172', role: 'img', 'aria-label': textoTempo(d, dep) });
    el('rect', { width: 1600, height: 172, fill: '#fff' }, s);
    texto(s, (dep ? 'Linha do tempo depois: ' : 'Linha do tempo de hoje: ') + x.total + ' minutos, com ' + Math.round(x.T / x.total * 100) + '% de trabalho', 30, 4, W, 40, { tam: 26, b: true, cor: dep ? '#0b6b5c' : '#0a2f5a', meio: false });
    let p = 30;
    x.l.forEach(e => [['t', e.t], ['w', e.w]].forEach(([k, n]) => {
      if (!n) return;
      const w = n / escala * W, t = k === 't';
      el('rect', { x: p, y: t ? 54 : 66, width: w, height: t ? 60 : 36, fill: t ? '#0b6b5c' : '#fdeceb', stroke: t ? '#0b6b5c' : '#b3171d', 'stroke-width': 2, 'stroke-dasharray': t ? 'none' : '7 5' }, s);
      if (w > 30) texto(s, t ? String(e.i) : w > 150 ? 'espera ' + n + ' min' : String(n), p, t ? 54 : 66, w, t ? 60 : 36, { tam: 22, min: 14, b: true, cor: t ? '#fff' : '#8f1016' });
      p += w;
    }));
    el('rect', { x: 30, y: 136, width: 26, height: 26, fill: '#0b6b5c' }, s); texto(s, 'Trabalho, com o número da etapa', 66, 130, 460, 38, { tam: 21, meio: false });
    el('rect', { x: 540, y: 138, width: 26, height: 22, fill: '#fdeceb', stroke: '#b3171d', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, s); texto(s, 'Espera, em minutos', 576, 130, 400, 38, { tam: 21, meio: false });
    return s;
  }

  /* ---------- campos ---------- */
  const SUSPEITO = [[/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/, 'um CPF'], [/[^\s@]+@[^\s@]+\.[a-z]{2,}/i, 'um e-mail'], [/\(?\b\d{2}\)?\s?9?\d{4}[-\s]\d{4}\b/, 'um telefone']];
  const suspeita = t => { const s = SUSPEITO.find(x => x[0].test(t)); return s && s[1]; };
  function ligarCampos(aoMudar) {
    $$('[data-campo]').forEach(c => {
      const k = c.dataset.campo;
      if (dados[k] !== undefined) c.value = dados[k];
      const muda = () => { dados[k] = c.value; gravar(); if (aoMudar) aoMudar(); };
      c.addEventListener('input', muda);
      c.addEventListener('change', () => { if (c.tagName === 'SELECT') muda(); const s = suspeita(c.value); if (s) avisar('Este texto parece ter ' + s + '. Troque por um dado fictício.'); });
    });
  }
  async function copiar(t, campo) {
    try { await navigator.clipboard.writeText(t); avisar('Copiado.'); }
    catch (e) { if (campo) { campo.focus(); campo.select(); } avisar('Não foi possível copiar sozinho. Selecione o texto e copie.'); }
  }
  function baixar(blob, nome) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  function baixarFigura(d, dep) {
    const s = desenhar(d, dep), h = +s.getAttribute('viewBox').split(' ')[3]; s.setAttribute('width', 1600); s.setAttribute('height', h);
    const im = new Image(), falha = () => avisar('Não foi possível criar a imagem.');
    im.onload = () => { const c = document.createElement('canvas'); c.width = 3200; c.height = 2 * h; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob(b => { if (!b) return falha(); baixar(b, 'figura-rica-' + (dep ? 'depois' : 'hoje') + '.png'); avisar('Imagem criada. Ao compartilhar, envie também a descrição.'); }); };
    im.onerror = falha;
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s));
  }
  const comFontes = f => { f(); if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('400 20px Poppins'), document.fonts.load('700 20px Poppins')]).then(f, () => {}); };

  /* ---------- documento final (exemplo, tela e PDF) ---------- */
  const FATORES = ['Direitos do paciente e da família', 'Normas sanitárias, ANS e conselhos', 'Proteção de dados (LGPD)', 'Recursos e sistemas'];
  const NADA = '(não preenchido)';
  const min = t => (/^.[A-ZÀ-Ý]/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
  const frase = d => 'Um sistema que ' + (v('p', d) || '...') + ', por meio de ' + (v('q', d) || '...') + ', para ' + (v('r', d) || '...') + '.';
  const temFrase = d => !!(v('p', d) || v('q', d) || v('r', d));
  const catwoe = d => [['T: transformação', 'O que muda?', v('t1', d) || v('t2', d) ? 'De ' + min(v('t1', d) || '...') + ' para ' + min(v('t2', d) || '...') : NADA], ['W: visão de mundo', 'Que crença dá sentido?', v('w', d) ? 'Acreditamos que ' + v('w', d) : NADA], ['C: clientes', 'Quem ganha e quem perde?', v('c', d) || NADA], ['A: atores', 'Quem faz acontecer?', v('a', d) || NADA], ['O: donos', 'Quem autoriza ou interrompe?', v('o', d) || NADA], ['E: ambiente', 'O que limita ou obriga?', v('e', d) || NADA]];
  const quadro = d => FATORES.map((f, i) => { const g = k => v('x' + (i + 1) + k, d); return [f, g('t'), g('h'), g('d'), g('q'), g('n')]; }).filter(x => x.slice(1).some(Boolean)).map(x => x.map(y => y || NADA));
  const plano = d => [['Indicador', v('ind', d) || NADA], ['Conta', v('num', d) || v('den', d) ? (v('num', d) || '...') + ' ÷ ' + (v('den', d) || '...') + ' × 100' : NADA], ['Meta', v('meta', d) || NADA], ['Segundo indicador', v('ind2', d) || NADA], ['Função responsável', v('resp', d) || NADA], ['Onde testar', v('onde', d) || NADA], ['Por quanto tempo', v('quando', d) || NADA], ['Parar se', v('parar', d) || NADA]];
  const AVISO = 'Exercício didático para aprender a usar a SSM (Soft Systems Methodology). Todas as situações, pessoas e números são fictícios. Não é relatório, denúncia, auditoria nem documento institucional.';
  const CREDITO = 'Feito com o material de apoio “Fora da caverna”, de Antonio Sergio da Silva, construído com a ajuda do Claude, da Anthropic.';
  const CAB_Q = ['Fator externo', 'Tipo', 'Hoje: risco', 'Depois: como reduzir', 'Quem cuida', 'Regra ou fonte'];
  function no(t, txt, pai, cls) { const e = document.createElement(t); if (txt) e.textContent = txt; if (cls) e.className = cls; if (pai) pai.append(e); return e; }
  function tabela(pai, legenda, cab, linhas) {
    const r = no('div', '', pai, 'rolagem'); r.setAttribute('role', 'region'); r.setAttribute('aria-label', legenda); r.tabIndex = 0;
    const t = no('table', '', r); no('caption', legenda, t);
    const tr = no('tr', '', no('thead', '', t)); cab.forEach(c => { no('th', c, tr).scope = 'col'; });
    const b = no('tbody', '', t); linhas.forEach(l => { const x = no('tr', '', b); l.forEach((c, i) => { const y = no(i ? 'td' : 'th', c, x); if (!i) y.scope = 'row'; }); });
  }
  function montar(d, exemplo) {
    const doc = $('#documento'); doc.replaceChildren();
    const sec = (id, t) => { const s = no('section', '', doc); s.id = id; const h = no('h2', t, s); h.id = id + '-t'; s.setAttribute('aria-labelledby', h.id); return s; };
    const fig = (s, dep) => {
      const f = no('div', '', s, 'rolagem figura-doc'); f.setAttribute('role', 'region'); f.setAttribute('aria-label', dep ? 'Figura depois' : 'Figura de hoje'); f.tabIndex = 0;
      const g = desenhar(d, dep); g.setAttribute('aria-label', textoDescricao(d, dep)); f.append(g);
      if (tempos(d, dep)) { const h = linhaDoTempo(d, dep); h.setAttribute('class', 'tempo-doc'); f.append(h); f.classList.add('com-tempo'); }
    };
    let s = sec('d-hoje', (exemplo ? 'Exemplo da alta' : 'Meu exercício de SSM') + ': a figura rica de hoje');
    no('p', AVISO, s, 'aviso-doc'); fig(s, false);
    s = sec('d-catwoe', 'CATWOE: o que precisa mudar');
    if (v('sombra', d)) { const z = no('p', '', s); no('strong', 'A sombra, frase que todos repetem: ', z); z.append(v('sombra', d)); }
    const q = no('p', '', s); no('strong', 'A pergunta que ninguém fez: ', q); q.append(v('porque', d) || NADA);
    tabela(s, 'As seis perguntas do CATWOE', ['Letra', 'Pergunta', 'Resposta'], catwoe(d));
    const r = no('p', '', s, 'frase'); no('span', 'Definição-raiz, a mudança em uma frase: ', r); r.append(temFrase(d) ? frase(d) : NADA);
    s = sec('d-depois', 'A figura rica depois da mudança'); fig(s, true);
    s = sec('d-quadro', 'Quadro comparativo do ambiente externo');
    no('p', 'O grupo não controla o ambiente externo, mas pode reduzir o risco que ele traz.', s);
    const l = quadro(d); if (l.length) tabela(s, 'Risco de hoje e como reduzi-lo', CAB_Q, l); else no('p', NADA, s);
    s = sec('d-plano', 'Como testar a mudança'); tabela(s, 'Indicador e teste pequeno', ['Item', 'Resposta'], plano(d));
    s = sec('d-texto', 'As figuras em texto');
    [false, true].forEach(dep => { no('h3', tituloFig(d, dep), s); if (v('ambiente', d)) no('p', 'Ambiente externo: ' + v('ambiente', d), s); const o = no('ol', '', s); linhasDescricao(d, dep).forEach(x => { const li = no('li', '', o); no('strong', x[0] + ': ', li); li.append(x[1]); }); if (tempos(d, dep)) no('p', textoTempo(d, dep), s); });
    s = sec('d-ref', 'Referências');
    if (!exemplo) no('p', 'As regras citadas no exercício foram escritas por quem o fez. Confira na fonte oficial.', s);
    const ul = no('ul', '', s, 'refs'); (window.REFS || []).filter(x => x.g === 'm' || x.id === 'n-lgpd' || (exemplo && x.g === 'n')).forEach(x => { const li = no('li', x.t + ' ', ul); if (x.u) { const a = no('a', x.u, li); a.href = x.u; } });
    no('p', CREDITO, s);
  }
  function textoTudo(d) {
    const p = l => l.map(x => x.join(': ')).join('\n');
    return ['MEU EXERCÍCIO DE SSM', AVISO, 'FIGURA RICA DE HOJE\n' + textoDescricao(d, false), 'CATWOE\nA pergunta que ninguém fez: ' + (v('porque', d) || NADA) + '\n' + p(catwoe(d).map(x => [x[0], x[2]])) + '\nDefinição-raiz, a mudança em uma frase: ' + (temFrase(d) ? frase(d) : NADA), 'FIGURA RICA DEPOIS\n' + textoDescricao(d, true),
      'QUADRO COMPARATIVO DO AMBIENTE EXTERNO\n' + (quadro(d).map(x => x.map((y, i) => (i ? CAB_Q[i] + ': ' : '') + y).join('\n')).join('\n\n') || NADA), 'COMO TESTAR\n' + p(plano(d)), 'REFERÊNCIAS\n' + (window.REFS || []).filter(x => x.g === 'm' || x.id === 'n-lgpd').map(x => x.t + (x.u ? ' ' + x.u : '')).join('\n'), CREDITO].join('\n\n');
  }
  const imprimir = nome => { const t = document.title; document.title = nome; window.print(); document.title = t; };

  /* ---------- andamento ---------- */
  const PARTES = [
    ['Figura de hoje: situação e pelo menos dois riscos', 'figura.html', () => v('situacao') && etapas(dados).filter(e => e.risco).length >= 2],
    ['CATWOE completo', 'catwoe.html', () => ['t1', 't2', 'w', 'c', 'a', 'o', 'e'].every(k => v(k))],
    ['A mudança em uma frase', 'catwoe.html', () => ['p', 'q', 'r'].every(k => v(k))],
    ['Figura depois: uma barreira para cada risco', 'depois.html', () => { const r = etapas(dados).filter(e => e.risco); return r.length && r.every(e => e.barreira); }],
    ['Quadro comparativo: pelo menos um fator, com hoje e depois', 'depois.html#quadro', () => [1, 2, 3, 4].some(i => v('x' + i + 'h') && v('x' + i + 'd'))],
    ['Indicador e teste', 'depois.html', () => ['ind', 'meta', 'onde', 'parar'].every(k => v(k))]
  ];
  const feitas = () => PARTES.filter(p => p[2]()).length;

  const CENARIOS = [
    { situacao: 'a demora do resultado do exame', ambiente: 'LGPD, contrato do laboratório e sistemas', e: [['Coleta', 'Enfermagem', 'Colhi cedo. Agora é com o laboratório.', '10', '90'], ['Laboratório', 'Outra pessoa', 'O resultado está pronto. Ninguém veio buscar.', '40', '120'], ['Consultório', 'Medicina', 'Sem o exame, não consigo decidir.', '15', '']] },
    { situacao: 'a falta de cadeira de rodas', ambiente: 'Lei de Inclusão, compras e espaço físico', e: [['Entrada', 'Familiar', 'Minha mãe não consegue andar até lá.', '5', '30'], ['Recepção', 'Recepção', 'As cadeiras somem e ninguém devolve.', '5', '25'], ['Corredor', 'Transporte', 'Achei uma, mas o pedal está quebrado.', '15', '']] },
    { situacao: 'a informação perdida no plantão', ambiente: 'Conselhos, escala e sistema de registro', e: [['Fim do plantão', 'Enfermagem', 'Falei tudo rápido. Meu ônibus já ia passar.', '5', '20'], ['Começo do plantão', 'Enfermagem', 'Disseram que estava tudo bem.', '10', '60'], ['Leito', 'Paciente', 'Já contei isso três vezes hoje.', '10', '']] }
  ];
  const AREAS = [["Consultas", "as faltas às consultas marcadas", "vaga perdida", "vaga usada por quem precisa", "“O paciente não se importa” e “não houve aviso nem transporte”", "Transporte, renda, LGPD e canais de contato"], ["Pronto-socorro", "a superlotação", "demanda sem fluxo definido", "demanda classificada e encaminhada", "“Uso indevido” e “único acesso possível”", "Leitos, SAMU, atenção primária e território"], ["Centro cirúrgico", "o cancelamento de cirurgia no dia", "cirurgia agendada com pendências", "cirurgia realizada com segurança", "“Ocupar a sala” e “liberar só com tudo pronto”", "Consentimento, autorização, material e vaga de UTI"], ["Internação", "a alta demorada", "pessoa pronta, mas ainda no leito", "pessoa em casa, segura", "“Girar leitos” e “preparar a família”", "Direitos do paciente, rede de apoio e transporte"], ["Telessaúde", "a baixa procura por teleconsultas", "acesso só presencial", "acesso combinado", "“É mais cômodo” e “perde qualidade”", "Conselhos, internet e privacidade"], ["Laboratório", "a repetição de coletas", "amostra inadequada", "amostra adequada", "“Falha na coleta” e “orientação ruim ao paciente”", "Regras da Anvisa, transporte e cadastro"], ["Farmácia hospitalar", "o atraso na dose", "dose pedida", "dose certa, na hora certa", "“Conferir” e “ser rápido”", "Segurança do paciente, controlados e estoque"], ["Atenção domiciliar", "a insegurança da família em casa", "cuidador sem preparo", "cuidador orientado e apoiado", "“Economizar” e “dar suporte”", "Moradia, rede elétrica, acesso e contrato"], ["Hotelaria", "a demora na limpeza do leito", "leito sujo", "leito limpo e liberado com segurança", "“Rapidez” e “tempo correto de limpeza”", "Controle de infecção, resíduos e terceirização"], ["Tecnologia", "a baixa adesão ao prontuário eletrônico", "registro incompleto", "registro completo, no momento certo", "“Controle” e “tempo com o paciente”", "LGPD, rede, integração e plano para quedas"], ["Pessoas (RH)", "as faltas e a troca constante de equipe", "equipe instável", "equipe estável e preparada", "“Falta compromisso” e “falta condição de trabalho”", "CLT, normas de segurança e acordo coletivo"], ["Financeiro", "a recusa de contas pela operadora", "conta recusada", "conta correta e paga", "“Erro de registro” e “regra confusa”", "Contratos, tabelas, prazos e regras da ANS"], ["Comunicação", "os pacientes perdidos no prédio", "pessoa sem orientação", "pessoa que chega ao destino", "“Placa bonita” e “placa clara”", "Acessibilidade, manual da marca e baixa visão"], ["Suprimentos", "a falta de material", "reposição incerta", "material disponível na hora do uso", "“Estoque alto” e “dinheiro parado”", "Contratos, registro sanitário e validade"], ["Operadora", "as reclamações por demora", "pedido sem resposta clara", "resposta explicada e no prazo", "“Controlar custo” e “dar acesso”", "Regras da ANS e rede credenciada"]];

  /* Figura ao vivo, nas páginas 1 e 3 do exercício. */
  function oficina(dep) {
    const pinta = () => {
      $('#figura').replaceChildren(desenhar(dados, dep));
      const p = no('p', tituloFig(dados, dep) + (v('ambiente') ? '. Ambiente externo: ' + v('ambiente') : '')), ol = no('ol');
      linhasDescricao(dados, dep).forEach(x => { const li = no('li', '', ol); no('strong', x[0] + ': ', li); li.append(x[1]); });
      $('#descricao').replaceChildren(p, ol);
      let t = $('#tempo'); if (!t) { t = no('div', ''); t.id = 'tempo'; t.className = 'rolagem figura-doc'; t.tabIndex = 0; t.setAttribute('role', 'region'); t.setAttribute('aria-label', 'Linha do tempo'); $('#figura').after(t); }
      t.hidden = !tempos(dados, dep); if (!t.hidden) { t.replaceChildren(linhaDoTempo(dados, dep)); no('p', textoTempo(dados, dep), $('#descricao')); }
    };
    const ajusta = () => { for (let i = 1; i <= 5; i++) $('#etapa' + i).hidden = i > dados.n; pinta(); };
    ligarCampos(pinta); comFontes(ajusta);
    $('#png').addEventListener('click', () => baixarFigura(dados, dep));
    return ajusta;
  }

  /* ---------- páginas ---------- */
  const paginas = {
    index() {
      const s = { caso: dados.casoFim ? 'Concluído' : '', projeto: feitas() ? feitas() + ' de ' + PARTES.length + ' partes prontas' : '' };
      $$('[data-estado]').forEach(e => { e.textContent = s[e.dataset.estado]; });
    },
    aula() {}, caverna() {}, antes() {}, normas() {}, mudanca() {},
    comparar() {
      const b = $$('[data-troca]'), q = $$('[data-quadro]');
      const ir = n => { b.forEach((x, i) => { x.setAttribute('aria-pressed', String(i === n)); x.classList.toggle('claro', i !== n); }); q.forEach((x, i) => { x.hidden = i !== n; }); };
      b.forEach((x, i) => x.addEventListener('click', () => { const r = $('.rolagem', q.find(y => !y.hidden)).scrollLeft; ir(i); $('.rolagem', q[i]).scrollLeft = r; })); ir(0);
      const h = location.hash && document.getElementById(location.hash.slice(1)); if (h) setTimeout(() => h.scrollIntoView({ behavior: 'instant' }), 60);
    },
    guia() {
      const s = $('#area'), a = () => AREAS[s.value], de = x => 'De ' + x[2] + ' para ' + x[3];
      AREAS.forEach((x, i) => { no('option', x[0], s).value = i; });
      tabela($('#area-tabela'), 'Exemplos ilustrativos por área', ['Área', 'O que sempre volta', 'Transformação (T)', 'Visões em conflito (W)', 'Ambiente (E)'], AREAS.map(x => [x[0], x[1], de(x), x[4], x[5]]));
      const pinta = () => { const x = a(), dl = no('dl', '', null, 'gloss'); [['O que sempre volta', x[1]], ['Transformação (T)', de(x)], ['Visões em conflito (W)', x[4]], ['Ambiente (E) que mais pesa', x[5]]].forEach(y => { const z = no('div', '', dl); no('dt', y[0], z); no('dd', y[1].charAt(0).toUpperCase() + y[1].slice(1), z); }); $('#area-cartao').replaceChildren(dl); };
      s.addEventListener('change', pinta); pinta();
      $('#usar-area').addEventListener('click', () => {
        if (v('situacao') || v('t1') || v('t2') || etapas(dados).some(e => e.fala || e.risco)) return avisar('Você já começou um exercício. Para trocar, apague as respostas na página Privacidade e acessibilidade.');
        const x = a(); dados.situacao = x[1]; dados.ambiente = x[5]; dados.t1 = x[2]; dados.t2 = x[3]; gravar(); location.href = 'figura.html';
      });
      const c = $$('[data-chk]'), conta = () => { $('#chk-total').textContent = c.filter(x => x.checked).length + ' de ' + c.length + ' itens conferidos'; };
      c.forEach(x => { x.checked = dados[x.dataset.chk] === true; x.addEventListener('change', () => { dados[x.dataset.chk] = x.checked; gravar(); conta(); }); }); conta();
    },
    caso() {
      ligarCampos();
      const abre = id => { const s = document.getElementById(id); s.classList.remove('oculto'); return s; };
      const vai = id => { const h = $('h2', abre(id)); h.focus(); h.scrollIntoView(); };
      if (!dados.casoFim) $$('[data-oculto]').forEach(s => s.classList.add('oculto'));
      const mostra = () => { $('#minha-pergunta').textContent = v('pergunta') || 'Você preferiu só pensar.'; };
      mostra(); $('#pergunta').addEventListener('input', mostra);
      $$('[data-proximo]').forEach(b => b.addEventListener('click', () => vai(b.dataset.proximo)));
      const fim = () => { dados.casoFim = true; gravar(); mostra(); $('#pergunta-e').hidden = true; $('#pergunta').removeAttribute('aria-invalid'); vai('v4'); };
      $('#ver-domingo').addEventListener('click', () => {
        if (v('pergunta')) return fim();
        $('#pergunta-e').hidden = false; $('#pergunta').setAttribute('aria-invalid', 'true'); $('#pergunta').focus();
      });
      $('#so-pensar').addEventListener('click', fim);
    },
    exemplo() {
      const vai = () => { const a = location.hash && document.getElementById(location.hash.slice(1)); if (a) a.scrollIntoView(); };
      comFontes(() => { montar(EXEMPLO, true); vai(); });
      $('#imprimir').addEventListener('click', () => imprimir('Exemplo_SSM_fora_da_caverna'));
    },
    figura() {
      const ajusta = oficina(false);
      const botoes = () => { $('#mais').disabled = dados.n >= 5; $('#menos').disabled = dados.n <= 2; };
      botoes();
      $('#mais').addEventListener('click', () => { dados.n++; gravar(); ajusta(); botoes(); $('#e' + dados.n + '-setor').focus(); });
      $('#menos').addEventListener('click', () => { dados.n--; gravar(); ajusta(); botoes(); avisar('Etapa retirada do desenho. O texto volta se você adicionar a etapa de novo.'); if ($('#menos').disabled) $('#mais').focus(); });
      $('#usar-cenario').addEventListener('click', () => {
        if (v('situacao') || etapas(dados).some(e => e.fala || e.risco)) return avisar('Você já começou um exercício. Para trocar, apague as respostas na página Privacidade e acessibilidade.');
        const c = CENARIOS[$('#cenario').value]; dados.n = 3; dados.situacao = c.situacao; dados.ambiente = c.ambiente;
        c.e.forEach((x, i) => ['setor', 'pessoa', 'fala', 'trab', 'esp'].forEach((k, j) => { dados['e' + (i + 1) + '-' + k] = x[j]; }));
        gravar(); $$('[data-campo]').forEach(f => { if (dados[f.dataset.campo] !== undefined) f.value = dados[f.dataset.campo]; });
        ajusta(); botoes(); $('#e1-conflito').focus(); avisar('Cenário fictício pronto. Agora complete os conflitos e os riscos.');
      });
    },
    catwoe() {
      const pinta = () => { $('#frase').textContent = temFrase(dados) ? frase(dados) : 'A frase aparece aqui quando você preencher os três campos.'; };
      ligarCampos(pinta); pinta();
    },
    depois() {
      etapas(dados).forEach(e => {
        $('#leg' + e.i).textContent = 'Etapa ' + e.i + ': ' + e.setor;
        $('#hoje' + e.i).textContent = 'Hoje: ' + ([e.fala && '“' + e.fala + '”', e.risco && 'Risco: ' + ponto(e.risco)].filter(Boolean).join(' ') || 'etapa ainda sem informação na figura 1.');
      });
      oficina(true);
      if (location.hash === '#quadro') setTimeout(() => $('#quadro').scrollIntoView(), 0);
    },
    enviar() {
      comFontes(() => montar(dados, false));
      const falta = PARTES.filter(p => !p[2]());
      $('#progresso').textContent = falta.length ? feitas() + ' de ' + PARTES.length + ' partes prontas. Você pode gerar o PDF mesmo assim. Falta:' : 'Tudo pronto.';
      falta.forEach(p => { const a = no('a', p[0], no('li', '', $('#faltam'))); a.href = p[1]; });
      const caixa = $('#ficticio'), erro = $('#ficticio-e');
      caixa.addEventListener('change', () => { erro.textContent = ''; caixa.removeAttribute('aria-invalid'); });
      const liberado = () => {
        const ruim = Object.keys(dados).map(k => suspeita(String(dados[k]))).filter(Boolean);
        const t = ruim.length ? 'Há um texto que parece ter ' + ruim[0] + '. Volte e troque por um dado fictício.' : !caixa.checked ? 'Marque esta confirmação para continuar.' : '';
        erro.textContent = t; if (t) { caixa.setAttribute('aria-invalid', 'true'); caixa.focus(); }
        return !t;
      };
      $('#imprimir').addEventListener('click', () => { if (liberado()) imprimir('Exercicio_SSM_dados_ficticios'); });
      $('#baixar-txt').addEventListener('click', () => { if (liberado()) { baixar(new Blob(['\ufeff' + textoTudo(dados)], { type: 'text/plain;charset=utf-8' }), 'Exercicio_SSM_dados_ficticios.txt'); avisar('Arquivo de texto criado.'); } });
      const ASSUNTO = 'Exercício de SSM (dados fictícios)';
      const CORPO = 'Olá!\n\nEnvio em anexo o PDF do meu exercício de SSM, feito depois da aula.\n\nÉ um exercício para aprender a usar a SSM. Todas as situações, pessoas e números são fictícios. Não é relatório, denúncia nem documento institucional.\n\nMeu nome e meu e-mail devem ser usados apenas para comentar o exercício. Peço que a mensagem seja apagada ao encerrar a turma.\n\nObrigado(a).';
      $('#email').addEventListener('click', () => {
        const p = $('#para'), e = $('#para-e'), t = p.value.trim(); e.textContent = ''; p.removeAttribute('aria-invalid');
        if (t && !/^[^\s@,;?&]+@[^\s@,;?&]+\.[a-z]{2,}$/i.test(t)) { e.textContent = 'Confira o endereço. Exemplo: nome@instituicao.com.br'; p.setAttribute('aria-invalid', 'true'); p.focus(); return; }
        if (!liberado()) return;
        const a = document.createElement('a'); a.href = 'mailto:' + encodeURIComponent(t).replace('%40', '@') + '?subject=' + encodeURIComponent(ASSUNTO) + '&body=' + encodeURIComponent(CORPO.replace(/\n/g, '\r\n')); a.click();
        avisar('Mensagem aberta no seu programa de e-mail. Anexe o PDF antes de enviar. Não abriu? Use “Copiar a mensagem”.');
      });
      $('#copiar-msg').addEventListener('click', () => copiar('Assunto: ' + ASSUNTO + '\n\n' + CORPO));
    },
    ia() {
      const d = temFigura(dados) ? dados : EXEMPLO;
      const TAREFA = {
        rever: ['Aponte o que ainda falta nesta figura rica: pessoas sem voz, caminhos, conflitos, dúvidas e riscos.', 'Responda com até cinco perguntas curtas para eu levar à equipe. Não dê soluções.'],
        visoes: ['Mostre como três pessoas diferentes enxergariam esta situação: quem é cuidado, quem faz e quem decide.', 'Para cada uma, escreva uma frase que comece com “Acreditamos que”. Depois sugira o que elas têm em comum.'],
        imagem: ['Crie um desenho simples, de traço claro e fundo branco, com um quadro para cada etapa, uma pessoa em cada quadro e setas entre eles.', 'Use pessoas diversas e fictícias, sem logotipo e sem rosto de pessoa real. Copie as falas exatamente. No fim, escreva uma descrição da imagem para quem não vê.']
      };
      const pinta = () => {
        const t = TAREFA[$('#tarefa').value];
        $('#pedido').value = 'PAPEL\nVocê facilita oficinas de Soft Systems Methodology (SSM) na saúde e usa linguagem simples.\n\nSITUAÇÃO E ELEMENTOS\n' + textoDescricao(d, false) + '\n\nTAREFA\n' + t[0] + '\n\nLIMITES\nNão invente fatos, números, leis ou fontes. Se faltar informação, pergunte. Fale do processo, nunca de culpa de uma pessoa. Não dê orientação clínica.\n\nFORMATO\n' + t[1];
      };
      $('#tarefa').addEventListener('change', pinta); pinta();
      $('#copiar-pedido').addEventListener('click', () => copiar($('#pedido').value, $('#pedido')));
    },
    sobre() {
      const c = $('#confirma');
      $('#apagar-tudo').addEventListener('click', () => { c.hidden = false; $('#apagar-nao').focus(); });
      $('#apagar-nao').addEventListener('click', () => { c.hidden = true; $('#apagar-tudo').focus(); });
      $('#apagar-sim').addEventListener('click', () => { guarda = false; try { localStorage.removeItem(CHAVE); avisar('Respostas apagadas deste navegador.'); } catch (e) { avisar('Não foi possível apagar. Limpe os dados do navegador.'); } c.hidden = true; $('#apagar-tudo').focus(); });
    }
  };
  if (paginas[pagina]) paginas[pagina]();
})();
