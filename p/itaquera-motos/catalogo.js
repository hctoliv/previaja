(function () {
  'use strict';
  var WA = '5511940089613', PAGE = 24;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var ref = function (m) { return 'Ref. ' + String(m.id).padStart(3, '0'); };
  var nome = function (m) { return m.marca + ' ' + m.modelo + ' ' + m.ano + ' ' + m.cor.toLowerCase(); };

  // menu e cabeçalho (mesmo comportamento da página inicial)
  var nav = $('#nav'), mb = $('#menuBtn');
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });

  var ALL = [], st = { q: '', estilo: '', modelo: '', marca: '', a1: 0, a2: 9999, cor: '', ord: 'novo' }, shown = PAGE;
  var lista = [];
  try { lista = JSON.parse(localStorage.getItem('im-lista') || '[]'); } catch (e) { lista = []; }

  fetch('catalogo.json').then(function (r) { return r.json(); }).then(function (d) {
    ALL = d.motos;
    $('#cTotal').textContent = d.total;
    var dt = d.atualizado.split('-'); $('#upd').textContent = dt[2] + '/' + dt[1] + '/' + dt[0];
    lista = lista.filter(function (id) { return ALL.some(function (m) { return m.id === id; }); });
    fromUrl(); build(); render(); listBar();
  }).catch(function () { $('#grid').innerHTML = '<p class="hint">Não foi possível carregar o catálogo. Chame no WhatsApp (11) 94008-9613.</p>'; });

  function count(key) { var c = {}; ALL.forEach(function (m) { c[m[key]] = (c[m[key]] || 0) + 1; }); return c; }
  function sortedKeys(c) { return Object.keys(c).sort(function (a, b) { return c[b] - c[a] || a.localeCompare(b); }); }

  function build() {
    var e = count('estilo');
    $('#fEstilo').innerHTML = chip('estilo', '', 'Todos', ALL.length) + sortedKeys(e).map(function (k) { return chip('estilo', k, k, e[k]); }).join('');
    famChips();
    var mc = count('marca');
    $('#fMarca').innerHTML = '<option value="">Todas</option>' + sortedKeys(mc).map(function (k) { return '<option value="' + esc(k) + '">' + esc(k) + ' (' + mc[k] + ')</option>'; }).join('');
    var anos = Object.keys(count('ano')).map(Number).sort(function (a, b) { return a - b; });
    $('#fAno1').innerHTML = anos.map(function (a, i) { return '<option value="' + a + '"' + (i === 0 ? ' selected' : '') + '>' + a + '</option>'; }).join('');
    $('#fAno2').innerHTML = anos.map(function (a, i) { return '<option value="' + a + '"' + (i === anos.length - 1 ? ' selected' : '') + '>' + a + '</option>'; }).join('');
    if (st.a1) $('#fAno1').value = st.a1; if (st.a2 < 9999) $('#fAno2').value = st.a2;
    var cc = count('cor'), hex = {}; ALL.forEach(function (m) { hex[m.cor] = m.hex; });
    $('#fCor').innerHTML = sortedKeys(cc).map(function (k) { return '<button type="button" class="swc" data-cor="' + esc(k) + '" aria-pressed="' + (st.cor === k) + '" title="' + esc(k) + ' (' + cc[k] + ')" style="--c:' + hex[k] + '"><span class="sr">' + esc(k) + '</span></button>'; }).join('');
    $('#fMarca').value = st.marca; $('#q').value = st.q; $('#ord').value = st.ord;

    $('#fEstilo').addEventListener('click', function (ev) { var b = ev.target.closest('.chip'); if (!b) return; st.estilo = b.dataset.v; st.modelo = ''; famChips(); upd(); });
    $('#fFam').addEventListener('click', function (ev) { var b = ev.target.closest('.chip'); if (!b) return; st.modelo = st.modelo === b.dataset.v ? '' : b.dataset.v; upd(); });
    $('#fCor').addEventListener('click', function (ev) { var b = ev.target.closest('.swc'); if (!b) return; st.cor = st.cor === b.dataset.cor ? '' : b.dataset.cor; upd(); });
    $('#fMarca').addEventListener('change', function () { st.marca = this.value; st.modelo = ''; famChips(); upd(); });
    $('#fAno1').addEventListener('change', function () { st.a1 = +this.value; upd(); });
    $('#fAno2').addEventListener('change', function () { st.a2 = +this.value; upd(); });
    $('#ord').addEventListener('change', function () { st.ord = this.value; upd(); });
    var tq; $('#q').addEventListener('input', function () { var v = this.value; clearTimeout(tq); tq = setTimeout(function () { st.q = v.trim(); upd(); }, 150); });
    $('#clear').addEventListener('click', function () { st = { q: '', estilo: '', modelo: '', marca: '', a1: 0, a2: 9999, cor: '', ord: st.ord }; build2(); upd(); });
    $('#moreBtn').addEventListener('click', function () { shown += PAGE; render(true); });
    $('#filBtn').addEventListener('click', function () { var o = $('#tools').classList.toggle('open'); this.setAttribute('aria-expanded', o); });
    $('#seeBtn').addEventListener('click', function () { $('#tools').classList.remove('open'); $('#filBtn').setAttribute('aria-expanded', 'false'); var y = $('.res').getBoundingClientRect().top + scrollY - 140; scrollTo({ top: y, behavior: 'smooth' }); });
    $('#grid').addEventListener('click', function (ev) {
      var b = ev.target.closest('.fav'); if (!b) return; var id = +b.dataset.id, i = lista.indexOf(id);
      if (i < 0) lista.push(id); else lista.splice(i, 1);
      b.setAttribute('aria-pressed', i < 0); b.closest('.card').classList.toggle('picked', i < 0); save(); listBar();
    });
    $('#listClear').addEventListener('click', function () { lista = []; save(); listBar(); $$('.card.picked').forEach(function (c) { c.classList.remove('picked'); $('.fav', c).setAttribute('aria-pressed', 'false'); }); });
  }
  function build2() { $('#q').value = ''; $('#fMarca').value = ''; $('#fAno1').selectedIndex = 0; $('#fAno2').selectedIndex = $('#fAno2').options.length - 1; famChips(); }
  function chip(k, v, label, n) { return '<button type="button" class="chip" data-v="' + esc(v) + '" aria-pressed="' + (st[k] === v) + '">' + esc(label) + ' <small>' + n + '</small></button>'; }
  function famChips() {
    var base = ALL.filter(function (m) { return (!st.estilo || m.estilo === st.estilo) && (!st.marca || m.marca === st.marca); });
    var c = {}; base.forEach(function (m) { c[m.familia] = (c[m.familia] || 0) + 1; });
    $('#fFam').innerHTML = sortedKeys(c).map(function (k) { return chip('modelo', k, k, c[k]); }).join('');
  }
  function save() { try { localStorage.setItem('im-lista', JSON.stringify(lista)); } catch (e) {} }

  function filtered() {
    var q = norm(st.q).split(/\s+/).filter(Boolean);
    var L = ALL.filter(function (m) {
      if (st.estilo && m.estilo !== st.estilo) return false;
      if (st.modelo && m.familia !== st.modelo) return false;
      if (st.marca && m.marca !== st.marca) return false;
      if (m.ano < st.a1 || m.ano > st.a2) return false;
      if (st.cor && m.cor !== st.cor) return false;
      if (q.length) { var h = norm([m.marca, m.modelo, m.familia, m.ano, m.cor, m.estilo, m.comb, ref(m)].join(' ')); return q.every(function (w) { return h.indexOf(w) >= 0; }); }
      return true;
    });
    L.sort(function (a, b) {
      if (st.ord === 'velho') return a.ano - b.ano || a.modelo.localeCompare(b.modelo);
      if (st.ord === 'az') return a.familia.localeCompare(b.familia) || b.ano - a.ano;
      return b.ano - a.ano || a.familia.localeCompare(b.familia);
    });
    return L;
  }

  function upd() { shown = PAGE; toUrl(); render(); }
  function render(append) {
    $$('#fEstilo .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === st.estilo); });
    $$('#fFam .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === st.modelo); });
    $$('#fCor .swc').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cor === st.cor); });
    var n = (st.estilo ? 1 : 0) + (st.modelo ? 1 : 0) + (st.marca ? 1 : 0) + (st.cor ? 1 : 0) + (st.a1 || st.a2 < 9999 ? 1 : 0);
    $('#filN').textContent = n ? '(' + n + ')' : '';
    var L = filtered(), from = append ? $$('#grid .card').length : 0, part = L.slice(from, shown);
    $('#count').innerHTML = '<b>' + L.length + '</b> ' + (L.length === 1 ? 'moto encontrada' : 'motos encontradas') + (n || st.q ? '' : ' no estoque');
    var html = part.map(card).join('');
    if (append) $('#grid').insertAdjacentHTML('beforeend', html); else $('#grid').innerHTML = html;
    $('#moreBtn').parentNode.hidden = L.length <= shown;
    $('#moreBtn').textContent = 'Mostrar mais ' + Math.min(PAGE, L.length - shown) + ' de ' + (L.length - shown);
    $('#empty').hidden = L.length > 0;
    $('#seeBtn').textContent = L.length ? 'Ver ' + L.length + (L.length === 1 ? ' moto' : ' motos') : 'Nenhuma moto com esses filtros';
    $('#emptyWa').href = wa('Olá! Estou procurando ' + (st.q || st.modelo || 'uma moto') + '. Vocês conseguem pra mim?');
  }
  function card(m) {
    var on = lista.indexOf(m.id) >= 0, light = /Branca|Prata|Amarela|Bege|Dourada/.test(m.cor);
    return '<article class="card' + (on ? ' picked' : '') + '" style="--c:' + m.hex + '">' +
      '<div class="cv' + (light ? ' light' : '') + '"><span class="yr" aria-hidden="true">' + m.ano + '</span>' +
      '<span class="st">' + esc(m.estilo) + '</span><span class="fm">' + esc(m.familia) + '</span>' +
      '<button type="button" class="fav" data-id="' + m.id + '" aria-pressed="' + on + '" aria-label="Adicionar ' + esc(nome(m)) + ' à minha lista"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.5.8-1.3 2.3-2.5 4.4-2.5 3.6 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21Z"/></svg></button></div>' +
      '<div class="cb"><span class="mk">' + esc(m.marca) + ' · ' + ref(m) + '</span><h3>' + esc(m.modelo) + '</h3>' +
      '<ul class="sp"><li><b>' + m.ano + '</b></li><li><i class="dt" style="background:' + m.hex + '"></i>' + esc(m.cor) + '</li><li>' + esc(m.comb) + '</li><li>Final ' + m.placa + '</li></ul>' +
      '<a class="ask" href="' + wa('Olá! Vi no catálogo do site a ' + nome(m) + ' (' + ref(m) + '). Pode me mandar fotos e o preço?') + '" target="_blank" rel="noopener">Pedir fotos e preço</a></div></article>';
  }
  function listBar() {
    var b = $('#listBar'); b.hidden = !lista.length; document.body.classList.toggle('has-list', !!lista.length);
    $('#listN').textContent = lista.length;
    var ms = ALL.filter(function (m) { return lista.indexOf(m.id) >= 0; });
    $('#listWa').href = wa('Olá! Separei estas motos no catálogo do site, pode me mandar fotos e preço?\n' + ms.map(function (m) { return '• ' + nome(m) + ' (' + ref(m) + ')'; }).join('\n'));
  }

  function fromUrl() {
    var p = new URLSearchParams(location.search);
    st.q = p.get('q') || ''; st.estilo = p.get('estilo') || ''; st.modelo = p.get('modelo') || ''; st.marca = p.get('marca') || '';
    st.cor = p.get('cor') || ''; st.a1 = +p.get('de') || 0; st.a2 = +p.get('ate') || 9999; st.ord = p.get('ordem') || 'novo';
  }
  function toUrl() {
    var p = new URLSearchParams();
    if (st.q) p.set('q', st.q); if (st.estilo) p.set('estilo', st.estilo); if (st.modelo) p.set('modelo', st.modelo); if (st.marca) p.set('marca', st.marca);
    if (st.cor) p.set('cor', st.cor); if (st.a1) p.set('de', st.a1); if (st.a2 < 9999) p.set('ate', st.a2); if (st.ord !== 'novo') p.set('ordem', st.ord);
    var s = p.toString(); try { history.replaceState(null, '', s ? '?' + s : location.pathname); } catch (e) {}
  }
})();
