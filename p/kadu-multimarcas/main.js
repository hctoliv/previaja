(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var brl = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };

  var nav = $('#nav'), mb = $('#menuBtn'), hdr = $('.hdr');
  var sc = function () { hdr.classList.toggle('solid', window.scrollY > 30 || nav.classList.contains('open')); };
  window.addEventListener('scroll', sc, { passive: true }); sc();
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); sc(); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); sc(); }); });

  var L, CARS = [], st = { q: '', cat: '', marca: '', cambio: '', ord: 'novo' };
  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) {
    L = d.loja; CARS = d.carros;
    var a = d.atualizado.split('-'); $('#upd').textContent = a[2] + '/' + a[1] + '/' + a[0];
    feature(CARS[0]); filters(); render(); openFromHash();
  }).catch(function () { $('#grid').innerHTML = '<p class="hint">Não foi possível carregar o estoque. Fale com a loja pelo Instagram @kadumultimarcas.</p>'; });

  function title(c) { return c.marca + ' ' + c.modelo + ' ' + c.versao; }
  function msg(c) { return 'Olá! Vi no site o ' + title(c) + ' ' + c.ano + ' ' + c.cor.toLowerCase() + '. Ainda está disponível? Qual o valor?'; }
  function contact(c, cls) {
    var out = '';
    if (L.whatsapp) out += '<a class="btn btn-wa ' + (cls || '') + '" href="https://wa.me/' + L.whatsapp + '?text=' + encodeURIComponent(msg(c)) + '" target="_blank" rel="noopener">Chamar no WhatsApp</a>';
    out += '<a class="btn ' + (L.whatsapp ? 'btn-g' : 'btn-r') + ' ' + (cls || '') + ' ig-ask" href="https://ig.me/m/' + L.instagram + '" target="_blank" rel="noopener" data-msg="' + esc(msg(c)) + '"><svg width="18" height="18" aria-hidden="true"><use href="#ig"/></svg>Perguntar no Instagram</a>';
    out += '<a class="btn btn-g ' + (cls || '') + '" href="tel:' + L.telefoneLink + '"><svg width="18" height="18" aria-hidden="true"><use href="#tel"/></svg>Ligar</a>';
    return out;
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
      '<div class="ft-mini">' + [3, 6, 7].map(function (i) { return '<button type="button" data-open="' + c.id + '" data-i="' + i + '"><img src="' + c.fotos[i].replace('.webp', '-t.webp') + '" alt="' + esc(c.legendas[i]) + '" loading="lazy" width="360" height="480"></button>'; }).join('') + '</div></div>' +
      '<div class="ft-tx"><div class="selos">' + c.selos.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<p class="mk">' + esc(c.marca) + '</p><h3>' + esc(c.modelo) + ' <em>' + esc(c.versao) + '</em></h3>' +
      '<p class="yr">' + c.ano + ' · ' + esc(c.cor) + '</p><dl class="spec">' + specs(c) + '</dl>' +
      '<p class="laudo"><span aria-hidden="true">✓</span>' + esc(c.laudo) + '</p>' +
      '<details class="ops" open><summary>' + c.opcionais.length + ' opcionais</summary><ul>' + c.opcionais.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></details>' +
      '<div class="ft-pr">' + price(c) + '</div><div class="ft-cta">' + contact(c) + '</div></div></article>';
  }

  function filters() {
    var cats = {}, marcas = {}, camb = {};
    CARS.forEach(function (c) { cats[c.categoria] = (cats[c.categoria] || 0) + 1; marcas[c.marca] = (marcas[c.marca] || 0) + 1; camb[c.cambio] = (camb[c.cambio] || 0) + 1; });
    var all = ['Hatch', 'Sedã', 'SUV', 'Picape', 'Utilitário'];
    $('#fCat').innerHTML = '<button type="button" class="chip" data-v="" aria-pressed="true">Todos <small>' + CARS.length + '</small></button>' +
      all.concat(Object.keys(cats).filter(function (k) { return all.indexOf(k) < 0; })).map(function (k) {
        return '<button type="button" class="chip" data-v="' + esc(k) + '" aria-pressed="false"' + (cats[k] ? '' : ' disabled') + '>' + esc(k) + ' <small>' + (cats[k] || 0) + '</small></button>';
      }).join('');
    $('#fMarca').innerHTML = '<option value="">Todas as marcas</option>' + Object.keys(marcas).sort().map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('');
    $('#fCambio').innerHTML = '<option value="">Manual e automático</option>' + Object.keys(camb).sort().map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('');
    $('#fCat').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b || b.disabled) return; st.cat = b.dataset.v; render(); });
    $('#fMarca').addEventListener('change', function () { st.marca = this.value; render(); });
    $('#fCambio').addEventListener('change', function () { st.cambio = this.value; render(); });
    $('#fOrd').addEventListener('change', function () { st.ord = this.value; render(); });
    $('#q').addEventListener('input', function () { st.q = this.value.trim(); render(); });
  }

  function render() {
    $$('#fCat .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === st.cat); });
    var q = norm(st.q).split(/\s+/).filter(Boolean);
    var R = CARS.filter(function (c) {
      if (st.cat && c.categoria !== st.cat) return false; if (st.marca && c.marca !== st.marca) return false; if (st.cambio && c.cambio !== st.cambio) return false;
      var h = norm([c.marca, c.modelo, c.versao, c.ano, c.cor, c.categoria, c.combustivel, c.cambio].join(' '));
      return q.every(function (w) { return h.indexOf(w) >= 0; });
    }).sort(function (a, b) { return st.ord === 'az' ? (a.marca + a.modelo).localeCompare(b.marca + b.modelo) : b.anoModelo - a.anoModelo; });
    $('#count').innerHTML = '<b>' + R.length + '</b> ' + (R.length === 1 ? 'carro' : 'carros') + ' no site';
    $('#grid').innerHTML = R.map(card).join('') + more();
  }
  function card(c) {
    return '<article class="card"><button type="button" class="cd-ph" data-open="' + c.id + '" aria-label="Ver fotos e ficha do ' + esc(title(c)) + '">' +
      '<img src="' + c.fotos[1].replace('.webp', '-t.webp') + '" alt="' + esc(title(c) + ' ' + c.ano + ' ' + c.cor) + '" loading="lazy" width="360" height="480">' +
      '<span class="cd-sel">' + c.selos.slice(0, 2).map(function (s) { return '<i>' + esc(s) + '</i>'; }).join('') + '</span><span class="cd-n">' + c.fotos.length + ' fotos</span></button>' +
      '<div class="cd-b"><p class="mk">' + esc(c.marca) + ' · ' + esc(c.categoria) + '</p><h3>' + esc(c.modelo) + ' <em>' + esc(c.versao) + '</em></h3>' +
      '<ul class="tags"><li>' + c.ano + '</li><li>' + esc(c.cambio) + '</li><li>' + esc(c.combustivel) + '</li><li>' + esc(c.cor) + '</li></ul>' +
      '<div class="cd-f">' + price(c) + '<button type="button" class="btn btn-r btn-s" data-open="' + c.id + '">Ver ficha</button></div></div></article>';
  }
  function more() {
    return '<article class="card card-more"><div><p class="eyebrow">Tem mais no salão</p><h3>Procurando outro modelo?</h3><p>O estoque muda toda semana. Diga o carro que você quer e a gente avisa quando chegar.</p>' +
      '<a class="btn btn-r" href="https://ig.me/m/' + (L ? L.instagram : 'kadumultimarcas') + '" target="_blank" rel="noopener">Falar com a loja</a></div></article>';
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
      '<div class="ft-pr">' + price(cur) + '</div><div class="ft-cta">' + contact(cur) + '</div><p class="tip">Ao tocar em "Perguntar no Instagram", a mensagem com o carro é copiada. É só colar na conversa.</p>';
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
