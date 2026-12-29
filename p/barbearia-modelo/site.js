{
const M = window.MARCA, $ = i => document.getElementById(i), todos = (s, f) => document.querySelectorAll(s).forEach(f);
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const lum = h => { const v = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255).map(c => c <= .04 ? c/12.92 : ((c+.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
const dias = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const min = h => { const [a,b] = h.split(':'); return a*60 + +b; };

function vestir() {
  const r = document.documentElement.style, c = M.cores;
  r.setProperty('--fundo', c.fundo); r.setProperty('--claro', c.claro); r.setProperty('--destaque', c.destaque);
  r.setProperty('--sobre', lum(c.destaque) > .2 ? '#140607' : '#ffffff');
  r.setProperty('--titulo', `"${M.letras.titulo}"`); r.setProperty('--peso', M.letras.peso); r.setProperty('--texto', `"${M.letras.texto}"`);
  todos('[data-nome]', e => e.textContent = M.nome);
  todos('[data-frase]', e => e.textContent = M.frase);
  todos('[data-morada]', e => e.textContent = M.morada);
  todos('[data-marca]', e => { if (M.logo) { const i = new Image(); i.src = M.logo; i.alt = M.nome; e.replaceChildren(i); } else e.textContent = M.nome; });
  // o nome cabe sempre: mede e reduz se for comprido
  todos('.f1 h1,.gigante', e => { e.style.fontSize = ''; e.style.whiteSpace = 'nowrap';
    const cabe = e.parentElement.clientWidth - (e.matches('.gigante') ? 2*Math.max(innerWidth*.04,16) : 0);
    const q = document.createElement('canvas').getContext('2d'), cs = getComputedStyle(e); q.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const w = Math.max(...(e.matches('h1') ? M.nome.split(' ') : [M.nome]).map(p => q.measureText(p).width));
    if (w > cabe) e.style.fontSize = Math.max(38, parseFloat(getComputedStyle(e).fontSize) * cabe / w * .98) + 'px';
    if (e.matches('h1')) e.style.whiteSpace = ''; });
  $('aviso').textContent = M.aviso; $('avaliacao').textContent = M.avaliacao; $('selo').hidden = M.demonstracao;
  todos('[data-nota-servicos]', e => e.textContent = M.notaServicos); todos('[data-nota-fotos]', e => e.textContent = M.notaFotos);
}

const f = document.createElement('link'); f.rel = 'stylesheet';
f.href = `https://fonts.googleapis.com/css2?family=${M.letras.titulo.replace(/ /g,'+')}:wght@${M.letras.peso}&family=${M.letras.texto.replace(/ /g,'+')}:wght@400;700;800&display=swap`;
window.LETRAS = new Promise(ok => { f.onload = () => document.fonts.load(`${M.letras.peso} 60px "${M.letras.titulo}"`).then(ok, ok); f.onerror = ok; setTimeout(ok, 3000); });
document.head.append(f);
vestir(); window.LETRAS.then(vestir); addEventListener('resize', vestir);

// serviços
$('lista').innerHTML = M.servicos.map((s,i) => `<li><a href="#marcar" data-i="${i}"><b>${esc(s.nome)}</b><span>${esc(s.texto)}</span><span>${s.minutos ? s.minutos + ' min' : ''}</span><strong>${esc(s.preco)}</strong></a></li>`).join('');
$('lista').onclick = e => { const a = e.target.closest('a'); if (a) { document.querySelector(`#q-servico input[value="${a.dataset.i}"]`).checked = true; resumo(); } };

// horário, sempre pela hora de Portugal
const agora = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x => [x.type,x.value]));
  const d = new Date(Date.UTC(p.year,p.month-1,p.day)); return { d, dia: d.getUTCDay(), m: p.hour*60 + +p.minute }; };
const pares = h => { const l = []; for (let i = 0; Array.isArray(h) && i < h.length; i += 2) l.push([h[i],h[i+1]]); return l; };
const A = agora(), hj = pares(M.horario[A.dia]), aberto = hj.find(p => A.m >= min(p[0]) && A.m < min(p[1])), depois = hj.find(p => A.m < min(p[0]));
$('horario').innerHTML = [1,2,3,4,5,6,0].map(d => `<div class="${d===A.dia?'hoje':''}"><dt>${dias[d]}</dt><dd>${typeof M.horario[d] === 'string' ? esc(M.horario[d]) : M.horario[d] ? pares(M.horario[d]).map(p => p.join(' às ')).join('<br>') : 'Fechado'}</dd></div>`).join('');
$('estado').textContent = aberto ? `Aberto até às ${aberto[1]}` : depois ? `Abre hoje às ${depois[0]}` : 'Fechado agora';
$('contactos').innerHTML = [`<a href="tel:${esc(M.telefone.replace(/ /g,''))}">${esc(M.telefone)}</a>`, M.instagram && `<a href="https://www.instagram.com/${esc(M.instagram)}/">@${esc(M.instagram)}</a>`, M.agenda && `<a href="${esc(M.agenda)}">Agenda online</a>`, M.mapa && `<a href="${esc(M.mapa)}">Ver no mapa</a>`].filter(Boolean).join('<br>');

// marcação
const opcoes = (id, nome, l) => $(id).innerHTML = l.map(([v,t],i) => `<label><input type="radio" id="${nome}-${i}" name="${nome}" value="${esc(v)}" ${i?'':'checked'}><span>${esc(t)}</span></label>`).join('');
opcoes('q-servico','servico', M.servicos.map((s,i) => [i,s.nome]));
opcoes('q-barbeiro','barbeiro', [['','Sem preferência'], ...M.equipa.map(n => [n,n])]);
const datas = [];
for (let i = 0; datas.length < 5 && i < 21; i++) { const d = new Date(A.d.getTime() + i*864e5), h = M.horario[d.getUTCDay()]; if (Array.isArray(h) && (i || A.m < min(h.at(-1)) - 90)) datas.push({ d, h, i }); }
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

if (M.fotos.length) $('fotos').innerHTML = M.fotos.map(p => `<figure><img src="${esc(p.ficheiro)}" alt="${esc(p.texto)}" loading="lazy"></figure>`).join('');

// painel de demonstração
if (M.demonstracao) {
  const P = [['Vinho',{...M.cores}],['Preto e dourado',{fundo:'#15130f',claro:'#f3ecdc',destaque:'#d9a93a',metal:'#d9a93a'}],['Azul',{fundo:'#0d2a52',claro:'#e6eef5',destaque:'#ff4b4b',metal:'#c7d3de'}],['Verde',{fundo:'#12352b',claro:'#ecefdf',destaque:'#f0b429',metal:'#cfae74'}]];
  $('painel').hidden = false; $('p-nome').value = M.nome;
  $('p-cores').innerHTML = P.map(([n,c],i) => `<button type="button" id="cor-${i}" aria-label="${n}" title="${n}" aria-pressed="${!i}" style="background:linear-gradient(135deg,${c.fundo} 50%,${c.destaque} 50%)"></button>`).join('');
  let t; const original = M.nome;
  const muda = () => { vestir(); clearTimeout(t); t = setTimeout(() => window.CENA?.vestir(), 200); };
  $('p-nome').oninput = e => { M.nome = e.target.value.trim() || original; muda(); };
  $('p-cores').onclick = e => { const b = e.target.closest('button'); if (!b) return; [...$('p-cores').children].forEach((x,i) => { x.setAttribute('aria-pressed', x === b); if (x === b) Object.assign(M.cores, P[i][1]); }); muda(); };
}
}
