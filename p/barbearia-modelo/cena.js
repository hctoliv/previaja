/* Cena 3D da entrada. Lê as cores e o nome de marca.js. */
{
const M = window.MARCA, tela = document.getElementById('cena'), inicio = document.getElementById('inicio');
const parado = matchMedia('(prefers-reduced-motion:reduce)').matches;
let R; try { R = new THREE.WebGLRenderer({ canvas: tela, antialias: true, powerPreference: 'high-performance' }); } catch (e) {}
const falas = ['.f1','.f2','.f3'].map(s => document.querySelector(s));
const faixa = (p,a,b,c,d) => p < a || p > d ? 0 : p < b ? (p-a)/(b-a) : p > c ? (d-p)/(d-c) : 1;
const progresso = () => parado ? 0 : Math.min(1, Math.max(0, -inicio.getBoundingClientRect().top / (inicio.offsetHeight - innerHeight || 1)));
function textos(p) { [faixa(p,-1,-.5,.12,.24), faixa(p,.34,.44,.56,.66), faixa(p,.8,.92,2,3)].forEach((o,i) => { falas[i].style.opacity = o; falas[i].style.visibility = o > .02 ? 'visible' : 'hidden'; }); }

if (!R) { addEventListener('scroll', () => textos(progresso()), { passive: true }); document.getElementById('espaco').hidden = !M.fotos.length; }
else {
R.setPixelRatio(Math.min(devicePixelRatio, 1.75)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(48, 1, .1, 60), sala = new THREE.Group();
const K = M.cena || {}, luzBranca = new THREE.Color('#fff1e6');
const m = {
  metal: new THREE.MeshStandardMaterial({ metalness: 1, roughness: .2 }),
  couro: new THREE.MeshStandardMaterial({ roughness: .42, metalness: .1 }),
  parede: new THREE.MeshStandardMaterial({ roughness: .55, metalness: .1, side: THREE.DoubleSide }),
  tecto: new THREE.MeshStandardMaterial({ roughness: .9 }),
  luz: new THREE.MeshBasicMaterial({ color: luzBranca, toneMapped: false }),
  quente: new THREE.MeshBasicMaterial({ color: '#c47a3a', side: THREE.DoubleSide }),
  espelho: new THREE.MeshStandardMaterial({ metalness: 1, roughness: .06 }),
  banca: new THREE.MeshStandardMaterial({ roughness: .3, metalness: .3 })
};
const mesh = (g, mat, x=0, y=0, z=0, pai=sala) => { const o = new THREE.Mesh(g, mat); o.position.set(x,y,z); pai.add(o); return o; };
const cil = (a,b,h,n=36) => new THREE.CylinderGeometry(a,b,h,n);
const caixa = (w,h,d,r=.05) => { const s = new THREE.Shape(), x = w/2-r, y = h/2-r; s.absarc(x,y,r,0,Math.PI/2); s.absarc(-x,y,r,Math.PI/2,Math.PI); s.absarc(-x,-y,r,Math.PI,1.5*Math.PI); s.absarc(x,-y,r,1.5*Math.PI,2*Math.PI);
  const b = Math.min(.03,d/4), g = new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:5}); g.translate(0,0,-d/2+b); return g; };
const pinta = (w,h,f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'),w,h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// brilho em volta das luzes
const halo = pinta(128,128,(x)=>{ const g = x.createRadialGradient(64,64,0,64,64,64); g.addColorStop(0,'rgba(255,255,255,.9)'); g.addColorStop(.25,'rgba(255,255,255,.28)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); });
const brilho = (x,y,z,w,h,o,c=luzBranca) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color: c, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false })); s.position.set(x,y,z); s.scale.set(w,h,1); sala.add(s); return s; };

// sala: 9 de largo, 4.6 de alto, de z=9 a z=-17
const L = 4.5, A = 4.6, Z0 = 9, Z1 = -17, comp = Z0-Z1, zc = (Z0+Z1)/2;
const ripas = K.parede === 'azulejo' ? pinta(256,512,x => { x.fillStyle='#4a4a4a'; x.fillRect(0,0,256,512); for (let i=0;i<4;i++) for (let j=0;j<4;j++) { const v = 175+((i*7+j*5)%6)*14, g = x.createLinearGradient(i*64,0,i*64+64,0); g.addColorStop(0,`rgb(${v},${v},${v})`); g.addColorStop(.5,'#fff'); g.addColorStop(1,`rgb(${v-35},${v-35},${v-35})`); x.fillStyle = g; x.fillRect(i*64+2,j*128+2,60,124); } }) : pinta(256,8,(x)=>{ x.fillStyle='#fff'; x.fillRect(0,0,256,8); for(let i=0;i<256;i+=16){ x.fillStyle='#8a8a8a'; x.fillRect(i,0,5,8); x.fillStyle='#c4c4c4'; x.fillRect(i+5,0,2,8);} });
ripas.wrapS = THREE.RepeatWrapping; ripas.wrapT = THREE.RepeatWrapping; if (K.parede === 'azulejo') { ripas.repeat.set(22,2.2); m.parede.roughness = .22; } else ripas.repeat.set(8,1); m.parede.map = ripas; m.parede.bumpMap = ripas; m.parede.bumpScale = 2;
for (const l of [-1,1]) { const p = mesh(new THREE.PlaneGeometry(comp,A), m.parede, l*L, A/2, zc); p.rotation.y = -l*Math.PI/2; }
mesh(new THREE.PlaneGeometry(2*L,A), m.parede, 0, A/2, Z1);
const t = mesh(new THREE.PlaneGeometry(2*L,comp), m.tecto, 0, A, zc); t.rotation.x = Math.PI/2;
// arcos de luz que abraçam a sala
for (let i = 0; i < 7; i++) { const z = 5.5 - i*3.4;
  if (K.tecto !== 'molduras') mesh(new THREE.BoxGeometry(2*L,.05,.07), m.luz, 0, A-.03, z);
  else for (const l of [-1,1]) { const X = l*2.1, Zm = z-1.7; for (const s of [-1,1]) { mesh(new THREE.BoxGeometry(3.1,.06,.06), m.luz, X, A-.25, Zm+s*1.2); mesh(new THREE.BoxGeometry(.06,.06,2.4), m.luz, X+s*1.55, A-.25, Zm); } const q = mesh(new THREE.PlaneGeometry(1.7,1.1), m.quente, X, A-.02, Zm); q.rotation.x = Math.PI/2; brilho(X,A-.3,Zm,4.6,2,.16); }
  for (const l of [-1,1]) mesh(new THREE.BoxGeometry(.05,A,.07), m.luz, l*(L-.03), A/2, z);
  brilho(0,A,z,11,1.5,.3); for (const l of [-1,1]) brilho(l*L,A/2,z,1.5,6,.22); }

// cadeira de barbeiro
function cadeira() { const g = new THREE.Group(), a = (geo,mat,x,y,z) => mesh(geo,mat,x,y,z,g);
  a(cil(.42,.46,.07,48),m.metal,0,.035,0); a(cil(.1,.15,.42),m.metal,0,.27,0); a(cil(.2,.12,.08),m.metal,0,.49,0);
  const as = a(caixa(.68,.66,.17,.1),m.couro,0,.62,0); as.rotation.x = Math.PI/2;
  const e = a(caixa(.64,.78,.15,.12),m.couro,0,1.1,-.36); e.rotation.x = -.16; const ec = a(caixa(.68,.82,.05,.13),m.metal,0,1.1,-.45); ec.rotation.x = -.16;
  const c = a(caixa(.36,.2,.12,.08),m.couro,0,1.66,-.46); c.rotation.x = -.16; a(cil(.02,.02,.2,10),m.metal,0,1.52,-.46);
  for (const l of [-1,1]) { a(caixa(.09,.42,.05,.04),m.couro,l*.42,.98,-.02).rotation.x = Math.PI/2; const b = a(new THREE.TorusGeometry(.19,.022,10,28,Math.PI),m.metal,l*.42,.76,-.02); b.rotation.y = Math.PI/2; }
  const h = a(cil(.022,.022,.55,10),m.metal,0,.42,.46); h.rotation.x = -.9; const p = a(caixa(.46,.26,.04,.04),m.metal,0,.24,.7); p.rotation.x = -1.05; return g; }
const base = cadeira();
for (let i = 0; i < 4; i++) for (const l of [-1,1]) { const z = 1.6 - i*3.4 , c = base.clone(); c.position.set(l*2.55,0,z); c.rotation.y = l*(Math.PI/2 - .35); sala.add(c);
  const rect = K.espelhos === 'rectangulares';
  if (rect) { for (const s of [-1,1]) { mesh(new THREE.BoxGeometry(.05,2.5,.05), m.luz, l*(L-.1), 2.25, z+s*.65); mesh(new THREE.BoxGeometry(.05,.05,1.35), m.luz, l*(L-.1), 2.25+s*1.25, z); } }
  else { const an = mesh(new THREE.TorusGeometry(.82,.03,12,72), m.luz, l*(L-.1), 1.95, z); an.rotation.y = Math.PI/2; }
  const e = mesh(rect ? new THREE.PlaneGeometry(1.28,2.45) : new THREE.CircleGeometry(.79,56), m.espelho, l*(L-.12), rect ? 2.25 : 1.95, z); e.rotation.y = -l*Math.PI/2;
  brilho(l*(L-.25),1.95,z,3.6,3.6,.34);
  mesh(new THREE.BoxGeometry(.5,.07,1.8), m.banca, l*(L-.25), .88, z); 
  for (let k=0;k<4;k++) mesh(cil(.04,.045,.16+.05*(k%3),14), k%2?m.metal:m.couro, l*(L-.24), 1.02+.02*(k%3), z-.6+k*.17); }

// poste de barbeiro
const poste = new THREE.Group(); poste.position.set(1.25,0,4.1); sala.add(poste);
const riscas = document.createElement('canvas'); riscas.width = riscas.height = 512; const tR = new THREE.CanvasTexture(riscas); tR.colorSpace = THREE.SRGBColorSpace; tR.wrapS = tR.wrapT = THREE.RepeatWrapping; tR.repeat.set(1,2); tR.anisotropy = 8;
const vidro = new THREE.MeshStandardMaterial({ map: tR, emissiveMap: tR, emissive: '#ffffff', emissiveIntensity: .3, roughness: .08, metalness: 0 });
const pp = (geo,mat,y) => mesh(geo,mat,0,y,0,poste);
pp(cil(.34,.34,1.75,64),vidro,2.05);
const perfil = (l) => new THREE.LatheGeometry(l.map(([x,y]) => new THREE.Vector2(x,y)),64);
pp(perfil([[.0,.52],[.05,.5],[.09,.44],[.1,.38],[.06,.32],[.09,.28],[.24,.24],[.36,.14],[.42,.08],[.42,0],[.36,-.03],[0,-.03]]),m.metal,2.94);
pp(perfil([[0,0],[.36,0],[.42,-.04],[.42,-.12],[.34,-.2],[.2,-.27],[.1,-.36],[.075,-.5],[.075,-.92],[.14,-.98],[.34,-1.04],[.4,-1.12],[.4,-1.17],[0,-1.17]].reverse()),m.metal,1.175);
const hP = brilho(1.25,2.05,4.0,3.4,4.6,.3);

// letreiro ao fundo
const mLet = new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false }); const letreiro = mesh(new THREE.PlaneGeometry(6.6,2.2), mLet, 0, 2.55, Z1+.08); const hL = brilho(0,2.5,Z1+.3,9,4.5,.35);
mesh(new THREE.BoxGeometry(3.4,.95,.7), m.banca, 0, .48, Z1+1.3); mesh(new THREE.BoxGeometry(3.5,.05,.8), m.metal, 0, .98, Z1+1.3);

