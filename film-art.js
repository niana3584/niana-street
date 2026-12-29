// Both openings and ticket reprints use the same deterministic illustrated frame.
window.filmArtwork=function(id){
const pi=Math.PI,period=2370/112,mix=(a,b,t)=>a+(b-a)*t,show={id};
const rng=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),can=(w,h)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a},pen=a=>a.getContext('2d');
function grad(c,x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((a,i)=>Array.isArray(a)?g.addColorStop(...a):g.addColorStop(i/(colors.length-1),a));return g}
function glow(c,x,y,r,ink){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,ink);g.addColorStop(1,ink.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function box(c,x,y,w,h,col,r=0){c.fillStyle=col;if(!r){c.fillRect(x,y,w,h);return}c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function dot(c,x,y,r,ink){c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=ink;c.fill()}
function stroke(c,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function ln(c,x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(c,col,w)}
function path(c,s,col,b,w){let p=new Path2D(s);if(col){c.fillStyle=col;c.fill(p)}if(b){c.strokeStyle=b;c.lineWidth=w||1;c.stroke(p)}}
function txt(c,s,x,y,f,col,align='center',sp=0){
 c.font=f;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';
 if(!sp)c.fillText(s,x,y);
 else{let a=[...s],width=a.reduce((t,k)=>t+c.measureText(k).width,0)+(a.length-1)*sp;c.textAlign='left';let b=x-(align==='center'?width/2:align==='right'?width:0);for(let v of a){c.fillText(v,b,y);b+=c.measureText(v).width+sp}}
}
function star(c,x,y,r,col,k=.35){c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-r);for(let i=0;i<4;i++){c.quadraticCurveTo(k*r,-k*r,r,0);c.rotate(pi/2)}c.fillStyle=col;c.fill();c.restore()}
const cream='#f7e6be',gold='#dfb56d',rust='#ae432d';
const grain=can(230,230);
{let c=pen(grain),r=rng(34),d=c.createImageData(230,230);for(let i=0;i<d.data.length;i+=4){let v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}c.putImageData(d,0,0)}
function paper(c,amount=.12){c.save();c.globalCompositeOperation='overlay';c.globalAlpha=amount;c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,3000,3000);c.restore()}
const F=1600,G=700;
let land=null,foreground=null;
function landscape(){
 let r=rng(381),rail=show.id,c=pen(land=can(F,G)),v=pen(foreground=can(F,G)),sun=rail?1037:607;
 box(c,0,0,F,G,grad(c,0,0,0,464,...(rail?['#32656d','#79a096','#f4cc94','#f39e6c','#eb8454']:['#192846','#324876','#91749a','#ed9988','#ffc18f'])));
 glow(c,sun,270,540,rail?'#ffe5a474':'#ffddd742');
 if(!rail)for(let i=0;i<124;i++){let x=r()*F,y=r()*300;dot(c,x,y,r()*1.8+.34,'#f2e3bbba');if(r()>.89)star(c,x,y,r()*7,'#fff7cf')}
 dot(c,sun,245,rail?116:83,rail?'#fff0bf':'#fff7de');
 for(let i=0;i<64;i++){
  let x=r()*1720-70,y=85+r()*274,s=r()*200,k=1.5+r()*4;
  c.save();c.translate(x,y);c.scale(s/142,k/5);path(c,'M-140 0 Q-126 -4 -85 -5 C-57 -19 -38 -10 -19 -10 Q10 -27 35 -12 Q49 -14 64 -5 L145 0Z','#ffe3b559');c.restore()
 }
 function hill(start,end,high,freq,ink,seed){
  c.beginPath();c.moveTo(0,490);let wobble=0;
  for(let x=0;x<=F;x+=2){wobble=.88*wobble+r()*3-1.5;
   let a=x/F,y=mix(start,end,a)-high*(.43*Math.sin(x*freq+seed)+.32*Math.sin(x*.026-1+seed)+.1*Math.sin(x*.041)+.17*Math.cos(x*.073+seed))+wobble;c.lineTo(x,y)}
  c.lineTo(F,490);c.closePath();c.fillStyle=ink;c.fill()
 }
 hill(252,356,36,.008,rail?'#ae8876':'#9a7790',1);
 hill(241,409,65,.009,rail?'#837c70':'#6d6988',8);
 hill(228,455,60,.011,rail?'#527775':'#485b78',.4);
 hill(304,493,51,.013,rail?'#315c61':'#2b435e',-1.2);
 for(let i=0;i<210;i++){let x=r()*F*.61,y=mix(325,441,x/976)+r()*44;box(c,x,y,3+r()*12,r()*25+35,r()>.78?'#eabd86':'#335456')}
 let horizon=420;
 box(c,0,horizon,F,G-horizon,grad(c,0,horizon,0,G,...(rail?['#f1bb82','#70948b','#236270','#0d3941']:['#f9c493','#b37b89','#355376','#18344f'])));
 for(let i=0;i<1700;i++){
  let y=r()*277,x=r()*F,b=r()*88;
  box(c,x,horizon+y,b,.8+r()*2.8,r()>.46?'#123e502e':'#ffdfac40')
 }
 for(let i=0;i<470;i++){let y=r()*279,x=sun+(r()+r()-1)*(125+y*.87);box(c,x,horizon+y,r()*49+3,r()*2.8+.5,'#fff2bece')}
 function clump(p,x,y,w,h,color){
  p.beginPath();p.moveTo(x,y);let k=0;
  for(let j=0;j<=w;j+=2){k=.85*k+.22*(r()-.5);p.lineTo(x+j,y-h*(.27+.73*(1-Math.cos(2*pi*j/w))/2+k))}
  p.lineTo(x+w,y);p.fillStyle=color;p.fill()
 }
 clump(c,1260,445,535,118,rail?'#31605c':'#484861');clump(c,-160,467,737,63,'#214450');
 for(let i=0;i<8;i++){let x=150+r()*420,y=104+r()*80,w=9+r()*13;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.56,y-w*.26,x,y+w*.34);c.quadraticCurveTo(x+w*.44,y-w*.62,x+w,y-w*.52);stroke(c,'#143543',1.8+r()*2)}
 if(rail){
  let iron='#1a3e40';
  for(let x=-30;x<1730;x+=200){
   box(c,x,452,23,254,iron);box(c,x-7,489,37,10,iron);
   path(c,'M'+(x+19)+' 486 q80 12 182 0 v26 q-92 -21 -182 0Z',iron);
   ln(c,x+5,589,x+88,493,iron,6);ln(c,x+214,589,x+131,493,iron,6);
   for(let j=7;j<193;j+=24)ln(c,x+j,460,x+j+12,487,iron,4);
   box(c,x+3,520,3,154,'#fdd97b50')
  }
  box(c,0,464,F,13,iron);box(c,0,461,F,3,'#d49259');
  for(let x=36;x<1800;x+=510){box(c,x,202,5,265,iron);box(c,x-21,213,62,5,iron);ln(c,x,256,x+46,220,iron,4);c.beginPath();c.moveTo(x,217);c.quadraticCurveTo(x+255,278,x+510,217);stroke(c,'#183941d9',2)}
 }else{
  clump(c,911,534,870,170,'#23344b');clump(c,1086,573,660,145,'#13253c');
  c.save();c.translate(1210,364);
  path(c,'M-43 41 L-22 -174 H22 L43 41Z',grad(c,-38,0,40,0,'#f3c691','#e8ae7c','#773d47','#362742'));
  box(c,-35,-183,70,12,'#171b31');box(c,-24,-222,48,40,'#ffd890');box(c,-32,-227,64,7,'#161f31');path(c,'M-38 -226 L0 -254 L38 -226Z','#181e33');
  for(let x of [-25,-11,10,23])box(c,x,-223,4,42,'#271b2c');box(c,-1,-274,3,22,'#271e31');
  for(let j=0;j<3;j++){box(c,-11,-128+j*49,10,22,'#362132');box(c,-11,-129+49*j,10,7,'#ffce8c')}
  for(let x=-40;x<=40;x+=10)box(c,x,-202,2,25,'#151831');box(c,-40,-202,80,2,'#151831');glow(c,0,-198,109,'#ffdf8880');c.restore()
 }
 function pine(x,y,h,col){
  v.save();v.translate(x,y);v.scale(h*.001,h*.001);v.fillStyle=col;v.beginPath();v.moveTo(0,-970);
  for(let k=1;k<39;k++){let a=k/39;v.lineTo(k*(2+r()*1.4),a*830-947+r()*13);v.lineTo(k*(3+r()*2.8),a*830-882);v.lineTo(k*1.12,a*830-913)}
  v.lineTo(14,0);v.lineTo(-14,0);
  for(let k=39;k>0;k--){let a=k/39;v.lineTo(-k*(3+r()*3.25),a*830-876);v.lineTo(-k*(.6+r()),a*830-928)}v.fill();v.restore()
 }
 for(let k=0;k<2;k++){
  let dir=k?-1:1;for(let j=0;j<2;j++){
   let col=rail?(j?'#092c31':'#144447'):(j?'#121d33':'#22334c');
   for(let i=0;i<70;i++){let a=r(),x=(k?F:0)+dir*a*(j?485:675),h=(1-a)**2*(k?350:585)*(.3+r()*.96)+r()*75;
   if(!rail)h*=k?.69:.9;pine(x,741,h,col)}
   clump(v,(k?1160:-333),790,735,162,col)
  }
 }
}
function drawStrip(c,t){
 const rail=show.id; c.save();c.scale(c.canvas.width/F,c.canvas.height/G);c.drawImage(land,0,0);
 const r=rng(228);
 if(rail){
  let x= -120+((t*112+434)%2370);
  c.save();c.translate(x,456);
  for(let i=0;i<4;i++){
   c.save();c.translate(-i*190,0);
   box(c,-184,-64,180,67,'#172f38',10);box(c,-180,-59,172,44,'#f1d492',5);box(c,-182,-25,176,18,'#b94229',1);
   box(c,-182,-30,176,6,'#de5c31');
   for(let j=0;j<8;j++){box(c,-176+j*21,-54,17,20,'#253c41',2);box(c,-173+j*21,-52,11,13,j===7&&!i?'#fff8ce':'#ffbd63',1);box(c,-174+j*21,-46,14,1,'#b86a37')}
   for(let j of [-160,-138,-55,-32])dot(c,j,1,6,'#1e2a35');
   box(c,-183,-64,170,4,'#ebc18a',3);box(c,-152,-70,48,7,'#293837');box(c,-186,-7,184,4,'#113136');
   if(i===0){box(c,-13,-31,10,10,'#fff8bd',5);glow(c,-2,-25,47,'#ffe891aa')}
   c.restore()
  }
  c.restore();
  for(let x=0;x<1600;x+=24)box(c,x,436,2.5,29,'#183739');box(c,0,435,1600,2.6,'#153a3b')
 }else{
  let x=580+Math.sin(t*2*pi/period)*308,y=526+5*Math.sin(t*1.6);
  c.save();c.translate(x,y);c.rotate(.032*Math.sin(t*1.7));path(c,'M-72 -6 H66 L49 12 H-41Z','#20253b');
  path(c,'M-4 -154 Q-9 -97 -63 -16 H-3Z','#ffd8a2');path(c,'M3 -133 L51 -17 H3Z','#eb8752');box(c,-2,-170,4,167,'#403044');c.restore();
  for(let j=0;j<63;j++){let a=r()*123;box(c,x-46+r()*90,541+a+Math.sin(2*t+j)*4,7+r()*20,2,'#201f3b64')}
  let a=Math.cos(t*.75);c.save();c.translate(1210,163);c.rotate(.16*a);
  path(c,'M0 0 L-1200 -156 L-1200 146Z',grad(c,0,0,-1110,0,'#ffe5ab8d','#ffd69402'));c.restore();
 }
 for(let i=0;i<220;i++){let x=(rail?1037:607)+(r()+r()-1)*264,y=428+r()*273;box(c,x,y,2+r()*24,1.8+Math.sin(t*3+i)*1.7,'#fffce3db')}
 c.drawImage(foreground,0,0);finishLandscape(c,t,rail);c.restore();paper(c,.24)
}
function poster(t){let a=can(F,G);drawStrip(pen(a),t);return a}

