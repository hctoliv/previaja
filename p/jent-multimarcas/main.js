(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wa = function (t) { return 'https://wa.me/5511913268587?text=' + encodeURIComponent(t); };
  var waIco = '<img class="ico" src="icons/whatsapp-white.svg" alt="" width="18" height="18">';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // cabeçalho e menu
  var nav = $('#nav'), mb = $('#menuBtn'), hdr = $('.hdr');
  var sc = function () { hdr.classList.toggle('solid', window.scrollY > 20 || nav.classList.contains('open')); };
  window.addEventListener('scroll', sc, { passive: true }); sc();
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); sc(); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); sc(); }); });

  function play(v) { v.muted = true; if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  $$('video[autoplay]').forEach(function (v) { if (reduce) { v.removeAttribute('autoplay'); v.pause(); return; } if (v.readyState >= 2) play(v); else v.addEventListener('canplay', function () { play(v); }, { once: true }); });

  fetch('estoque.json').then(function (r) { return r.json(); }).then(function (d) {
    var cards = d.carros.map(function (c) {
      var t = c.marca + ' ' + c.modelo + (c.versao ? ' ' + c.versao : '') + ' ' + c.ano;
      return '<article class="reel">' +
        '<div class="rv"><video muted loop playsinline preload="none" data-src="' + c.video + '" poster="' + c.poster + '" aria-label="Vídeo do ' + esc(t) + '"></video>' +
        '<span class="sel">' + esc(c.selo) + '</span><button type="button" class="snd" aria-label="Ativar som">Som</button></div>' +
        '<div class="rb"><p class="mk">' + esc(c.marca) + ' · ' + c.ano + '</p><h3>' + esc(c.modelo) + (c.versao ? ' <em>' + esc(c.versao) + '</em>' : '') + '</h3>' +
        '<p class="nt">' + esc(c.nota) + '</p><p class="cd">' + esc(c.cond) + '</p>' +
        '<a class="btn btn-wa" href="' + wa('Olá! Vi no site o ' + t + '. Ainda está disponível? Quais as condições?') + '" target="_blank" rel="noopener">' + waIco + 'Quero esse carro</a></div></article>';
    });
    cards.push('<article class="reel reel-tour"><div class="rv"><video muted loop playsinline preload="none" data-src="' + d.tour.video + '" poster="' + d.tour.poster + '" aria-label="Tour pelo salão da JENT"></video><span class="sel">Tour da loja</span></div>' +
      '<div class="rb"><p class="mk">Av. Sapopemba, 5103</p><h3>Tem mais <em>no salão</em></h3><p class="nt">O estoque muda toda semana. Diga o carro que procura e a equipe manda as opções.</p>' +
      '<a class="btn btn-wa" href="' + wa('Olá! Vi o site e estou procurando um carro. Quais vocês têm hoje?') + '" target="_blank" rel="noopener">' + waIco + 'Ver o que tem hoje</a></div></article>');
    $('#cars').innerHTML = cards.join('');

    $('#wall').innerHTML = d.salao.map(function (s) {
      return '<a class="shot" href="' + wa('Olá! Vi no site, nas fotos do salão, o ' + s.nome + '. Pode me mandar ano, km e preço?') + '" target="_blank" rel="noopener">' +
        '<img src="' + s.img + '" alt="' + esc(s.nome) + ' no salão da JENT" loading="lazy" width="600" height="750">' +
        '<span class="nm"><b>' + esc(s.nome) + '</b><i><img src="icons/whatsapp-white.svg" alt="" width="14" height="14">Perguntar</i></span></a>';
    }).join('');

    // vídeos dos reels: tocam quando aparecem na tela
    var vids = $$('.reel video');
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) play(x.target); else x.target.pause(); }); }, { threshold: .5 });
      vids.forEach(function (v) { io.observe(v); });
    }
    $$('.snd').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = $('video', b.parentNode), on = v.muted;
        vids.forEach(function (o) { o.muted = true; }); $$('.snd').forEach(function (o) { o.classList.remove('on'); o.textContent = 'Som'; });
        if (on) { v.muted = false; play(v); v.muted = false; b.classList.add('on'); b.textContent = 'Mudo'; }
      });
    });
  }).catch(function () { $('#cars').innerHTML = '<p>Não foi possível carregar o estoque. Chame no WhatsApp (11) 91326-8587.</p>'; });
})();
