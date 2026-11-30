(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // verificação de idade
  var ok = false; try { ok = localStorage.getItem('enigma-18') === '1'; } catch (e) {}
  function pass() { document.body.classList.remove('gated'); $('#gate').hidden = true; }
  if (ok) pass();
  $('#gateYes').addEventListener('click', function () { try { localStorage.setItem('enigma-18', '1'); } catch (e) {} pass(); });

  // menu
  var nav = $('#nav'), mb = $('#menuBtn'), hdr = $('.hdr');
  var sc = function () { hdr.classList.toggle('solid', window.scrollY > 20 || nav.classList.contains('open')); };
  window.addEventListener('scroll', sc, { passive: true }); sc();
  mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); sc(); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); sc(); }); });

  // fotos da abertura
  var hm = $$('.hm'), i = 0;
  if (!reduce && hm.length > 1) setInterval(function () { hm[i].classList.remove('on'); i = (i + 1) % hm.length; hm[i].classList.add('on'); }, 5000);

  // próximas festas (dados do site oficial; trocar aqui a cada semana)
  var EV = [
    { d: '30', m: 'nov', w: 'Segunda', n: 'Noite da Luxúria', s: 'Entrada VIP · pista e sala coletiva', h: '22h às 6h', img: 'img/ev-3011.webp', url: 'https://www.enigmaclub.com.br/informa-es-do-evento-e-registro/30-11-segunda-noite-da-luxuria-entrada-vip' },
    { d: '01', m: 'dez', w: 'Terça', n: 'Terçaneja', s: 'Duas bandas ao vivo · VIP para casais e mulheres até 23h30', h: '22h às 6h', img: 'img/ev-0112.webp', url: 'https://www.enigmaclub.com.br/informa-es-do-evento-e-registro/01-12-tercaneja-vip-para-casais-e-mulheres-ate-23-30-das-22h-as-6h' },
    { d: '02', m: 'dez', w: 'Quarta', n: 'Hotwife Night', s: 'Eletro, funk e pop', h: '22h às 6h', img: 'img/ev-0212.webp', url: 'https://www.enigmaclub.com.br/informa-es-do-evento-e-registro/02-12-quarta-feira-noite-hotwife-night-das-22h-as-6h' },
    { d: '03', m: 'dez', w: 'Quinta', n: 'Noite a Três', s: 'Balada mix', h: '22h às 6h', img: 'img/ev-0312.webp', url: 'https://www.enigmaclub.com.br/informa-es-do-evento-e-registro/03-12-quinta-feira-noite-a-tres-balada-mix-das-22h-as-6h' }
  ];
  $('#events').innerHTML = EV.map(function (e) {
    return '<article class="ev"><a class="ev-ph" href="' + e.url + '" target="_blank" rel="noopener" aria-label="Ingressos para ' + e.n + '"><img src="' + e.img + '" alt="Flyer da festa ' + e.n + '" loading="lazy" width="1080" height="1350"></a>' +
      '<div class="ev-b"><div class="ev-date"><b>' + e.d + '</b><span>' + e.m + '</span></div><div><p class="ev-w">' + e.w + ' · ' + e.h + '</p><h3>' + e.n + '</h3><p class="ev-s">' + e.s + '</p></div></div>' +
      '<a class="btn btn-neon btn-s" href="' + e.url + '" target="_blank" rel="noopener">Comprar / reservar</a></article>';
  }).join('');

  // faixa de flyers
  var fl = []; for (var k = 0; k < 14; k++) fl.push('<img src="img/fl-' + (k < 10 ? '0' : '') + k + '.webp" alt="" loading="lazy" width="540" height="675">');
  $('#flRow').innerHTML = fl.join('') + fl.join('');

  // entrada suave das seções
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.ev, .amb figure, .rules li, .ship-ph img').forEach(function (el, n) { el.classList.add('rv'); el.style.transitionDelay = (n % 4) * 70 + 'ms'; io.observe(el); });
  }
})();