S.add(sala);
// chão brilhante: a sala repetida ao contrário por baixo de um chão quase opaco
const reflexo = sala.clone(); reflexo.scale.y = -1; S.add(reflexo);
const mChao = new THREE.MeshStandardMaterial({ transparent: true, opacity: .8, roughness: .5, metalness: 0, envMapIntensity: .12 }); const chao = mesh(new THREE.PlaneGeometry(2*L,comp), mChao, 0, 0, zc, S); chao.rotation.x = -Math.PI/2; chao.renderOrder = 1;
reflexo.traverse(o => { o.renderOrder = -1; });
for (const [x,y,z,i] of [[0,3.9,5,26],[0,3.9,-2,24],[0,3.9,-9,24],[0,3.4,-14,20]]) { const p = new THREE.PointLight(luzBranca,i,14,1.8); p.position.set(x,y,z); S.add(p); }

// ambiente para os metais refletirem
const amb = new THREE.Scene(), pm = new THREE.PMREMGenerator(R), fA = new THREE.MeshBasicMaterial({ side: THREE.BackSide }); mesh(new THREE.BoxGeometry(20,12,20), fA, 0,0,0, amb);
const lA = new THREE.MeshBasicMaterial({ color: new THREE.Color(9,8.4,7.8) }); for (let i=-2;i<3;i++) { mesh(new THREE.BoxGeometry(14,.2,.5), lA, 0,5,i*3.4, amb); mesh(new THREE.BoxGeometry(.2,9,.4), lA, 8,0,i*3.4, amb); mesh(new THREE.BoxGeometry(.2,9,.4), lA, -8,0,i*3.4, amb); }

