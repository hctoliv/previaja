import {Mesh,Group,PlaneGeometry,MeshBasicMaterial,MeshPhysicalMaterial,Plane,Vector3,PointLight,TextureLoader,SRGBColorSpace} from 'three';
import {estudio,quadro} from './estudio.js';
/* ouro líquido: escorre por cima de cada cena e, ao descer, deixa a seguinte à vista */
export async function monta(cv,fotos,pronto){
const o=estudio(cv,[[0,9,5,14,2,0xffe9b8,10],[-9,1,5,1.6,12,0xffffff,10],[9,0,5,1.6,12,0xffc860,9],[-3,2,12,1.6,8,0xfff4d8,3],[4,-1,12,5,1.2,0xffd98a,2.4],[0,-9,5,12,2,0x7a4a10,4]],0x1c1408,1.08);o.R.localClippingEnabled=true;
const NX=96,NY=70,G=new PlaneGeometry(1,1,NX,NY),pos=G.attributes.position,base=pos.array.slice(),cima=new Plane(new Vector3(0,-1,0),0),baixo=new Plane(new Vector3(0,1,0),0),ouro=new Mesh(G,new MeshPhysicalMaterial({color:0xe6ab3a,metalness:1,roughness:.14,clearcoat:.6,clippingPlanes:[cima,baixo]}));o.S.add(ouro);const lz=new PointLight(0xfff0cc,30,30,1.3);o.S.add(lz);
const tx=await new TextureLoader().loadAsync('m/logo.webp');tx.colorSpace=SRGBColorSpace;tx.anisotropy=4;const RZ=tx.image.width/tx.image.height,logo=new Group,LM=[];for(let i=0;i<7;i++){const m=new Mesh(new PlaneGeometry(RZ,1),new MeshBasicMaterial({map:tx,transparent:true,alphaTest:.35,toneMapped:false}));m.position.z=i*.008;m.material.color.setScalar(i<6?.28+i*.03:1.06);logo.add(m);LM.push(m)}o.S.add(logo);
const Q=fotos.map(f=>{const q=quadro(f.src,f.foco,null,0,pronto,f.video);q.luz(1);o.S.add(q);return q});let A=1,B=1;
const pausa=d=>{const i=Math.floor(d),f=d-i;return i+Math.min(1,Math.max(0,(f-.16)/.68))},pinga=(x,s)=>.5+.22*Math.sin(x*9.1+s)+.16*Math.sin(x*21.7+s*2.1)+.12*Math.sin(x*37+s*.7);
return{pinta(u,w,h,r,s,mx,my,t){const l=w>=900;if(o.tam(w,h)){A=r.w*o.px*(l?.96:1);B=r.h*o.px;Q.forEach(q=>q.caixa(A,B))}
const X=x=>(x-w/2)*o.px,Y=y=>(h/2-y)*o.px,k=Math.min(1,Math.max(0,(u-.08)/.45)),e=k*k*(3-2*k),m=(a,b)=>a+(b-a)*e,n=fotos.length,rx=X(r.x+r.w/2),ry=Y(r.y+r.h/2),vw=w*o.px,W=m(vw*1.06,A),cx=m(0,rx),tp=m(Y(l?74:66),ry+B/2),bt=m(-o.vh/2,ry-B/2),H=tp-bt;
const v=Math.min(n,u<1?Math.min(1,Math.max(0,(u-.06)/.9)):1+pausa(u-1)),b=Math.min(n-1,Math.floor(v)),f=v-b;
/* frente (F) e cauda (C) do ouro, de 0 em cima a 1 em baixo */
const ini=b===0,F0=ini?.10+.03*Math.sin(t*.5)*(1-k):-.42,ff=Math.min(1,f/.5),cc=Math.max(0,(f-.5)/.5),F=F0+(1.45-F0)*ff*ff*(3-2*ff),C=-.45+1.6*cc*cc*(3-2*cc)*1.0,am=ini?.16+.26*e:.42,se=b*2.3+1;
const p=pos.array;for(let i=0;i<p.length;i+=3){const x=base[i],q=.5-base[i+1],d=F+am*pinga(x*(l?1.5:1),se),a=C+am*pinga(x*(l?1.5:1)+4,se+3),L=Math.max(.0001,d-a),y=a+L*q,bo=Math.min(1,(1-q)*L*7),bc=Math.min(1,q*L*7),bx=Math.min(1,(.5-Math.abs(x))*22),es=Math.sqrt(Math.max(0,1-(1-bo)**2))*Math.sqrt(Math.max(0,1-(1-bc)**2))*(.45+.55*bx);p[i]=x*W;p[i+1]=-y*H;p[i+2]=es*.26+Math.sin(x*19+y*5+u*7+t*.5)*.032*es+Math.sin(y*13-x*7+u*11+t*.3)*.04*es+.10*es*pinga(x*(l?1.5:1),se)}pos.needsUpdate=true;G.computeVertexNormals();
ouro.visible=ini?f<1:f>0&&f<1;ouro.position.set(cx,tp,.05);cima.constant=tp;baixo.constant=-bt;
Q.forEach((q,i)=>{if(Math.abs(u-1-i)<2)q.carrega();if(Math.abs(u-1-i)<.7)q.filme();q.visible=f>.5?i===b:(i===b-1);if(v>=n)q.visible=i===n-1;q.position.set(rx,ry,0)});
const z=Math.min(1,u*2.3);logo.visible=z<1;logo.scale.setScalar(Math.min(s.w*o.px*.86/RZ,s.h*o.px*.8));logo.position.set(X(s.x+s.w/2),Y(s.y+s.h*.56),-.4-z*1.2);logo.rotation.set(my*.12,mx*.4+Math.sin(t*.6)*.16,0);LM.forEach((x,i)=>x.material.opacity=1);lz.position.set(cx-1+mx*3,tp-1,4);o.pinta()},get vivo(){return scrollY<innerHeight*.4}}}
