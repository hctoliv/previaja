/* chapa ondulada: cada onda aperta um pedaço da imagem, como vidro canelado, e traz a cena seguinte */
{const L=document.querySelector('#chapa'),T=L.querySelector('.tela'),A=[...L.querySelectorAll('article')],M=A.map(a=>a.querySelector('img,video')),K=L.querySelector('canvas'),g=K.getContext('2d'),n=A.length;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){L.classList.add('viva');
const P=M.map(m=>{if(m.tagName!=='VIDEO')return m;const i=new Image;i.src=m.poster;return i});
const src=i=>{const m=M[i];if(m.tagName==='VIDEO'&&m.readyState>1&&m.currentTime>0)return[m,m.videoWidth,m.videoHeight];const p=P[i];return p.complete&&p.naturalWidth?[p,p.naturalWidth,p.naturalHeight]:null};
/* brilho de uma onda, desenhado uma vez */
const B=document.createElement('canvas');B.width=64;B.height=1;{const b=B.getContext('2d'),q=b.createLinearGradient(0,0,64,0);[[0,'#000c'],[.22,'#0006'],[.46,'#ffffff40'],[.56,'#ffffff1c'],[.8,'#0007'],[1,'#000d']].forEach(s=>q.addColorStop(...s));b.fillStyle=q;b.fillRect(0,0,64,1)}
let raf=0,at=-2,ini=performance.now();const ease=t=>t*t*(3-2*t);
const pinta=()=>{raf=0;const r=L.getBoundingClientRect(),h=innerHeight;if(r.top>h||r.bottom<0)return;const w=T.clientWidth,H=T.clientHeight,largo=w>=900,d=Math.min(largo?1.5:2,devicePixelRatio||1),W=Math.round(w*d),Z=Math.round(H*d);if(K.width!==W||K.height!==Z){K.width=W;K.height=Z}
/* no telemóvel a imagem ocupa a parte de cima e o texto fica em fundo liso */
const zi=largo?Z:Math.round(Z*.68);if(!largo){g.globalAlpha=1;g.fillStyle='#0d0f10';g.fillRect(0,zi,W,Z-zi)}
const q=Math.min(1,Math.max(0,-r.top/(r.height-h)))*(n-.5),i=Math.min(n-1,Math.floor(q)),t=i<n-1?Math.min(1,Math.max(0,(q-i-.42)/.58)):0,entra=Math.max(0,1-(performance.now()-ini)/1300);
const N=largo?Math.round(w/38):Math.round(w/26),fw=W/N,x0=largo?Math.round(N*.5):0,x1=largo?Math.round(N*.955):N,pw=(x1-x0)*fw;
for(let k=0;k<N;k++){const fora=k<x0||k>=x1,z=k/(N-1),l=Math.min(1,Math.max(0,(t*1.7-z*.7))),s=src(l<.5?i:i+1)||src(i);if(!s)continue;const[m,mw,mh]=s,esc=Math.max(pw/mw,zi/mh),sh=zi/esc,sy=(mh-sh)*.32,vis=pw/esc,sx=(mw-vis)/2;
const e0=Math.max(0,Math.min(1,entra*1.6-z*.6)),a=fora?1:Math.max(Math.sin(Math.PI*l),ease(e0)),u=fora?(k+.5)/N:(k+.5-x0)/(x1-x0),larg=Math.min(vis,fw/esc*(1+a*(largo?7:6))),c=Math.min(sx+vis-larg/2,Math.max(sx+larg/2,sx+u*vis)),X=Math.floor(k*fw),Y=Math.ceil((k+1)*fw)-X;
g.globalAlpha=1;g.drawImage(m,c-larg/2,sy,larg,sh,X,0,Y,zi);if(a>.01){g.globalAlpha=a*(fora?.9:.8);g.drawImage(B,0,0,64,1,X,0,Y,zi)}if(fora){g.globalAlpha=.88;g.fillStyle='#0d0f10';g.fillRect(X,0,Y,Z)}}
g.globalAlpha=1;const novo=t<.3?i:t>.7?i+1:-1;if(novo!==at){at=novo;A.forEach((e,j)=>e.classList.toggle('on',j===at))}
raf=requestAnimationFrame(pinta)};
window.cenaExtra=()=>{if(!raf)raf=requestAnimationFrame(pinta)};A[0].classList.add('on')}}
