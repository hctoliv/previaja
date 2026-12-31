import {Mesh,Group,BoxGeometry,PlaneGeometry,MeshBasicMaterial,MeshPhysicalMaterial,CanvasTexture,AdditiveBlending,Color,PointLight} from 'three';
import {estudio,letreiro,quadro} from './estudio.js';
export async function monta(cv,fotos,pronto){
const o=estudio(cv,[[0,9,3,12,1.2,0xffffff,12],[-8,0,5,1,14,0xffffff,11],[8,0,5,1,14,0xffffff,11],[0,-8,4,12,1,0xffffff,5],[0,4,12,8,.8,0xffffff,9],[-2.5,2,13,6,3,0xfff0cc,9],[3,-2,13,5,1.6,0xffe2a0,6]],0x18140c,1.08);o.R.autoClear=false;
const ouro=new MeshPhysicalMaterial({color:0xe0b03e,metalness:1,roughness:.2,clearcoat:.5,emissive:0x4a3006,emissiveIntensity:.6}),led=new MeshBasicMaterial({color:new Color(2.2,2.2,2.2),toneMapped:false}),mundo=new Group;o.S.add(mundo);
/* halo das molduras de luz */
const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.strokeStyle='#fff';g.lineWidth=3;g.shadowColor='#dfe8ff';for(const b of[10,22,40]){g.shadowBlur=b;g.strokeRect(48,48,160,160)}const ht=new CanvasTexture(c),halo=(op)=>new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:ht,transparent:true,opacity:op,blending:AdditiveBlending,depthWrite:false,toneMapped:false}));
const anel=()=>{const a=new Group,m=led.clone();for(let i=0;i<4;i++)a.add(new Mesh(new BoxGeometry(1,1,1),m));const h=halo(.55);a.add(h);a.caixa=(w,y,e)=>{[[0,y/2,w+e,e],[0,-y/2,w+e,e],[-w/2,0,e,y],[w/2,0,e,y]].forEach(([p,q,s,t],i)=>{a.children[i].position.set(p,q,0);a.children[i].scale.set(s,t,e)});h.scale.set(w*1.6,y*1.6,1)};a.luz=v=>{m.color.setScalar(2.2*v);h.material.opacity=.55*v};return a};
const AN=Array.from({length:9},()=>{const a=anel();mundo.add(a);return a});
const num=await letreiro('m/logo.svg',ouro,{prof:.07,bisel:.006});mundo.add(num);const lz=new PointLight(0xffffff,20,30,1.5);o.S.add(lz);
const Q=fotos.map(f=>{const q=quadro(f.src,f.foco,null,0,pronto,f.video),a=anel();q.add(a);q.anel=a;mundo.add(q);return q});
const chao=new Mesh(new PlaneGeometry(80,60),new MeshBasicMaterial({color:0x050505,transparent:true,opacity:.8}));chao.rotation.x=-Math.PI/2;
const N=fotos.length,pausa=d=>Math.sign(d)*Math.max(0,Math.abs(d)-.2)/.8;
return{pinta(u,w,h,r,s,mx,my){const l=w>=900,vw=o.vh*w/h;if(o.tam(w,h)){const A=l?.82:1,ph=r.h*A;Q.forEach(q=>{q.caixa(Math.min(r.w,ph*.8)*o.px,ph*o.px);q.anel.caixa(Math.min(r.w,ph*.8)*o.px+.1,ph*o.px+.1,.035)});AN.forEach(a=>a.caixa(vw*1.02,o.vh*1.0,.05))}
const X=x=>(x-w/2)*o.px,Y=y=>(h/2-y)*o.px,k=Math.min(1,Math.max(0,u)),e=k*k*k;
/* o túnel corre com a rolagem */
const pert=u<1||u>N?0:Math.max(0,Math.min(1,(Math.abs(u-Math.min(N,Math.max(1,Math.round(u))))-.18)/.26)),mov=u<1?1-Math.max(0,(u-.8)/.2)*.994:.006+.99*pert*pert,sr=(s.h*.98)/h+(1-(s.h*.98)/h)*e,sy=Y(s.y+s.h/2)*(1-e);AN.forEach((a,i)=>{const z=((i*4.6+u*9.2)%41.4)-32;a.position.set(mx*-.02*z,my*.015*z+(l?0:.25)*e+sy,z);a.scale.set(l?.62+.38*e:1,sr,1);const f=Math.min(1,(z+32)/22);a.luz(f*f*(z>5?Math.max(0,1-(z-5)/3):1)*(l?.75:.6)*mov);a.visible=z<.5+e*9});
const esc=Math.min(s.w*o.px/num.userData.w,s.h*o.px/num.userData.h)*.94;num.visible=u<1;num.scale.setScalar(esc);num.position.set(X(s.x+s.w/2)*(1-e),Y(s.y+s.h/2)*(1-e)+num.userData.h*esc*.2*e,e*11);num.rotation.set(my*.12,mx*.4-.28+k*k*6.28,0);lz.position.set(mx*4,2,6);
Q.forEach((q,i)=>{const d=u-1-i,f=pausa(d);q.visible=d>-.95&&d<1.1;if(Math.abs(d)<2)q.carrega();if(!q.visible)return;if(Math.abs(d)<.6)q.filme();const b=X(r.x+r.w/2),y=Y(r.y+r.h*(l?.42:.5));
if(f<=0){const t=-f;q.position.set(b*(1-t),y*(1-t),-30*t*t);q.rotation.set(my*.03,mx*.07-t*.25,0);const v=Math.max(0,1-t*1.1);q.luz(v);q.anel.luz(v)}else{q.position.set(b+(l?f*f*5:0),y+(l?0:f*f*4),f*7);q.rotation.set(0,l?-f*.8:0,0);q.luz(1);q.anel.luz(1)}});
const F=Y(r.y+r.h)+.02;o.R.clear();
if(l){/* chão espelhado */mundo.scale.y=-1;mundo.position.y=2*F;o.pinta();mundo.scale.y=1;mundo.position.y=0;chao.material.opacity=1-.2*e;chao.position.set(0,F,-18);o.S.add(chao);mundo.visible=false;o.R.clearDepth();o.pinta();mundo.visible=true;o.S.remove(chao);o.R.clearDepth()}
o.pinta()}}}
