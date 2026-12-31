/* abertura: o losango do logótipo abre a foto. parede: a câmara anda de quadro em quadro */
{const I=document.querySelector('#inicio'),P=I.querySelector('.palco'),L=document.querySelector('#parede'),T=L.querySelector('.tela'),Q=[...L.querySelectorAll('.q')],C=[...L.querySelectorAll('.cena-q')],F=[...L.querySelectorAll('.ditos>div')],n=C.length;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('anda');
const X=e=>+e.dataset.x*1.0,Y=e=>+e.dataset.y,W=.82,ease=t=>t*t*(3-2*t);let k='',U=0;
/* a ordem das cenas segue a ordem no HTML: 0, 1, 2, 3 */
window.cenaExtra=()=>{const h=innerHeight,w=innerWidth,ri=I.getBoundingClientRect();
if(ri.bottom>0){const p=Math.min(1,Math.max(0,-ri.top/(ri.height-h)));P.style.setProperty('--s',(1+p*p*2.6).toFixed(3))}
const r=L.getBoundingClientRect();if(r.top>h||r.bottom<-h)return;const H=T.offsetHeight,g=w>=900;
if(k!==w+'x'+H){k=w+'x'+H;U=g?H*1.02:Math.max(H*.86,w*1.24);T.style.setProperty('--u',U+'px');Q.forEach(q=>{q.style.width=U*W+'px';q.style.height=U+'px'})}
const pr=Math.min(1,Math.max(0,-r.top/(r.height-h))),en=Math.min(1,Math.max(0,1-r.top/h)),q=pr*(n-.45),i=Math.min(n-1,Math.floor(q)),t=i<n-1?ease(Math.min(1,Math.max(0,(q-i-.45)/.55))):0,a=C[i],b=C[Math.min(n-1,i+1)];
const d=Math.sin(Math.PI*t),s=(1-(g?.5:.56)*d)*(r.top>0?.6+.4*ease(en):1),cx=X(a)+(X(b)-X(a))*t+W/2,cy=(Y(a)+(Y(b)-Y(a))*t+.5)*(1-d)+1.1*d;
const ox=w*(g?.7-.2*d:.5),oy=H*(g?.5:.45+.05*d);
Q.forEach(e=>{const x=ox+(X(e)-cx)*1.0*U*s,y=oy+(Y(e)-cy)*U*s,v=x<w&&x+U*W*s>0&&y<H&&y+U*s>0;e.style.visibility=v?'visible':'hidden';if(v)e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(4)})`});
const at=r.top>h*.5?-1:t<.22?i:t>.78?i+1:-1;C.forEach((c,j)=>c.classList.toggle('on',j===at));F.forEach((f,j)=>f.classList.toggle('on',j===at))}}}
