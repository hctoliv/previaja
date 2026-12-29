/* Página guardada de uma versão anterior: pede a atual, uma única vez. */
if (!document.getElementById('factos') && !/[?&]atual=/.test(location.search)) location.replace(location.pathname + '?atual=' + Date.now() + location.hash);
else {
const M = window.MARCA, $ = i => document.getElementById(i), todos = (s, f) => document.querySelectorAll(s).forEach(f);
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const lum = h => { const v = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255).map(c => c <= .04 ? c/12.92 : ((c+.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
const dias = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const min = h => { const [a,b] = h.split(':'); return a*60 + +b; };

const letra = c => lum(c) > .2 ? '#130d06' : '#ffffff';
const foto = (f, t, e='') => `<img src="${esc(f)}" alt="${esc(t)}" loading="lazy" ${e}>`;
const tel = M.telefone.replace(/ /g,'');

function vestir() {
  const r = document.documentElement.style, c = M.cores;
  r.setProperty('--fundo', c.fundo); r.setProperty('--claro', c.claro); r.setProperty('--destaque', c.destaque); r.setProperty('--campo', c.campo || `color-mix(in srgb, ${c.fundo} 88%, ${c.claro})`);
  r.setProperty('--sobre', letra(c.destaque));
  r.setProperty('--titulo', `"${M.letras.titulo}"`); r.setProperty('--peso', M.letras.peso); r.setProperty('--texto', `"${M.letras.texto}"`);
  if (M.larguraLogo) r.setProperty('--logo', M.larguraLogo);
  const logo = `<img src="${esc(M.logo)}" alt="${esc(M.nome)}"`, escrito = `<span>${esc(M.nome)}</span>`;
  todos('[data-marca]', e => e.innerHTML = M.logo ? `<img src="${esc(M.logoPequeno || M.logo)}" alt="${esc(M.nome)}">` : escrito);
  todos('[data-logo]', e => e.innerHTML = M.logo ? logo + ' class="grande-logo">' : `<h3 style="font-size:clamp(54px,8vw,120px)">${esc(M.nome)}</h3>`);
  todos('[data-logo-pe]', e => e.innerHTML = M.logo ? logo + ' loading="lazy">' : `<h3>${esc(M.nome)}</h3>`);
}
document.body.classList.toggle('larga', M.entrada.larga === true);
const por = (s, t) => todos(s, e => e.textContent = t || '');
por('[data-titulo]', M.titulo); por('[data-frase]', M.frase); por('[data-morada]', M.morada); por('[data-nota-servicos]', M.notaServicos);
por('[data-galeria]', M.galeria.titulo); por('[data-casa]', M.casa.titulo);
$('aviso').textContent = M.aviso; $('creditos').textContent = M.creditos || '';
$('foto-entrada').innerHTML = (M.entrada.alta ? `<source media="(max-width:760px)" srcset="${esc(M.entrada.alta)}">` : '') + `<img src="${esc(M.entrada.foto)}" alt="${esc(M.entrada.texto)}" fetchpriority="high">`;
if (M.entrada.foco) document.documentElement.style.setProperty('--foco', M.entrada.foco);
todos('[data-ligar]', e => { e.href = 'tel:' + tel; e.textContent = 'Ligar ' + M.telefone; });
todos('[data-insta]', e => { e.hidden = !M.instagram; e.href = `https://www.instagram.com/${M.instagram}/`; e.textContent = 'Ver mais no Instagram'; });
todos('[data-casa-texto]', e => e.innerHTML = M.casa.texto.map(t => `<p>${esc(t)}</p>`).join(''));
$('foto-casa').src = M.casa.foto; $('foto-casa').alt = M.casa.alt; if (M.casa.proporcao) document.documentElement.style.setProperty('--prop', M.casa.proporcao);
$('equipa').innerHTML = (M.casa.equipa || []).map(([n,p]) => `<li><b>${esc(n)}</b><span>${esc(p)}</span></li>`).join(''); $('equipa').hidden = !M.casa.equipa?.length;
$('foto-servicos').innerHTML = foto(M.fotoServicos[0], M.fotoServicos[1]);
$('fotos').innerHTML = M.galeria.fotos.map(([f,t,c]) => `<figure class="${c||''}">${foto(f,t)}</figure>`).join('');
const O = M.opinioes; $('opinioes').hidden = !O;
if (O) { por('[data-nota]', O.nota); por('[data-total]', `${O.total} avaliações no Google`);
  todos('[data-avaliacoes]', e => { e.href = M.mapa; e.target = '_blank'; e.rel = 'noopener'; });
  $('frases').innerHTML = O.frases.map(([t,n]) => `<blockquote>“${esc(t)}”<cite>${esc(n)}</cite></blockquote>`).join(''); }
$('mapa').innerHTML = M.mapaEmbutido ? `<iframe title="Mapa" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(M.mapaEmbutido)}&z=16&hl=pt-PT&output=embed"></iframe>` : foto(M.casa.foto, M.casa.alt); $('mapa').hidden = !M.mapaEmbutido;

const f = document.createElement('link'); f.rel = 'stylesheet';
f.href = `https://fonts.googleapis.com/css2?family=${M.letras.titulo.replace(/ /g,'+')}:wght@${M.letras.peso}&family=${M.letras.texto.replace(/ /g,'+')}:wght@400;700;800&display=swap`;
window.LETRAS = new Promise(ok => { f.onload = () => document.fonts.load(`${M.letras.peso} 60px "${M.letras.titulo}"`).then(ok, ok); f.onerror = ok; setTimeout(ok, 3000); });
document.head.append(f);
vestir();

// serviços
$('lista').innerHTML = M.servicos.map((s,i) => `<li><a href="#marcar" data-i="${i}"><h3>${esc(s.nome)}</h3>${s.preco ? `<strong>${esc(s.preco)}</strong>` : '<i></i>'}${s.texto ? `<span>${esc(s.texto)}</span>` : ''}${s.minutos ? `<small>${s.minutos} min</small>` : ''}</a></li>`).join('');
$('lista').onclick = e => { const a = e.target.closest('a'); if (a) { document.querySelector(`#q-servico input[value="${a.dataset.i}"]`).checked = true; resumo(); } };

// horário, sempre pela hora de Portugal
const agora = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x => [x.type,x.value]));
  const d = new Date(Date.UTC(p.year,p.month-1,p.day)); return { d, dia: d.getUTCDay(), m: p.hour*60 + +p.minute }; };
const pares = h => { const l = []; for (let i = 0; Array.isArray(h) && i < h.length; i += 2) l.push([h[i],h[i+1]]); return l; };
const A = agora(), hj = pares(M.horario[A.dia]), aberto = hj.find(p => A.m >= min(p[0]) && A.m < min(p[1])), depois = hj.find(p => A.m < min(p[0]));
$('horario').innerHTML = [1,2,3,4,5,6,0].map(d => `<div class="${d===A.dia?'hoje':''}"><dt>${dias[d]}</dt><dd>${typeof M.horario[d] === 'string' ? esc(M.horario[d]) : M.horario[d] ? pares(M.horario[d]).map(p => p.join(' às ')).join('<br>') : 'Fechado'}</dd></div>`).join('');
const prox = () => { for (let i = 1; i < 8; i++) { const d = (A.dia+i)%7, h = M.horario[d]; if (Array.isArray(h)) return `Abre ${i===1 ? 'amanhã' : (d%6 ? 'na ' : 'no ') + dias[d].split('-')[0].toLowerCase()} às ${h[0]}`; } return ''; };
const facto = (a, b) => `<b>${esc(a)}</b><span>${esc(b)}</span>`, [rua, ...resto] = M.morada.split(", ");
$('f-hoje').innerHTML = facto(aberto ? 'Aberto agora' : 'Fechado agora', aberto ? `Hoje até às ${aberto[1]}` : depois ? `Abre hoje às ${depois[0]}` : prox());
$('f-morada').innerHTML = facto(rua, resto.join(', ')); if (M.mapa) $('f-morada').href = M.mapa;
$('f-nota').hidden = !O; if (O) $('f-nota').innerHTML = facto(`${O.nota} no Google`, `${O.total} avaliações`);
if (M.faixa) { $('faixa').hidden = false; $('faixa').innerHTML = foto(M.faixa[0], M.faixa[1]); }
$('agenda').hidden = !M.agenda; if (M.agenda) $('agenda').href = M.agenda;
$('contactos').innerHTML = [`<a class="liga" href="tel:${esc(M.telefone.replace(/ /g,''))}">${esc(M.telefone)}</a>`, M.instagram && `<a class="liga" href="https://www.instagram.com/${esc(M.instagram)}/">Instagram</a>`, M.agenda && `<a class="liga" href="${esc(M.agenda)}">Agenda online</a>`, M.mapa && `<a class="liga" href="${esc(M.mapa)}">Abrir no mapa</a>`].filter(Boolean).join(' ');

// marcação
const opcoes = (id, nome, l) => $(id).innerHTML = l.map(([v,t],i) => `<label><input type="radio" id="${nome}-${i}" name="${nome}" value="${esc(v)}" ${i?'':'checked'}><span>${esc(t)}</span></label>`).join('');
opcoes('q-servico','servico', M.servicos.map((s,i) => [i,s.nome]));
opcoes('q-barbeiro','barbeiro', [['','Sem preferência'], ...M.equipa.map(n => [n,n])]);
const datas = [];
for (let i = 0; datas.length < 5 && i < 21; i++) { const d = new Date(A.d.getTime() + i*864e5), h = M.horario[d.getUTCDay()], feriado = /^(01-01|12-25)$/.test(d.toISOString().slice(5,10)); if (!feriado && Array.isArray(h) && (i || A.m < min(h.at(-1)) - 90)) datas.push({ d, h, i }); }
const dt = (d,o) => new Intl.DateTimeFormat('pt-PT',{timeZone:'UTC',...o}).format(d);
opcoes('q-dia','dia', datas.map((x,i) => [i, x.i===0 ? 'Hoje' : x.i===1 ? 'Amanhã' : dt(x.d,{weekday:'short',day:'numeric',month:'short'})]));
const val = n => document.querySelector(`[name=${n}]:checked`)?.value;
function horas() { const x = datas[val('dia')]; if (!x) return; const l = [];
  for (const [a,b] of pares(x.h)) for (let m = min(a); m <= min(b) - 60; m += 120) if (x.i || m > A.m + 30) l.push(String(m/60|0).padStart(2,'0') + ':' + String(m%60).padStart(2,'0'));
  if (!l.length) l.push('Fim do dia'); opcoes('q-hora','hora', l.map(h => [h,h])); }
let msg = '';
function resumo() { const x = datas[val('dia')], b = val('barbeiro'), h = val('hora');
  msg = `Olá! Queria marcar ${M.servicos[val('servico')].nome.toLowerCase()}${b ? ' com ' + b : ''}, ${x ? dt(x.d,{weekday:'long',day:'numeric',month:'long'}) : ''}, ${/\d/.test(h) ? 'por volta das ' + h : 'ao fim do dia'}. Têm vaga?`;
  $('recado').textContent = msg; $('nota').textContent = '';
  if (!M.demonstracao) $('enviar').href = M.whatsapp ? `https://wa.me/${M.whatsapp}?text=${encodeURIComponent(msg)}` : `tel:${M.telefone.replace(/ /g,'')}`; }
$('pedido').onchange = e => { if (e.target.name === 'dia') horas(); resumo(); };
$('pedido').onsubmit = e => e.preventDefault();
$('enviar').onclick = e => { if (M.demonstracao) { e.preventDefault(); $('nota').textContent = 'Isto é um modelo. No site final, este botão abre o WhatsApp com a mensagem escrita.'; } };
horas(); resumo();
$('c-barbeiro').hidden = !M.equipa.length;
$('como').textContent = `Escolha o serviço${M.equipa.length ? ', o barbeiro' : ''}, o dia e a hora. ` + (M.whatsapp ? 'O pedido segue por WhatsApp e a barbearia confirma.' : 'Depois ligue e a barbearia confirma.');
if (!M.whatsapp) $('enviar').textContent = 'Ligar para marcar';

// painel de demonstração
if (M.demonstracao) {
  const P = [['Vinho',{...M.cores}],['Preto e dourado',{fundo:'#15130f',claro:'#f3ecdc',destaque:'#d9a93a',metal:'#d9a93a'}],['Azul',{fundo:'#0d2a52',claro:'#e6eef5',destaque:'#ff4b4b',metal:'#c7d3de'}],['Verde',{fundo:'#12352b',claro:'#ecefdf',destaque:'#f0b429',metal:'#cfae74'}]];
  $('painel').hidden = false; $('p-nome').value = M.nome;
  $('p-cores').innerHTML = P.map(([n,c],i) => `<button type="button" id="cor-${i}" aria-label="${n}" title="${n}" aria-pressed="${!i}" style="background:linear-gradient(135deg,${c.fundo} 50%,${c.destaque} 50%)"></button>`).join('');
  const original = M.nome;
  const muda = () => { vestir(); };
  $('p-nome').oninput = e => { M.nome = e.target.value.trim() || original; muda(); };
  $('p-cores').onclick = e => { const b = e.target.closest('button'); if (!b) return; [...$('p-cores').children].forEach((x,i) => { x.setAttribute('aria-pressed', x === b); if (x === b) Object.assign(M.cores, P[i][1]); }); muda(); };
}
}
