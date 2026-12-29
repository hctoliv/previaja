/* favo: hexágonos acendem a partir do centro e trazem a cena seguinte */
{const L=document.querySelector('#favo'),A=[...L.querySelectorAll('article')],N=L.querySelectorAll('.neon path'),n=A.length;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){L.classList.add('viva');L.style.height=`${100+n*95}vh`;let G=[],k='';
const grelha=(w,h)=>{G=[];const R=Math.max(w/3.1,h/5.4),dx=R*1.732,dy=R*1.5;let m=0;for(let j=-1,y=0;y<h+R;y+=dy,j++)for(let x=(j&1?dx/2:0);x<w+dx;x+=dx){const d=Math.hypot(x-w/2,y-h*.4);m=Math.max(m,d);G.push([x,y,d,R])}G.forEach(g=>g[2]/=m)};
const hex=(x,y,r)=>{const a=r*.866,b=r/2;return`M${x.toFixed(1)} ${(y-r).toFixed(1)}l${a.toFixed(1)} ${b.toFixed(1)}v${r.toFixed(1)}l${(-a).toFixed(1)} ${b.toFixed(1)}l${(-a).toFixed(1)} ${(-b).toFixed(1)}v${(-r).toFixed(1)}z`};
window.cenaExtra=()=>{const r=L.getBoundingClientRect(),h=innerHeight;if(r.top>h||r.bottom<-h)return;const f0=A[0].querySelector('.foto'),w=f0.offsetWidth,H=f0.offsetHeight;if(k!==w+'x'+H){k=w+'x'+H;grelha(w,H)}
const q=Math.min(1,Math.max(0,-r.top/(r.height-h)))*n;let at=r.top<h*.45?0:-1,neon='';
A.forEach((a,i)=>{if(!i)return;const t=Math.min(1,Math.max(0,(q-i+.34)/.6)),f=a.querySelector('.foto');let d='';
if(t>0&&t<1)G.forEach(([x,y,z,R])=>{const s=Math.min(1,Math.max(0,(t-z*.55)/.45)),e=1-(1-s)*(1-s);if(s>0){d+=hex(x,y,R*e*1.02);if(s<1)neon+=hex(x,y,R*e)}});
f.style.clipPath=t<=0?'polygon(0 0,0 0,0 0)':t<1?`path("${d||'M0 0'}")`:'none';if(t>.5)at=i});
N.forEach(p=>p.setAttribute('d',neon));A.forEach((a,i)=>a.classList.toggle('on',i===at))}}}
