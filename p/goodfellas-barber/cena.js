/* a lâmpada: a cena seguinte abre-se num círculo de luz, a preto e branco, e ganha cor */
{const L=document.querySelector('#lampada'),A=[...L.querySelectorAll('article')],n=A.length;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){L.classList.add('viva');L.style.height=`${100+n*95}vh`;
window.cenaExtra=()=>{const r=L.getBoundingClientRect(),h=innerHeight;if(r.top>h||r.bottom<-h)return;
const q=Math.min(1,Math.max(0,-r.top/(r.height-h)))*n;let at=r.top<h*.45?0:-1;
A.forEach((a,i)=>{if(!i)return;const t=Math.min(1,Math.max(0,(q-i+.3)/.5)),f=a.querySelector('.foto');f.style.clipPath=t<1?`circle(${(t*t*(3-2*t)*112).toFixed(2)}% at 55% 34%)`:'none';if(t>.42)at=i});
A.forEach((a,i)=>a.classList.toggle('on',i===at))}}}
