import {Points,BufferGeometry,Float32BufferAttribute,PointsMaterial,MeshPhysicalMaterial,PointLight,AdditiveBlending} from 'three';
import {estudio,letreiro,quadro} from './estudio.js';
export async function monta(cv,fotos,pronto){
const o=estudio(cv,[[0,9,4,16,3,0xffe2b0,7],[-9,1,6,2,13,0xffc06a,9],[9,2,5,1.4,12,0xffffff,6],[0,-9,5,14,2,0x2f8a56,3],[3,3,12,7,1,0xfff0d8,6],[-4,-1,12,1.2,8,0xffd9a0,4]],0x35291a,1.05);
const latao=new MeshPhysicalMaterial({color:0xd8a63c,metalness:1,roughness:.24,clearcoat:.35,clearcoatRoughness:.2}),mold=new MeshPhysicalMaterial({color:0xc8973a,metalness:1,roughness:.3});
const sinal=await letreiro('m/logo.svg',latao,{prof:.035,bisel:.0045});o.S.add(sinal);const luz=new PointLight(0xffb04d,40,30,1.6);o.S.add(luz);
const Q=fotos.map(f=>{const q=quadro(f.src,f.foco,mold,.045,pronto);o.S.add(q);return q});
const n=260,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*16;a[i*3+1]=(Math.random()-.5)*10;a[i*3+2]=-Math.random()*26+8}const po=new Points(new BufferGeometry().setAttribute('position',new Float32BufferAttribute(a,3)),new PointsMaterial({color:0xe2b55a,size:.035,transparent:true,opacity:.65,blending:AdditiveBlending,depthWrite:false}));o.S.add(po);
const pausa=d=>Math.sign(d)*Math.max(0,Math.abs(d)-.2)/.8;
return{pinta(u,w,h,r,s,mx,my){/* r: retângulo da foto em px; s: retângulo do letreiro */
if(o.tam(w,h))Q.forEach(q=>q.caixa(r.w*o.px,r.h*o.px));const X=x=>(x-w/2)*o.px,Y=y=>(h/2-y)*o.px;
const k=Math.min(1,Math.max(0,u)),e=k*k;sinal.visible=u<.98;const esc=Math.min(s.w*o.px/sinal.userData.w,s.h*o.px/sinal.userData.h);sinal.scale.setScalar(esc);
/* o letreiro vem ao encontro da câmara e passa-se por dentro do escudo */
const cx=X(s.x+s.w/2),cy=Y(s.y+s.h/2);sinal.position.set(cx*(1-e)+.0*e,cy*(1-e)-sinal.userData.h*esc*.24*e,e*10.6);sinal.rotation.set(my*.10+k*.12,mx*.28-.22+k*.22,0);
luz.position.set(cx+mx*4-1.5+k*3,cy+1.6-my*2,3.4);luz.intensity=30*(1-e);
Q.forEach((q,i)=>{const d=u-1-i,f=pausa(d);q.visible=d>-.93&&d<1.15;if(Math.abs(d)<2)q.carrega();if(!q.visible)return;const b=X(r.x+r.w/2),c=Y(r.y+r.h/2),l=w>=900;
if(f<=0){const t=-f;q.position.set(b*(1-t*.75),c*(1-t)+t*.4,-22*t*t);q.rotation.set(mx*0-my*.03,t*.7+mx*.05,0);q.luz(Math.max(0,1-t*1.15))}
else{q.position.set(l?b+f*f*6:b+f*1.2,l?c+f*.5:c+f*f*5,f*5.2);q.rotation.set(l?0:-f*.9,l?-f*1.15:f*.25,f*.06);q.luz(1)}});
po.position.z=(u*3)%8-2;po.rotation.z=u*.05;o.pinta()}}}
