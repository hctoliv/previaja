import {Mesh,Group,PlaneGeometry,MeshPhysicalMaterial,CanvasTexture,SRGBColorSpace,DoubleSide,PointLight} from 'three';
import {estudio,letreiro,quadro} from './estudio.js';
/* a capa às riscas da casa, em pano: tapa o ecrã, sacode e deixa a cena seguinte à vista */
export async function monta(cv,fotos,pronto){
const o=estudio(cv,[[0,9,5,14,3,0xffffff,8],[-9,2,5,2.5,12,0xfff1da,9],[9,0,6,2,12,0xffffff,4],[0,0,13,6,3,0xffffff,1.2]],0x4a4640,1);
const c=document.createElement('canvas');c.width=1024;c.height=64;const g=c.getContext('2d');g.fillStyle='#f4f1e8';g.fillRect(0,0,1024,64);for(let i=0;i<14;i++){const x=i*73.14;g.fillStyle='#1c6b4d';g.fillRect(x+6,0,40,64);g.fillStyle='#2b8a66';g.fillRect(x+12,0,3,64);g.fillRect(x+36,0,3,64);g.fillStyle='#9cc7b2';g.fillRect(x+54,0,4,64)}
const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;const NX=46,NY=34,G=new PlaneGeometry(1,1,NX,NY),base=G.attributes.position.array.slice(),pano=new Mesh(G,new MeshPhysicalMaterial({map:t,roughness:.62,sheen:.6,sheenRoughness:.5,side:DoubleSide,envMapIntensity:.8}));o.S.add(pano);
const nome=await letreiro('m/logo.svg',new MeshPhysicalMaterial({color:0x15120f,roughness:.3,metalness:.35,clearcoat:.7}),{prof:.016,bisel:.0014});const N=new Group;N.add(nome);o.S.add(N);const lz=new PointLight(0xfff0d8,26,30,1.4);o.S.add(lz);
const Q=fotos.map(f=>{const q=quadro(f.src,f.foco,null,0,pronto,f.video);q.luz(1);o.S.add(q);return q});let A=1,B=1;
const onda=(T,amp,vento,franze)=>{const p=G.attributes.position.array;for(let i=0;i<p.length;i+=3){const x=base[i],y=base[i+1],q=.5-y;p[i]=x*(1-franze*(.35+.5*Math.cos(y*3)))+Math.sin(y*5+T*1.3)*.012*amp;p[i+1]=y+Math.cos(x*7+T)*.012*amp-franze*.12*x*x;p[i+2]=(Math.sin(x*15+y*2.4+T*1.5)*.030+Math.sin(x*6.5-y*4+T*.9)*.055)*amp*(.45+q*.75)+Math.sin(x*22+T)*.03*franze+vento*q*q*.5}G.attributes.position.needsUpdate=true;G.computeVertexNormals()};
return{pinta(u,w,h,r,s,mx,my,T){const l=w>=900;if(o.tam(w,h)){A=r.w*o.px*(l?.96:1);B=r.h*o.px;Q.forEach(q=>q.caixa(A,B))}
const X=x=>(x-w/2)*o.px,Y=y=>(h/2-y)*o.px,sx=X(s.x+s.w/2),sy=Y(s.y+s.h/2),cx=X(r.x+r.w/2),cy=Y(r.y+r.h/2),n=fotos.length;
/* fase da capa: -1 fora, 0 tapa tudo, 1 já saiu */
let fa,ci=0;if(u<1)fa=Math.max(0,(u-.3)/.62);else{const d=u-1,i=Math.floor(d),f=d-i;ci=i+(f>.5?1:0);fa=i>=n-1?1:f<.5?-1+Math.max(0,(f-.2)/.3):(f-.5)/.3;if(f<.2&&i<n-1)fa=-1;ci=Math.min(n-1,ci)}
Q.forEach((q,i)=>{if(Math.abs(u-1-i)<2)q.carrega();if(Math.abs(u-1-i)<.7)q.filme();q.visible=i===ci&&u>.3;q.position.set(cx,cy,0);const z=u<1?1.06-.06*Math.min(1,Math.max(0,(u-.3)/.7)):1+.05*Math.max(0,1-Math.abs(fa))*(Math.abs(fa)<1?1:0);q.scale.setScalar(z);q.luz(u<1?Math.min(1,Math.max(0,(u-.3)/.35)):1)});
const k=Math.min(1,Math.max(0,u/.4)),e=k*k*(3-2*k),m=(a,b)=>a+(b-a)*e,CW=m(s.w*o.px*(l?.98:1.1),A*1.12),CH=m(s.h*o.px*(l?.9:.9),B*(l?1.22:1.06)),a=Math.min(1,Math.abs(fa));pano.visible=a<1&&fa>-1;
if(pano.visible){const q=a*a*(1.6-.6*a);pano.scale.set(CW,CH,Math.max(CW,CH)*.8);const cX=m(sx,cx),cY=m(sy,cy);if(fa<=0)pano.position.set(cX+q*(w*o.px*.5+CW*.75),cY-q*CH*.12,.9);else pano.position.set(cX+q*CW*(l?.35:.22),cY+q*(h*o.px*.55+CH*.7),.9+q*1.5);pano.rotation.set(fa>0?-q*.9:my*.05,mx*.10+(fa<0?-q*.5:0),(fa>0?-.55:.25)*q);onda(T*1.25+u*9,1+a*1.2,fa>0?a*1.4:-a*.5,a*.45)}
const g=Math.min(1,u*2.4);N.visible=g<1;N.scale.setScalar(Math.min(s.w*o.px*(l?.68:.8),s.h*o.px*3.2));N.position.set(sx,sy,1.75+g*g*g*8);N.rotation.set(my*.1-.04,mx*.3+Math.sin(T*.6)*.10-g*g*.9,0);lz.position.set(sx-3+mx*2,sy+3,5.5);o.pinta()},get vivo(){return scrollY<innerHeight*.9||pano.visible}}}
