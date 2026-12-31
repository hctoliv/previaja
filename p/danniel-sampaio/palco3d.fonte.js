import {Mesh,Group,PlaneGeometry,BufferAttribute,MeshBasicMaterial,MeshPhysicalMaterial,Plane,Vector3,PointLight,Color} from 'three';
import {estudio,letreiro,quadro} from './estudio.js';
/* a chapa ondulada da casa corre pelo ecrã como uma porta e deixa a cena seguinte atrás dela */
export async function monta(cv,fotos,pronto){
const o=estudio(cv,[[0,9,5,14,2,0xffffff,8],[-9,1,5,1.6,12,0xffffff,10],[9,0,5,1.6,12,0xdcefff,9],[-3,0,12,1.4,9,0xffffff,3.4],[4,1,12,1,9,0xd8ff9a,2]],0x23282b,1.05);o.R.localClippingEnabled=true;
const NX=260,G=new PlaneGeometry(1,1,NX,1),pos=G.attributes.position,cor=new BufferAttribute(new Float32Array(pos.count*3),3);G.setAttribute('color',cor);const base=pos.array.slice(),gr=new Group;o.S.add(gr);
const pd=new Plane(new Vector3(-1,0,0),0),pe=new Plane(new Vector3(1,0,0),0),p1=new Plane(new Vector3(-1,0,0),0),p2=new Plane(new Vector3(1,0,0),0);
const V=[pd,pe].map(p=>{const m=new Mesh(G,new MeshBasicMaterial({vertexColors:true,toneMapped:false,clippingPlanes:[p]}));gr.add(m);return m}),metal=new Mesh(G,new MeshPhysicalMaterial({color:0xaeb8bc,metalness:1,roughness:.27,clippingPlanes:[p1,p2]}));metal.position.z=.012;gr.add(metal);
const nome=await letreiro('m/logo3d.svg',new MeshPhysicalMaterial({color:0x0b0d0e,metalness:.35,roughness:.3,clearcoat:.8}),{prof:.018,bisel:.0012});const N=new Group;N.add(nome);o.S.add(N);const lz=new PointLight(0xffffff,20,30,1.4);o.S.add(lz);
const Q=fotos.map(f=>{const q=quadro(f.src,f.foco,null,0,pronto,f.video);q.luz(1);return q});let A=1,B=1;
const pausa=d=>{const i=Math.floor(d),f=d-i,t=Math.min(1,Math.max(0,(f-.2)/.6));return i+t*t*(3-2*t)};
return{pinta(u,w,h,r,s,mx,my){const l=w>=900;if(o.tam(w,h)){A=r.w*o.px*(l?.96:1);B=r.h*o.px;Q.forEach(q=>q.caixa(A,B))}
const X=x=>(x-w/2)*o.px,Y=y=>(h/2-y)*o.px,k=Math.min(1,Math.max(0,u/.5)),e=k*k*(3-2*k),m=(a,b)=>a+(b-a)*e,sx=X(s.x+s.w/2),sy=Y(s.y+s.h/2),n=fotos.length;
const v=Math.min(n,u<1?Math.min(1,Math.max(0,(u-.34)/.62)):1+pausa(u-1)),b=Math.min(n-1,Math.floor(v)),f=v-b,W=m(s.w*o.px,A),H=m(s.h*o.px*.96,B),cx=m(sx,X(r.x+r.w/2)),cy=m(sy,Y(r.y+r.h/2));
Q.forEach((q,i)=>{if(Math.abs(u-1-i)<2)q.carrega();if(Math.abs(u-1-i)<.7)q.filme()});
/* faixa de chapa: entra à esquerda, sai à direita; na abertura cobre tudo */
const L=.34,ini=b===0,fr=ini?-.5+f*1.02:-.5-L+f*(1+L),fim=ini?.6:fr+L,mov=ini?1:Math.sin(f*Math.PI),nr=l?13:9,p=pos.array,c=cor.array,ax=W/nr*.17;
for(let i=0;i<p.length;i+=3){const x=base[i],d=x<fr?fr-x:x>fim?x-fim:0,a=ini?(x<fr?Math.exp(-d*9):1):mov*Math.exp(-d*8),fa=x*nr*Math.PI*2;p[i]=x*W;p[i+1]=base[i+1]*H;p[i+2]=Math.sin(fa)*ax*a;const sl=Math.cos(fa)*a,z=Math.max(.12,1-.55*Math.abs(sl)+.35*Math.max(0,-sl)*a);c[i]=c[i+1]=c[i+2]=z}pos.needsUpdate=true;cor.needsUpdate=true;G.computeVertexNormals();
const ry=ini?m(-.26,0)+mx*m(.16,.04):mx*.04-mov*.12;gr.position.set(cx,cy,0);gr.rotation.set(m(.03,0)+my*.04,ry,0);const wx=x=>cx+x*W*Math.cos(ry),set=(P,x)=>{P.constant=P.normal.x<0?wx(x):-wx(x)};set(pd,f<=0&&!ini?-9:fr+.02);set(pe,f<=0&&!ini?-9:fim-.02);set(p1,fim);set(p2,fr);metal.visible=ini?f<1:f>0&&f<1;
[b,b-1].forEach((i,j)=>{const M=V[j].material,T=Q[i]&&Q[i].mt.map;if(M.map!==T){M.map=T||null;M.needsUpdate=true}M.color.setScalar(T?1:.05)});V[0].visible=f>0;V[1].visible=!ini;
const g=Math.min(1,u*2.3);N.visible=g<1;N.scale.setScalar(Math.min(s.w*o.px*(l?.74:.9),s.h*o.px*2.4));N.position.set(sx,sy,.75+g*g*g*9);N.rotation.set(my*.1,-.2+mx*.28+g*g*.9,0);lz.position.set(sx-2+mx*3,sy+2.5,4.5);o.pinta()}}}
