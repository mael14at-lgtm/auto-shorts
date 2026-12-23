// Example « savoir caché » video (approved by the user on 2026-12-23): the level of finish expected every day.
(() => {
window.SCENES = [
 { sfx: at => [[at('serait') - .3, 'alert'], [at('serait') - .3, 'fall'], [3.95, 'riser']],
  draw(t, at, d) {const u=eio(pr(t,at('serait',2.4)-.3,at('serait',2.4)+1)),z=lp(1.5,1.12,eo(pr(t,0,4)));const p=bez(B1,.72+.28*pr(t,0,2.2)),q=[p[0]-430*u,p[1]-400*u];
  map(1330-60*u,1540,z,-.28+t*.012,()=>{route(1);if(u>0){c.setLineDash([18,18]);c.strokeStyle=RD;c.lineWidth=7;c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke();c.setLineDash([]);dot(...p,20,t,CY,.7)}dot(...q,34,t,u>.05?RD:CY)});
  text('Sans Einstein,|ton GPS serait *FAUX.*',400,92,t+.35,0,{h:RD})} },
 { sfx: [0, 1, 2, 3].map((i) => [1.5 + i * .28, 'ping']),
  draw(t, at, d) {bg('#101842',.5,.6);stars(t);const x=W/2,y=1190,r=lp(520,330,eo(pr(t,0,2.2)));const A=lp(720,455,eo(pr(t,0,2.2)));c.strokeStyle='rgba(127,160,255,.3)';c.lineWidth=2.5;c.beginPath();c.arc(x,y,A,0,7);c.stroke();const P=[-2.85,-2.05,-1.12,-.3].map(q=>{q+=t*.05-.12;return[x+A*Math.cos(q),y+A*Math.sin(q),1]});P.forEach((p,i)=>p[2]<0&&sat(p[0],p[1],.72,i+t*.1,.95));globe(x,y,r,.15+t*.05);const hx=x,hy=y-r*.18;
  P.forEach((p,i)=>{const u=eo(pr(t,1.5+i*.28,2.1+i*.28));if(u){c.save();c.strokeStyle=CY;c.globalAlpha=.75;c.lineWidth=3.5;c.setLineDash([14,12]);c.lineDashOffset=-t*90;c.shadowColor=CY;c.shadowBlur=16;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(lp(p[0],hx,u),lp(p[1],hy,u));c.stroke();c.restore()}if(p[2]>=0)sat(p[0],p[1],.9,[-.5,-.25,.25,.5][i]+t*.03)});dot(hx,hy,16,t,CY,eo(pr(t,.8,1.3)));
  text('Ton téléphone écoute|au moins *4* *satellites.*',360,86,t,.15);text('à 20 200 km au-dessus de toi',580,46,t,at('à',3.3)-.1,{f:'Txt',c:'#AFC0E8'})} },
 { sfx: [0, 1, 2, 3, 4, 5, 6].map((i) => [.9 + i * .36, 'blip']),
  draw(t, at, d) {bg('#0E1640',.5,.35);stars(t,.7);const sx=W/2,sy=740,u=eo(pr(t,0,.8));const px=W/2,py=1480;
  for(let i=0;i<7;i++){const q=((t*.55+i/7)%1);const y=lp(sy+90,py-190,q);c.save();c.globalAlpha=Math.sin(q*PI)*.9*u;c.strokeStyle=i%2?VI:CY;c.lineWidth=6;c.shadowColor=CY;c.shadowBlur=22;const w=lp(60,330,q);c.beginPath();c.ellipse(px,y,w,w*.3,0,.25,PI-.25);c.stroke();c.restore()}
  sat(sx,sy+Math.sin(t*1.5)*12,2.7*u,Math.sin(t*.7)*.06);
  c.save();c.translate(px,py);c.rotate(-.03);c.fillStyle='#0A0D20';c.strokeStyle='#8FA6E8';c.lineWidth=6;c.shadowColor=VI;c.shadowBlur=60;c.beginPath();c.roundRect(-170,-170,340,600,56);c.fill();c.stroke();c.shadowBlur=0;c.save();c.beginPath();c.roundRect(-158,-158,316,576,46);c.clip();c.scale(.5,.5);c.drawImage(M,1000,1000,700,1200,-350,-350,700,1200);c.restore();dot(0,20,20,t);c.restore();
  const k=eo(pr(t,.9,1.4));if(k){card(280,985,520,150,k);c.fillStyle=WH;c.font='74px Bld';c.textAlign='center';const s=(t*1000+137)%60000;c.textBaseline='middle';c.fillText('14:02:'+String(7+Math.floor(t)).padStart(2,'0')+','+String(Math.floor((t%1)*1000)).padStart(3,'0'),540,1064);c.restore()}
  text('Ils lui envoient surtout|une chose : *l’heure.*',360,86,t,.15)} },
 { quiet: true, sfx: (at, d) => [...Array(9)].flatMap((_, i) => [[.2 + i * .5, 'tick'], [.3 + i * .5, 'tock']]).concat([...Array(9)].map((_, i) => [at('trente-huit') + i * .1, 'blip'])),
  draw(t, at, d) {bg('#1A1246',.5,.4);stars(t,.6);const a=eo(pr(t,.1,.8)),b=eo(pr(t,.35,1.05));
  c.save();const g=c.createLinearGradient(0,1080,0,1130);g.addColorStop(0,'rgba(61,245,255,0)');g.addColorStop(1,'rgba(61,245,255,.10)');c.fillStyle=g;c.beginPath();c.ellipse(W/2,2050,1300,900,0,0,7);c.fill();c.strokeStyle='rgba(61,245,255,.5)';c.lineWidth=3;c.stroke();c.restore();
  clock(330,850,190,t*2.6+Math.pow(t,2)*.3,CY,a);clock(750,1500,190,t*2.6,'#AFC0E8',b);
  c.textAlign='left';c.textBaseline='middle';c.save();c.globalAlpha=a;sat(690,755,.95,.2,a);c.font='44px Bld';c.fillStyle=CY;c.fillText('Dans l’espace',575,845);c.font='36px Txt';c.fillStyle='#AFC0E8';c.fillText('le temps va plus vite',575,900);c.restore();c.save();c.globalAlpha=b;c.font='44px Bld';c.fillStyle=WH;c.fillText('Sur Terre',200,1480);c.font='36px Txt';c.fillStyle='#AFC0E8';c.fillText('ta montre',200,1535);c.restore();
  text('Mais là-haut, le temps|passe *plus* *vite.*',360,86,t,.15);
  const k=eo(pr(t,at('trente-huit',2.6)-.15,at('trente-huit',2.6)+.3));if(k){card(170,1095,740,180,k);c.textAlign='center';c.textBaseline='middle';const v=Math.round(38*eo(pr(t,at('trente-huit',2.6),at('trente-huit',2.6)+1.05)));c.font='78px Blk';c.fillStyle=CY;c.shadowColor=CY;c.shadowBlur=24;c.fillText('+'+v+' µs par jour',540,1160);c.shadowBlur=0;c.font='34px Txt';c.fillStyle=WH;c.fillText('38 millionièmes de seconde',540,1230);c.restore()}} },
 { sfx: at => [[at('onze') + .6, 'riser'], [at('onze') + .6, 'boom']],
  draw(t, at, d) {const u=eio(pr(t,1.3,at('onze',2.9)+.6)),z=lp(1.25,.62,eio(pr(t,.6,3.4)));const p=[1500,1500];map(1500,1500,z,-.28,()=>{route(.8);const r=60+u*560;c.fillStyle='rgba(255,77,106,.16)';c.strokeStyle=RD;c.lineWidth=5/z;c.beginPath();c.arc(...p,r,0,7);c.fill();c.setLineDash([26,18]);c.lineDashOffset=-t*50;c.stroke();c.setLineDash([]);dot(...p,34,t,RD,1/z)});
  text('Minuscule ? L’erreur grandit|*chaque* *jour.*',360,70,t,.15,{h:RD});const k=eo(pr(t,.9,1.4));if(k){card(190,1330,700,230,k);c.textAlign='center';c.textBaseline='middle';c.font='126px Blk';c.fillStyle=WH;c.shadowColor=RD;c.shadowBlur=40;c.fillText('≈ '+Math.round(11*u)+' km',540,1424);c.shadowBlur=0;c.font='34px Txt';c.fillStyle='#FFC2CC';c.fillText('d’erreur de distance par jour',540,1515);c.restore()}} },
 { sfx: at => { const s = at('lentement') + .25 + .45; return [[s, 'impact'], [s, 'ping'], [s + .15, 'shimmer']]; },
  draw(t, at, d) {const S=at('lentement',2.25)+.25;const u=bk(pr(t,S,S+.6));const z=lp(.95,1.5,eio(pr(t,S-.3,S+1.7)));map(1500,1500,z,-.28+t*.01,()=>{route(1);const o=(1-u);const hot=t<S+.05;dot(1500-420*o,1500-380*o,34,t,hot?RD:CY,1.2);if(t>S+.45){const q=pr(t,S+.45,S+1.3);c.globalAlpha=1-q;c.strokeStyle=CY;c.lineWidth=10;c.beginPath();c.arc(1500,1500,40+q*420,0,7);c.stroke();c.globalAlpha=1}});
  text('Alors on règle leurs horloges|un peu *plus* *lentement*',350,68,t,.15);text('avant le décollage.',500,68,t,at('avant',2.85)-.1);const k=eo(pr(t,at('merci',4.1)-.1,at('merci',4.1)+.4));if(k){card(250,1390,580,130,k);c.textAlign='center';c.textBaseline='middle';c.font='56px Bld';c.fillStyle=WH;c.fillText('Merci, Einstein.',540,1457);c.restore()}} },
 { draw: outro },
];
})();
