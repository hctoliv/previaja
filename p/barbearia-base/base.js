(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,largo=matchMedia('(min-width:900px)');
/* sem zoom no telemóvel, sem prejudicar o scroll */
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
/* vídeos: só carregam perto do ecrã e só tocam à vista */
const tocar=v=>{if(calmo)return;if(!v.src&&v.dataset.src)v.src=v.dataset.src;const p=v.play();p&&p.catch(()=>{})};
if(calmo)$$('video[autoplay]').forEach(v=>v.pause());
const vis=new Set(),io=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:i})=>{if(i&&!(v.dataset.so&&(v.dataset.so==='largo')!==largo.matches)){vis.add(v);tocar(v)}else{vis.delete(v);v.pause()}}),{rootMargin:'15% 0px'});
$$('video:not([data-cena])').forEach(v=>{v.muted=true;io.observe(v)});
/* poupança de energia no iPhone recusa o autoplay: tenta ao primeiro toque */
addEventListener('touchend',()=>vis.forEach(v=>v.paused&&tocar(v)),{once:true,passive:true});
/* scroll */
const topo=$('#topo'),barra=$('#barra'),rit=$('#ritual'),cena=$('.cena'),ps=$$('.passo'),lados=$$('.lado'),mar=$('#marcar');let at=0,pede=0;
const quadro=()=>{pede=0;const y=scrollY,h=innerHeight;topo.classList.toggle('cheio',y>h*.8);
 const m=mar.getBoundingClientRect();barra.classList.toggle('on',y>h*.8&&(m.top>h*.7||m.bottom<h*.2));
 if(largo.matches&&!calmo&&y<h*1.1)lados.forEach(l=>l.firstElementChild.style.transform=`translateY(${y*l.dataset.ritmo}px)`);
 window.cenaExtra&&cenaExtra(calmo);if(!rit)return;const r=rit.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-h)));cena.style.setProperty('--p',p.toFixed(3));
 const i=Math.min(ps.length-1,Math.floor(p*ps.length));if(i!==at){ps[at].classList.remove('on');ps[i].classList.add('on');at=i}};
const mov=()=>{if(!pede)pede=requestAnimationFrame(quadro)};addEventListener('scroll',mov,{passive:true});addEventListener('resize',mov);quadro();
/* aberto agora, na hora de Lisboa (dia sem informação: undefined; fechado: null) */
const cap=s=>s[0].toUpperCase()+s.slice(1);
const agora=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Lisbon'})),H=D.horario,pares=h=>h?h.reduce((r,v,i)=>i%2?r:[...r,[v,h[i+1]]],[]):[],hm=v=>`${Math.floor(v)}:${v%1?'30':'00'}`;
if($('#estado')){const n=agora(),d=n.getDay(),t=n.getHours()+n.getMinutes()/60,h=H[d],nm=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];let a,b;
 const P=pares(h),ab=P.find(x=>t>=x[0]&&t<x[1]),px=P.find(x=>t<x[0]);
 if(ab){a='Aberto agora';b=`até às ${hm(ab[1])}`}
 else if(px){a=px===P[0]?'Abre hoje':'Reabre hoje';b=`às ${hm(px[0])}`}
 else if(h===undefined){a=cap(nm[d]);b='confirma o horário por telefone'}
 else{let k=1;while(!H[(d+k)%7])k++;const x=(d+k)%7;a='Fechado agora';b=`abre ${k===1?'amanhã':nm[x]} às ${hm(H[x][0])}`}
 $('#estado').textContent=a;$('#estado-txt').textContent=b;const l=$(`dl [data-dia="${d}"]`);l&&l.classList.add('hoje')}
/* marcação (casas sem WhatsApp não têm formulário) */
if(!$('#q-servico'))return;
const S=$('#q-servico'),B=$('#q-barbeiro'),qd=$('#q-dia'),qh=$('#q-hora'),R=$('#resumo'),E=$('#enviar'),prem=new Set((D.premium||[]).map(p=>p[0]));let dia=null,hora=null;
const n0=agora(),dias=[];for(let k=0;dias.length<10;k++){const x=new Date(n0);x.setDate(x.getDate()+k);dias.push(x)}
const sem=x=>x.toLocaleDateString('pt-PT',{weekday:'short'}).replace('.',''),dm=x=>x.toLocaleDateString('pt-PT',{day:'numeric',month:'long'});
const horas=x=>{const h=H[x.getDay()];if(!h)return[];const r=[],hj=x.toDateString()===n0.toDateString(),t=n0.getHours()+n0.getMinutes()/60;for(const[i,f]of pares(h))for(let q=i;q<f;q+=.5)if(!hj||q>t+.5)r.push(hm(q));return r};
const botoes=(el,l,sel,f)=>{el.replaceChildren(...l.map(([v,html,off])=>{const b=document.createElement('button');b.type='button';b.innerHTML=html;b.disabled=!!off;b.setAttribute('aria-pressed',v===sel);b.onclick=()=>{$$('button',el).forEach(o=>o.setAttribute('aria-pressed',o===b));f(v)};return b}))};
const verHoras=()=>{const l=horas(dia);if(!l.includes(hora))hora=null;botoes(qh,l.map(h=>[h,h]),hora,h=>{hora=h;resumo()})};
const resumo=()=>{const s=S.value,b=B?B.value:'',q=dia&&hora?`${cap(sem(dia))}, ${dm(dia)}, às ${hora}`:null;
 R.textContent=q?`${s}${b?' com '+b:''}. ${q}.`.replace(/com o Alejandro com .*?\./,'com o Alejandro.'):`${s}. Falta escolher a hora.`;
 const sv=prem.has(s)||!b?s:`${s} com ${b}`;
 E.href='https://wa.me/'+D.whatsapp+'?text='+encodeURIComponent(q?`Olá! Queria marcar: ${sv}. ${q}. Têm vaga?`:`Olá! Queria marcar: ${sv}. Que horas têm livres?`)};
const serv=()=>{const p=prem.has(S.value);if(B){if(p)B.value=B.options[1].value;B.disabled=p}resumo()};
S.onchange=serv;if(B)B.onchange=resumo;
dia=dias.find(x=>horas(x).length);
botoes(qd,dias.map(x=>[x,`${cap(sem(x))}<small>${x.getDate()}/${x.getMonth()+1}${H[x.getDay()]===null?' fechado':''}</small>`,!horas(x).length]),dia,x=>{dia=x;verHoras();resumo()});verHoras();
$$('[data-servico]').forEach(a=>a.addEventListener('click',()=>{S.value=a.dataset.servico;serv()}));serv();
})();
