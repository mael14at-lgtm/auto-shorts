// "Savoir caché" drawing kit: 1080x1920 canvas helpers + the frame compositor. Loaded by template.html.
// A video provides window.SCENES = [{ draw(t, at, d) {...}, sfx: [[time, kind], ...] | (at, d) => [...] , quiet: true? }, ...]
//   t = seconds since the scene started, d = scene length, at('word', fallback, n) = time the voice says that word (n-th match).
const W=1080,H=1920,cv=document.getElementById('c'),X=cv.getContext('2d');let c=X;
const CY='#3DF5FF',VI='#7B5CFF',WH='#F4F8FF',RD='#FF4D6A',PI=Math.PI;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,u)=>a+(b-a)*u,pr=(t,a,b)=>cl((t-a)/(b-a));
const eo=u=>1-Math.pow(1-u,4),eio=u=>u<.5?8*u**4:1-Math.pow(-2*u+2,4)/2,bk=u=>1+2.7*Math.pow(u-1,3)+1.7*Math.pow(u-1,2);
let sd=7;const R=()=>((sd=(sd*16807)%2147483647)/2147483647);
const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
// ---- text: words appear one by one, blur to sharp. *x* = cyan
function text(s,y,sz,t,t0,o={}){const f=o.f||'Blk';c.save();const set=()=>{c.font=`${sz}px ${f}`;c.letterSpacing=(-sz*.03)+'px'};set();const mw=Math.max(...s.split('|').map(l=>c.measureText(l.replace(/\*/g,'')).width));if(mw>930){sz*=930/mw;set()}c.textBaseline='alphabetic';
 s.split('|').forEach((ln,li)=>{const ws=ln.split(' ');const m=ws.map(w=>c.measureText(w.replace(/\*/g,'')).width),sp=sz*.24;let x=W/2-(m.reduce((a,b)=>a+b,0)+sp*(ws.length-1))/2;
  ws.forEach((w,i)=>{const k=o.n?o.n++:0;const id=(o.k=(o.k||0)+1)-1,u=eo(pr(t,t0+id*.09,t0+id*.09+.45));if(u>0){c.save();c.globalAlpha=u*(o.a??1);if(u<.98)c.filter=`blur(${(1-u)*14}px)`;
   const hot=w.includes('*');c.fillStyle=hot?(o.h||CY):(o.c||WH);if(hot){c.shadowColor=o.h||CY;c.shadowBlur=26}c.fillText(w.replace(/\*/g,''),x,y+li*sz*1.1+(1-u)*38);c.restore()}x+=m[i]+sp})});c.restore()}
function label(s,y,t,t0,col=CY){const u=eo(pr(t,t0,t0+.5));if(!u)return;c.save();c.globalAlpha=u;c.font='30px Txt';c.letterSpacing='6px';c.fillStyle=col;c.textAlign='center';c.fillText(s,W/2+3,y);c.restore()}
// ---- stars
const ST=[...Array(260)].map(()=>[R()*W*1.4-W*.2,R()*H*1.2-H*.1,R()*1.9+.5,R()*6]);
function stars(t,k=1){for(const[x,y,r,p]of ST){c.globalAlpha=(.25+.5*Math.abs(Math.sin(t*.8+p)))*k;c.fillStyle=r>1.8?CY:WH;c.beginPath();c.arc(x+t*r*3-W*.05,y-t*r*2,r,0,7);c.fill()}c.globalAlpha=1}
function bg(a='#0B0D22',x=.5,y=.55){const g=c.createRadialGradient(W*x,H*y,50,W*x,H*y,1200);g.addColorStop(0,a);g.addColorStop(1,'#04050A');c.fillStyle=g;c.fillRect(0,0,W,H)}
// ---- city map, prerendered
const M=mk(3000,3000);(()=>{const m=M.getContext('2d');m.fillStyle='#080B1C';m.fillRect(0,0,3000,3000);const xs=[0],ys=[0];while(xs.at(-1)<3000)xs.push(xs.at(-1)+110+R()*150);while(ys.at(-1)<3000)ys.push(ys.at(-1)+110+R()*150);
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const x=xs[i]+12,y=ys[j]+12,w=xs[i+1]-xs[i]-24,h=ys[j+1]-ys[j]-24;const q=R();if(q<.08){m.fillStyle='#0C2A2C';m.beginPath();m.roundRect(x,y,w,h,14);m.fill();continue}
  const nx=1+Math.floor(R()*3),ny=1+Math.floor(R()*3);for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){if(R()<.1)continue;const l=14+R()*16;m.fillStyle=`rgb(${l},${l+5},${l+30})`;m.strokeStyle='rgba(120,140,255,.16)';m.lineWidth=2;m.beginPath();m.roundRect(x+a*w/nx+3,y+b*h/ny+3,w/nx-6,h/ny-6,6);m.fill();m.stroke()}}
 m.lineCap='round';m.strokeStyle='#26305E';m.lineWidth=40;m.beginPath();m.moveTo(-50,2300);m.bezierCurveTo(900,2150,1300,1700,1500,1500);m.bezierCurveTo(1750,1250,2000,700,3050,500);m.stroke();
 m.strokeStyle='#0D3550';m.lineWidth=120;m.beginPath();m.moveTo(500,-50);m.bezierCurveTo(700,900,300,1700,900,3050);m.stroke()})();
