(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var WA = '5511913268587';
  var wa = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };
  var waIco = '<img class="ico" src="icons/whatsapp-white.svg" alt="" width="18" height="18">';

  var nav = $('#nav'), mb = $('#menuBtn');
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }); });

  $$('video[autoplay]').forEach(function (v) {
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); return; }
    var go = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    if (v.readyState >= 2) go(); else v.addEventListener('canplay', go, { once: true });
  });

  var CARS = [];
  function title(c) { return c.marca + ' ' + c.modelo + (c.versao ? ' ' + c.versao : '') + ' ' + c.ano; }
  function msg(c) { return 'Olá! Vi no site o ' + title(c) + '. Ainda está disponível? Qual o valor e as condições?'; }

  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) {
    CARS = d.carros;
    $('#cars').innerHTML = CARS.map(function (c) {
      return '<article class="carc"><button type="button" class="ph" data-open="' + c.id + '" aria-label="Ver ' + esc(title(c)) + '">' +
        '<img src="' + c.capa + '" alt="' + esc(title(c) + ', anúncio da JENT Multimarcas') + '" loading="lazy" width="640" height="1136">' +
        (c.video ? '<video muted loop playsinline preload="none" data-src="' + c.video + '" aria-hidden="true"></video><span class="play">Vídeo</span>' : '') + '</button>' +
        '<div class="bd"><div class="selos">' + c.selos.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' +
        '<p class="mk">' + esc(c.marca) + ' · ' + esc(c.categoria) + '</p><h3>' + esc(c.modelo) + (c.versao ? ' <em>' + esc(c.versao) + '</em>' : '') + '</h3><p class="yr">' + c.ano + '</p>' +
        '<p class="tx">' + esc(c.texto) + '</p><p class="pr">Preço com a equipe</p>' +
        '<div class="ac"><a class="btn btn-wa" href="' + wa(msg(c)) + '" target="_blank" rel="noopener">' + waIco + 'Quero esse carro</a>' +
        '<button type="button" class="btn btn-line" data-open="' + c.id + '">Ver ' + (c.video ? 'vídeo e ' : '') + 'ficha</button></div></div></article>';
    }).join('');
    $('#wall').innerHTML = d.salao.map(function (s, i) {
      return '<a class="shot" href="' + wa('Olá! Vi no site, na foto do salão, o ' + s.nome.toLowerCase() + '. Pode me mandar ano, km e preço?') + '" target="_blank" rel="noopener">' +
        '<img src="' + s.img + '" alt="' + esc(s.nome) + ' no salão da JENT Multimarcas" loading="lazy" width="600" height="750">' +
        '<span class="nm"><b>' + esc(s.nome) + '</b><span>' + '<img src="icons/whatsapp-white.svg" alt="" width="14" height="14">Perguntar</span></span></a>';
    }).join('');
    hoverVideos();
  }).catch(function () { $('#cars').innerHTML = '<p>Não foi possível carregar o estoque. Chame no WhatsApp (11) 91326-8587.</p>'; });

  function hoverVideos() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover)').matches) return;
    $$('.carc').forEach(function (c) {
      var v = $('video', c); if (!v) return;
      c.addEventListener('mouseenter', function () { if (!v.getAttribute('src')) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); c.classList.add('playing'); });
      c.addEventListener('mouseleave', function () { v.pause(); c.classList.remove('playing'); });
    });
  }

  var dlg = $('#car');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (!b) return;
    var c = CARS.filter(function (x) { return x.id === b.dataset.open; })[0]; if (!c) return;
    $('#carMedia').innerHTML = c.video ? '<video src="' + c.video + '" poster="' + c.capa + '" controls autoplay muted loop playsinline></video>' : '<img src="' + c.capa + '" alt="' + esc(title(c)) + '">';
    $('#carInfo').innerHTML = '<div class="selos">' + c.selos.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div><p class="mk">' + esc(c.marca) + ' · ' + esc(c.categoria) + '</p>' +
      '<h3 id="carT">' + esc(c.modelo) + (c.versao ? ' <em>' + esc(c.versao) + '</em>' : '') + '</h3><p class="yr">' + c.ano + '</p><p class="tx">' + esc(c.texto) + '</p>' +
      '<p class="pr">Preço e condições com a equipe</p><div class="ac"><a class="btn btn-wa" href="' + wa(msg(c)) + '" target="_blank" rel="noopener">' + waIco + 'Quero esse carro</a>' +
      '<a class="btn btn-line" href="' + c.post + '" target="_blank" rel="noopener">Ver o post da loja</a></div>';
    dlg.showModal();
  });
  $('#carX').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () { $('#carMedia').innerHTML = ''; });
})();
