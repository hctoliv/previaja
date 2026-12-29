/* molduras de luz: a página entra por elas à medida que se desce */
{const T=document.querySelector('#molduras'),Q=[...document.querySelectorAll('.moldura')],reduz=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!reduz){T.classList.add('viva');const passo=1500;
const luzes=[...Array(9)].map((_,k)=>{const d=document.createElement('i');d.className='luz';d.setAttribute('aria-hidden','true');document.querySelector('.tunel').append(d);return d});
window.cenaExtra=()=>{const r=T.getBoundingClientRect(),h=innerHeight;if(r.top>h||r.bottom<0){Q.forEach(q=>{const f=q.querySelector('video');if(f&&f.ativo){f.ativo=false;f.pause()}});return}const l=innerWidth>=900,p=Math.min(1,Math.max(0,-r.top/(r.height-h)));
 /* pára um pouco em cada moldura */
 const n=Q.length-1,x=p*n,i=Math.floor(x),f=x-i,s=f*f*f*(f*(f*6-15)+10),c=(i+s)*passo;
 luzes.forEach((d,k)=>{const z=c-k*750-420,v=z<560&&z>-3800;d.style.visibility=v?'visible':'hidden';if(v){d.style.transform=`translate(-50%,-50%) translateZ(${z.toFixed(1)}px)`;d.style.opacity=(z>0?1-z/560:Math.min(1,(z+3800)/2600))*(.22+.6*Math.min(1,4*s*(1-s)))}});
 Q.forEach((q,k)=>{const z=c-k*passo,v=z<620&&z>-passo*3.2;q.style.visibility=v?'visible':'hidden';const f=q.querySelector('video');if(f){const a=v&&Math.abs(z)<1300&&r.top<h*.9&&r.bottom>h*.1;if(a!==f.ativo){f.ativo=a;if(a){f.muted=true;if(!f.src)f.src=f.dataset.src;f.play().catch(()=>{})}else f.pause()}}if(!v)return;
  const lado=(k%2?1:-1)*(l?.17:0)*innerWidth,longe=Math.min(1,Math.max(0,-z/passo)),e=longe*(l?-.6:0);
  q.style.transform=`translate(-50%,-50%) translate3d(${(lado*(1-longe*1.5)).toFixed(1)}px,${(-longe*h*.06).toFixed(1)}px,${z.toFixed(1)}px)`;
  q.style.opacity=z>60?Math.max(0,1-(z-60)/480):1-Math.min(1,Math.max(0,(-z/passo-.62)/.33));q.style.zIndex=Math.round(1000+z/10);
  q.style.setProperty('--leg',Math.max(0,1-Math.abs(z)/420).toFixed(2))})}}}