function vestir() {
  const c = M.cores, F = new THREE.Color(c.fundo), W = new THREE.Color(c.parede || c.fundo), D = new THREE.Color(c.destaque), Cl = new THREE.Color(c.claro), Me = new THREE.Color(c.metal);
  m.metal.color.copy(Me); m.couro.color.copy(F).multiplyScalar(.55); m.parede.color.copy(W).multiplyScalar(1.5); m.tecto.color.copy(F).multiplyScalar(.7); m.espelho.color.copy(F).lerp(Cl,.35); m.banca.color.copy(F).multiplyScalar(.5);
  if (K.chao === 'xadrez') { mChao.map?.dispose(); mChao.map = pinta(256,256,x => { x.fillStyle = c.claro; x.fillRect(0,0,256,256); x.fillStyle = c.fundo; x.fillRect(0,0,128,128); x.fillRect(128,128,128,128); }); mChao.map.wrapS = mChao.map.wrapT = THREE.RepeatWrapping; mChao.map.repeat.set(5,14); mChao.color.set('#6f6a62'); }
  else mChao.color.copy(F).multiplyScalar(.28); S.background = F.clone().multiplyScalar(.6); S.fog = new THREE.FogExp2(F.clone().lerp(D,.06), .042);
  hP.material.color.copy(D).lerp(luzBranca,.35); hL.material.color.copy(D);
  const x = riscas.getContext('2d'); x.fillStyle = c.claro; x.fillRect(0,0,512,512);
  [[c.destaque,0],[c.fundo,256]].forEach(([k,o]) => { x.fillStyle = k; for (let i=-1;i<3;i++) { const y = o + i*512; x.beginPath(); x.moveTo(0,y); x.lineTo(512,y-512); x.lineTo(512,y-512+128); x.lineTo(0,y+128); x.fill(); } }); tR.needsUpdate = true;
  mLet.map?.dispose(); mLet.map = pinta(1536,512,(q,w,h) => { let s = 380; q.textAlign='center'; q.textBaseline='middle'; const set = () => q.font = `${M.letras.peso} ${s}px "${M.letras.titulo}",Impact,sans-serif`; set(); while (q.measureText(M.nome).width > w-160 && s > 60) { s -= 8; set(); }
    q.shadowColor = c.destaque; q.shadowBlur = 60; q.fillStyle = c.destaque; q.fillText(M.nome,w/2,h/2); q.shadowBlur = 24; q.fillStyle = '#fff6ee'; q.fillText(M.nome,w/2,h/2); }); mLet.needsUpdate = true;
  fA.color.copy(F).multiplyScalar(.7); S.environment?.dispose(); S.environment = pm.fromScene(amb,.02).texture;
  fotografar(); desenhar(); }

