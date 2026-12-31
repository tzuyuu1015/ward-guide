const WARD=(()=>{
const V=(n,k,y,h,d,b,bh,right)=>({n,k,x:right?513:24,y,w:right?109:110,h,door:[right?513:134,d],out:right?[-1,0]:[1,0],bath:right?[513,b,37,bh]:[97,b,37,bh]});
const H=(n,x,w,d,b,top)=>({n,k:'C型',x,y:top?37:570,w,h:top?115:120,door:[d,top?152:570],out:top?[0,1]:[0,-1],bath:[b,top?116:570,26,36]});
const rooms=[
 H(1,176,49,211,177,1),H(2,225,49,239,248,1),H(3,274,49,309,275,1),H(4,323,48,337,345,1),H(5,371,45,407,372,1),
 V(6,'D型',250,58,268,277,31,1),V(7,'D型',308,54,348,308,31,1),V(8,'D型',362,53,376,384,31,1),V(9,'D型',415,58,456,415,31,1),
 H(10,371,45,407,372),H(11,323,48,337,345),H(12,274,49,309,275),H(13,225,49,239,248),H(14,176,49,211,177),
 V(15,'D型',631,55,671,631,30),V(16,'D型',579,52,592,601,30),
 {n:17,k:'單人',x:24,y:415,w:110,h:49,door:[98,453],out:[1,0],bath:[98,415,36,22],single:1},
 V(18,'D型',362,53,376,385,30),V(19,'D型',308,54,348,308,31),V(20,'D型',255,53,269,277,31),V(21,'D型',201,54,241,201,31),V(22,'D型',147,54,161,170,31),V(23,'D型',93,54,133,93,31),V(24,'D型',37,56,53,62,31)];
const places=[
 {id:'ns',name:'護理站',src:'護理站',r:[389,400,94,125],c:'#ffd84d',alts:[{at:[436,382],tail:[[436,440]]},{at:[436,548],tail:[[436,500]]},{at:[498,460],tail:[[460,460]]}],lab:[436,470],does:'詢問問題。急需協助，請直接按呼叫鈴。'},
 {id:'wt',name:'配膳室',src:'配餐',r:[175,496,45,38],c:'#8ec9ea',at:[157,504],tail:[[184,504]],lab:[198,521],does:'裝水。裝熱水請小心燙傷。'},
 {id:'tr',name:'汙物間',src:'雜用(污)',r:[435,292,48,76],c:'#d8bd92',at:[472,382],tail:[[472,358]],lab:[459,330],does:'丟垃圾。請看標示分類。'},
 {id:'ln',name:'被服室',src:'被服',r:[221,465,37,69],c:'#f0b3c2',at:[251,548],tail:[[251,524]],lab:[240,508],does:'更換床單、衣服，請告訴護理師。'},
 {id:'ld',name:'洗衣間',src:'洗衣',r:[175,465,45,30],c:'#c9c3ea',at:[157,487],tail:[[184,487]],lab:[198,480],q:1,does:'是否開放病人與家屬使用：待確認。'},
 {id:'pr',name:'祈禱室',src:'祈禱室',r:[513,222,32,27],c:'#c9c3ea',at:[498,240],tail:[[522,240]],lab:[540,236],q:1,does:'是否開放病人與家屬使用：待確認。'}];
const lifts=[{id:'甲',r:[570,582,50,98],at:[498,548],tail:[[551,548],[551,630],[566,630]],say:['進去後右轉，過門就是電梯'],lab:[595,631]},
 {id:'乙',r:[55,502,72,28],at:[157,453],tail:[[111,453],[111,500]],say:['走進單人病房旁的門，就是電梯'],lab:[91,516]},
 {id:'丙',r:[570,57,50,95],at:[498,195],tail:[[548,195],[548,105],[566,105]],say:['進門廳後左轉，過門就是電梯'],lab:[595,104]}];
const stairs=[{id:'甲',r:[470,596,42,86],at:[498,548],tail:[[551,548],[551,606],[506,606]],say:['進去後右轉，過門後在右手邊'],lab:[491,640]},
 {id:'乙',r:[26,533,101,43],at:[157,453],tail:[[111,453],[111,484],[40,484],[40,540]],say:['走進單人病房旁的門，再右轉到底'],lab:[78,555]},
 {id:'丙',r:[471,60,42,90],at:[498,195],tail:[[548,195],[548,132],[506,132]],say:['進門廳後左轉，過門後在左手邊'],lab:[492,104]}];
const hs=[[170,157,498],[382,157,498],[548,157,498]],vs=[[157,53,671],[304,170,548],[498,170,548]];
const snap=([x,y])=>{let b;for(const[Y,a,c]of hs){const p=[Math.max(a,Math.min(c,x)),Y],d=Math.hypot(p[0]-x,p[1]-y);if(!b||d<b[1])b=[p,d]}for(const[X,a,c]of vs){const p=[X,Math.max(a,Math.min(c,y))],d=Math.hypot(p[0]-x,p[1]-y);if(d<b[1])b=[p,d]}return b[0]};
const same=(a,b)=>Math.abs(a[0]-b[0])<.5&&Math.abs(a[1]-b[1])<.5;
function path(a,b){const N=[a,b];for(const[Y,p,q]of hs)for(const[X,r,s]of vs)if(X>=p&&X<=q&&Y>=r&&Y<=s)N.push([X,Y]);
 const on=(p,q)=>hs.some(([Y,m,n])=>[p,q].every(o=>Math.abs(o[1]-Y)<.5&&o[0]>=m-.5&&o[0]<=n+.5))||vs.some(([X,m,n])=>[p,q].every(o=>Math.abs(o[0]-X)<.5&&o[1]>=m-.5&&o[1]<=n+.5));
 let best=null;const go=(i,seen,len,pts,dir)=>{if(best&&len>=best.len)return;if(same(N[i],b)){best={len,pts};return}for(let j=1;j<N.length;j++)if(!seen.includes(j)&&!same(N[i],N[j])&&on(N[i],N[j])){const d=Math.abs(N[i][1]-N[j][1])<.5?'h':'v';go(j,[...seen,j],len+Math.hypot(N[i][0]-N[j][0],N[i][1]-N[j][1])+(dir&&dir!=d?12:0),[...pts,N[j]],d)}};
 go(0,[0],0,[a],'');return best.pts}
const clean=p=>{const o=[];for(const q of p){if(o.length&&same(o[o.length-1],q))continue;while(o.length>1){const a=o[o.length-2],b=o[o.length-1];if(Math.abs((b[0]-a[0])*(q[1]-b[1])-(b[1]-a[1])*(q[0]-b[0]))<1&&(b[0]-a[0])*(q[0]-b[0])+(b[1]-a[1])*(q[1]-b[1])>0)o.pop();else break}o.push(q)}return o};
const len=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
function way(r,t){if(t.alts)return t.alts.map(a=>way(r,{...t,...a,alts:0})).sort((a,b)=>len(a.pts)-len(b.pts))[0];
 const s=[r.door[0]-r.out[0]*12,r.door[1]-r.out[1]*12],o=snap(r.out[0]?[r.door[0]+r.out[0]*20,r.door[1]]:[r.door[0],r.door[1]+r.out[1]*18]);if(r.single)o[1]=453;
 const mid=path(o,t.at);let pts=[s,...mid,...t.tail];
 if(r.single&&t.id=='乙')pts=[s,...t.tail];
 return{pts:clean(pts),n:clean(t.say?[s,...mid]:[s,...mid,t.tail[0]])}}
const turn=(a,b,c)=>{const k=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);return k>1?'右':k<-1?'左':''};
function say(r,t){if(r.single&&t.id=='乙')return t.tail.length>4||t.r[1]==533?'出房門右手邊的門進去，再右轉到底':'出房門右手邊的門進去，就是電梯';
 const p=way(r,t).n,a=[];for(let i=1;i<p.length-1;i++)a.push(turn(p[i-1],p[i],p[i+1]));
 const last=!t.say&&a.length?a.pop():'';let s='出房門'+(a.length?a[0]+'轉':'直走');
 a.slice(1).forEach(x=>s+=`，直走後${x}轉`);
 return s+(t.say?`，走到${{甲:'護理站旁的入口',丙:'門廳',乙:'單人病房旁'}[t.id]}，${t.say[0]}`:t.id=='ns'?(a.length?`，${t.name}在${last||'前'}${last?'手邊':'方'}`:`，就是${t.name}`):last?`，${t.name}在${last}手邊`:`，就是${t.name}`)}
const near=(r,L)=>[...L].sort((a,b)=>len(way(r,a).pts)-len(way(r,b).pts));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rc=(r,f,e='')=>`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="${f}" ${e}/>`;
const tx=(x,y,s,z,f='#12303a',h=1)=>`<text x="${x}" y="${y+z*.36}" text-anchor="middle" font-size="${z}" font-weight="700" fill="${f}" ${h?'stroke="#fff" stroke-width="3.5" paint-order="stroke"':''}>${esc(s)}</text>`;
const wl='stroke="#12303a" stroke-width="2.2"';
function draw({room,to,name=n=>n,pick}={}){let s=rc([24,37,598,653],'#e3e8e6');
 s+=rc([134,152,379,418],'#fdf6e3')+rc([134,37,42,653],'#fdf6e3')+rc([98,437,40,27],'#fdf6e3')+rc([513,152,50,70],'#fdf6e3')+rc([513,520,109,50],'#fdf6e3')+rc([532,570,38,112],'#fdf6e3')+rc([533,57,37,95],'#fdf6e3')+rc([24,465,104,68],'#fdf6e3');
 s+=rc([128,464,22,119],'#e3e8e6');
 for(const b of [[175,188,117,180],[317,188,166,180],[175,397,117,137],[317,397,71,137]])s+=rc(b,'#cdd5d3',wl);
 s+=tx(233,278,'工作人員區',14,'#4c5f63',0)+tx(385,240,'工作人員區',14,'#4c5f63',0)+tx(352,466,'工作人員區',12,'#4c5f63',0);
 for(const p of places)s+=p.id=='ns'?rc(p.r,to==p.id?p.c:'#fff0b0','rx="8"'):rc(p.r,p.c,wl+(p.q?' stroke-dasharray="4 3"':''));
 const cur=rooms.find(r=>r.n==room);
 for(const r of rooms){const on=r.n==room,cx=r.x+r.w/2,cy=r.y+r.h/2;const lx=r.k=='C型'?cx:r.x+(r.x>300?72:38),ly=r.k=='C型'?(r.y<100?r.y+50:r.y+80):cy,nm=String(name(r.n));
  s+=`<g ${pick?`role="button" tabindex="0" style="cursor:pointer" data-r="${r.n}" aria-label="選擇病房 ${esc(nm)}"`:''}>`+(r.single?`<path d="M24 415H134V437H98V464H24Z" fill="${on?'#d9402b':'#fff'}" ${wl}/>`:rc([r.x,r.y,r.w,r.h],on?'#d9402b':'#fff',wl))+rc(r.bath,on?'#f3b4a9':'#bfe3df')+tx(lx,on&&r.k!='C型'?ly+11:ly,nm,nm.length>4?11:nm.length>3?13:17,on?'#fff':'#12303a',0)+`</g>`;
  const[dx,dy]=r.door;s+=r.out[0]?`<path d="M${dx} ${dy-8}V${dy+8}" stroke="#fdf6e3" stroke-width="4"/>`:`<path d="M${dx-8} ${dy}H${dx+8}" stroke="#fdf6e3" stroke-width="4"/>`}
 for(const l of lifts)s+=rc(l.r,'#5a6f86','rx="4"')+tx(...l.lab,'電梯',17,'#fff',0);
 for(const l of stairs)s+=rc(l.r,'#1f8a50','rx="4"')+tx(...l.lab,'樓梯',17,'#fff',0);
 const ln=(p,c,d)=>`<polyline points="${p.map(q=>q.join()).join(' ')}" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${p.map(q=>q.join()).join(' ')}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" ${d?'stroke-dasharray="2 10"':''}/>`;
 let end='',ec='';
 if(cur&&to){const L=to=='lf'?lifts:to=='ex'?stairs:null,c=to=='ex'?'#1f8a50':'#e0620d';
  if(L){const o=near(cur,L);if(to=='ex')s+=ln(way(cur,o[1]).pts,c,1);const p=way(cur,o[0]).pts;s+=ln(p,c);end=p[p.length-1]}else{const p=way(cur,places.find(p=>p.id==to)).pts;s+=ln(p,c);end=p[p.length-1]}
  s+=`<circle cx="${end[0]}" cy="${end[1]}" r="7" fill="${c}" stroke="#fff" stroke-width="3"/>`;ec=c}
 for(const p of places)if(!cur||p.id!=to)s+=tx(p.lab[0],p.lab[1],p.name,p.id=='ns'?22:13);
 if(cur){const x=Math.max(72,Math.min(574,cur.x+cur.w/2)),y=cur.k=='C型'?(cur.y<100?52:676):cur.y+(cur.h<51?9:11);s+=`<rect x="${x-44}" y="${y-13}" width="88" height="26" rx="13" fill="#d9402b" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">您在這裡</text>`}
 if(end){const n=to=='lf'?'電梯':to=='ex'?'安全梯':places.find(p=>p.id==to).name,w=n.length*17+20,x=Math.max(20+w/2,Math.min(626-w/2,end[0])),y=to=='wt'||to=='ld'||to=='ln'?end[1]+(to=='ln'?-24:0):end[1]-24,X=to=='wt'||to=='ld'?end[0]+w/2+12:x;s+=`<rect x="${X-w/2}" y="${y-13}" width="${w}" height="26" rx="6" fill="${ec}" stroke="#fff" stroke-width="2.5"/><text x="${X}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">${n}</text>`}
 return s}
function focus(room,to){const c=rooms.find(r=>r.n==room);if(!c||!to)return box;const L=to=='lf'?lifts:to=='ex'?stairs:null,p=way(c,L?near(c,L)[0]:places.find(p=>p.id==to)).pts,xs=[c.x,c.x+c.w,...p.map(q=>q[0])],ys=[c.y,c.y+c.h,...p.map(q=>q[1])];let x=Math.min(...xs)-30,X=Math.max(...xs)+90,y=Math.min(...ys)-32,Y=Math.max(...ys)+30,w=Math.max(X-x,250),h=Math.max(Y-y,w*.8);if(h>w*1.15)w=h/1.15;x=Math.max(10,Math.min(634-w,(x+X-w)/2));y=Math.max(22,Math.min(704-h,(y+Y-h)/2));return [x,y,Math.min(w,626),Math.min(h,684)].map(v=>v.toFixed(0)).join(' ')}
const box='14 27 618 673';
return{focus,rooms,places,lifts,stairs,way,say,near,draw,len,esc,box}})();
if(typeof module!=='undefined')module.exports=WARD;
