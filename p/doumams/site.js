{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));

/* tarifs : [nom, minutes, prix] */
const TARIFS=[['Coupes',[['Coupe homme',30,20],['Coupe femme',45,20],['Coupe enfant',25,15]]],['Barbe',[['Coupe + barbe',50,25],['Taille de barbe',20,10]]],['Locks et tresses',[['Retwist locks',90,35],['Retwist + coupe',120,45],['Barrel twist',60,35],['Nattes collées',90,30],['Vanilles',90,30]]]];
const duree=m=>m<60?`${m} min`:`${Math.floor(m/60)}h${m%60||''}`,tout=TARIFS.flatMap(g=>g[1]);
$('#listes').innerHTML=TARIFS.map(([g,l])=>`<div><h3>${g}</h3>${l.map(([n,m,p])=>`<a href="#reserver" data-p="${n}">${n}<small>${duree(m)}</small><strong>${p} €</strong></a>`).join('')}</div>`).join('');
$('#presta').innerHTML=TARIFS.map(([g,l])=>`<optgroup label="${g}">${l.map(([n,m,p])=>`<option value="${n}">${n}, ${p} €</option>`).join('')}</optgroup>`).join('');

/* galerie */
const PHOTOS=[['nattes2','Nattes collées avec dessin'],['locks2','Locks attachées et nuque dégradée'],['coupe-22','Locks courtes, contour net et barbe'],['locks1','Locks travaillées, vues de l’arrière'],['coupe-23','Nattes collées, dégradé et barbe'],['coupe-16','Coupe afro, dégradé et barbe'],['coupe-11','Dégradé net et moustache'],['coupe-26','Coupe afro et contour'],['coupe-24','Coupe courte et contour']];
const bande=$('#bande'),loupe=$('#loupe');let vue=0;
bande.innerHTML=PHOTOS.slice(2).map(([f,a],i)=>`<figure><button data-v="${i+2}"><img src="m/${f}.webp" alt="${a}" loading="lazy"></button></figure>`).join('');
const glisse=d=>bande.scrollBy({left:d*(bande.firstElementChild.offsetWidth+12)*(innerWidth>960?2:1),behavior:'smooth'});
$('#avant').onclick=()=>glisse(-1);$('#apres').onclick=()=>glisse(1);
bande.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();glisse(d)}};
const montre=i=>{vue=(i+PHOTOS.length)%PHOTOS.length;const im=loupe.querySelector('img');im.src=`m/${PHOTOS[vue][0]}.webp`;im.alt=PHOTOS[vue][1]};
$$('[data-v]').forEach(b=>b.onclick=()=>{montre(+b.dataset.v);loupe.showModal()});
loupe.onclick=e=>{const d=e.target.dataset.d;if(d==='0'||e.target===loupe)loupe.close();else if(d)montre(vue+ +d)};
loupe.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)montre(vue+d)};

/* en-tête et barre du bas */
const quadro=()=>{const y=scrollY,r=$('#reserver').getBoundingClientRect();$('#haut').classList.toggle('plein',y>40);$('#barre').classList.toggle('on',y>innerHeight*.8&&(r.top>innerHeight*.7||r.bottom<innerHeight*.3))};
addEventListener('scroll',quadro,{passive:true});addEventListener('resize',quadro);quadro();

/* heure de Cergy ; mardi fermé */
const paris=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Paris'})),h0=paris.getHours()+paris.getMinutes()/60,FERME=2,OUVRE=10,FIN=21;
const ouvert=paris.getDay()!==FERME&&h0>=OUVRE&&h0<FIN;
{const demain=(paris.getDay()+1)%7;$('#etat').textContent=ouvert?'Ouvert en ce moment':paris.getDay()!==FERME&&h0<OUVRE?'Ouvre aujourd’hui à 10h':demain===FERME?'Fermé, ouvre mercredi à 10h':'Fermé, ouvre demain à 10h'}

/* demande de rendez-vous */
const P=$('#presta'),J=$('#jours'),H=$('#heures'),N=$('#nom');let jour=null,heure=null;
const JOURS=Array.from({length:14},(_,k)=>{const d=new Date(paris);d.setHours(12,0,0,0);d.setDate(d.getDate()+k);return d});
const lib=v=>`${Math.floor(v)}h${v%1?'30':''}`,sel=()=>tout.find(t=>t[0]===P.value);
const libres=d=>{const r=[];if(d.getDay()===FERME)return r;for(let v=OUVRE;v+sel()[1]/60<=FIN;v+=.5)if(d!==JOURS[0]||v>h0+.5)r.push(v);return r};
const bouton=(html,actif,off,f)=>{const b=document.createElement('button');b.type='button';b.innerHTML=html;b.disabled=off;b.setAttribute('aria-pressed',actif);b.onclick=f;return b};
const dessine=()=>{
 if(!jour||!libres(jour).length)jour=JOURS.find(d=>libres(d).length);
 const l=libres(jour);if(!l.includes(heure))heure=null;
 const gx=J.scrollLeft,hx=H.scrollLeft,foyer=document.activeElement,boite=foyer&&foyer.parentElement,rang=boite===J||boite===H?[...boite.children].indexOf(foyer):-1;
 J.replaceChildren(...JOURS.map(d=>{const f=d.getDay()===FERME;return bouton(`${d.toLocaleDateString('fr-FR',{weekday:'short'}).replace('.','')} ${d.getDate()}<small>${f?'fermé':d.toLocaleDateString('fr-FR',{month:'short'})}</small>`,d===jour,!libres(d).length,()=>{jour=d;dessine()})}));
 H.replaceChildren(...l.map(v=>bouton(lib(v),v===heure,false,()=>{heure=v;dessine()})));
 J.scrollLeft=gx;H.scrollLeft=hx;if(rang>=0)boite.children[rang]?.focus({preventScroll:true});
 const s=sel(),q=jour.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}),ok=heure!==null;
 $('#resume').textContent=`${s[0]}, ${duree(s[1])}, ${s[2]} €. ${ok?`${q[0].toUpperCase()+q.slice(1)} à ${lib(heure)}.`:'Choisissez une heure.'}`;
 const nom=N.value.trim(),t=encodeURIComponent(`Bonjour, je voudrais réserver : ${s[0]} (${s[2]} €), ${q} à ${ok?lib(heure):''}.${nom?` Au nom de ${nom}.`:''} Est-ce possible ? Merci.`);
 $('#sms').href=`sms:+33744102854?&body=${t}`;$('#mail').href=`mailto:doumamsbarber95@gmail.com?subject=${encodeURIComponent('Demande de rendez-vous')}&body=${t}`;
 [$('#sms'),$('#mail')].forEach(a=>{a.classList.toggle('off',!ok);a.setAttribute('aria-disabled',!ok)});
};
[$('#sms'),$('#mail')].forEach(a=>a.addEventListener('click',e=>{if(heure===null){e.preventDefault();H.scrollIntoView({block:'center',behavior:'smooth'});H.firstElementChild?.focus({preventScroll:true})}}));
$('#form').onsubmit=e=>e.preventDefault();P.onchange=dessine;N.oninput=dessine;
$$('[data-p]').forEach(a=>a.addEventListener('click',()=>{P.value=a.dataset.p;dessine()}));dessine();
}
