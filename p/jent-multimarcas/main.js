(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var wa = function (t) { return 'https://wa.me/5511913268587?text=' + encodeURIComponent(t); };
  var waIco = '<img class="ico" src="icons/whatsapp-white.svg" alt="" width="18" height="18">';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var brl = function (v) { return 'R$ ' + Math.round(v).toLocaleString('pt-BR'); };
  var num = function (s) { return +String(s).replace(/\D/g, '') || 0; };

  // menu e cabeçalho
  var nav = $('#nav'), mb = $('#menuBtn'), hdr = $('.hdr');
  var sc = function () { hdr.classList.toggle('solid', window.scrollY > 20 || nav.classList.contains('open')); };
  window.addEventListener('scroll', sc, { passive: true }); sc();
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); sc(); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); sc(); }); });

  function play(v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  $$('video[autoplay]').forEach(function (v) { if (reduce) { v.removeAttribute('autoplay'); v.pause(); return; } if (v.readyState >= 2) play(v); else v.addEventListener('canplay', function () { play(v); }, { once: true }); });

  // estoque
  var CARS = [], st = { q: '', tipo: '' };
  function nome(c) { return [c.marca, c.modelo, c.versao, c.ano].filter(Boolean).join(' '); }
  function ask(c) { return c.ano ? 'Olá! Vi no site o ' + nome(c) + '. Ainda está disponível? Quais as condições?' : 'Olá! Vi no site, no salão de vocês, o ' + nome(c) + ' ' + c.cor.toLowerCase() + '. Pode me mandar ano, km e preço?'; }
  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) {
    CARS = d.carros;
    var t = {}; CARS.forEach(function (c) { t[c.tipo] = (t[c.tipo] || 0) + 1; });
    $('#fTipo').innerHTML = '<button type="button" class="chip" data-v="" aria-pressed="true">Todos <small>' + CARS.length + '</small></button>' +
      Object.keys(t).map(function (k) { return '<button type="button" class="chip" data-v="' + esc(k) + '" aria-pressed="false">' + esc(k) + ' <small>' + t[k] + '</small></button>'; }).join('');
    $('#fTipo').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; st.tipo = b.dataset.v; render(); });
    $('#q').addEventListener('input', function () { st.q = this.value.trim(); render(); });
    render();
  }).catch(function () { $('#grid').innerHTML = '<p>Não foi possível carregar o estoque. Chame no WhatsApp (11) 91326-8587.</p>'; });

  function render() {
    $$('#fTipo .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === st.tipo); });
    var q = norm(st.q).split(/\s+/).filter(Boolean);
    var L = CARS.filter(function (c) { if (st.tipo && c.tipo !== st.tipo) return false; var h = norm([c.marca, c.modelo, c.versao, c.ano, c.cor, c.tipo].join(' ')); return q.every(function (w) { return h.indexOf(w) >= 0; }); });
    $('#grid').innerHTML = L.length ? L.map(function (c, i) {
      var big = i < 2 && !st.q && !st.tipo;
      return '<article class="card' + (big ? ' big' : '') + '"><button type="button" class="ph" data-open="' + c.id + '" aria-label="Ver fotos do ' + esc(nome(c)) + '">' +
        '<img class="bg" src="' + c.fotos[0] + '" alt="" aria-hidden="true" loading="lazy">' + '<img src="' + c.fotos[0] + '" alt="' + esc(nome(c) + ' ' + c.cor.toLowerCase() + ' na JENT Multimarcas') + '" loading="lazy" width="1080" height="1920">' +
        '<span class="sel' + (c.selo === 'No salão' ? ' gray' : '') + '">' + esc(c.selo) + '</span>' +
        '<span class="cnt">' + (c.video ? '▶ Vídeo · ' : '') + c.fotos.length + (c.fotos.length > 1 ? ' fotos' : ' foto') + '</span></button>' +
        '<div class="bd"><p class="mk">' + esc([c.marca, c.tipo].filter(Boolean).join(' · ')) + '</p><h3>' + esc(c.modelo) + (c.versao ? ' <em>' + esc(c.versao) + '</em>' : '') + '</h3>' +
        '<ul class="tags">' + (c.ano ? '<li>' + c.ano + '</li>' : '') + '<li>' + esc(c.cor) + '</li>' + (c.itens.slice(0, big ? 3 : 1).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('')) + '</ul>' +
        (big && c.cond ? '<p class="cd">' + esc(c.cond) + '</p>' : '') +
        '<div class="ac"><a class="btn btn-wa" href="' + wa(ask(c)) + '" target="_blank" rel="noopener">' + waIco + (c.ano ? 'Quero esse' : 'Pedir preço') + '</a>' +
        '<button type="button" class="btn btn-line" data-open="' + c.id + '">Ver ' + (c.video ? 'vídeo' : 'fotos') + '</button></div></div></article>';
    }).join('') : '<p class="empty">Nenhum carro com esse filtro. Peça as opções de hoje no WhatsApp.</p>';
  }

  // galeria
  var dlg = $('#car'), cur = null, idx = 0, media = [];
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (b) { open(b.dataset.open); return; }
    var t = e.target.closest('#galTh button'); if (t) show(+t.dataset.i);
  });
  function open(id) {
    cur = CARS.filter(function (c) { return c.id === id; })[0]; if (!cur) return;
    media = (cur.video ? [{ v: cur.video, p: cur.poster }] : []).concat(cur.fotos.map(function (f) { return { i: f }; }));
    $('#galTh').innerHTML = media.length > 1 ? media.map(function (m, k) { return '<button type="button" data-i="' + k + '" aria-label="Mídia ' + (k + 1) + '"><img src="' + (m.p || m.i) + '" alt="" loading="lazy">' + (m.v ? '<i>▶</i>' : '') + '</button>'; }).join('') : '';
    $('#carInfo').innerHTML = '<span class="sel' + (cur.selo === 'No salão' ? ' gray' : '') + '">' + esc(cur.selo) + '</span><p class="mk">' + esc([cur.marca, cur.tipo].filter(Boolean).join(' · ')) + '</p>' +
      '<h3 id="carT">' + esc(cur.modelo) + (cur.versao ? ' <em>' + esc(cur.versao) + '</em>' : '') + '</h3>' +
      '<dl class="spec"><div><dt>Ano</dt><dd>' + (cur.ano || 'Consulte') + '</dd></div><div><dt>Cor</dt><dd>' + esc(cur.cor) + '</dd></div><div><dt>Tipo</dt><dd>' + esc(cur.tipo) + '</dd></div><div><dt>Preço</dt><dd>Com a equipe</dd></div></dl>' +
      (cur.itens.length ? '<ul class="its">' + cur.itens.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="nt">Carro visto no nosso salão. Peça ano, km e preço no WhatsApp.</p>') +
      (cur.cond ? '<p class="cd">' + esc(cur.cond) + '</p>' : '') +
      '<div class="ac"><a class="btn btn-wa" href="' + wa(ask(cur)) + '" target="_blank" rel="noopener">' + waIco + (cur.ano ? 'Quero esse carro' : 'Pedir ano, km e preço') + '</a>' +
      (cur.post ? '<a class="btn btn-line" href="' + cur.post + '" target="_blank" rel="noopener">Ver o post da loja</a>' : '') + '</div>';
    show(0); dlg.showModal();
  }
  function show(i) {
    idx = (i + media.length) % media.length; var m = media[idx];
    $('#galMain').innerHTML = (m.v ? '<video src="' + m.v + '" poster="' + m.p + '" controls autoplay playsinline loop></video>' : '<img src="' + m.i + '" alt="' + esc(nome(cur)) + '">') +
      (media.length > 1 ? '<button type="button" class="nv p" aria-label="Anterior">‹</button><button type="button" class="nv n" aria-label="Próxima">›</button>' : '');
    var p = $('.nv.p', $('#galMain')), n = $('.nv.n', $('#galMain'));
    if (p) { p.onclick = function () { show(idx - 1); }; n.onclick = function () { show(idx + 1); }; }
    $$('#galTh button').forEach(function (b) { b.setAttribute('aria-current', +b.dataset.i === idx); });
  }
  $('#carX').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () { $('#galMain').innerHTML = ''; });
  document.addEventListener('keydown', function (e) { if (!dlg.open) return; if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });

  // simulador (tabela Price)
  function calc() {
    var v = num($('#cVal').value), e = num($('#cEnt').value), n = +$('input[name="pz"]:checked').value, i = 0.022;
    var f = Math.max(v - e, 0), pmt = f ? f * i / (1 - Math.pow(1 + i, -n)) : 0;
    $('#cOut').textContent = f ? n + 'x de ' + brl(pmt) : 'Informe o valor';
    $('#cWa').href = wa('Olá! Fiz uma simulação no site: carro de ' + brl(v) + ', entrada de ' + brl(e) + ', em ' + n + 'x (estimativa de ' + brl(pmt) + '). Podem ver as condições reais pra mim?');
  }
  ['#cVal', '#cEnt'].forEach(function (s) {
    var el = $(s);
    el.addEventListener('input', function () { var d = num(el.value); el.value = d ? brl(d) : ''; calc(); });
  });
  $$('input[name="pz"]').forEach(function (r) { r.addEventListener('change', calc); });
  $('#calc').addEventListener('submit', function (e) { e.preventDefault(); });
  calc();

  // avaliação do usado
  $('#trForm').addEventListener('submit', function (e) {
    e.preventDefault(); var d = new FormData(this);
    var t = 'Olá! Quero avaliar meu carro: ' + d.get('carro') + ', ano ' + d.get('ano') + (d.get('km') ? ', ' + d.get('km') + ' km' : '') + '. Meu nome é ' + d.get('nome') + '.';
    window.open(wa(t), '_blank', 'noopener');
  });
})();
