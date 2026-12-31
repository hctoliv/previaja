/* a capa amarela nunca pode ficar presa por cima do site */
setTimeout(()=>{const g=document.querySelector("#golpe");g&&g.remove()},2400);
/* abertura: três vídeos ao mesmo tempo no ecrã largo; no telemóvel passam um de cada vez */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const S=document.querySelector('#inicio'),P=[...S.querySelectorAll('.painel')],O=[P[1],P[0],P[2]],lg=matchMedia('(min-width:900px)'),vd=p=>p.firstElementChild,pega=p=>{const v=vd(p);v.muted=true;if(!v.src)v.src=v.dataset.src;return v},toca=p=>{const v=pega(p);v.preload='auto';const r=v.play();r&&r.catch(()=>{})};B=[...S.querySelectorAll('.pontos i')];let k=0,vis=false;const conta=()=>{if(!vis||lg.matches)return;const v=vd(O[k]);B.forEach((b,i)=>b.style.setProperty('--t',i<k?1:i>k?0:v.duration?(v.currentTime/v.duration).toFixed(3):0));requestAnimationFrame(conta)};
const anda=()=>{if(!vis)return P.forEach(p=>vd(p).pause());if(lg.matches)P.forEach(toca);else P.forEach(p=>p===O[k]?toca(p):vd(p).pause())};
const vira=()=>{k=(k+1)%3;P.forEach(p=>p.classList.toggle('on',p===O[k]));vd(O[k]).currentTime=0;anda();pega(O[(k+1)%3]).preload='auto'};
P.forEach(p=>vd(p).addEventListener('ended',()=>{if(lg.matches){vd(p).currentTime=0;vis&&toca(p)}else if(p===O[k])vira()}));
new IntersectionObserver(l=>{vis=l[l.length-1].isIntersecting;anda();conta()}).observe(S);lg.addEventListener('change',anda);addEventListener('touchend',()=>vis&&anda(),{once:true,passive:true})}else document.querySelector('#inicio video[autoplay]').removeAttribute('autoplay');
/* cenas ligadas à rolagem */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const q=s=>document.querySelector(s),L=q('#lamina'),C=L.querySelector('canvas'),TL=C.parentNode,A=[...L.querySelectorAll('article')],F=A.map(a=>a.querySelector('.ft>*')),PG=q('.pergunta'),I=q('#inicio .palco'),K=q('#casa'),Z=q('#protese h2'),J=q('#trabalho'),R=J.querySelector('.tira'),fig=[...R.children],cl=v=>Math.min(1,Math.max(0,v)),sv=t=>t*t*(3-2*t),mx=(a,b,t)=>a+(b-a)*t,lg=matchMedia('(min-width:900px)');
const INT=1,COR=.8,PAR=.55,TOT=INT+4*(COR+PAR);L.classList.add('viva');K.classList.add('viva');L.style.height=`${TOT*72+100}vh`;
Z.innerHTML=Z.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const W=[...Z.children];
let nav=null,pede3=0,alvo=0,at=-1,corre=0;
const sem3d=()=>{nav=null;C.style.display='none';L.classList.remove('com3d')};
const carrega=()=>{if(pede3++)return;const n=navigator;if((n.deviceMemory&&n.deviceMemory<2)||(n.connection&&n.connection.saveData))return;C.addEventListener('webglcontextlost',sem3d);import('./m/navalha3d.js').then(m=>{nav=m.monta(C,'m/logo-capa.webp');L.classList.add('com3d');at=-1;gira()}).catch(sem3d)};
const pinta=u=>{const w=TL.clientWidth,h=TL.clientHeight,ang=w>=900?.13:.16,sl=Math.tan(ang)*w/2,mg=h*(w>=900?.13:.09)+sl;PG.style.visibility=u>INT+COR?'hidden':'';
let k=-1,y=0;A.forEach((a,i)=>{const t=cl((u-INT-i*(COR+PAR))/COR),prox=cl((u-INT-(i+1)*(COR+PAR))/COR);if(t<=0||prox>=1){a.style.visibility='hidden';return}a.style.visibility='visible';F[i].style.setProperty('--z',(1.28-.28*sv(t)).toFixed(3));if(t<1){k=i;y=mx(-mg,h+mg,t);a.style.clipPath=`polygon(0 0,100% 0,100% ${y-sl}px,0 ${y+sl}px)`}else a.style.clipPath='none'});
if(!nav)return;nav.tam(w,h);const V=nav.vh,px=V/h,lar=w*px;
if(k>=0){C.style.visibility='';const t=cl((u-INT-k*(COR+PAR))/COR),o=Math.sin(t*Math.PI);nav.pose({ab:3.06,rx:3.42+.22*Math.cos(t*Math.PI*2),ry:-.18+.3*t,rz:ang,s:lar*(w>=900?1.2:1.75)/8,x:lar*(w>=900?.06:.2),y:(h/2-y)*px+.06*o})}
else if(u<INT){C.style.visibility='';const t=cl(u/INT),a=sv(cl(t/.78)),s=Math.pow(cl((t-.76)/.24),2);nav.pose({ab:mx(.25,2.75,a),rx:mx(.35,.15,a)+s*1.2,ry:mx(-.75,.45,a),rz:mx(-.28,.2,a),s:lar/(w>=900?9.4:mx(5.6,6.6,a)),x:mx(0,w>=900?.3:.1,a),y:-V*(w>=900?.17:.06)+s*V*.95})}
else C.style.visibility='hidden'};
const gira=()=>{if(corre)return;corre=1;const f=()=>{const d=alvo-at;at=at<0||Math.abs(d)>2||Math.abs(d)<.0015?alvo:at+d*.2;try{pinta(at)}catch(e){sem3d()}if(at!==alvo)requestAnimationFrame(f);else corre=0};requestAnimationFrame(f)};
const tam=()=>{J.classList.toggle('viva',lg.matches);if(lg.matches)J.style.height=R.scrollWidth-innerWidth+innerHeight+'px';else{J.style.height='';R.style.transform=''}};tam();addEventListener('resize',tam);addEventListener('load',()=>{tam();setTimeout(carrega,1500)});
window.cenaExtra=()=>{const h=innerHeight,y=scrollY;if(y<h)I.style.setProperty('--s',cl(y/h).toFixed(3));if(y>40)carrega();
let r=L.getBoundingClientRect();if(r.top<h&&r.bottom>-h){const n=cl(-r.top/(r.height-h))*TOT;if(n!==alvo||at<0){alvo=n;gira()}}
r=K.getBoundingClientRect();if(r.top<h&&r.bottom>0)K.style.setProperty('--p',sv(cl((-r.top/(r.height-h)-.04)/.8)).toFixed(4));
r=Z.getBoundingClientRect();if(r.top<h&&r.bottom>0){const p=cl((h*.86-r.top)/(h*.5));W.forEach((s,i)=>s.style.setProperty('--o',(.14+.86*cl(p*W.length-i)).toFixed(2)))}
if(lg.matches){r=J.getBoundingClientRect();if(r.top<h&&r.bottom>0){const d=r.height-h;R.style.transform=`translate3d(${-cl(-r.top/d)*d}px,0,0)`;fig.forEach(f=>{const b=f.getBoundingClientRect();f.style.setProperty('--x',cl((b.left+b.width)/(innerWidth+b.width)).toFixed(3))})}}};
if(matchMedia('(hover:hover)').matches){let px=0,py=0,cx=0,cy=0,on=0;const m=()=>{cx+=(px-cx)*.08;cy+=(py-cy)*.08;I.style.setProperty('--mx',cx.toFixed(3));I.style.setProperty('--my',cy.toFixed(3));if(Math.abs(px-cx)+Math.abs(py-cy)>.004)requestAnimationFrame(m);else on=0};q('#inicio').addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;if(!on){on=1;requestAnimationFrame(m)}})}}

/* preços: um grupo de cada vez */
{const S=document.querySelector('#servicos'),A=S.querySelector('.abas'),G=[...S.querySelectorAll('.grupo')],b=G.map((g,i)=>{const x=document.createElement('button');x.type='button';x.textContent=g.querySelector('h3').textContent;x.onclick=()=>poe(i);A.append(x);g.querySelectorAll('li').forEach((l,n)=>l.style.setProperty('--n',n));return x}),poe=i=>{G.forEach((g,j)=>g.classList.toggle('on',i===j));b.forEach((x,j)=>x.setAttribute('aria-pressed',i===j))};S.classList.add('comabas');poe(0)}
