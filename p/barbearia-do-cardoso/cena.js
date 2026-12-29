/* entrada: o vídeo da casa anda com o scroll, da montra até à cadeira */
{const I=document.querySelector('#inicio'),P=I.querySelector('.palco'),V=I.querySelector('.vista'),K=V.querySelector('canvas'),g=K.getContext('2d'),S=[...I.querySelectorAll('.passos>div')],N=101,A=[...document.querySelectorAll('#dias article')];
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('anda');
const F=[],passo=innerWidth<900?2:1,fila=[];for(const s of[8,4,2,1])if(s>=passo)for(let i=0;i<N;i+=s)if(!fila.includes(i))fila.push(i);
let atual=-1,alvo=0,ativos=0,pos=0,rodar=0;
const mais=()=>{while(ativos<6&&fila.length){const i=fila.shift(),m=new Image;ativos++;m.src=`m/f/${String(i+1).padStart(3,'0')}.webp`;m.decode().then(()=>{F[i]=m;if(Math.abs(i-alvo)<9){atual=-1;pinta()}}).catch(()=>{}).finally(()=>{ativos--;mais()})}};
const pinta=()=>{const i=Math.round(pos);let m,j=0;for(;j<N&&!m;j++){m=F[i-j]||F[i+j]}if(!m)return;const w=V.clientWidth,h=V.clientHeight,r=Math.min(2,devicePixelRatio||1),W=Math.round(w*r),H=Math.round(h*r);
if(K.width!==W||K.height!==H){K.width=W;K.height=H;atual=-1}if(atual===m.src)return;atual=m.src;const s=Math.max(W/m.width,H/m.height);g.drawImage(m,(W-m.width*s)/2,(H-m.height*s)/2,m.width*s,m.height*s)};
const anda=()=>{pos+=(alvo-pos)*.22;if(Math.abs(alvo-pos)<.3)pos=alvo;pinta();rodar=pos!==alvo?requestAnimationFrame(anda):0};
mais();
window.cenaExtra=()=>{const r=I.getBoundingClientRect(),h=innerHeight;
if(r.bottom>-h){const p=Math.min(1,Math.max(0,-r.top/(r.height-h)));alvo=p*(N-1);if(!rodar)rodar=requestAnimationFrame(anda);
/* legendas presas ao que se vê: montra, letreiro "open", porta, cadeiras */
const f=alvo/8,a=f<2.6?0:f>=3.6&&f<6.6?1:f>=7&&f<8.9?2:f>=9.6?3:-1;S.forEach((s,i)=>s.classList.toggle('on',i===a))}}}}
