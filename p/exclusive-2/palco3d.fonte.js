import {Mesh,Group,Shape,Path,ShapeGeometry,ExtrudeGeometry,MeshBasicMaterial,MeshPhysicalMaterial,CanvasTexture,SRGBColorSpace,FrontSide,PointLight} from 'three';
import {estudio,letreiro,quadro} from './estudio.js';
/* o escudo da casa em ouro maciço: roda sobre si e cada face traz uma cena */
export async function monta(cv,fotos,pronto){
const o=estudio(cv,[[0,9,4,12,2,0xffffff,11],[-9,0,5,2,12,0xffe2a0,10],[9,0,5,2,12,0xffffff,8],[0,-9,4,12,1,0xf0bf55,5],[-1,2,13,7,2.5,0xfff2d6,2.6]],0x141824,1.06);
const ouro=new MeshPhysicalMaterial({color:0xecb244,metalness:1,roughness:.17,clearcoat:.5}),corte=(k,P=Shape)=>{const s=new P,a=.5*k,t=.5*k;s.moveTo(0,t);s.quadraticCurveTo(a*.55,t*.93,a*.96,t*.80);s.bezierCurveTo(a*1.02,t*.1,a*.98,-t*.52,0,-t);s.bezierCurveTo(-a*.98,-t*.52,-a*1.02,t*.1,-a*.96,t*.80);s.quadraticCurveTo(-a*.55,t*.93,0,t);return s};
const aro=(e,i,d)=>{const s=corte(e);s.holes.push(corte(i,Path));const g=new ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.008,bevelSize:.006,bevelSegments:3,curveSegments:48});g.translate(0,0,-d/2);return new Mesh(g,ouro)};
const esc=new Group;esc.add(aro(1.0,.945,.07),aro(.925,.91,.045));o.S.add(esc);
const face=new ShapeGeometry(corte(.95),48),uv=face.attributes.uv,ps=face.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i)+.5,ps.getY(i)+.5);const V=[0,1].map(()=>new MeshBasicMaterial({toneMapped:false,side:FrontSide})),fa=new Mesh(face,V[0]),tr=new Mesh(face,V[1]);fa.position.z=.004;tr.position.z=-.004;tr.rotation.y=Math.PI;esc.add(fa,tr);
const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),gd=g.createRadialGradient(256,200,20,256,256,340);gd.addColorStop(0,'#1d2a4c');gd.addColorStop(1,'#0a0f1e');g.fillStyle=gd;g.fillRect(0,0,512,512);const az=new CanvasTexture(c);az.colorSpace=SRGBColorSpace;
const lg=await letreiro('m/logo.svg',new MeshPhysicalMaterial({color:0xf6c564,metalness:.55,roughness:.34,emissive:0xd9962a,emissiveIntensity:.42,clearcoat:.4}),{prof:.03,bisel:.003}),em=new Group;em.add(lg);esc.add(em);const lz=new PointLight(0xffe9c0,22,30,1.4);o.S.add(lz);
const Q=fotos.map(f=>{const q=quadro(f.src,f.foco,null,0,pronto,f.video);q.luz(1);return q});let A=1,B=1;
const pausa=d=>{const i=Math.floor(d),f=d-i,t=Math.min(1,Math.max(0,(f-.2)/.6));return i+t*t*(3-2*t)},mapa=k=>k<=0?az:Q[k-1]&&Q[k-1].mt.map;
return{pinta(u,w,h,r,s,mx,my,t){const l=w>=900;if(o.tam(w,h)){B=r.h*o.px*(l?1.02:1);A=Math.min(r.w*o.px*.98,B*(l?.88:.96));Q.forEach(q=>q.caixa(A,B))}
const X=x=>(x-w/2)*o.px,Y=y=>(h/2-y)*o.px,k=Math.min(1,Math.max(0,u/.8)),e=k*k*(3-2*k),m=(a,b)=>a+(b-a)*e,n=fotos.length,es=Math.min(s.w*o.px/A,s.h*o.px/B)*.97;
const q=Math.min(1,Math.max(0,(u-.12)/.82)),v=Math.min(n,u<1?q*q*(3-2*q):1+pausa(u-1)),b=Math.min(n-1,Math.floor(v)),f=v-b,mov=Math.sin(f*Math.PI);Q.forEach((x,i)=>{if(Math.abs(u-1-i)<2)x.carrega();if(Math.abs(u-1-i)<.7)x.filme()});
[b,b+1].forEach(i=>{const M=V[i%2],T=mapa(i);if(M.map!==T){M.map=T||null;M.needsUpdate=true}M.color.setScalar(T?1-.45*mov:.05)});em.visible=b===0&&f<.55;em.position.z=.02;em.scale.set(.72/lg.userData.h*(B/A),.72/lg.userData.h,1);em.position.y=.015;
const z=1-mov*.16;esc.scale.set(m(A*es,A)*z,m(B*es,B)*z,m(B*es,B)*z);esc.position.set(m(X(s.x+s.w/2),X(r.x+r.w/2)),m(Y(s.y+s.h/2),Y(r.y+r.h/2)),mov*1.2);esc.rotation.set(my*.07+mov*.18,v*Math.PI+mx*m(.3,.07)+(1-e)*Math.sin(t*.6)*.30,mov*.08);lz.position.set(esc.position.x+mx*3-1.5,esc.position.y+2.5,5);o.pinta()},get vivo(){return scrollY<innerHeight*.6}}}
