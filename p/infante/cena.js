/* as riscas do toldo atravessam o ecrã na diagonal e trazem a cena seguinte */
{const L=document.querySelector('#riscas'),A=[...L.querySelectorAll('article')],B=[...L.querySelectorAll('.bandas i')],n=A.length;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){L.classList.add('viva');L.style.height=`${100+n*95}vh`;
window.cenaExtra=()=>{const r=L.getBoundingClientRect(),h=innerHeight;if(r.top>h||r.bottom<-h)return;
const q=Math.min(1,Math.max(0,-r.top/(r.height-h)))*n,s=34,w=innerWidth<900?9:5,p=(a,b,c,d)=>`polygon(${a}% 0,${b}% 0,${c}% 100%,${d}% 100%)`;let at=r.top<h*.45?0:-1,e=null;
A.forEach((a,i)=>{if(!i)return;const t=Math.min(1,Math.max(0,(q-i+.32)/.55)),f=a.querySelector('.foto'),x=100+3*w-t*(100+s+3*w);
f.style.clipPath=t<=0?'polygon(0 0,0 0,0 0)':t<1?p(x+s,200,200,x):'none';if(t>.5)at=i;if(t>0&&t<1)e=x});
B.forEach((b,k)=>{const j=2-k;b.style.clipPath=e===null?'polygon(0 0,0 0,0 0)':p(e+s-(j+1)*w,e+s-j*w+.15,e-j*w+.15,e-(j+1)*w)});
A.forEach((a,i)=>a.classList.toggle('on',i===at))}}}
