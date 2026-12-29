/* a parede: descer a página é caminhar ao longo dos quadros */
{const W=document.querySelector('#parede'),F=W.querySelector('.fita'),C=W.querySelector('.chao i');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){W.classList.add('viva');let d=0;
const medir=()=>{d=Math.max(0,F.scrollWidth-innerWidth);W.style.height=`calc(100svh + ${d}px)`};medir();addEventListener('resize',medir);addEventListener('load',medir);document.fonts&&document.fonts.ready.then(medir);
window.cenaExtra=()=>{const r=W.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const x=Math.min(d,Math.max(0,-r.top));F.style.transform=`translate3d(${-x}px,0,0)`;C.style.transform=`rotateX(52deg) translate3d(${-(x*.9%240)}px,0,0)`}}}
