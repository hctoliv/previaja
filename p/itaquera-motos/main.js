(function () {
  'use strict';
  var WA = '5511940089613';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };

  var nav = $('#nav'), mb = $('#menuBtn'), hdr = $('.hdr');
  var sc = function () { hdr.classList.toggle('solid', window.scrollY > 40 || nav.classList.contains('open')); };
  window.addEventListener('scroll', sc, { passive: true }); sc();
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); sc(); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }); });

  var D, C, st = { marca: '', tipo: '' };
  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) { D = d; offers(); })
    .catch(function () { $('#offers').innerHTML = '<p class="hint">Não foi possível carregar as ofertas. Chame no WhatsApp (11) 94008-9613.</p>'; });
  fetch('catalogo.json').then(function (r) { return r.json(); }).then(function (c) {
    C = c; $('#nTotal').textContent = c.total; $('#nCat').textContent = c.total;
    var f = {}; c.motos.forEach(function (m) { var k = m.familia; if (!f[k]) f[k] = { nome: k, qtd: 0, marca: m.marca, tipo: m.estilo }; f[k].qtd++; });
    C.modelos = Object.keys(f).map(function (k) { return f[k]; }).sort(function (x, y) { return y.qtd - x.qtd; });
    C.marcas = {}; c.motos.forEach(function (m) { C.marcas[m.marca] = (C.marcas[m.marca] || 0) + 1; });
    chips(); models();
  }).catch(function () { $('#models').innerHTML = '<p class="hint">Não foi possível carregar o estoque. Chame no WhatsApp (11) 94008-9613.</p>'; });

  function offers() {
    $('#offers').innerHTML = D.ofertas.map(function (o) {
      var p = o.preco.split(','), t = o.marca + ' ' + o.modelo + ' ' + o.ano;
      return '<article class="offer">' +
        '<a class="media" href="' + o.reel + '" target="_blank" rel="noopener" aria-label="Ver o vídeo da ' + esc(t) + ' no Instagram">' +
        '<img src="' + o.img + '" alt="' + esc(t + ' na Itaquera Motos') + '" loading="lazy" width="600" height="750">' +
        '<video muted loop playsinline preload="none" data-src="' + o.clip + '" aria-hidden="true"></video>' +
        '<span class="tg">' + esc(o.tag) + '</span>' + (o.km ? '<span class="km">' + esc(o.km) + '</span>' : '') +
        '<span class="placa" aria-hidden="true"><small>' + esc(o.modelo) + ' ' + o.ano + '</small><strong>' + p[0] + '<em>,' + p[1] + '</em></strong></span>' +
        '<span class="play">Reels</span></a>' +
        '<div class="body"><span class="mk">' + esc(o.marca) + ' · ' + o.ano + '</span><h3 class="nm">' + esc(o.modelo) + '</h3>' +
        '<span class="nt">R$ ' + o.preco + (o.km ? ' · ' + esc(o.km) : '') + (o.nota ? ' · ' + esc(o.nota) : '') + '</span>' +
        '<span class="ac"><a class="w" href="' + wa('Olá! Vi no site a ' + t + ' por R$ ' + o.preco + '. Ainda está disponível?') + '" target="_blank" rel="noopener">Quero essa</a>' +
        '<a class="i" href="' + o.reel + '" target="_blank" rel="noopener" aria-label="Ver o vídeo no Instagram">▶ Vídeo</a></span></div></article>';
    }).join('');
    if (D.mais && D.mais.length) $('#also').innerHTML = '<h3>Também saiu no Instagram</h3>' + D.mais.map(function (o) {
      return '<a href="' + wa('Olá! Vi no site a ' + o.marca + ' ' + o.modelo + ' ' + o.ano + ' por R$ ' + o.preco + '. Ainda está disponível?') + '" target="_blank" rel="noopener"><span class="n">' + esc(o.modelo) + '<small>' + esc(o.marca) + ' · ' + o.ano + '</small></span><span class="p">R$ ' + o.preco + '</span><span class="g" aria-hidden="true">↗</span></a>';
    }).join('');
    reveal($$('.offer'));
    videos();
  }
  function videos() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches, hover = window.matchMedia('(hover: hover)').matches;
    if (reduce) return;
    function play(card) { var v = $('video', card); if (!v.getAttribute('src')) v.src = v.dataset.src; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); card.classList.add('playing'); }
    function stop(card) { var v = $('video', card); if (v.getAttribute('src')) v.pause(); card.classList.remove('playing'); }
    if (hover) {
      $$('.offer').forEach(function (c) { c.addEventListener('mouseenter', function () { play(c); }); c.addEventListener('mouseleave', function () { stop(c); }); });
    } else if ('IntersectionObserver' in window) {
      var vo = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) play(x.target); else stop(x.target); }); }, { threshold: .7 });
      $$('.offer').forEach(function (c) { vo.observe(c); });
    }
  }
  function chips() {
    var b = Object.keys(C.marcas).sort(function (x, y) { return C.marcas[y] - C.marcas[x]; });
    $('#brands').innerHTML = '<button type="button" class="chip" data-m="" aria-pressed="true">Todas <small>' + C.total + '</small></button>' +
      b.map(function (m) { return '<button type="button" class="chip" data-m="' + esc(m) + '" aria-pressed="false">' + esc(m) + ' <small>' + C.marcas[m] + '</small></button>'; }).join('');
    var t = {}; C.modelos.forEach(function (m) { t[m.tipo] = (t[m.tipo] || 0) + m.qtd; });
    $('#types').innerHTML = '<button type="button" class="chip" data-t="" aria-pressed="true">Todos os estilos</button>' +
      Object.keys(t).sort(function (x, y) { return t[y] - t[x]; }).map(function (k) { return '<button type="button" class="chip" data-t="' + k + '" aria-pressed="false">' + k + ' <small>' + t[k] + '</small></button>'; }).join('');
    $$('#brands .chip').forEach(function (c) { c.addEventListener('click', function () { $$('#brands .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); st.marca = c.dataset.m; models(); }); });
    $$('#types .chip').forEach(function (c) { c.addEventListener('click', function () { $$('#types .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); st.tipo = c.dataset.t; models(); }); });
  }
  function models() {
    var L = C.modelos.filter(function (m) { return (!st.marca || m.marca === st.marca) && (!st.tipo || m.tipo === st.tipo); }).slice(0, 12);
    $('#models').innerHTML = L.length ? L.map(function (m, i) {
      return '<a class="model' + (i === 0 && L.length > 3 ? ' big' : '') + '" href="catalogo.html?modelo=' + encodeURIComponent(m.nome) + '">' +
        '<span class="go" aria-hidden="true">↗</span><span class="q">' + m.qtd + '<small>' + (m.qtd > 1 ? 'motos' : 'moto') + '</small></span>' +
        '<span><span class="n">' + esc(m.nome) + '</span><span class="m">' + esc(m.marca) + ' · ' + esc(m.tipo) + '</span></span></a>';
    }).join('') : '<p class="hint">Nenhum modelo com esse filtro. Chame no WhatsApp que a gente procura pra você.</p>';
    reveal($$('.model'));
  }

  $$('form.mini').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var d = new FormData(f), t;
      if (f.dataset.kind === 'venda') t = 'Olá! Quero vender/trocar minha moto: ' + d.get('moto') + (d.get('ano') ? ', ano ' + d.get('ano') : '') + (d.get('km') ? ', ' + d.get('km') + ' km' : '') + '. Meu nome é ' + d.get('nome') + '.';
      else t = 'Olá! Tenho interesse na ' + d.get('moto') + '. Forma de pagamento: ' + d.get('forma') + (d.get('entrada') ? ', entrada de ' + d.get('entrada') : '') + '. Quais as condições?';
      var a = document.createElement('a'); a.href = wa(t); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
    });
  });

  var io = 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function reveal(els) { if (!io) return; els.forEach(function (el, i) { el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); }); }
  reveal($$('.why li, .duo-card, .facade'));
})();
