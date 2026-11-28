(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var brl = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };

  var nav = $('#nav'), mb = $('#menuBtn'); var sc = function () {};
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); sc(); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); sc(); }); });

  // abertura: troca das fotos
  (function () {
    var imgs = $$('.hero-img'), dots = $('#heroDots'), i = 0, t;
    imgs.forEach(function (im) { im.style.objectPosition = im.dataset.pos || '50% 50%'; });
    if (imgs.length < 2) return;
    dots.innerHTML = imgs.map(function (_, k) { return '<button type="button" aria-current="' + (k === 0) + '"></button>'; }).join('');
    function go(n) { imgs[i].classList.remove('on'); dots.children[i].setAttribute('aria-current', 'false'); i = (n + imgs.length) % imgs.length; imgs[i].classList.add('on'); dots.children[i].setAttribute('aria-current', 'true'); }
    $$('button', dots).forEach(function (b, k) { b.addEventListener('click', function () { go(k); clearInterval(t); t = setInterval(function () { go(i + 1); }, 6000); }); });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) t = setInterval(function () { go(i + 1); }, 6000);
  })();

  var L, CARS = [], st = { q: '', cat: '', marca: '', cambio: '', ord: 'novo' };
  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) {
    L = d.loja; CARS = d.carros;
    var a = d.atualizado.split('-'); $('#upd').textContent = a[2] + '/' + a[1] + '/' + a[0];
    feature(CARS[0]); filters(); render(); openFromHash();
  }).catch(function () { $('#grid').innerHTML = '<p class="hint">Não foi possível carregar o estoque. Fale com a loja pelo Instagram @kadumultimarcas.</p>'; });

  function title(c) { return c.marca + ' ' + c.modelo + ' ' + c.versao; }
  function msg(c) { return 'Olá! Vi no site o ' + title(c) + ' ' + c.ano + ' ' + c.cor.toLowerCase() + '. Ainda está disponível? Qual o valor?'; }
  function contact(c) {
    return '<a class="btn btn-wa" href="https://wa.me/' + L.whatsapp + '?text=' + encodeURIComponent(msg(c)) + '" target="_blank" rel="noopener"><svg width="20" height="20" aria-hidden="true"><use href="#wa"/></svg>Chamar no WhatsApp</a>' +
      '<a class="btn btn-line btn-s ig-ask" href="https://ig.me/m/' + L.instagram + '" target="_blank" rel="noopener" data-msg="' + esc(msg(c)) + '"><svg width="18" height="18" aria-hidden="true"><use href="#ig"/></svg>Instagram</a>';
  }
  function price(c) { return c.preco ? '<span class="pr">' + brl(c.preco) + '</span>' : '<span class="pr pr-c">Preço com a loja</span>'; }
  function specs(c) {
    return [['Ano', c.ano], ['Câmbio', c.cambio + (c.marchas ? ' · ' + c.marchas + ' marchas' : '')], ['Combustível', c.combustivel], ['Cor', c.cor], ['Categoria', c.categoria], ['Km', c.km ? c.km.toLocaleString('pt-BR') + ' km' : (c.selos.indexOf('Baixa km') >= 0 ? 'Baixa km' : 'Consulte')]]
      .map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('');
  }

  function feature(c) {
    if (!c) return;
    $('#feature').innerHTML = '<article class="ft">' +
      '<div class="ft-ph"><button type="button" class="ft-main" data-open="' + c.id + '" aria-label="Ver as ' + c.fotos.length + ' fotos do ' + esc(title(c)) + '"><img src="' + c.fotos[0] + '" alt="' + esc(title(c) + ' ' + c.ano + ' ' + c.cor + ', ' + c.legendas[0]) + '" width="900" height="1200"><span class="ft-n">' + c.fotos.length + ' fotos</span></button>' +
      '<div class="ft-mini">' + [3, 6, 7, 8].map(function (i) { return '<button type="button" data-open="' + c.id + '" data-i="' + i + '"><img src="' + c.fotos[i].replace('.webp', '-t.webp') + '" alt="' + esc(c.legendas[i]) + '" loading="lazy" width="360" height="480"></button>'; }).join('') + '</div></div>' +
      '<div class="ft-tx"><div class="selos">' + c.selos.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<p class="mk">' + esc(c.marca) + '</p><h3>' + esc(c.modelo) + ' <em>' + esc(c.versao) + '</em></h3>' +
      '<p class="yr">' + c.ano + ' · ' + esc(c.cor) + '</p><dl class="spec">' + specs(c) + '</dl>' +
      '<p class="laudo"><span aria-hidden="true">✓</span>' + esc(c.laudo) + '</p>' +
      '<details class="ops" open><summary>' + c.opcionais.length + ' opcionais</summary><ul>' + c.opcionais.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></details>' +
      '<div class="ft-pr">' + price(c) + '</div><div class="ft-cta">' + contact(c) + '</div></div></article>';
  }

  function filters() {
    var rest = CARS.slice(1); if (!rest.length) return;
    $('#moreCars').hidden = false;
    var cats = {}, camb = {};
    rest.forEach(function (c) { cats[c.categoria] = (cats[c.categoria] || 0) + 1; camb[c.cambio] = (camb[c.cambio] || 0) + 1; });
    $('#fCat').innerHTML = '<button type="button" class="chip" data-v="" aria-pressed="true">Todos</button>' + Object.keys(cats).sort().map(function (k) { return '<button type="button" class="chip" data-v="' + esc(k) + '" aria-pressed="false">' + esc(k) + ' (' + cats[k] + ')</button>'; }).join('');
    $('#fCambio').innerHTML = '<option value="">Manual e automático</option>' + Object.keys(camb).sort().map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('');
    $('#fCat').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; st.cat = b.dataset.v; render(); });
    $('#fCambio').addEventListener('change', function () { st.cambio = this.value; render(); });
    $('#q').addEventListener('input', function () { st.q = this.value.trim(); render(); });
  }
  function render() {
    var rest = CARS.slice(1); if (!rest.length) return;
    $$('#fCat .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === st.cat); });
    var q = norm(st.q).split(/\s+/).filter(Boolean);
    var R = rest.filter(function (c) {
      if (st.cat && c.categoria !== st.cat) return false; if (st.cambio && c.cambio !== st.cambio) return false;
      var h = norm([c.marca, c.modelo, c.versao, c.ano, c.cor, c.categoria, c.combustivel, c.cambio].join(' '));
      return q.every(function (w) { return h.indexOf(w) >= 0; });
    }).sort(function (a, b) { return b.anoModelo - a.anoModelo; });
    $('#count').innerHTML = '<b>' + R.length + '</b> ' + (R.length === 1 ? 'carro' : 'carros');
    $('#grid').innerHTML = R.map(card).join('');
  }
  function card(c) {
    return '<article class="card"><button type="button" class="cd-ph" data-open="' + c.id + '" aria-label="Ver fotos e ficha do ' + esc(title(c)) + '">' +
      '<img src="' + c.fotos[1].replace('.webp', '-t.webp') + '" alt="' + esc(title(c) + ' ' + c.ano + ' ' + c.cor) + '" loading="lazy" width="360" height="480">' +
      '<span class="cd-sel">' + c.selos.slice(0, 2).map(function (s) { return '<i>' + esc(s) + '</i>'; }).join('') + '</span><span class="cd-n">' + c.fotos.length + ' fotos</span></button>' +
      '<div class="cd-b"><p class="mk">' + esc(c.marca) + ' · ' + esc(c.categoria) + '</p><h3>' + esc(c.modelo) + ' <em>' + esc(c.versao) + '</em></h3>' +
      '<ul class="tags"><li>' + c.ano + '</li><li>' + esc(c.cambio) + '</li><li>' + esc(c.combustivel) + '</li><li>' + esc(c.cor) + '</li></ul>' +
      '<div class="cd-f">' + price(c) + '<button type="button" class="btn btn-red btn-s" data-open="' + c.id + '">Ver fotos</button></div></div></article>';
  }

  // ficha do carro (galeria)
  var dlg = $('#car'), cur = null, idx = 0;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (b) { open(b.dataset.open, +(b.dataset.i || 0)); return; }
    var t = e.target.closest('#galTh button'); if (t) { show(+t.dataset.i); return; }
    var ig = e.target.closest('.ig-ask'); if (ig && navigator.clipboard) { navigator.clipboard.writeText(ig.dataset.msg).catch(function () {}); }
  });
  $('#carX').addEventListener('click', close);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener('close', function () { if (location.hash.indexOf('#carro-') === 0) history.replaceState(null, '', location.pathname + location.search); });
  document.addEventListener('keydown', function (e) { if (!dlg.open) return; if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
  function open(id, i) {
    cur = CARS.filter(function (c) { return c.id === id; })[0]; if (!cur) return;
    $('#galTh').innerHTML = cur.fotos.map(function (f, k) { return '<button type="button" data-i="' + k + '" aria-label="' + esc(cur.legendas[k]) + '"><img src="' + f.replace('.webp', '-t.webp') + '" alt="" loading="lazy"></button>'; }).join('');
    $('#carInfo').innerHTML = '<div class="selos">' + cur.selos.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div><p class="mk">' + esc(cur.marca) + '</p><h3 id="carT">' + esc(cur.modelo) + ' <em>' + esc(cur.versao) + '</em></h3><p class="yr">' + cur.ano + ' · ' + esc(cur.cor) + '</p>' +
      '<dl class="spec">' + specs(cur) + '</dl><p class="laudo"><span aria-hidden="true">✓</span>' + esc(cur.laudo) + '</p>' +
      '<details class="ops"><summary>' + cur.opcionais.length + ' opcionais</summary><ul>' + cur.opcionais.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></details>' +
      '<div class="ft-pr">' + price(cur) + '</div><div class="ft-cta">' + contact(cur) + '</div>';
    show(i || 0);
    if (!dlg.open) dlg.showModal();
    history.replaceState(null, '', '#carro-' + cur.id);
  }
  function show(i) {
    var n = cur.fotos.length; idx = (i + n) % n;
    $('#galMain').innerHTML = '<img src="' + cur.fotos[idx] + '" alt="' + esc(title(cur) + ': ' + cur.legendas[idx]) + '"><button type="button" class="nv p" aria-label="Foto anterior">‹</button><button type="button" class="nv n" aria-label="Próxima foto">›</button><span class="cap">' + (idx + 1) + '/' + n + ' · ' + esc(cur.legendas[idx]) + '</span>';
    $('.nv.p', $('#galMain')).onclick = function () { show(idx - 1); };
    $('.nv.n', $('#galMain')).onclick = function () { show(idx + 1); };
    $$('#galTh button').forEach(function (b) { b.setAttribute('aria-current', +b.dataset.i === idx); });
    var t = $('#galTh button[aria-current="true"]'); if (t && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  var sx = null;
  $('#galMain').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $('#galMain').addEventListener('touchend', function (e) { if (sx == null) return; var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) show(idx + (d < 0 ? 1 : -1)); sx = null; });
  function close() { dlg.close(); }
  function openFromHash() { var m = location.hash.match(/^#carro-(.+)$/); if (m) open(decodeURIComponent(m[1]), 0); }
})();