const bez=(p,u)=>{const v=1-u;return[0,1].map(i=>v**3*p[0][i]+3*v*v*u*p[1][i]+3*v*u*u*p[2][i]+u**3*p[3][i])};
const B1=[[-50,2300],[900,2150],[1300,1700],[1500,1500]],B2=[[1500,1500],[1750,1250],[2000,700],[3050,500]];
function map(cx,cy,sc,rot,fn){c.save();c.translate(W/2,H*.56);c.scale(sc,sc);c.rotate(rot);c.translate(-cx,-cy);c.drawImage(M,0,0);fn&&fn();c.restore();
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04050A');g.addColorStop(.33,'rgba(4,5,10,.82)');g.addColorStop(.46,'rgba(4,5,10,0)');g.addColorStop(.82,'rgba(4,5,10,.1)');g.addColorStop(1,'#04050A');c.fillStyle=g;c.fillRect(0,0,W,H)}
function route(a){c.strokeStyle=CY;c.lineWidth=16;c.lineCap='round';c.globalAlpha=a;c.shadowColor=CY;c.shadowBlur=30;c.beginPath();c.moveTo(-50,2300);c.bezierCurveTo(900,2150,1300,1700,1500,1500);c.bezierCurveTo(1750,1250,2000,700,3050,500);c.stroke();c.shadowBlur=0;c.globalAlpha=1}
function dot(x,y,r,t,col=CY,s=1){c.save();c.translate(x,y);c.scale(s,s);const p=(t*.8)%1;c.globalAlpha=(1-p)*.6;c.strokeStyle=col;c.lineWidth=5;c.beginPath();c.arc(0,0,r+p*110,0,7);c.stroke();c.globalAlpha=.22;c.fillStyle=col;c.beginPath();c.arc(0,0,r*2.1,0,7);c.fill();c.globalAlpha=1;c.shadowColor=col;c.shadowBlur=40;c.fillStyle='#fff';c.beginPath();c.arc(0,0,r*1.18,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(0,0,r*.86,0,7);c.fill();c.restore()}
// ---- globe
const DOTS=(()=>{const k=mk(720,360),g=k.getContext('2d');g.fillStyle='#fff';for(const p of LAND){g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo']((a+180)*2,(90-b)*2));g.fill()}const d=g.getImageData(0,0,720,360).data,o=[];for(let la=-84;la<84;la+=1.7){const n=Math.round(212*Math.cos(la*PI/180));for(let i=0;i<n;i++){const lo=i/n*360-180;if(d[((Math.floor((90-la)*2)*720+Math.floor((lo+180)*2))*4)+3]>100)o.push([la*PI/180,lo*PI/180])}}return o})();
function globe(x,y,r,lon,lat=.6){let g=c.createRadialGradient(x,y,r*.9,x,y,r*1.35);g.addColorStop(0,'rgba(61,245,255,.38)');g.addColorStop(.35,'rgba(123,92,255,.14)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*1.35,0,7);c.fill();
 g=c.createRadialGradient(x-r*.4,y-r*.5,r*.1,x,y,r);g.addColorStop(0,'#16285C');g.addColorStop(.7,'#0A1030');g.addColorStop(1,'#0A2342');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='rgba(61,245,255,.7)';c.lineWidth=3;c.stroke();
 const s=Math.sin(lat),k=Math.cos(lat);for(const[la,lo]of DOTS){const a=lo-lon,cz=Math.cos(la)*Math.cos(a),z=Math.sin(la)*s+cz*k;if(z<.03)continue;const px=Math.cos(la)*Math.sin(a),py=Math.sin(la)*k-cz*s;c.globalAlpha=.2+.8*z;c.fillStyle=px+py*-1<.1?'#BFFBFF':CY;const q=r*.0098*(.5+.5*z);c.beginPath();c.arc(x+px*r,y-py*r,q,0,7);c.fill()}c.globalAlpha=1}
function sat(x,y,s,rot,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(rot);c.scale(s,s);for(const q of[-1,1]){c.fillStyle='#1B2A78';c.strokeStyle='#7FA0FF';c.lineWidth=2.5;c.fillRect(q>0?30:-112,-20,82,40);c.strokeRect(q>0?30:-112,-20,82,40);for(let i=1;i<4;i++){c.beginPath();c.moveTo((q>0?30:-112)+i*20.5,-20);c.lineTo((q>0?30:-112)+i*20.5,20);c.stroke()}c.fillStyle='#9FB2D8';c.fillRect(q>0?22:-30,-3,8,6)}
 const g=c.createLinearGradient(-22,-28,22,28);g.addColorStop(0,'#FFF3CF');g.addColorStop(1,'#A9772B');c.fillStyle=g;c.beginPath();c.roundRect(-22,-28,44,56,6);c.fill();c.fillStyle='#E9F1FF';c.beginPath();c.arc(0,32,14,0,PI);c.fill();c.shadowColor=CY;c.shadowBlur=24;c.fillStyle=CY;c.beginPath();c.arc(0,-34,5,0,7);c.fill();c.restore()}
function clock(x,y,r,a,col,s=1){c.save();c.translate(x,y);c.scale(s,s);const g=c.createRadialGradient(-r*.3,-r*.4,0,0,0,r);g.addColorStop(0,'#1B2350');g.addColorStop(1,'#080A1A');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle=col;c.lineWidth=7;c.shadowColor=col;c.shadowBlur=34;c.stroke();c.shadowBlur=0;for(let i=0;i<60;i++){const q=i*PI/30,b=i%5==0;c.strokeStyle=b?WH:'rgba(244,248,255,.3)';c.lineWidth=b?5:2;c.beginPath();c.moveTo(Math.sin(q)*r*.88,-Math.cos(q)*r*.88);c.lineTo(Math.sin(q)*r*(b?.74:.81),-Math.cos(q)*r*(b?.74:.81));c.stroke()}
 c.lineCap='round';const hd=(q,l,w,k)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(-Math.sin(q)*r*.12,Math.cos(q)*r*.12);c.lineTo(Math.sin(q)*l*r,-Math.cos(q)*l*r);c.stroke()};hd(a/60+5.3,.42,11,WH);hd(a/12+.6,.6,8,WH);c.shadowColor=col;c.shadowBlur=20;hd(a,.72,5,col);c.fillStyle=col;c.beginPath();c.arc(0,0,11,0,7);c.fill();c.restore()}
function card(x,y,w,h,u){c.save();c.globalAlpha=u;c.translate(0,(1-u)*60);const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(40,52,110,.9)');g.addColorStop(1,'rgba(12,15,38,.92)');c.fillStyle=g;c.strokeStyle='rgba(150,190,255,.35)';c.lineWidth=2;c.beginPath();c.roundRect(x,y,w,h,40);c.fill();c.stroke()}
// ---- closing scene, the same in every video (spoken line ends with « abonne-toi »)
function outro(t,at){bg('#0F1540',.5,.5);stars(t);const k0=at?at('abonne-toi',2.85)-.1:2.85;c.save();c.translate(0,0);globe(W/2,2150,820,.2+t*.05,.7);c.restore();label('SAVOIR CACHÉ',760,t,.1);text('Ce que tu ne vois pas,|expliqué en *30* *secondes.*',880,78,t,.25);c.save();c.globalAlpha=eo(pr(t,.9,1.4));c.font='64px Blk';c.letterSpacing='14px';c.textAlign='center';c.fillStyle=WH;c.fillText('BRIWALD',W/2,1180);const w=c.measureText('BRIWALD').width;c.fillStyle=CY;c.shadowColor=CY;c.shadowBlur=30;c.beginPath();c.arc(W/2+w/2+10,1172,10,0,7);c.fill();c.restore();const k=bk(pr(t,k0,k0+.45));if(t>k0){c.save();c.translate(W/2,1290);c.scale(k,k);c.fillStyle=CY;c.shadowColor=CY;c.shadowBlur=40;c.beginPath();c.roundRect(-190,-50,380,100,50);c.fill();c.shadowBlur=0;c.fillStyle='#04050A';c.font='46px Bld';c.textAlign='center';c.textBaseline='middle';c.fillText('Abonne-toi',0,3);c.restore()}}
// ---- frame compositor
const BL=mk(270,480),bl=BL.getContext('2d'),GR=[0,1,2,3].map(()=>{const k=mk(540,960),g=k.getContext('2d'),d=g.createImageData(540,960);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=R()*255;d.data[i+3]=255}g.putImageData(d,0,0);return k});
let CUT,N,ATS;
window.setup=tl=>{CUT=tl.cuts;N=CUT.length-1;const nz=s=>s.toLowerCase().replace(/[’]/g,"'").replace(/[.,:;!?…]+$/,'');
 ATS=tl.scenes.map(sc=>(w,fb=0,n=0)=>{const h=(sc.words||[]).filter(x=>nz(x.text)===nz(w));return h[n]?h[n].at:fb});
 if(SCENES.length!==N)throw new Error(`${SCENES.length} drawn scenes for ${N} script scenes`);
 return SCENES.map((s,i)=>({quiet:!!s.quiet,sfx:(typeof s.sfx==='function'?s.sfx(ATS[i],CUT[i+1]-CUT[i]):s.sfx||[])}))};
window.render=T=>{let i=0;while(i<N-1&&T>=CUT[i+1])i++;const t=T-CUT[i],L=CUT[i+1]-T;
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.textAlign='left';c.fillStyle='#04050A';c.fillRect(0,0,W,H);
 const a=i?1-eo(pr(t,0,.35)):0,b=i<N-1?Math.pow(1-pr(L,0,.2),3):0,z=1+a*.14+b*.12+t*.004;c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-H/2);SCENES[i].draw(t,ATS[i],CUT[i+1]-CUT[i]);c.restore();c.globalAlpha=1;c.shadowBlur=0;
 const bz=a*22+b*18;if(bz>.4){c.filter=`blur(${bz}px)`;c.drawImage(cv,0,0);c.filter='none'}
 bl.filter='blur(7px)';bl.drawImage(cv,0,0,270,480);c.globalCompositeOperation='lighter';c.globalAlpha=.32;c.drawImage(BL,0,0,W,H);c.globalAlpha=1;
 const f=Math.max(a*.55,b*.35);if(f>.01){const g=c.createRadialGradient(W/2,H*.55,0,W/2,H*.55,1100);g.addColorStop(0,`rgba(61,245,255,${f})`);g.addColorStop(1,'rgba(40,30,120,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 c.globalCompositeOperation='overlay';c.globalAlpha=.07;c.drawImage(GR[Math.floor(T*15)%4],0,0,W,H);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 const v=c.createRadialGradient(W/2,H/2,650,W/2,H/2,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=v;c.fillRect(0,0,W,H);
 const pw=(945-12*(N-1))/N;for(let k=0;k<N;k++){const x=70+k*(pw+12),w=pw;c.fillStyle='rgba(244,248,255,.2)';c.fillRect(x,176,w,5);c.fillStyle=CY;c.fillRect(x,176,w*pr(T,CUT[k],CUT[k+1]),5)}
 const E=CUT[N];if(T>E-.4){c.fillStyle=`rgba(4,5,10,${pr(T,E-.4,E)})`;c.fillRect(0,0,W,H)}};
