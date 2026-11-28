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

  var nav = $('#nav'), mb = $('#menuBtn'), hdr = $('.hdr');
  var sc = function () { hdr.classList.toggle('solid', window.scrollY > 20 || nav.classList.contains('open')); };
  window.addEventListener('scroll', sc, { passive: true }); sc();
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); sc(); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); sc(); }); });

  var CARS = [], st = { q: '', marca: '', ord: 'rec' };
  function nome(c) { return [c.marca, c.modelo, c.versao].filter(Boolean).join(' '); }
  function ask(c) { return 'Olá! Vi no site o ' + nome(c) + ' ' + c.ano + '. Ainda está disponível? Qual o valor e as condições?'; }

  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) {
    CARS = d.carros;
    $('#nCars').textContent = CARS.length;
    // parede de capas na abertura
    var cols = [[], [], []]; CARS.forEach(function (c, i) { cols[i % 3].push(c); });
    $('#heroWall').innerHTML = cols.map(function (col, k) {
      var imgs = col.concat(col).map(function (c) { return '<img src="' + c.thumb + '" alt="" loading="' + (k === 0 ? 'eager' : 'lazy') + '" width="420" height="747">'; }).join('');
      return '<div class="col c' + k + '"><div class="track">' + imgs + '</div></div>';
    }).join('');
    var m = {}; CARS.forEach(function (c) { m[c.marca] = (m[c.marca] || 0) + 1; });
    $('#fMarca').innerHTML = '<button type="button" class="chip" data-v="" aria-pressed="true">Todas <small>' + CARS.length + '</small></button>' +
      Object.keys(m).sort(function (a, b) { return m[b] - m[a] || a.localeCompare(b); }).map(function (k) { return '<button type="button" class="chip" data-v="' + esc(k) + '" aria-pressed="false">' + esc(k) + ' <small>' + m[k] + '</small></button>'; }).join('');
    $('#fMarca').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; st.marca = b.dataset.v; render(); });
    $('#q').addEventListener('input', function () { st.q = this.value.trim(); render(); });
    $('#fOrd').addEventListener('change', function () { st.ord = this.value; render(); });
    render(); openHash();
  }).catch(function () { $('#grid').innerHTML = '<p>Não foi possível carregar o estoque. Chame no WhatsApp (11) 91326-8587.</p>'; });

  function render() {
    $$('#fMarca .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === st.marca); });
    var q = norm(st.q).split(/\s+/).filter(Boolean);
    var L = CARS.filter(function (c) { if (st.marca && c.marca !== st.marca) return false; var h = norm([c.marca, c.modelo, c.versao, c.ano].join(' ')); return q.every(function (w) { return h.indexOf(w) >= 0; }); });
    L.sort(function (a, b) {
      if (st.ord === 'novo') return b.anoModelo - a.anoModelo; if (st.ord === 'velho') return a.anoModelo - b.anoModelo;
      if (st.ord === 'az') return nome(a).localeCompare(nome(b)); return a.id.localeCompare(b.id);
    });
    $('#count').innerHTML = '<b>' + L.length + '</b> ' + (L.length === 1 ? 'carro' : 'carros');
    $('#grid').innerHTML = L.length ? L.map(function (c) {
      return '<article class="card"><button type="button" class="ph" data-open="' + c.id + '" aria-label="Ver ' + esc(nome(c)) + '">' +
        '<img src="' + c.thumb + '" alt="' + esc(nome(c) + ' ' + c.ano + ' na JENT Multimarcas') + '" loading="lazy" width="420" height="747">' +
        (c.video ? '<span class="vid">▶ Vídeo</span>' : '') + (c.destaque ? '<span class="hot">Oportunidade</span>' : '') + '</button>' +
        '<div class="bd"><p class="mk">' + esc(c.marca) + '</p><h3>' + esc(c.modelo) + '</h3><p class="ver">' + esc(c.versao || ' ') + '</p>' +
        '<div class="row"><span class="yr">' + esc(c.ano) + '</span><a class="btn btn-wa btn-s" href="' + wa(ask(c)) + '" target="_blank" rel="noopener">' + waIco + 'Quero esse</a></div></div></article>';
    }).join('') : '<p class="empty">Nenhum carro com esse filtro. Peça as opções de hoje no WhatsApp.</p>';
  }

  // ficha
  var dlg = $('#car');
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-open]'); if (b) open(b.dataset.open); });
  function open(id) {
    var c = CARS.filter(function (x) { return x.id === id; })[0]; if (!c) return;
    $('#carMedia').innerHTML = c.video ? '<video src="' + c.video + '" poster="' + c.capa + '" controls autoplay muted playsinline loop></video>' : '<img src="' + c.capa + '" alt="' + esc(nome(c) + ' ' + c.ano) + '">';
    $('#carInfo').innerHTML = '<p class="mk">' + esc(c.marca) + '</p><h3 id="carT">' + esc(c.modelo) + '</h3>' + (c.versao ? '<p class="ver">' + esc(c.versao) + '</p>' : '') +
      '<dl class="spec"><div><dt>Ano</dt><dd>' + esc(c.ano) + '</dd></div><div><dt>Marca</dt><dd>' + esc(c.marca) + '</dd></div><div><dt>Postado em</dt><dd>' + c.data.split('-').reverse().join('/') + '</dd></div><div><dt>Preço</dt><dd>Com a equipe</dd></div></dl>' +
      (c.nota ? '<p class="nt">' + esc(c.nota) + '</p>' : '') +
      '<div class="ac"><a class="btn btn-wa" href="' + wa(ask(c)) + '" target="_blank" rel="noopener">' + waIco + 'Quero esse carro</a>' +
      '<a class="btn btn-ghost" href="' + c.post + '" target="_blank" rel="noopener"><img class="ico ico-w" src="icons/instagram-icon.svg" alt="" width="18" height="18">Ver o vídeo no Instagram</a>' +
      '<a class="btn btn-ghost" href="#simulador" data-close>Simular financiamento</a></div>';
    if (!dlg.open) dlg.showModal();
    try { history.replaceState(null, '', '#carro-' + id); } catch (e) {}
  }
  function openHash() { var m = location.hash.match(/^#carro-(\d+)$/); if (m) open(m[1]); }
  $('#carX').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  dlg.addEventListener('close', function () { $('#carMedia').innerHTML = ''; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} });

  // simulador
  function calc() {
    var v = num($('#cVal').value), e = num($('#cEnt').value), n = +$('input[name="pz"]:checked').value, i = 0.022;
    var f = Math.max(v - e, 0), p = f ? f * i / (1 - Math.pow(1 + i, -n)) : 0;
    $('#cOut').textContent = f ? n + 'x de ' + brl(p) : 'Informe o valor';
    $('#cWa').href = wa('Olá! Fiz uma simulação no site: carro de ' + brl(v) + ', entrada de ' + brl(e) + ', em ' + n + 'x (estimativa de ' + brl(p) + '). Podem ver as condições reais?');
  }
  ['#cVal', '#cEnt'].forEach(function (s) { var el = $(s); el.addEventListener('input', function () { var d = num(el.value); el.value = d ? brl(d) : ''; calc(); }); });
  $$('input[name="pz"]').forEach(function (r) { r.addEventListener('change', calc); });
  $('#calc').addEventListener('submit', function (e) { e.preventDefault(); });
  calc();

  $('#trForm').addEventListener('submit', function (e) {
    e.preventDefault(); var d = new FormData(this);
    window.open(wa('Olá! Quero avaliar meu carro: ' + d.get('carro') + ', ano ' + d.get('ano') + (d.get('km') ? ', ' + d.get('km') + ' km' : '') + '. Meu nome é ' + d.get('nome') + '.'), '_blank', 'noopener');
  });
  if (reduce) $$('.track').forEach(function (t) { t.style.animation = 'none'; });
})();
