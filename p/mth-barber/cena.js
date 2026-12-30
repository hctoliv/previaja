/* linha de luz: uma linha dobrada, como a do teto da casa, atravessa o ecrã e destapa a cena seguinte */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
const S=[...document.querySelectorAll('.linha')].map(L=>{const A=[...L.querySelectorAll('article')],o=L.id==='obra';L.classList.add('viva');L.style.height=100+(A.length-1)*(o?78:115)+'vh';return{L,A,P:L.querySelectorAll('.led path'),T:L.querySelector('.tela'),o}}),ease=t=>t*t*(3-2*t);
window.cenaExtra=()=>{const h=innerHeight;S.forEach(({L,A,P,T,o})=>{const r=L.getBoundingClientRect();if(r.top>h*1.2||r.bottom<-h*.2)return;const w=T.clientWidth,H=T.clientHeight,n=A.length,q=Math.min(1,Math.max(0,-r.top/(r.height-h)))*(n-1+(o?.25:.3));let d='';
A.forEach((a,i)=>{if(!i)return;const t=Math.min(1,Math.max(0,(q-i+(o?.75:.62))/(o?.75:.62)));if(t<=0){a.style.clipPath='polygon(0 0,0 0,0 0)';return}if(t>=1){a.style.clipPath='none';return}
const k=Math.min(w*.55,H*.42),x=w+40-ease(t)*(w+k*1.5+80),m=i%2===0,X=v=>m?w-v:v,p=[[x+k*1.15,-40],[x,H*.34],[x+k*1.5,H+40]].map(([u,v])=>[X(u).toFixed(1),v.toFixed(1)]),f=X(w*2+k*2+80);
a.style.clipPath=`polygon(${p.map(([u,v])=>u+'px '+v+'px').join(',')},${f}px ${H+40}px,${f}px -40px)`;d='M'+p.map(u=>u.join(' ')).join('L')});
P.forEach(p=>p.setAttribute('d',d))})}}
