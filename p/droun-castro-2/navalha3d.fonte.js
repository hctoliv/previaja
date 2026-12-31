import {WebGLRenderer,Scene,PerspectiveCamera,Group,BufferGeometry,Float32BufferAttribute,Mesh,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,CylinderGeometry,PlaneGeometry,BoxGeometry,PMREMGenerator,DirectionalLight,TextureLoader,SRGBColorSpace,ACESFilmicToneMapping,DoubleSide,BackSide,Color} from 'three';
export function monta(cv,logo){
const R=new WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const S=new Scene,C=new PerspectiveCamera(30,1,.1,60);
/* estúdio: caixas de luz que se refletem no aço */
{const e=new Scene,bx=(x,y,z,w,h,c,i)=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({color:new Color(c).multiplyScalar(i),side:DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
e.add(new Mesh(new BoxGeometry(30,30,30),new MeshBasicMaterial({color:0x3c3c44,side:BackSide})));
bx(0,9,3,14,3,0xffffff,9);bx(-9,2,5,1.6,12,0xffffff,8);bx(9,3,4,3,10,0xffd200,5);bx(3,-9,4,12,2,0xffffff,2.4);bx(-4,4,10,5,1.2,0xffffff,7);bx(5,0,11,1,9,0xffffff,4);bx(-2,1,12,16,7,0xffffff,1.5);bx(0,3,-10,16,5,0x8893a8,1.6);
const p=new PMREMGenerator(R);S.environment=p.fromScene(e,.025).texture;p.dispose()}
const L=new DirectionalLight(0xffffff,2.2);L.position.set(-3,6,6);S.add(L);
const aco=new MeshPhysicalMaterial({envMapIntensity:1.55,side:DoubleSide,color:0xd9dce2,metalness:1,roughness:.17,clearcoat:.4,clearcoatRoughness:.1}),osso=new MeshPhysicalMaterial({side:DoubleSide,color:0x070708,metalness:.05,roughness:.22,clearcoat:1,clearcoatRoughness:.05}),ouro=new MeshStandardMaterial({color:0xfdd600,metalness:.85,roughness:.22});
/* folha em grelha: contorno em cima e em baixo, relevo por função */
const itp=(P,x)=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const a=P[i-1],b=P[i],t=(x-a[0])/(b[0]-a[0]||1),q=(P[i-2]||a)[1],r=(P[i+1]||b)[1];return .5*(2*a[1]+(b[1]-q)*t+(2*q-5*a[1]+4*b[1]-r)*t*t+(3*a[1]-q-3*b[1]+r)*t*t*t)}return P[P.length-1][1]};
const folha=(x0,x1,cima,baixo,z,nu,nv,mat)=>{const p=[],ix=[];for(let i=0;i<=nu;i++){const k=i/nu,u=x0+(x1-x0)*(.5-.5*Math.cos(k*Math.PI)),a=cima(u),b=baixo(u);for(let j=0;j<=nv;j++){const v=.5-.5*Math.cos(j/nv*Math.PI);p.push(u,b+(a-b)*v,z(v,u))}}
for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}const g=new BufferGeometry;g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return new Mesh(g,mat)};
const lam=new Group;
/* lâmina côncava: lombo grosso, fio fino, ponta redonda */
{const c=x=>.24-.30*Math.pow(Math.max(0,(x-3.42)/.40),2.6),b=x=>-.56+.30*Math.pow(Math.max(0,(x-3.42)/.40),2.6)+.44*Math.pow(Math.max(0,(1.16-x)/.26),1.8),z=v=>.006+.085*Math.pow(v,2.3);[1,-1].forEach(s=>lam.add(folha(.92,3.80,c,b,v=>s*(v>.97?z(.97)*(1-v)/.03:z(v)),90,40,aco)))}
/* espiga e cauda */
{const c=x=>itp([[-1.45,.44],[-1.3,.36],[-1.0,.17],[-.5,.11],[0,.15],[.5,.18],[1.0,.235]],x),b=x=>itp([[-1.45,.36],[-1.3,.17],[-1.0,-.02],[-.5,-.10],[0,-.13],[.5,-.11],[1.0,-.09]],x);[1,-1].forEach(s=>lam.add(folha(-1.45,1.0,c,b,v=>s*.062*Math.pow(Math.max(0,1-Math.pow(2*v-1,4)),.5),60,18,aco)))}
new TextureLoader().load(logo,t=>{t.colorSpace=SRGBColorSpace;t.anisotropy=8;const h=.54,w=h*t.image.width/t.image.height;[1,-1].forEach(s=>{const G=new PlaneGeometry(w,h,1,24),q=G.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,.012+.085*Math.pow(Math.max(0,(q.getY(i)-.2+.56)/.8),2.3));const m=new Mesh(G,new MeshStandardMaterial({map:t,transparent:true,roughness:.5,metalness:0,polygonOffset:true,polygonOffsetFactor:-4}));m.position.set(2.35,-.2,0);if(s<0)m.rotation.y=Math.PI;lam.add(m)});ped()});
/* cabo: duas talas pretas curvas, com pinos amarelos */
const cabo=new Group;{const c=x=>itp([[-.24,.02],[-.18,.14],[-.02,.20],[.4,.17],[1.2,.08],[2.2,.05],[3.2,.13],[3.9,.30],[4.08,.27],[4.18,.10]],x),b=x=>itp([[-.24,-.02],[-.18,-.13],[-.02,-.19],[.4,-.25],[1.2,-.41],[2.2,-.49],[3.2,-.45],[3.9,-.30],[4.08,-.18],[4.18,.04]],x);
[1,-1].forEach(s=>{const f=(q)=>folha(-.24,4.18,c,b,(v,x)=>s*(.10+q*.105*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*v-1),2.6)),.62)*Math.min(1,Math.pow((x+.24)/.25,.5),Math.pow((4.18-x)/.3,.5))),100,26,osso);cabo.add(f(1),f(0))})}
[[0,0,.10],[3.72,0,.085]].forEach(([x,y,r])=>{const m=new Mesh(new CylinderGeometry(r,r,.43,32),ouro);m.rotation.x=Math.PI/2;m.position.set(x,y,0);cabo.add(m)});
{const m=new Mesh(new BoxGeometry(.34,.44,.18),ouro);m.position.set(3.88,-.01,0);cabo.add(m)}
const N=new Group,E=new Group;E.add(lam,cabo);E.position.x=-1.9;N.add(E);S.add(N);
let W=0,H=0,e={ab:0,x:0,y:0,rx:0,ry:0,rz:0,s:1},pend=0;const pinta=()=>{pend=0;if(!W)return;lam.rotation.z=e.ab;N.position.set(e.x,e.y,0);N.rotation.set(e.rx,e.ry,e.rz);N.scale.setScalar(e.s);E.position.x=-1.9+Math.min(1,e.ab/2.6)*1.7;R.render(S,C)},ped=()=>{if(!pend)pend=requestAnimationFrame(pinta)};
return{get vh(){return 2*C.position.z*Math.tan(Math.PI/12)},tam(w,h){if(w===W&&h===H)return;W=w;H=h;R.setPixelRatio(Math.min(innerWidth<900?1.75:2,devicePixelRatio||1));R.setSize(w,h,false);C.aspect=w/h;const larg=6.2;C.position.z=Math.max(larg/2/Math.tan(15*Math.PI/180)/C.aspect,8.2);C.updateProjectionMatrix();ped()},pose(n){Object.assign(e,n);ped()}}}
