/* as ripas de madeira correm da direita, cada uma no seu ritmo, e trazem a cena seguinte */
{const L=document.querySelector('#ripas'),A=[...L.querySelectorAll('article')],P=L.querySelector('.pontas'),n=A.length,R=[.30,.62,.08,.48,0,.7,.22,.54,.12],k=R.length;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){L.classList.add('viva');L.style.height=`${100+n*95}vh`;
const pente=(t,d)=>'polygon(100% 0,'+R.map((a,i)=>{const u=Math.min(1,Math.max(0,(t+d-a*.45)/.55)),x=(100-u*u*(3-2*u)*100).toFixed(2);return`${x}% ${(i*100/k).toFixed(2)}%,${x}% ${((i+1)*100/k+.05).toFixed(2)}%`}).join(',')+',100% 100%)',nada='polygon(0 0,0 0,0 0)';
window.cenaExtra=()=>{const r=L.getBoundingClientRect(),h=innerHeight;if(r.top>h||r.bottom<-h)return;
const q=Math.min(1,Math.max(0,-r.top/(r.height-h)))*n;let at=r.top<h*.45?0:-1,m=null;
A.forEach((a,i)=>{a.style.zIndex=i*2;if(!i)return;const t=Math.min(1,Math.max(0,(q-i+.32)/.55));a.querySelector('.foto').style.clipPath=t<=0?nada:t<1?pente(t,-.07):'none';if(t>.5)at=i;if(t>0&&t<1)m=[t,i]});
P.style.clipPath=m?pente(m[0],.05):nada;if(m)P.style.zIndex=m[1]*2-1;
A.forEach((a,i)=>a.classList.toggle('on',i===at))}}}