// imagens da secção "O espaço", tiradas da própria cena
function fotografar() { if (M.fotos.length) return;
  const vistas = [[[-.9,1.75,-1.2],[2.8,1.1,-5.2],46,'Cadeiras em frente a espelhos redondos iluminados'],[[.3,2.5,6.1],[1.3,2.25,4.1],38,'Poste de barbeiro aceso à entrada'],[[0,1.7,-8.6],[0,2.3,-17],50,'Balcão com o nome da casa iluminado']], pr = R.getPixelRatio();
  R.setPixelRatio(1); R.setSize(1100,825,false); C.clearViewOffset(); C.aspect = 4/3;
  document.getElementById('fotos').replaceChildren(...vistas.map(([a,b,f,alt]) => { C.position.set(...a); C.lookAt(...b); C.fov = f; C.updateProjectionMatrix(); R.render(S,C); const i = new Image(); i.src = tela.toDataURL('image/jpeg',.86); i.alt = alt; const g = document.createElement('figure'); g.append(i); return g; }));
  R.setPixelRatio(pr); medir(); }

function medir() { const w = tela.parentElement.clientWidth, h = tela.parentElement.clientHeight; R.setSize(w,h,false); C.aspect = w/h; }
const sombra = document.querySelector('.sombra'); let rx = 0, ry = 0, px = 0, py = 0;
const suave = x => x*x*(3-2*x), mix = (a,b,k) => a+(b-a)*k;
function desenhar() { const p = progresso(), k = suave(p), alto = C.aspect < 1; px += (rx-px)*.05; py += (ry-py)*.05;
  C.fov = alto ? 60 : 48; const desvia = Math.sin(Math.min(1,p/.45)*Math.PI);
  C.position.set(mix(alto ? 1.25 : 0,0,Math.min(1,k*2.2)) - desvia*.75 + px*.25, mix(alto ? 1.55 : 1.75,1.95,k) + py*.12, mix(alto ? 8.5 : 7.9, Math.max(-10.2, -16.9 + 7/2/Math.tan((alto ? 30 : 24)*Math.PI/180)/C.aspect), k));
  C.lookAt(mix(alto ? 1.25 : .15,0,Math.min(1,k*2)) + px*.5, mix(alto ? 1.35 : 1.95,2.2,k), C.position.z - 7); C.updateProjectionMatrix(); textos(p); sombra.style.opacity = 1 - (alto ? 0 : .75)*Math.min(1,p*1.6); R.render(S,C); }
let ver = true, ant = 0;
function ciclo(t) { requestAnimationFrame(ciclo); if (!ver || document.hidden) return; tR.offset.y -= Math.min(.05,(t-ant)/1000)*.14; ant = t; desenhar(); }
const olho = new IntersectionObserver(e => ver = e[0].isIntersecting); olho.observe(inicio);
addEventListener('resize', () => { medir(); desenhar(); });
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { rx = e.clientX/innerWidth-.5; ry = .5-e.clientY/innerHeight; } }, { passive: true });
window.CENA = { vestir };
medir(); window.LETRAS.then(() => { vestir(); if (!parado) requestAnimationFrame(ciclo); });
}
}
