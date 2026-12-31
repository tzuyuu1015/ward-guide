const GUIDE=(()=>{const W=WARD,esc=W.esc,NAME={lf:'電梯',ex:'安全梯'};
const find=(room,to)=>{const r=W.rooms.find(r=>r.n==room),L=to=='lf'?W.lifts:to=='ex'?W.stairs:null,t=L?W.near(r,L)[0]:W.places.find(p=>p.id==to);return{r,t,name:NAME[to]||t.name,L}};
const col=to=>to=='ex'?'#e5932a':'#e5932a';
const D=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const side=(a,b,c)=>{const k=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);return k>1?'右':k<-1?'左':''};
function walk(room,to){const{r,t,L}=find(room,to),w=W.way(r,t).pts.slice();let face=w[w.length-1];w[0]=[r.door[0]+r.out[0]*3,r.door[1]+r.out[1]*3];
 if(!L)w.pop();else{const a=w[w.length-2],b=w[w.length-1],d=D(a,b),k=Math.max(0,d-26)/d;w[w.length-1]=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
 return{p:w,face}}
function steps(room,to,nm=n=>n){const{r,t,name,L}=find(room,to),{p,face}=walk(room,to),o=[];let d=0;const all=[...p,face];
 for(let i=0;i<p.length;i++){if(i){const a=p[i-1],b=p[i],h=Math.abs(a[1]-b[1])<1;
   const pass=W.rooms.filter(q=>q.n!=r.n&&!(L&&(a[0]<150||a[0]>505))&&(h?Math.abs(q.door[1]-a[1])<30&&q.out[1]&&q.door[0]>Math.min(a[0],b[0])-2&&q.door[0]<Math.max(a[0],b[0])+2:Math.abs(q.door[0]-a[0])<30&&q.out[0]&&q.door[1]>Math.min(a[1],b[1])-2&&q.door[1]<Math.max(a[1],b[1])+2)).sort((x,y)=>D(a,x.door)-D(a,y.door));
   if(i>1&&D(a,b)>14)o.push({d:d+10,a:'直',s:pass.length?`直走，經過 ${pass.length>3?`${nm(pass[0].n)} 到 ${nm(pass[pass.length-1].n)}`:pass.map(q=>nm(q.n)).join('、')} 房`:'直走'});d+=D(a,b)}
  if(i&&i<all.length-1){const s=side(all[i-1],all[i],all[i+1]);
   if(i==p.length-1)o.push({d:d-14,a:s||'直',s:s?`${name}在${s}手邊`:`${name}就在前面`,end:1});
   else if(s)o.push({d:Math.max(0,d-14),a:s,s:i==1?`出房門，${s}轉`:lob(t,all[i],s,nm)||`${s}轉`})}
  if(!i)o.push({d:0,a:'直',s:'走出房門',go:1})}
 if(o[1]&&/^出房門/.test(o[1].s)){o[1].d=0;o.shift()}
 for(let i=o.length-1;i>0;i--)if(o[i].s=='直走'){if(!o[i-1].end&&o[i-1].a!='直')o[i-1].s+=/通道$/.test(o[i-1].s)?'':'，直走';o.splice(i,1)}
 return o}
function lob(t,q,s,nm){if(!t.say)return'';if(q[1]>=190&&q[1]<=200&&q[0]<500)return'左轉，走進門廳';if(q[0]==157&&q[1]==453)return s+'轉，走進 '+nm(17)+' 房旁的通道';if(q[0]==111&&q[1]==453)return'左轉，進門';if(q[0]>540&&q[1]==195)return'左轉，過門';if(q[0]>540&&q[1]==548)return'右轉，過門';return''}
const len=p=>W.len(p);
const at=(p,d)=>{for(let i=1;i<p.length;i++){const l=D(p[i-1],p[i]);if(d<=l||i==p.length-1){const k=Math.min(1,l?d/l:1);return[p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]}d-=l}return p[0]};
const ROW=(r,ps)=>W.rooms.filter(q=>q.n!=r.n&&q.out.join()==r.out.join()&&Math.abs(r.out[0]?q.x-r.x:q.y-r.y)<20&&new RegExp('(^|\\D)'+q.n+'(\\D|$)').test(ps)).length;
function mini(room,to,nm=n=>n,me){const{r,t,name,L}=find(room,to),{p,face}=walk(room,to),[ox,oy]=r.out,T=(x,y)=>[-oy*x+ox*y,-(ox*x+oy*y)];
 const B=(b,f,e='')=>{const a=T(b[0],b[1]),c=T(b[0]+b[2],b[1]+b[3]);return`<rect x="${Math.min(a[0],c[0])}" y="${Math.min(a[1],c[1])}" width="${Math.abs(a[0]-c[0])}" height="${Math.abs(a[1]-c[1])}" fill="${f}" ${e}/>`};
 const all=[...p,face].map(q=>T(...q)),rc=T(r.x+r.w/2,r.y+r.h/2);let xs=[...all.map(q=>q[0]),rc[0]],ys=[...all.map(q=>q[1]),rc[1]];let x=Math.min(...xs)-75,X=Math.max(...xs)+75,y=Math.min(...ys)-46,Y=Math.max(...ys)+38,w=X-x,h=Y-y;{const q=Math.max(0,h-200)*.3;y-=q;h+=q}if(h<w*.7){y-=(w*.7-h)/2;h=w*.7}if(w<h*.8){x-=(h*.8-w)/2;w=h*.8}
 const z=Math.max(w,h*1.9)/24,tx=(a,b,s,f,k=1)=>`<text x="${a}" y="${b+z*k*.36}" text-anchor="middle" font-size="${z*k}" font-weight="400" fill="${f}">${esc(s)}</text>`;
 const seen=a=>a[0]>x+12&&a[0]<x+w-12&&a[1]>y+8&&a[1]<y+h-8;const N='#e4e7e7',C=col(to);let s=B([10,20,622,680],'#fff');
 for(const b of [[175,188,117,180],[317,188,166,180],[175,397,117,137],[317,397,71,137],[128,464,22,119]])s+=B(b,N,'');
 for(const l of [...W.lifts,...W.stairs])s+=B(l.r,N,'');
 const ps=steps(room,to).map(o=>({s:o.s})).map(o=>o.s).join();
 const near=ROW(r,ps),FS=near>1?Math.min(1.25,(Math.min(r.w,r.h)-5)/z/(String(nm(room)).length*.56)):z>25?1:1.25,RY=Math.min(rc[1],y+h-z*FS*.6),GP=near>1?0:Math.max(0,(String(nm(room)).length*.58+.3)*z*FS-Math.min(r.w,r.h))/2;let LB='';for(const q of W.rooms){s+=B([q.x,q.y,q.single?74:q.w,q.h],q.n==room?'#f6d9ae':N,' stroke="#fff" stroke-width="3"');const w2=(q.single?74:q.w)/2,h2=q.h/2,c0=T(q.x+w2,q.y+h2),lim=z*FS*1.25+2-Math.max(0,h*1.9-w)/2,c=[Math.max(x+lim,Math.min(x+w-lim,c0[0])),c0[1]],hh=r.out[0]?w2:h2,ww=r.out[0]?h2:w2,row=q.out.join()==r.out.join()&&Math.abs(c[1]-RY)<hh;if(q.n!=room&&Math.abs(c[0]-c0[0])<ww&&c[1]>y+4&&c[1]<y+h+(row?40:-4)&&new RegExp('(^|\\D)'+q.n+'(\\D|$)').test(ps))LB+=tx(row?c[0]+Math.sign(c[0]-rc[0])*GP*(Math.abs(c[0]-rc[0])<ww*2.2?1:3):c[0],row?RY:c[1],nm(q.n),'#1c2b2d',FS)}s+=LB;
 const pl=W.places.find(q=>q.id==to);if(pl)s+=B(pl.r,'#cfe7e7');
 const pp=[...p,face].map(q=>T(...q)),str=pp.map(q=>q.map(v=>v.toFixed(1)).join()).join(' ');
 s+=`<polyline points="${str}" fill="none" stroke="${C}" stroke-width="${z*.42}" stroke-linejoin="miter"/>`;
 const a=pp[pp.length-2],b=pp[pp.length-1],u=[(b[0]-a[0])/D(a,b),(b[1]-a[1])/D(a,b)];s+=`<rect x="${b[0]-z*.6}" y="${b[1]-z*.6}" width="${z*1.2}" height="${z*1.2}" fill="#51aaaa" stroke="#fff" stroke-width="${z*.2}"/>`;
 const lab=(cx,cy,n,f)=>{const k=n.length*z*.65;const o=Math.max(0,h*1.9-w)/2;cx=Math.max(x-o+k+2,Math.min(x+w+o-k-2,cx));return tx(cx,cy,n,f,1.25).replace('<text','<text stroke="#fff" stroke-width="'+z*.35+'" paint-order="stroke" stroke-linejoin="round"')};
 s+=lab(b[0]+u[0]*z*(name.length*.65+1.3),b[1]+u[1]*z*1.6,name,'#111');s+=tx(rc[0]-(LB?GP:0),RY,String(nm(room)),'#1c2b2d',FS);
 if(me!=null){const q=T(...at(p,me));s+=`<circle class="me" cx="${q[0]}" cy="${q[1]}" r="${z*.62}" fill="#111" stroke="#fff" stroke-width="${z*.22}"/>`}
 return{box:[x,y,w,h].map(v=>v.toFixed(1)).join(' '),svg:s}}
function view(cv,T3){const M=.07,H=2.7,sc=new T3.Scene();sc.background=new T3.Color('#f3efe8');sc.fog=new T3.Fog('#f3efe8',14,38);
 const rn=new T3.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true}),cam=new T3.PerspectiveCamera(66,1,.15,80);
 sc.add(new T3.HemisphereLight('#ffffff','#efe9e0',.96));const sun=new T3.DirectionalLight('#ffffff',.12);sun.position.set(3,8,5);sc.add(sun);
 const mats={},mt=c=>mats[c]||(mats[c]=new T3.MeshLambertMaterial({color:c})),box=(x,y,w,d,c,h=H,z=0,g=sc)=>{const m=new T3.Mesh(new T3.BoxGeometry(w*M,h,d*M),mt(c));m.position.set((x+w/2)*M,z+h/2,(y+d/2)*M);g.add(m);return m};
 const cv2=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.anisotropy=8;return t};let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 const speck=(g,w,h,n,cs)=>{for(let i=0;i<n;i++){g.fillStyle=cs[i%cs.length];g.fillRect(rnd()*w,rnd()*h,1.6,1.6)}};
 const paper=cv2(256,8,g=>{g.fillStyle='#f1eeea';g.fillRect(0,0,256,8);[[0,34,'#e6e2dc'],[44,10,'#ebe7e2'],[70,46,'#e3dfd9'],[128,8,'#eae6e1'],[150,30,'#e7e3dd'],[196,44,'#e2ded7']].forEach(a=>{g.fillStyle=a[2];g.fillRect(a[0],0,a[1],8)})});
 const tile=cv2(256,256,g=>{g.fillStyle='#e6e2df';g.fillRect(0,0,256,256);speck(g,256,256,1500,['#d8d3d0','#f2efed','#cfc9c6']);g.strokeStyle='#c9c3bf';g.lineWidth=3;g.strokeRect(0,0,256,256)});
 const ceil=cv2(256,256,g=>{g.fillStyle='#ece9e4';g.fillRect(0,0,256,256);speck(g,256,256,500,['#dfdbd5']);g.strokeStyle='#cbc6be';g.lineWidth=5;g.strokeRect(0,0,256,256)});
 const wm=new T3.MeshLambertMaterial({map:paper,emissive:'#101014'});
 const pln=(t,y,up,z)=>{t.repeat.set(700*M/z,760*M/z);const m=new T3.Mesh(new T3.PlaneGeometry(700*M,760*M),new T3.MeshBasicMaterial({map:t}));m.rotation.x=up?-Math.PI/2:Math.PI/2;m.position.set(323*M,y,360*M);sc.add(m)};pln(tile,0,1,.45);pln(ceil,H,0,.6);
 const PK='#ee9a98',br=[];
 const solid=(x,y,w,d)=>{const m=box(x,y,w,d,'#fff');m.material=wm;const u=m.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*(i<8?d:w)*M/1.1);
  for(const z of[.52,.76])box(x-1.2,y-1.2,w+2.4,d+2.4,PK,.05,z);box(x-.35,y-.35,w+.7,d+.7,'#8d9092',.15,0);box(x-4,y-4,w+8,d+8,'#b9b49a',.012,0);
  for(let q=6;q<w-3;q+=13)br.push([x+q,y-.5],[x+q,y+d+.5]);for(let q=6;q<d-3;q+=13)br.push([x-.5,y+q],[x+w+.5,y+q])};
 [[175,188,117,180],[317,188,166,180],[175,397,117,137],[317,397,71,137],[128,464,22,119],[416,37,97,112],[513,57,19,64],[513,143,20,9],[563,152,59,96],[513,222,50,27],[513,473,109,47],[416,570,54,120],[470,570,62,27],[470,597,42,93],[512,616,20,74],[55,502,73,31],[24,533,104,46],[24,461,78,4],[120,461,8,4],[513,152,3,33],[513,206,3,16],[513,520,3,17],[513,553,3,17],[513,150,22,3],[562,150,8,3],[532,568,8,3],[563,568,59,3],[570,57,52,95],[570,571,52,119],[134,30,42,7],[134,690,42,7],[532,682,38,8],[533,50,37,7],[17,465,7,68],[622,520,7,50]].forEach(a=>solid(...a));
 for(const r of W.rooms)r.single?(solid(24,415,74,49),solid(98,415,36,22)):solid(r.x,r.y,r.w,r.h);
 {const im=new T3.InstancedMesh(new T3.BoxGeometry(.075,.07,.075),mt('#df8583'),br.length*2),o=new T3.Object3D();br.forEach((q,i)=>[.475,.715].forEach((z,k)=>{o.position.set(q[0]*M,z,q[1]*M);o.updateMatrix();im.setMatrixAt(i*2+k,o.matrix)}));sc.add(im)}
 const lt=new T3.MeshBasicMaterial({color:'#fffef4'});for(const[x,y,w,d]of[...Array(9)].map((_,i)=>[151,60+i*72,10,28]).concat([...Array(5)].flatMap((_,i)=>[[190+i*68,166,28,9],[190+i*68,378,28,9],[190+i*68,548,28,9]]),[...Array(6)].map((_,i)=>[493,175+i*62,10,28]),[...Array(5)].map((_,i)=>[299,200+i*70,9,28]))){const m=new T3.Mesh(new T3.BoxGeometry(w*M,.03,d*M),lt);m.position.set((x+w/2)*M,H-.02,(y+d/2)*M);sc.add(m)}
 const tex=(s,bg,fg,w=256,h=128,k=.66,bold=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}g.fillStyle=fg;let z=h*k;g.textAlign='center';g.textBaseline='middle';do{g.font=`400 ${z}px WardSerif,"Noto Serif TC","PingFang TC","Microsoft JhengHei",sans-serif`;z-=3}while(g.measureText(s).width>w*.88&&z>20);g.fillText(s,w/2,h*.54);g.lineWidth=z*.035;g.strokeStyle=fg;g.lineJoin='round';if(bold)g.strokeText(s,w/2,h*.54);const t=new T3.CanvasTexture(c);t.anisotropy=4;return t};
 const pan=(t,w,h)=>new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:t,transparent:true}));
 let dyn=new T3.Group();sc.add(dyn);
 function doorway(x,y,n,label,o={}){const g=new T3.Group(),dw=1.15,ry=Math.atan2(n[0],n[1]);g.position.set(x*M+n[0]*.02,0,y*M+n[1]*.02);g.rotation.y=ry;
  const f=(w,h,c,X,Y,Z,D=.04)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,D),mt(c));m.position.set(X,Y,Z);g.add(m)};
  f(dw+.26,2.2,'#e8dccb',0,1.1,.05,.1);f(dw,2.07,o.door||'#d8c5ba',0,1.035,.1);
  if(o.plain)f(.03,2.05,'#a9b3b5',0,1.03,.13,.02);else f(.05,.16,'#c9ccce',-.47,1,.135,.04);
  if(o.plain||o.big||o.sign){const W2=o.w||.72,h=o.h||.36,t=tex(label,o.bg||'#ffffff',o.fg||'#222222',o.w?384:256,128),c=pan(t,Math.min(W2,1),h*.9);c.position.set(0,2.43,.13);g.add(c);if(o.on){const a=pan(t,W2,h),b=pan(t,W2,h);a.position.set(0,2.4,.14+W2/2);b.position.copy(a.position);a.rotation.y=Math.PI/2;b.rotation.y=-Math.PI/2;a.position.x+=.012;b.position.x-=.012;g.add(a,b)}}
  else{ 
   f(.5,.52,'#e9ebea',-1.02,1.5,.03,.06);const s=pan(cv2(192,192,c=>{c.fillStyle='#8b9190';c.fillRect(0,0,192,192);c.fillStyle='#2c3133';c.fillRect(0,0,192,70);c.fillStyle='#fff';c.font='400 58px WardSerif,"Noto Serif TC",sans-serif';c.textAlign='center';c.fillText(label,96,56);c.fillStyle='#2c3133';c.fillRect(94,70,4,122);for(const y of[100,130,160])for(const x of[10,108]){c.fillRect(x,y,74,3)}}),.42,.42);s.position.set(-1.02,1.52,.065);g.add(s);
   f(.17,.34,'#eceeed',.98,1.25,.07,.12);f(.11,.1,'#9fb0b8',.98,1.3,.135,.02)}
  dyn.add(g)}
 let P=[],L=0,F=[0,0],to='',room=0;
 function set(rm,dst,nm=n=>n){room=rm;to=dst;sc.remove(dyn);dyn=new T3.Group();sc.add(dyn);const w=walk(rm,dst);P=w.p;L=len(P);F=w.face;
  for(const r of W.rooms)doorway(...r.door,r.out,String(nm(r.n)),r.n==rm?{}:{});
  const mk=(id,x,y,n,o)=>{const p=W.places.find(p=>p.id==id),on=dst==id;doorway(x,y,n,p.name,{w:1.25,h:.46,big:1,bg:on?'#51aaaa':'#ffffff',fg:on?'#ffffff':'#111',on,...o})};
  mk('wt',175,504,[-1,0]);mk('ld',175,487,[-1,0],{w:.95});mk('ln',251,534,[0,1]);mk('tr',472,368,[0,1]);mk('pr',513,240,[-1,0]);
  const on=dst=='ns';box(408,420,60,78,'#e3d6c6',1.05,0,dyn);box(406,418,64,82,'#ffffff',.06,1.05,dyn);const nt=tex('護理站',on?'#51aaaa':'#ffffff',on?'#ffffff':'#111',384,128);[[0,1],[0,-1],[1,0],[-1,0]].forEach(n=>{const m=pan(nt,2.1,.6);m.position.set((438+n[0]*30)*M,2.25,(459+n[1]*39)*M);m.rotation.y=Math.atan2(n[0],n[1]);dyn.add(m)});
  [[570,82,[-1,0]],[570,104,[-1,0]],[570,126,[-1,0]],[570,605,[-1,0]],[570,630,[-1,0]],[570,655,[-1,0]],[68,502,[0,-1]],[91,502,[0,-1]],[114,502,[0,-1]]].forEach(a=>doorway(...a,'電梯',{plain:1,door:'#c4cacd',bg:dst=='lf'?'#51aaaa':'#ffffff',fg:dst=='lf'?'#ffffff':'#111'}));
  [[512,606,[1,0]],[513,132,[1,0]],[40,533,[0,-1]]].forEach(a=>doorway(...a,'安全梯',{door:'#8fbfa3',fg:'#2e7d55',w:.95}));
  const cm=new T3.MeshBasicMaterial({color:'#1a1a1a',side:T3.DoubleSide}),sh=new T3.Shape();sh.moveTo(-.3,-.2);sh.lineTo(0,.12);sh.lineTo(.3,-.2);sh.lineTo(.3,.02);sh.lineTo(0,.34);sh.lineTo(-.3,.02);const ge=new T3.ShapeGeometry(sh);
  cv3=[];for(let d=10;d<L-4;d+=13){const a=at(P,d-2),b=at(P,d+2),m=new T3.Mesh(ge,cm);m.rotation.set(-Math.PI/2,0,Math.atan2(-(b[0]-a[0]),-(b[1]-a[1])));m.position.set(at(P,d)[0]*M,.03,at(P,d)[1]*M);m.userData=d;cv3.push(m);dyn.add(m)}
  const q=rm=>W.rooms.find(r=>r.n==rm),o=q(room),s=side([o.door[0]-o.out[0]*9,o.door[1]-o.out[1]*9],P[1],P[2]||F);if(s){const m=pan(tex(s=='右'?'右轉 →':'← 左轉','#51aaaa','#ffffff',512,208,.48,0),1.28,.52);m.position.set((o.door[0]+o.out[0]*34)*M,1.75,(o.door[1]+o.out[1]*34)*M);m.rotation.y=Math.atan2(-o.out[0],-o.out[1]);dyn.add(m)}
  go(0)}
 function go(d){const q=at(P,Math.min(d,L)),r=W.rooms.find(r=>r.n==room);let a=at(P,Math.min(d+17,L)),b=at(P,Math.max(0,d-3));let dx=a[0]-b[0],dy=a[1]-b[1];const n=P.length,E=[P[n-1][0]-P[n-2][0],P[n-1][1]-P[n-2][1]];
  if(Math.hypot(dx,dy)<1){dx=E[0];dy=E[1]}let g=Math.atan2(dx,dy);if(d<12){const s=Math.atan2(r.out[0],r.out[1]);let k=d/12,e=g-s;e=Math.atan2(Math.sin(e),Math.cos(e));g=s+e*k}
  let back=0;if(d>L-22){const s=g,f=Math.atan2(F[0]-P[n-1][0],F[1]-P[n-1][1]);let k=Math.min(1,Math.max(0,(d-L+4)/22));k=k*k*(3-2*k);let e=f-s;e=Math.atan2(Math.sin(e),Math.cos(e));g=s+e*k;back=k*9}
  const X=q[0]-Math.sin(g)*back,Y=q[1]-Math.cos(g)*back;cam.position.set(X*M,1.5,Y*M);cam.lookAt(X*M+Math.sin(g),1.52+back*.018,Y*M+Math.cos(g));up=1-back/9;for(const m of cv3)m.visible=m.userData>d+60;draw()}
 let up=0,cv3=[];function draw(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const pr=Math.min(2,devicePixelRatio||1);if(cv.width!=Math.round(w*pr)||cv.height!=Math.round(h*pr)){rn.setPixelRatio(pr);rn.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?74:58;cam.updateProjectionMatrix()}cam.setViewOffset(w,h,0,Math.min(50,h*.17)*up,w,h);rn.render(sc,cam)}
 return{set,go,draw,cam,get total(){return L+20}}}
return{find,walk,steps,mini,view,col}})();
if(typeof module!=='undefined')module.exports=GUIDE;
