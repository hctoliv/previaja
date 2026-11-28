(function () {
  'use strict';
  var WA = '5511940476185';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var num = function (p) { return Number(String(p).replace(/\./g, '').replace(',', '.')) || 0; };
  var brl = function (v) { return v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var kmTxt = function (k) { return k === 0 ? '0 km' : k.toLocaleString('pt-BR') + ' km'; };
  var waLink = function (txt) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(txt); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* menu */
  var nav = $('#nav'), mb = $('#menuBtn');
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }); });

  /* hero em crossfade */
  var imgs = $$('.hero-img'), dots = $('#heroDots'), cur = 0, timer;
  imgs.forEach(function (_, i) { var b = document.createElement('button'); b.setAttribute('aria-label', 'Foto ' + (i + 1)); b.addEventListener('click', function () { go(i); }); dots.appendChild(b); });
  function go(i) { imgs[cur].classList.remove('on'); cur = i; imgs[cur].classList.add('on'); $$('button', dots).forEach(function (b, k) { b.setAttribute('aria-current', k === cur); }); clearInterval(timer); timer = setInterval(function () { go((cur + 1) % imgs.length); }, 5500); }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) go(0); else $$('button', dots)[0].setAttribute('aria-current', 'true');

  /* estoque */
  var DATA = [], state = { q: '', tipo: '', max: 0, marca: '', chip: 'todas', sort: 'rel' };
  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) {
    DATA = d.map(function (m) { m.v = num(m.preco); m.nome = m.marca + ' ' + m.modelo; return m; });
    $('#nTotal').textContent = DATA.length;
    $('#n0km').textContent = DATA.filter(function (m) { return m.km === 0; }).length;
    buildBrands(); buildChips(); buildRail(); render();
  }).catch(function () { $('#count').textContent = 'Não foi possível carregar o estoque agora. Fale com a gente pelo WhatsApp.'; });

  function card(m, lazy) {
    var tag = m.km === 0 ? '<span class="tag">0 km</span>' : (m.km < 10000 ? '<span class="tag g">Baixa km</span>' : '');
    return '<button class="card" type="button" data-id="' + m.id + '" aria-label="' + esc(m.nome + ' ' + m.ano + ', R$ ' + m.preco) + '">' +
      '<span class="ph">' + tag + '<img src="' + m.img + '" alt="' + esc(m.nome) + '" ' + (lazy ? 'loading="lazy"' : '') + ' width="900" height="675"></span>' +
      '<span class="bd"><span class="mk">' + esc(m.marca) + ' · ' + esc(m.tipo) + '</span><span class="nm">' + esc(m.modelo) + '</span>' +
      '<span class="meta"><span>' + m.ano + '</span><span>' + kmTxt(m.km) + '</span><span>' + esc(m.cor) + '</span></span>' +
      '<span class="pr"><b>R$ ' + m.preco.replace(',00', '') + '</b><span>Ver detalhes →</span></span></span></button>';
  }
  function buildBrands() {
    var c = {}; DATA.forEach(function (m) { c[m.marca] = (c[m.marca] || 0) + 1; });
    $('#brands').innerHTML = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).map(function (b) { return '<button type="button" class="brand" aria-pressed="false" data-b="' + b + '">' + b + ' <small>' + c[b] + '</small></button>'; }).join('');
    $$('.brand').forEach(function (b) { b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true'; $$('.brand').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', on);
      state.marca = on ? b.dataset.b : ''; render(); scrollToGrid(); }); });
  }
  var CHIPS = [['todas', 'Todas'], ['0km', '0 km'], ['Street', 'Street'], ['Scooter', 'Scooter'], ['Trail', 'Trail'], ['ate20', 'Até R$ 20 mil'], ['baixa', 'Até 20.000 km']];
  function buildChips() {
    $('#chips').innerHTML = CHIPS.map(function (c) { return '<button type="button" class="chip" data-c="' + c[0] + '" aria-pressed="' + (c[0] === 'todas') + '">' + c[1] + '</button>'; }).join('');
    $$('.chip').forEach(function (b) { b.addEventListener('click', function () { $$('.chip').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); state.chip = b.dataset.c; render(); }); });
  }
  function buildRail() {
    var n = DATA.filter(function (m) { return m.km === 0; }).concat(DATA.filter(function (m) { return m.km > 0 && m.km < 6000; }));
    $('#rail').innerHTML = n.map(function (m) { return card(m, true); }).join('');
  }
  function filtered() {
    var q = state.q.toLowerCase();
    var L = DATA.filter(function (m) {
      if (q && m.nome.toLowerCase().indexOf(q) < 0) return false;
      if (state.tipo && m.tipo !== state.tipo) return false;
      if (state.max && m.v > state.max) return false;
      if (state.marca && m.marca !== state.marca) return false;
      var c = state.chip;
      if (c === '0km' && m.km !== 0) return false;
      if ((c === 'Street' || c === 'Scooter' || c === 'Trail') && m.tipo !== c) return false;
      if (c === 'ate20' && m.v > 20000) return false;
      if (c === 'baixa' && m.km > 20000) return false;
      return true;
    });
    var s = state.sort;
    L.sort(function (a, b) { return s === 'pa' ? a.v - b.v : s === 'pd' ? b.v - a.v : s === 'ano' ? b.ano - a.ano || a.km - b.km : s === 'km' ? a.km - b.km : (a.km === 0) - (b.km === 0) || b.v - a.v; });
    if (s === 'rel') L.sort(function (a, b) { return (b.km === 0) - (a.km === 0); });
    return L;
  }
  function render() {
    var L = filtered();
    $('#grid').innerHTML = L.map(function (m) { return card(m, true); }).join('');
    $('#count').textContent = L.length + (L.length === 1 ? ' moto encontrada' : ' motos encontradas');
    $('#empty').hidden = L.length > 0;
    reveal($$('#grid .card'));
  }
  function scrollToGrid() { $('#estoque').scrollIntoView({ behavior: 'smooth' }); }
  $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  $('#finder').addEventListener('submit', function (e) {
    e.preventDefault(); state.q = $('#fQ').value.trim(); state.tipo = $('#fTipo').value; state.max = Number($('#fMax').value) || 0; render(); scrollToGrid();
  });

  /* detalhes */
  var modal = $('#modal');
  document.addEventListener('click', function (e) {
    var c = e.target.closest('.card'); if (!c) return;
    var m = DATA.filter(function (x) { return String(x.id) === c.dataset.id; })[0]; if (!m) return;
    $('#mImg').src = m.img; $('#mImg').alt = m.nome; $('#mMarca').textContent = m.marca + ' · ' + m.tipo; $('#mTitle').textContent = m.modelo;
    $('#mPrice').textContent = 'R$ ' + m.preco;
    $('#mSpecs').innerHTML = [['Ano', m.ano], ['Quilometragem', kmTxt(m.km)], ['Cor', m.cor], ['Câmbio', m.cambio]].map(function (s) { return '<li><small>' + s[0] + '</small>' + esc(s[1]) + '</li>'; }).join('');
    $('#mWa').href = waLink('Olá! Tenho interesse na ' + m.nome + ' ' + m.ano + ' (' + kmTxt(m.km) + ', ' + m.cor + ') por R$ ' + m.preco + ' que vi no site.');
    $('#sValor').value = brl(m.v).replace(',00', ''); sim();
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
  });
  $('#mX').addEventListener('click', function () { modal.close(); });
  $('#mFin').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });

  /* trilho */
  $$('.arr').forEach(function (b) { b.addEventListener('click', function () { var r = $('#rail'); r.scrollBy({ left: Number(b.dataset.dir) * r.clientWidth * .8, behavior: 'smooth' }); }); });

  /* simulador (tabela Price, estimativa) */
  var RATE = 0.0199;
  function sim() {
    var pv = Math.max(0, num($('#sValor').value) - num($('#sEnt').value)), n = Number($('#sPrazo').value);
    var p = pv > 0 ? pv * RATE / (1 - Math.pow(1 + RATE, -n)) : 0;
    $('#sOut').textContent = p ? n + 'x de R$ ' + brl(p) : '—';
  }
  ['#sValor', '#sEnt', '#sPrazo'].forEach(function (s) { $(s).addEventListener('input', sim); });
  sim();
  $('#sim').addEventListener('submit', function (e) {
    e.preventDefault();
    window.open(waLink('Olá! Quero financiar uma moto. Valor: R$ ' + $('#sValor').value + ', entrada: R$ ' + $('#sEnt').value + ', prazo: ' + $('#sPrazo').value + ' meses. Pode me enviar a ficha?'), '_blank', 'noopener');
  });
  $$('form.mini[data-kind="venda"]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var d = new FormData(f);
      window.open(waLink('Olá! Quero vender minha moto: ' + d.get('moto') + (d.get('ano') ? ', ano ' + d.get('ano') : '') + (d.get('km') ? ', ' + d.get('km') + ' km' : '') + '. Meu nome é ' + d.get('nome') + '.'), '_blank', 'noopener');
    });
  });

  /* revelação ao rolar (o conteúdo já aparece se o navegador não suportar) */
  var io = 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function reveal(els) { if (!io) return; els.forEach(function (el, i) { el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); }); }
  reveal($$('.why-list li, .duo-card, .loc-pic'));
})();