function finishLandscape(c,t,rail){
 const r=rng(46),x=rail?1037:607;
 c.save();c.globalCompositeOperation='screen';
 glow(c,x,247,rail?196:175,rail?'#ffd5826e':'#ffe6ca58');
 if(!rail){glow(c,1212,162,43,'#fadd9cac');dot(c,1212,162,4,'#fff4ce')}
 for(let i=0;i<82;i++) {
  let a=r()*1600,b=38+r()*365;
  c.globalAlpha=.24+.35*(1+Math.sin(t*.76+a));dot(c,a,b,r()*1.1+.4,'#fff4becc');
 }
 c.globalAlpha=1;c.restore();
 for(let i=0;i<4;i++){
  let u=1560-((t*17+i*33+119)%600),v=112+Math.cos(.43*t+i)*9+i*13;
  let l=11+i*.85,flex=7*Math.sin(2.8*t+i);
  c.beginPath();c.moveTo(u-l,v-flex);c.quadraticCurveTo(u-l*.58,v-3,u,v+3);c.quadraticCurveTo(u+l*.5,v-5,u+l,v-flex-4);stroke(c,rail?'#1b3a39ed':'#f6debdca',2);
 }
 for(let i=0;i<100;i++){
  let a=500+r()*585,b=570+r()*127;
  let z=.45+.45*Math.sin(.93*t+b);box(c,a+4*Math.sin(t+b),b,3+z*18,.7+z*1.55,rail?'#ffd4946c':'#ffceb765')
 }
}

landscape();return {drawStrip,poster};
};
