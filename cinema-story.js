(()=>{
"use strict";
if(!window.filmArtwork||!document.querySelector('#story')?.shadowRoot)return;
const host=document.getElementById('story'),root=host.shadowRoot;
const $=s=>root.querySelector(s),pi=Math.PI,rad=pi/180,W=12,H=6.5,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{let y=cl((x-a)/(b-a));return y*y*(3-2*y)},pad=n=>String(n).padStart(2,'0');
const CJK='"Songti SC","Noto Serif CJK SC",SimSun,"STSong",serif',ENG='Georgia,"Times New Roman",serif',SANS='"Helvetica Neue",Arial,"Microsoft YaHei",sans-serif';
const archive=StreetVisit;
const titles=['POSTCARDS FROM THE SEA','SOUTH OF THE PLATFORM'];const works=archive.programme.map((m,i)=>({...m,id:i,en:titles[i],name:m.title,len:m.length,ink:i?'#103e3a':'#183951',hall:i?3:2}));let show=works[1],seat=19,tall=false,playTime=5.96,mark=null,taken=new Set(archive.taken);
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
function frame(c,x,y,w,h,col,l=2,r=0){c.beginPath();c.roundRect(x,y,w,h,r);stroke(c,col,l)}
function outline(c,w,h){
 c.beginPath();c.roundRect(0,0,w,h,20);
 for(let a of [0,w])for(let i=0;i<21;i++){c.moveTo(a+8,(i+.5)*h/21);c.arc(a,(i+.5)*h/21,8,0,pi*2)}
 for(let a of [0,h]){let x=w*.802;c.moveTo(x+30,a);c.arc(x,a,30,0,pi*2)}
 c.clip('evenodd')
}
function seal(c,x,y,s,color,home=false){
 c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.17);dot(c,0,0,106,'#ffe8bde8');
 for(let [r,b] of [[100,4],[92,1.8],[68,2]]){c.beginPath();c.arc(0,0,r,0,2*pi);stroke(c,color,b)}
 for(let [v,d] of [['N I A N A   P I C T U R E S',1],['S T R E E T    C I N E M A',-1]]){
 [...v].forEach((l,i)=>{c.save();c.rotate(d*(i/(v.length-1)-.5)*2.46);txt(c,l,0,-d*81,'bold 14px '+ENG,color);c.restore()})}
 for(let a of [-81,81])star(c,a,0,10,color);
 txt(c,home?'居  家':'入  场',0,-11,'bold 42px '+CJK,color);ln(c,-49,14,49,14,color,2);
 txt(c,home?'AT HOME':'ADMIT ONE',0,33,'bold 13px '+ENG,color,'center',1.6);c.restore()
}
function wings(c,x,y,r,col){
 c.save();c.translate(x,y);c.scale(r,r);star(c,0,0,17,col);
 for(let k of [-1,1]){c.save();c.scale(k,1);for(let i=0;i<3;i++)path(c,'M17 '+(-10+7*i)+' h'+(50-10*i)+' l-6 4 H'+(22-i*3)+'Z',col);c.restore()}c.restore()
}

let land;
function landscape(){land=filmArtwork(show.id)}
function drawStrip(c,t){land.drawStrip(c,t)}
let filmFrame=0,uploaded=-1;
function frameFilm(){drawStrip(pen(screen),playTime);filmFrame++}
function paintHomeStrip(){const a=can(640,280);drawStrip(pen(a),playTime);return a.toDataURL('image/jpeg',.9)}

const main=$('#stage');
let vw=1000,vh=700,dpr=1,eyeBasis,liveGL,renderer,paperTex,canTurn=true,form={},mood=1,shimmer=0,spot=0,clock=0,angle=0,places=[],savedDepth,baseShade;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],move=(a,b,v)=>[a[0]+b[0]*v,a[1]+b[1]*v,a[2]+b[2]*v],interp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const right=[1,0,0],up=[0,1,0],out=[0,0,1];
function setupView(yaw,pitch,roll,aim,dist,f,cent){
 const s=Math.sin(yaw),c=Math.cos(yaw),a=Math.sin(pitch),b=Math.cos(pitch),k=Math.cos(roll),l=Math.sin(roll);
 const X=[c,0,-s],Y=[-a*s,b,-a*c];
 eyeBasis={right:add(mul(X,k),mul(Y,l)),up:add(mul(X,-l),mul(Y,k)),back:[b*s,a,c*b],aim,dist,f,cent};
}
function project(V){
 let {right:R,up:U,back:B,aim:A,f,dist,cent}=eyeBasis;
 let x=V[0]-A[0],y=V[1]-A[1],z=V[2]-A[2],D=dist-(x*B[0]+y*B[1]+z*B[2]);
 return [(x*R[0]+y*R[1]+z*R[2])*f+(eyeBasis.ox||0)*D,-(x*U[0]+y*U[1]+z*U[2])*f+D*(cent-vh*.5),D]
}
const at2=p=>[vw*.5+p[0]/p[2],vh*.5+p[1]/p[2],p[2]],proj=P=>at2(project(P));
function cssFallback(){
 const c=pen(main);let jobs=[];
 function tri(m,p,q,r,a,b,e){
  let X=b[0]-a[0],Y=b[1]-a[1],x=e[0]-a[0],y=e[1]-a[1],den=X*y-x*Y;if(!den)return;
  const A=((q[0]-p[0])*y-(r[0]-p[0])*Y)/den,B=((q[1]-p[1])*y-(r[1]-p[1])*Y)/den,C=((r[0]-p[0])*X-(q[0]-p[0])*x)/den,D=((r[1]-p[1])*X-(q[1]-p[1])*x)/den;
  let mx=(p[0]+q[0]+r[0])/3,my=(p[1]+q[1]+r[1])/3;
  let grow=k=>{let x=k[0]-mx,y=k[1]-my,f=1+Math.min(.12,1.68/(1+Math.hypot(x,y)));return [mx+f*x,my+f*y]};
  c.save();c.beginPath();c.moveTo(...grow(p));c.lineTo(...grow(q));c.lineTo(...grow(r));c.closePath();c.clip();
  c.transform(A,B,C,D,p[0]-A*a[0]-C*a[1],p[1]-B*a[0]-D*a[1]);c.drawImage(m,0,0);c.restore()
 }
 return {start(){jobs=[];c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,vw,vh)},flush(){
  jobs.sort((a,b)=>b.d-a.d);for(const {m,p,uv,l} of jobs){
    const pt=(s,t)=>at2(interp(interp(p[0],p[1],s),interp(p[2],p[3],s),t)),tx=(s,t)=>[mix(uv[0],uv[2],s)*m.width,mix(uv[1],uv[3],t)*m.height];
    let n=m===screen?10:m===frameWall?6:m===carpet?4:m===tread?2:m===wing?3:1;
    c.globalAlpha=1;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     let a=i/n,b=(i+1)/n,e=j/n,f=(j+1)/n;
     const V=[pt(a,e),pt(b,e),pt(a,f),pt(b,f)],U=[tx(a,e),tx(b,e),tx(a,f),tx(b,f)];
     tri(m,V[0],V[1],V[2],U[0],U[1],U[2]);tri(m,V[1],V[2],V[3],U[1],U[2],U[3])
    }
  }c.globalAlpha=1
 },quad(m,p,l,e,uv){if(p.some(v=>v[2]<.04))return;
  let d=p.reduce((s,t)=>s+t[2]*.25,0);
  if(m===paperTex){const [a,b,c]=p.map(at2);if((b[0]-a[0])*(c[1]-a[1])<(c[0]-a[0])*(b[1]-a[1]))return;d=.05}
  if(m===drape)d-=.13;if(m===apron)d-=.28;if(m===screen)d-=2.3;if(m===frameWall)d+=2;
  jobs.push({m,p,uv,l,d})},update(){},discard(){}}
}
function createEngine(){
 let g=main.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
 liveGL=!!g;
 if(!g)return cssFallback();
 const pr=g.createProgram();
 function link(type,src){let s=g.createShader(type);g.shaderSource(s,'#version 300 es\n'+src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));g.attachShader(pr,s);g.deleteShader(s)}
 link(g.VERTEX_SHADER,'precision highp float; in vec3 pos; in vec2 uv; in vec2 mat; uniform vec2 viewport; out vec2 v; out vec2 info; void main(){v=uv;info=mat;gl_Position=vec4(pos.xy*vec2(2.,-2.)/viewport,pos.z-.23,pos.z);}');
 link(g.FRAGMENT_SHADER,'precision highp float; in vec2 v; in vec2 info; uniform sampler2D image; uniform vec3 sun; out vec4 color; void main(){vec4 s=texture(image,v); if(s.a<0.035)discard;vec3 m=s.rgb*info.x; if(info.y>0.5 && info.y<1.5){float x=v.x+.28*v.y-sun.x;float shine=.13*exp(-x*x*12.)+.32*exp(-x*x*230.);m+=vec3(1.,.88,.55)*shine*(.28+max(0.,s.r-s.b));m*=.97+.07*(1.-v.y);}else if(info.y>1.5&&info.y<2.5){float x=.5-.5*cos(v.x*6.2832*10.);m*=.6+.6*pow(x,.55);m+=vec3(.08,.025,.018)*pow(x,2.);}else if(info.y>2.5&&info.y<3.5){vec2 q=v-.5;m*=1.12-.45*dot(q,q);m+=vec3(.013,.012,.008);}color=vec4(m,s.a);}');
 g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
 g.useProgram(pr);
 const buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);let pointer=0;
 for(let [key,q] of [['pos',3],['uv',2],['mat',2]]){let j=g.getAttribLocation(pr,key);g.enableVertexAttribArray(j);g.vertexAttribPointer(j,q,g.FLOAT,false,28,pointer);pointer+=q*4}
 let sun=g.getUniformLocation(pr,'sun'),viewport=g.getUniformLocation(pr,'viewport'),map=new Map(),batch=new Map();
 g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ONE,g.ONE_MINUS_SRC_ALPHA);g.clearColor(0,0,0,0);
 function update(img){
  if(!map.has(img)){
   let tex=g.createTexture();map.set(img,tex);g.bindTexture(g.TEXTURE_2D,tex);
   for(let key of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,key,g.CLAMP_TO_EDGE);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,img.dynamic?g.LINEAR:g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)
  }else g.bindTexture(g.TEXTURE_2D,map.get(img));
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);
  if(!img.dynamic)g.generateMipmap(g.TEXTURE_2D)
 }
 return {dispose(){
   for(const t of map.values())g.deleteTexture(t);
   map.clear();batch.clear();g.deleteBuffer(buf);g.deleteProgram(pr)
 },discard(img){if(map.has(img)){g.deleteTexture(map.get(img));map.delete(img)}},
 update,start(){
  batch.clear();g.viewport(0,0,main.width,main.height);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform2f(viewport,vw,vh);g.uniform3f(sun,shimmer,spot,clock)
 },quad(m,p,l,e,u){
  if(!batch.has(m))batch.set(m,[]);
  let b=batch.get(m);for(let i of [0,1,2,2,1,3]){let a=p[i];b.push(a[0],a[1],a[2],u[i%2?2:0],u[i>1?3:1],l,e)}
 },flush(){
   for(let [m,q] of batch){if(!map.has(m))update(m);else g.bindTexture(g.TEXTURE_2D,map.get(m));
    g.bufferData(g.ARRAY_BUFFER,new Float32Array(q),g.STREAM_DRAW);g.drawArrays(g.TRIANGLES,0,q.length/7)}
 }}
}
const defaultUV=[0,0,1,1];
function panel(m,a,b,c,d,l=1,e=0,uv=defaultUV){
 let p=[project(a),project(b),project(c),project(d)];
 if(p.every(q=>q[2]<.115))return;
 renderer.quad(m,p,l,e,uv)
}
function face(m,o,x,y,w,h,l=1,fx=0,uv=defaultUV){
 let a=move(o,y,h),b=move(a,x,w);
 panel(m,a,b,o,move(o,x,w),l,fx,uv)
}
function flat(m,o,w,h,l=1,fx=0){panel(m,o,move(o,right,w),move(o,out,h),move(move(o,right,w),out,h),l,fx)}

function drawWood(c,w,h){
 box(c,0,0,w,h,grad(c,0,0,w,0,'#48251e','#8e5931','#42251c','#583624'));
 for(let i=0;i<h;i+=3)box(c,0,i,w,1,i%2?'#e5b77045':'#090f1482')
}
const tex=(w,h,fn)=>{const a=can(w,h);fn(pen(a),w,h);return a};
let trim,wood,edgeInk,edgePaper,frameWall,carpet,tread,riser,apron,drape,wing,dark,seatSheet,seatSide,padSeat;
function prepareHall(){
 if(trim)return;
trim=tex(160,64,(c,w,h)=>{box(c,0,0,w,h,grad(c,0,0,0,h,'#503019','#e6bd74','#f7e9af','#b37c3a','#613416'));paper(c,.21)});
wood=tex(512,64,drawWood),edgeInk=tex(96,32,(c,w,h)=>box(c,0,0,w,h,'#1c302f'));
edgePaper=tex(512,80,(c,w,h)=>{box(c,0,0,w,h,'#e5c992');for(let y=0;y<h;y+=6)box(c,0,y,w,2,'#76552e77')});
frameWall=tex(1920,1040,(c,w,h)=>{
 outline(c,w,h);box(c,0,0,w,h,grad(c,0,0,0,h,'#162624','#25433e','#182725','#091516'));frame(c,16,16,w-32,h-32,'#cc9c4d',4,12);
 frame(c,29,29,w-58,h-58,'#d8b26a',1,9);
 for(let x=47;x<w;x+=18)ln(c,x,41,x,h-39,'#142928',4);
 for(let i=0;i<135;i++){let a=i/134*pi;ln(c,960,400,960+980*Math.cos(a),400-583*Math.sin(a),i%3?'#c69a4c46':'#ceac7158',2)}
 for(let j=0;j<4;j++){
  let pad=78+j*22;
  box(c,pad,152-j*15,w-pad*2,h-250,grad(c,0,94,0,810,'#345249','#142421','#0a1717'),12);
  frame(c,pad,152-j*15,w-pad*2,h-250,'#ac783b',6,7);
  frame(c,pad+7,157-j*15,w-pad*2-14,h-262,'#f4d797',2,8);
 }
 box(c,158,150,w-316,810,'#0c1414');
 frame(c,162,150,w-324,808,'#eaba6d',4,2);
 for(let X of [61,100,1820,1859]){
  box(c,X-12,173,25,744,grad(c,X-12,0,X+13,0,'#67381c','#b87e3b','#f4d191','#9b672d','#6e3f22'),3);
  for(let a of [185,882])box(c,X-16,a,32,18,'#d8b26e',3)
 }
 for(let i=0;i<30;i++){let x=181+i*53.8;glow(c,x,139,20,'#ffb23e84');dot(c,x,139,4.8,'#ffda80');dot(c,x,139,2.8,'#fffbd1')}
 for(let i=0;i<4;i++)for(let s of [-1,1]){ln(c,960+s*355,53+10*i,960+s*(689-i*45),53+10*i,'#e4bb72',3)}
 box(c,625,22,670,90,'#162824');txt(c,'N I A N A   P I C T U R E S',960,68,'bold 38px '+ENG,'#ffe2a4','center',3);
 for(let x of [607,1313])star(c,x,65,19,'#edbb69');
 for(let s of [51,1869])for(let y=251;y<820;y+=120)star(c,s,y,10,'#ffdda0');
 paper(c,.13)
});
carpet=tex(1680,910,(c,w,h)=>{
 outline(c,w,h);box(c,0,0,w,h,grad(c,0,0,0,910,'#0e211e','#2e3b30','#302316','#342820','#0e211f'));
 for(let i of [9,22,43,129,1548,1634,1656,1669])box(c,i,36,4,h-48,'#cf9952');
 box(c,210,150,w-420,708,'#291b19');
 frame(c,23,23,w-46,h-46,'#e2bd78',3,5);
 for(let i=0;i<5;i++)for(let s of [93,1587]){
   let y=307+i*122;
   txt(c,pad(i+1),s,y,'bold 34px '+ENG,'#f4d599');
   ln(c,s-24,y+43,s+24,y+43,'#dba65d',4);glow(c,s,y+42,61,'#feb84c52')
 }
 for(let x=233;x<1450;x+=59){star(c,x,123,6,'#f4d391')}
 paper(c,.5)
});
tread=tex(1480,148,(c,w,h)=>{
 box(c,0,0,w,h,grad(c,0,0,0,h,'#120f0e','#372321','#3e2425','#170f0e'));box(c,715,0,50,h,'#3a3022');
 for(let i of [12,703,779,1464])box(c,i,0,2,h,'#d8b17d');
 for(let i=0;i<8;i++){let x=(i<4?116:183)+i*168;glow(c,x,104,95,'#070908c5')}
 star(c,740,74,12,'#936c38');paper(c,.46)
});
riser=tex(700,110,(c,w,h)=>{
 box(c,0,0,w,h,'#171817');for(let j of [12,26,86])box(c,0,j,w,3,'#c69750');box(c,0,0,w,10,'#f3ce8c')
});
apron=tex(1550,148,(c,w,h)=>{
 box(c,0,0,w,h,grad(c,0,0,0,h,'#0a1412','#172524','#142421','#0c1112'));frame(c,7,8,w-14,h-16,'#be8f48',4,4);
 for(let a of [24,117])box(c,45,a,w-90,1.5,'#e4c183');
 for(let x=29;x<w;x+=108){star(c,x,68,15,'#b79555');for(let s of [20,32,44,56,68,80])ln(c,x+s,47,x+s,91,'#7f693d',2)}
 for(let x=56;x<w;x+=68){glow(c,x,18,30,'#ffb15275');dot(c,x,18,5,'#ffedba')}
});
drape=tex(1030,768,(c,w,h)=>{
 box(c,0,0,w,h,grad(c,0,0,0,h,'#491011','#a72518','#922017','#601411','#401515'));
 for(let y of [7,21,711,723,748])box(c,0,y,w,4,'#e7ad5c');for(let x=0;x<w;x+=22)box(c,x,726,7,14,'#d3a461');paper(c,.33)
});
wing=tex(290,900,(c,w,h)=>{
 box(c,0,0,w,h,grad(c,0,0,w,0,'#091512','#17312e','#0c1919'));
 for(let i=9;i<84;i+=14){
  frame(c,i,i,w-i*2,h-i*2,'#af813f',4,1)
 }
 for(let k of [-1,1]){
  for(let i=0;i<9;i++){ln(c,w/2,h/2+90*k,39+i*26,450+380*k,'#d7a353',3)}
  star(c,w/2,450+228*k,18,'#ffe6a0')
 }
 glow(c,145,450,164,'#febc547d');
 path(c,'M145 310 L196 450 L145 590 L94 450Z','#6e4326','#c39159',6);
 path(c,'M145 329 L180 450 L145 571 L110 450Z','#f3ae51','#efbe6a',5);
 path(c,'M145 340 L155 450 L145 560 L135 450Z','#ffebad');glow(c,145,450,93,'#ffe59ba1')
});
dark=tex(18,18,(c,w,h)=>box(c,0,0,w,h,'#0c1212'));
seatSheet=tex(8*216,3*210,(c,w,h)=>{
 for(let t=0;t<3;t++)for(let i=0;i<8;i++){
  c.save();c.translate(i*216,210*t);
  const clrs=[['#571814','#972c21','#be4330','#751a18','#331719'],['#152423','#243535','#354542','#192323','#091513'],['#74351d','#d38838','#f8c362','#aa5e1d','#5a2716']][t];
  box(c,4,3,208,206,grad(c,0,0,0,210,clrs[2],clrs[0],clrs[4]),[51,51,17,17]);
  box(c,10,9,196,192,grad(c,0,8,0,203,...[clrs[2],clrs[1],clrs[1],clrs[3],clrs[4]]),[45,45,19,19]);
  frame(c,9,8,198,194,t===1?'#5d5b48':'#e4a361',2,[49,49,17,17]);
  frame(c,18,18,180,174,t===1?'#273337':'#4d19175e',3,33);
  for(let x of [48,76,104,132,160]){box(c,x,102,4,69,'#1e0c0b34',2);box(c,x+4,102,2,67,'#ffe29f1f',1)}
  box(c,66,35,84,51,t===1?'#122220':'#45271b',12);
  frame(c,66,35,84,51,t===1?'#57625a':'#e5bd72',2,12);
  txt(c,t===1?'×':pad(i+1),108,61,'bold 41px '+ENG,t===1?'#a2aaa2':'#ffe6ac');
  for(let x of [11,181]){box(c,x,149,22,60,'#341e16',6);box(c,x,149,22,12,t===1?'#595a49':'#cea35c',6)}
  c.restore()
 }c.save();c.globalCompositeOperation="source-atop";c.globalAlpha=.072;c.fillStyle=c.createPattern(grain,"repeat");c.fillRect(0,0,w,h);c.restore()
});
seatSide=tex(80,180,(c,w,h)=>{box(c,0,0,w,h,grad(c,0,0,w,h,'#69221b','#431210','#261215'),8);ln(c,8,8,8,170,'#a27841',2)});
padSeat=tex(220,150,(c,w,h)=>{box(c,6,2,208,145,grad(c,0,0,0,140,'#491715','#902c1e','#721d19','#361916'),27);frame(c,11,6,196,135,'#ce885d',2,18)});

}
function clearHall(){
 renderer?.dispose?.();renderer=null;uploaded=-1;
 [trim,wood,edgeInk,edgePaper,frameWall,carpet,tread,riser,apron,drape,wing,dark,seatSheet,seatSide,padSeat]=[];
 places=[];
}
const screen=$('#feature');screen.dynamic=true;
const xp=i=>(i%8-3.5)*1.115+(i%8<4?-.2:.2);
const row=i=>Math.floor(i/8),zp=i=>2.51+row(i)*rowPitch(),yp=i=>.16+row(i)*.185;

function rowSeating(p,ride,warm){
 for(let r=0;r<5;r++){
  if(p<.27+r*.071) continue;const z=zp(r*8),rise=sm(.27+r*.071,.693+r*.071,p),y=yp(r*8)*rise,glow=mix(.53,1,sm(.22,.8,p))*mix(1,.48,ride),alpha=rise*1.575;
  let v=[0,Math.sin(alpha),-Math.cos(alpha)],N=[0,Math.cos(alpha),Math.sin(alpha)];
  flat(tread,[-5.02,y,z+.163-rowPitch()],10.04,rowPitch()+.002,glow);
  face(riser,[-5.02,0,z+.161],right,up,10.04,y,glow);
  for(let i=8*r;i<8*r+8;i++){
   let x=xp(i),t=taken.has(i)?1:(i===seat||i===hover)?2:0,z0=z+(t===2?.025:0);
   const bump=t===2?.093*rise:0,light=glow*(t===2?1.20:1);
   let base=[x-.497,y+.012,z0],height=.845+bump;
   if(liveGL){
    flat(t===1?edgeInk:padSeat,[x-.45,y+.021+.235*rise,z-.686],.9,.6,light);
    for(let side of [-1,1])face(t===1?edgeInk:seatSide,move(base,right,side>0?.978:.016),v,N,height*.88,.13,glow);
    face(t===1?edgeInk:seatSide,move(base,v,height*.87),right,N,.935,.139,glow)
   }
   const point=move(base,N,.14),top=move(point,v,height);
   const label=(i%8)/8,src=[label,t/3,label+1/8,(t+1)/3];
   face(seatSheet,point,right,v,.994,height,light,0,src);
   const hit=proj(move(move(point,right,.497),v,height*.64)),left=proj(top),bot=proj(move(point,right,.994));
   places.push({i,x:hit[0],y:hit[1],radius:Math.abs(left[0]-bot[0])*.56,height:Math.abs(left[1]-bot[1])*.66})
  }
 }
}

const rowPitch=()=>env.deep?1.37:.895,floorLength=()=>H+4*(rowPitch()-.895);
const sitPos=i=>[xp(i),yp(i),zp(i)];
function viewAt(p,r){
 const {W0,Y0,sceneTop,sceneBottom,compact,wide}=env;
 const sweep=Math.sin(pi*p);
 let yaw=rad*(-2.7*p-14*sweep)+mouseX*p*.035,pitch=rad*((compact?46:36.8)*p+7*sweep+mouseY*p*1.6),roll=-rad*2.4*sweep;
 let aim=interp([0,3.296,.128],[0,2.5,2.24],p),D=29;
 let destY=(sceneTop+sceneBottom)/2;
 setupView(yaw,pitch,roll,aim,D,1,vh*.5);
 let q=[];
 for(let x of [-6.08,6.08]) for(let [y,z] of [[0,0],[6.64,0],[0,floorLength()+.04],[1.3,floorLength()],[5.8,2.1]]){const a=project([x,y,z]);q.push([a[0]/a[2],a[1]/a[2]])}
 const xs=q.map(k=>k[0]),ys=q.map(k=>k[1]),L=Math.min(...xs),R=Math.max(...xs),T=Math.min(...ys),B=Math.max(...ys);
 const endF=Math.min(vw*(compact?.973:.897)/(R-L),(sceneBottom-sceneTop)/(B-T)),startF=W0*D/8.82;
 let f=mix(startF,endF,sm(.005,1,p)),oy=mix(Y0,destY-(T+B)*.5*f,p),ox=-.5*(L+R)*f*p;
 const z=sm(0,1,look),[x,y,depth]=interp(sitPos(seat),sitPos(other),z);
 const camera=[x,y+1.19+Math.sin(pi*z)*.31,depth-.23],target=[x*.082,2.88,.14];
 const [dx,dy,dz]=camera.map((v,i)=>v-target[i]),sitD=Math.hypot(dx,dy,dz);
 const fy=Math.min(vw*(compact?.65:.44),(sceneBottom-sceneTop)*1.25);
 const distance=1/mix(1/D,1/sitD,r),F1=mix(f/D,fy/sitD,r)*distance;
 let gaze=interp(aim,target,r);gaze[1]+=.29*Math.sin(pi*r);
 setupView(mix(yaw,Math.atan2(dx,dz),r),mix(pitch,Math.asin(dy/sitD),r),roll*(1-r),gaze,distance,F1,mix(oy,destY-(compact?4:0),r));
 eyeBasis.ox=ox*(1-r)
}
function buildHall(p,r){
 prepareHall();prepareProjector();if(liveGL&&uploaded!==filmFrame){renderer.update(screen);uploaded=filmFrame}
 renderer.start();places=[];viewAt(p,r);
 const border=sm(.01,.525,p),lightness=1-.47*r,extend=sm(.08,.81,p);
 const rise=sm(.05,.98,p);
 const wall=(material,x,y,z,w,h,l=1,fx=0,uv=defaultUV)=>face(material,[x,y,z],right,up,w,h,l,fx,uv);
 if(border>.0001){
  const ww=mix(8.83,12,border),ht=mix(3.88,H,border);
  wall(frameWall,-ww/2,(3.296-ht/2)*(1-border)+.08*border,0,ww,ht,lightness);
  const ledge=1.232-.035*border;
  wall(trim,-4.494,ledge,.091,8.988,4.045,.98-.59*r);
  wall(dark,-4.458,1.242,.112,8.916,3.94,1);
  if(p>.1){
   for(let d of [-1,1]){
    const spread=sm(.095,.72,p),way=[d*(5.08+.73*border),.2,.04];
    const side=[d*1.87*Math.sin(spread*pi),0,2.15*spread];
    face(wing,way,side,up,1,5.78*border,lightness);
    face(trim,add(way,side),right,up,.046,5.78*border,lightness);
    let length=border*(.55+1.29*Math.sin(pi*spread)),w=4.992;
    const anchor=(a,y)=>[d*(w-a*length-.08*Math.sin(a*pi)*Math.sin(y*pi)),3.23+(y-.5)*4.82*border,.215+.071*Math.cos(a*20*pi)+.145*a];
    if(liveGL){
      for(let j=0;j<40;j++){
       let v=j/40,u=(j+1)/40;
       panel(drape,anchor(v,1),anchor(u,1),anchor(v,0),anchor(u,0),.94-.5*r,2,[v,0,u,1])
      }
    }else wall(drape,d<0?-w:w-length,3.23-2.41*border,.3,length,4.82*border,.94-r*.42);
   }
  }
 }
 wall(screen,-4.41,1.366,.128,8.82,3.86,1,3);
 if(p>.134){
  const base=sm(.134,.598,p);
  const fold=sm(.135,.535,p),ht=1.215*(1-base);
  const hinge=[-6,ht,0];
  const flap=[0,-Math.sin((1-fold)*1.32),Math.cos((1-fold)*1.32)];
  const tip=move(hinge,flap,floorLength());
  panel(carpet,hinge,move(hinge,right,12),tip,move(tip,right,12),(.47+.53*fold)*(1-.58*r));
  face(edgePaper,move(tip,up,-.085),right,up,12,.085,.7-.35*r);
  wall(apron,-4.995,ht+.012,.23,9.99,.895*base,1-.39*r);
  if(p>.3)rowSeating(sm(.252,.95,p),r,1)
 }
 renderer.flush();
 const shadow=$('#floorShadow');
 let s=sm(.22,.99,p)*(1-r);
 if(s>.003){
   const a=proj([-5.6,0,floorLength()-.4]),b=proj([5.6,0,floorLength()-.4]);
   shadow.style.cssText='left:'+a[0]+'px;top:'+(.5*(a[1]+b[1])-29)+'px;width:'+(b[0]-a[0])+'px;height:61px;opacity:'+s*.83
 }else shadow.style.opacity=0
}
function findSeat(x,y){
 let best=1.48,who=-1;
 for(let a of places){
   let d=Math.hypot((a.x-x)/Math.max(a.radius,11),(a.y-y)/Math.max(a.height,9));
   if(d<best){best=d;who=a.i}
 }
 return who
}
function measureSeat(i){return (row(i)+1)+' 排 '+(i%8+1)+' 座'}
function contrast(){
 if(previous>=0&&previous!==seat)return previous;
 return row(seat)<2?36:2
}
function lightHint(i){
 hover=i;const tip=$('#tip');tip.hidden=i<0;
 if(i<0)return;
 let a=places.find(k=>k.i===i);if(!a)return;
 tip.textContent=measureSeat(i)+(taken.has(i)?'　已售':'　试坐');tip.style.left=cl(a.x,72,vw-72)+'px';tip.style.top=a.y-a.height-7+'px'
}
function refreshSeat(){
 $('#sit').textContent='试坐　'+measureSeat(seat)+'  ↗';
 let shown=targetLook===1?other:seat;
 $('#bearing').innerHTML=measureSeat(shown)+'<small>'+(row(shown)<2?'前排':row(shown)===2?'中排':'后排')+' · '+(shown%8<2?'左侧':shown%8>5?'右侧':'中间')+(targetLook?'　对比中':'')+'</small>';
 $('#compare').textContent=targetLook?'松开返回':'按住对比 '+(row(other)+1)+'排'+(other%8+1)+'座';
 press($('#compare'),targetLook>0);
 $$('.print').forEach(b=>b.disabled=!!targetLook);
 $('#sr').textContent='当前'+measureSeat(shown);
}
function chooseChair(i,now=true){
 if(i<0||i>=40||riding||homeMode||!canUse())return;
 if(taken.has(i)){say('这个座位已售，试试红色座椅');return}
 if(seat!==i&&visited)previous=seat;
 seat=i;chairs[selected]=seat;other=contrast();publish();
 lightHint(-1);refreshSeat();
 if(now)fly(true);redraw()
}
function fly(on){
 if(homeMode||!canUse())return;
 if(on){other=contrast();visited=true}
 look=targetLook=0;rideGoal=+on;riding=on;lightHint(-1);
 if(!animateIt)ride=rideGoal;
 else{moveStart=performance.now();rideFrom=ride}
 updateAct();refreshSeat();redraw()
}
function compare(on){
 if(!riding||dialog.open&&on)return;
 targetLook=+on;
 if(!animateIt)look=targetLook;
 refreshSeat();redraw()
}

const lounge=$('#room');
let wallpapers=[],lampOn=true,lit=1,hasCat=false,narrowSet=null;
function livingRoom(on){
 let page=can(1760,990),c=pen(page),r=rng(504),brass=on?'#d9af65':'#7f6b4b';
 c.scale(1.1,1.1);
 const rect=(...v)=>box(c,...v),line=(...v)=>ln(c,...v),spot=(...v)=>glow(c,...v),ink=(...v)=>path(c,...v),circle=(...v)=>dot(c,...v);
 function oval(x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*pi);c.fillStyle=col;c.fill()}
 function outlineRect(x,y,w,h,col,t=2,k=0){frame(c,x,y,w,h,col,t,k)}
 rect(0,0,1600,900,grad(c,0,0,0,700,'#101f25','#345148','#233e37','#102523'));
 for(let i=0;i<110;i++){
  let u=r()*1600;
  line(u,0,u,669,'#07182129',1+r()*2)
 }
 for(let x=30;x<1600;x+=192){outlineRect(x,53,169,525,'#081b1a66',6);outlineRect(x+5,59,159,512,'#bb9c6240',2)}
 rect(0,0,1600,32,grad(c,0,0,0,32,'#071011','#193027','#514e31','#0b1919'));
 rect(0,602,1600,80,'#2d2219');for(let i=0;i<1650;i+=20)rect(i,613,15,63,grad(c,i,0,i+16,0,'#6c4426','#2d241b'));
 rect(0,596,1600,13,'#452d1a');rect(0,597,1600,3,'#ad7240');
 rect(0,675,1600,280,grad(c,0,675,0,920,'#161716','#764732','#361f19'));
 for(let x=-400;x<2100;x+=88)line(800+(x-800)*.36,675,x,900,'#120f1094',2.2);
 for(let a of [690,713,749,799,870])line(0,a,1600,a,'#170e0e98',1.5);
 oval(788,776,602,83,'#1c1d1d');oval(788,772,596,81,'#795039');
 for(let i=0;i<16;i++){c.beginPath();c.ellipse(788,772,585-i*15,78-i*2,0,0,2*pi);stroke(c,['#c29660','#324640','#4c2d25'][i%3],2.6)}
 if(on){spot(300,386,730,'#ffa02c93');spot(1320,353,480,'#fda84833')}
 spot(782,333,610,on?'#ffda9529':'#89cbe071');
 // A window above the record collection.
 rect(1243,72,319,459,'#1c1716',5);rect(1255,85,293,431,grad(c,0,73,0,532,'#071827','#1c415d','#c48874'));
 for(let k=0;k<42;k++)circle(1263+r()*260,87+249*r(),.8+r()*1.7,'#ffecbc');
 circle(1462,169,43,'#ffebc3');circle(1447,154,40,'#1a374f');
 for(let x=1260;x<1545;x+=31){
   let y=340+r()*104;rect(x,y,34,521-y,'#142532');
   for(let i=0;i<4;i++)for(let j=0;j<2;j++)rect(x+5+12*j,y+i*16+7,6,8,r()>.5?'#e5b368':'#2d4349')
 }
 for(let x of [1255,1390,1537])rect(x,78,11,448,'#241a19');
 rect(1249,280,308,11,'#251817');rect(1236,515,342,19,'#644128');
 for(let x of [1215,1498])for(let j=0;j<5;j++){
   let k=x+j*23;
   rect(k,53,28,516,grad(c,k,0,k+28,0,'#2b1d21','#823e30','#4c241c','#2d1e23'),6)
 }
 rect(1170,52,430,5,brass);
 // Backlit poster on the left.
 rect(55,88,207,282,'#201c17');rect(61,94,195,270,'#be986b');rect(70,103,177,252,'#272821');rect(82,115,153,228,'#ccc497');
 rect(93,126,131,173,'#3f6b68');circle(150,203,49,'#e9b473');ink('M93 238l43 -46 46 57 42 -30v79H93Z','#913f29');ink('M93 267l58 -21 73 25v28H93Z','#1a3737');
 txt(c,'NIANA',160,318,'bold 16px '+ENG,'#332822','center',3);
 // Speakers, books and amplifier.
 oval(796,683,566,36,'#090e0efa');rect(363,547,868,118,'#462e1b',7);
 for(let x of [382,1198])rect(x,650,17,36,'#432716');
 rect(354,545,886,13,'#865131');rect(363,547,865,2,'#e1a060');
 rect(373,563,848,89,'#211b18',3);
 for(let x=394;x<1207;x+=16){
  if(x>670&&x<952)continue;let h=48+r()*34;
  rect(x,649-h,14,h,['#793c2d','#a97540','#495e4b','#d5af75','#293e38'][Math.floor(r()*5)]);
  rect(x+2,655-h,10,1.5,brass);rect(x+1,640,11,1,'#201b1466')
 }
 rect(686,578,249,67,'#0d1519',5);outlineRect(690,582,241,59,brass,2,5);
 for(let x of [723,900]){circle(x,611,21,'#363c35');circle(x,610,16,'#776854');circle(x,610,13,'#1e211e')}
 for(let i=0;i<20;i++)rect(764+i*5,614-r()*15,3,10,'#cf8c49');
 for(let x of [271,1231]){
  rect(x,456,96,211,'#5b3322',10);rect(x+7,464,82,194,'#1b1c19',8);
  for(let y of [515,599]){circle(x+48,y,34,'#332919');circle(x+48,y,29,'#090f0f');circle(x+48,y,14,'#26221b')}
 }
 // Brass film lamp and softly pleated shade.
 c.save();
 if(narrowSet){c.translate(294,385);c.scale(.78,.86);c.translate(-219,-385)}
 rect(215,339,7,345,'#aa8350');oval(219,688,63,9,'#171b19');oval(219,680,54,9,'#926336');
 if(on)spot(230,368,282,'#ffba50e0');
 ink('M168 247h99l49 134H121Z',grad(c,134,0,313,0,...(on?['#c98d48','#fff0bb','#ffc977','#c08a43']:['#50373a','#7e6041','#523423'])));
 for(let k=0;k<18;k++)line(169+k*5.8,250,122+k*11.3,380,'#7d4e2840',1.5);
 oval(219,381,98,10,on?'#ffda85':'#6f4831');line(278,383,278,438,brass,2);circle(278,438,4,brass);
 if(on){spot(219,379,148,'#ffce6b77');spot(260,615,222,'#ffbe652b')}
 c.restore();
 // Broad leaf plant.
 for(let i=0;i<30;i++){
  c.save();c.translate(1383,588);c.rotate((r()-.5)*2.5);c.scale(.7+r()*.6,.5+r()*.86);
  line(0,0,0,-169,'#56734a',2.6);ink('M0 -96Q-58 -146 4 -230Q57 -151 0 -96Z',i%3?'#1b4537':'#48663c');line(0,-101,3,-207,'#bca85e88',1.5);c.restore()
 }
 ink('M1322 559h130l-21 103h-92Z',grad(c,1321,0,1452,0,'#622f20','#c67844','#5b301e'));
 rect(1316,556,143,14,'#b46c43',5);
 // Screen bezel.
 c.save();c.shadowBlur=50;c.shadowColor='#0009';rect(364,126,872,403,'#061211',8);c.restore();
 outlineRect(366,128,868,399,'#c2a46e',3,5);outlineRect(374,135,852,384,'#464635',2,2);
 // Low table, a cup, a book.
 oval(774,762,264,40,'#090e12bb');
 for(let x of [587,940])rect(x,699,14,66,'#492718');
 oval(769,707,244,44,'#371e16');oval(769,695,244,43,grad(c,520,670,1085,727,'#865236','#905d36','#502d18'));
 for(let j=0;j<2;j++){rect(652-j*7,674-j*13,112,14,'#633d2c',1);rect(656-j*7,676-j*13,108,9,'#cfad74');rect(650-j*7,660-j*13,113,16,'#283f3a',3)}
 oval(864,697,47,11,'#deb472');
 outlineRect(883,665,30,25,'#f1c58e',6,10);rect(831,660,58,38,grad(c,831,0,890,0,'#a8734c','#efd6ac','#ae7944'),10);oval(860,660,29,6,'#ffe2ad');oval(860,660,23,4,'#542212');
 // Velvet sofa and sleepy cat.
 rect(235,761,1135,224,grad(c,0,765,0,940,'#956040','#60392a','#2a1c1e'),63);
 rect(144,788,1308,177,grad(c,0,780,0,900,'#224946','#102f2f','#051817'),62);
 for(let x of [253,620,987]){rect(x,757,363,190,grad(c,0,759,0,915,'#40605a','#244741','#142e2e','#112a2b'),44);outlineRect(x+7,764,349,173,'#bd965846',3,39);for(let i=1;i<5;i++)line(x+28+i*65,781,x+28+i*65,917,'#17363280',3)}
 for(let x of [345,1054]){
  c.save();c.translate(x,806);c.rotate(x<500?-.25:.22);rect(-64,-83,168,164,'#b97635',24);outlineRect(-58,-77,156,152,'#edd99a',2,20);
  for(let j=0;j<6;j++){line(-49,-57+j*21,92,-57+j*21,'#6735194f',7);line(-39+j*23,-72,-39+j*23,57,'#ede2a533',8)}
  c.restore()
 }
 oval(651,772,89,17,'#0b2323ba');oval(637,744,69,35,'#ca8b4f');
 ink('M681 743l-1-42 22 14 20-17 7 43Z','#c48652');
 oval(703,737,29,24,'#d79b59');ink('M683 733q6 6 12 0m10 0q6 6 12 0',null,'#3d3025',2.5);
 ink('M610 724q-48 16-23 34t84 5',null,'#95512b',11);
 if(!on){rect(0,0,1600,900,'#040d23a3');spot(815,441,455,'#6a9f994f')}
 let haze=c.createRadialGradient(805,403,345,801,382,845);haze.addColorStop(0,'#020f1200');haze.addColorStop(1,'#000f11c4');rect(0,0,1600,900,haze);paper(c,.22);
 return page
}
function drawLounge(k){
 if(narrowSet!==env.deep){narrowSet=env.deep;wallpapers=[]}
 if(!wallpapers.length)wallpapers=[livingRoom(false),livingRoom(true)];
 const {sceneTop,sceneBottom,W0,Y0,compact}=env;
 const v=pen(lounge);if(lounge.width!==main.width||lounge.height!==main.height){lounge.width=main.width;lounge.height=main.height}
 v.setTransform(dpr,0,0,dpr,0,0);v.clearRect(0,0,vw,vh);
 let fit=Math.min(vw/(env.deep?1240:compact?1420:1480),(sceneBottom-sceneTop)/880);
 const scale=mix(W0/836,fit,k),midY=mix(Y0,(sceneTop+sceneBottom)*.5-123*fit,k);
 v.translate(vw*.5,midY);v.scale(scale,scale);v.translate(-800,-327);
 v.drawImage(wallpapers[0],0,0,1600,900);
 v.globalAlpha=lit;v.drawImage(wallpapers[1],0,0,1600,900);v.globalAlpha=1;
 v.drawImage(screen,382,144.125,836,365.75);
 if(animateIt)for(let i=0;i<3;i++){
  let t=(clock*.46+i*.33)%1;
  v.beginPath();v.moveTo(848+13*i,654-t*31);v.bezierCurveTo(870+7*i,643-41*t,841+6*i,633-t*40,865+8*i,612-t*34);stroke(v,'rgba(255,227,182,'+(.34*Math.sin(pi*t))+')',2.8)
 }
 const shadow=v.createLinearGradient(0,0,0,900);for(let [u,col] of [[0,'#061716'],[.15,'#06171600'],[.78,'#06171600'],[1,'#051514']])shadow.addColorStop(u,col);rectRoom(v,shadow);
 v.save();v.globalCompositeOperation='destination-in';
 for(let axis of [true,false]){
  const mask=v.createLinearGradient(0,0,axis?1600:0,axis?0:900);
  for(let [t,a] of [[0,0],[.053,.65],[.13,1],[.87,1],[.97,.4],[1,0]])mask.addColorStop(t,'rgba(0,0,0,'+a+')');
  rectRoom(v,mask)
 }
 v.restore();
 const spotAt=(target,x,y,w,h)=>{
  const el=$(target),width=Math.max(44,w*scale),height=Math.max(44,h*scale);
  const style='left:'+px(cl(vw*.5+(x-800)*scale-width/2,0,vw-width))+';top:'+px(midY+(y-327)*scale-height/2)+';width:'+px(width)+';height:'+px(height);
  if(el.dataset.last!==style){el.style.cssText=style;el.dataset.last=style}
 };
 spotAt('#cat',650,741,189,98);spotAt('#switchLight',narrowSet?294:219,330,narrowSet?139:190,200)
}
function rectRoom(v,col){box(v,0,0,1600,900,col)}

const $$=s=>Array.from(root.querySelectorAll(s)),view=$('#viewport'),posterBox=$('#poster'),dialog=$('#modal'),act=$('#act'),prefers=matchMedia('(prefers-reduced-motion: reduce)');
const press=(el,b)=>el.setAttribute('aria-pressed',String(!!b)),px=x=>x.toFixed(2)+'px';
const db=archive.playing,order=[1,0],timeInMinutes=s=>Number(s.slice(0,2))*60+Number(s.slice(3)),formatTime=x=>pad(Math.floor(x/60))+':'+pad(x%60);
const period=2370/112,chairs=[19,19,19,19],tunes=[0,3];
let env=null,animateIt=!prefers.matches,manualMotion=false,running=animateIt,homeMode=false,until=1350,within=0,selected=3,chosen=1,rollCount=0;
let scrollK=0,moved=null,ride=0,rideFrom=0,rideGoal=0,moveStart=0,riding=false,previous=-1,other=2,hover=-1,visited=false,look=0,targetLook=0,mouseX=0,mouseY=0,goalX=0,goalY=0;
let lastPaint=0,lastAnim=0,raf=0,needsFrame=true,cue=0,focusPhase='',hintTimer=0;
const allowed=s=>s&&!s.sold&&timeInMinutes(s.end)<=until;
const canUse=()=>homeMode?(!within||show.len<=within):allowed(db[selected]);
const full=()=>scrollK>=.94&&canUse();
function say(s){let n=$('#toast');n.textContent=s;n.classList.add('on');clearTimeout(hintTimer);hintTimer=setTimeout(()=>n.classList.remove('on'),1900)}
function transition(el,a,d){if(animateIt)el.animate(a,{duration:d,easing:'cubic-bezier(.17,.73,.25,1)'})}
function updatePlaying(){
 for(let k of ['#freeze','#togglePlay']){
  $(k+' use').setAttribute('href',running?'#pause':'#play');
  $(k).setAttribute('aria-label',running?'暂停画面':'播放画面');$(k).title=running?'暂停画面':'播放画面'
 }
 $('#motion span').textContent=animateIt?'已开启　✓':'已关闭';press($('#motion'),animateIt);view.classList.toggle('quiet',!animateIt)
}
function changeMotion(active){
 animateIt=active;running=active;
 if(!active){ride=rideGoal;look=targetLook;mouseX=goalX=mouseY=goalY=0;lit=+lampOn}
 updatePlaying();focusPhase='';redraw()
}
function newFilm(id,force=false){
 let changed=show.id!==id||!land;
 show=works[id];chosen=id;
 if(changed||force){
   landscape();playTime=id?6.2:4.85;frameFilm();lastPaint=performance.now();
   if(!force&&animateIt){
     transition($('#shutter'),[{opacity:.95},{opacity:0}],560);
     transition($('#identity'),[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],515)
   }
 }
 let num=pad(order.indexOf(id)+1);
 $('#episode').textContent='Nº '+num;$('#index').innerHTML=num+' <span>/</span> 02';
 $('#movie').textContent=show.name;$('#subtitle').textContent=show.en;
 $('#genre').textContent=show.kind;$('#runtime').textContent=show.len+' 分钟';
 screen.style.objectPosition=(id?'62%':'73%')+' center';
 $('#sr').textContent=show.name+'，'+show.kind+'，'+show.len+' 分钟';
 if(!homeMode)seat=available(chairs[selected]);previous=-1;other=contrast();visited=false;
 hover=-1;look=targetLook=0;riding=false;ride=rideGoal=0;
 labels();redraw()
}
function assign(id,slot){
 if(!homeMode){
   if(slot==null)slot=allowed(db[tunes[id]])?tunes[id]:db.findIndex(f=>f.id===id&&allowed(f));
   selected=slot>=0?slot:tunes[id];if(allowed(db[selected]))tunes[id]=selected
 }
 newFilm(id);publish()
}
function setRoute(home){
 if(homeMode===home)return;
 homeMode=home;
 if(home){clearHall();assign(show.id)}
 else {wallpapers=[];assign(show.id)}
 transition($('#timetable'),[{opacity:.2},{opacity:1}],235)
}
function labels(){
 const s=db[selected];const wrong=!canUse();
 press($('#home'),homeMode);press($('#theatre'),!homeMode);
 $('#timetable').dataset.kind=homeMode?'home':'theatre';$('#timetable').dataset.invalid=wrong;
 $('#slotHint').textContent=homeMode?(within?'100 分钟内 · 换心情':'选心情和时长'):s.room+' · 换场次';
 $('#forward span').textContent=wrong?'调整选择':homeMode?'进入客厅':'展开影厅';
 $('#range').textContent=wrong?(homeMode?'片长超出 8 分钟':'散场太晚'):homeMode?show.vibe:s.time+' – '+s.end;
 $('#enter span').textContent=wrong?(homeMode?'调整偏好':'调整场次'):homeMode?'在家放映':'展开影厅';
 $('#enter svg').classList.toggle('down',!wrong);
 $('#info b').textContent=show.name;$('#info span').textContent=homeMode?show.len+' 分钟 · '+show.vibe:s.room+'  '+s.time+' – '+s.end;
 $('#tune').textContent=homeMode?'换心情':'换场次';
 $('#stop h2').textContent=homeMode?'今晚，少了 8 分钟。':'这场电影会散得太晚。';
 $('#stop p').textContent=homeMode?'《月台以南》需要 108 分钟，可以换一部或放宽时间。':'这场 '+s.end+' 散场，晚于你选的 '+formatTime(until)+'。';
 $('#switchHome').hidden=homeMode;$('#pickAgain').textContent=homeMode?'调整时长和心情':'重新选场';
 focusPhase='';refreshSeat();updatePlaying()
}
function updateAct(){
 const see=full(),invalid=scrollK>=.94&&!canUse();
 act.hidden=!see;$('#stop').hidden=!invalid;
 $('#seating').hidden=homeMode||riding;$('#riding').hidden=!riding;$('#lounge').hidden=!homeMode;
 $('#scrubber').hidden=!(homeMode||riding);
 $('#hints').hidden=riding||!env.tallGuide;
 $('#instruction').textContent=homeMode?(hasCat?'这一晚，有小猫同行。':'试试落地灯，或摸摸沙发上的小猫'):'点一把红椅子，从这里看银幕';
 $('#venue').textContent=homeMode?'客厅放映室':'街角放映厅';
 $('#cat').hidden=$('#switchLight').hidden=!homeMode;
 main.style.pointerEvents=see&&!homeMode&&!riding?'auto':'none';
 main.tabIndex=see&&!homeMode?0:-1;
 $('#tip').hidden=true
}
function toScreen(next){
 if(next&&!canUse()){openTune();return}
 if(!next){riding=false;rideGoal=ride=look=targetLook=0;refreshSeat();unpoint()}
 window.scrollTo({top:next?env.span:0,behavior:animateIt?'smooth':'instant'});redraw()
}
function sizeUp(){
 const probe=$('#art'),head=$('#top').clientHeight;
 const rotated=env&&(vw>vh)!==(view.clientWidth>view.clientHeight)&&scrollY<=env.span+2&&scrollK>0;
 vw=view.clientWidth;vh=view.clientHeight;tall=vh>vw*1.18;
 if(!vw||!vh)return;
 const compact=vw<=650||vh/vw>1.27,wide=vh<=565&&vw>vh;
 let topbar=wide?43:compact?72:cl(vh*.087,61,100);
 let bottom=wide?57:compact?cl(vh*.203,127,179):cl(vh*.163,119,187);
 if(vh<655&&compact){topbar=54;bottom=122}
 const span=Math.max(340,Math.round(vh*1.095));
 host.style.setProperty('--span',span+'px');
 if(rotated)scrollTo({top:scrollK*span,behavior:'instant'});
 $('#marquee').style.setProperty('--topbar',topbar+'px');$('#steps').style.setProperty('--bottom',bottom+'px');
 posterBox.style.cssText='';probe.style.cssText='';
 const start=posterBox.getBoundingClientRect(),art=probe.getBoundingClientRect(),v=view.getBoundingClientRect();
 const startRect={x:art.left-v.left,y:art.top-v.top,w:art.width,h:art.height,band:art.top-start.top};
 const sceneTop=head+topbar,sceneBottom=vh-bottom,center=(sceneTop+sceneBottom)/2;
 const W0=Math.min(vw*(compact?.96:.885),(sceneBottom-sceneTop+65)*16/7);
 const deep=sceneBottom-sceneTop>vw*.89,tallGuide=deep&&sceneBottom-sceneTop>vw*.9+91;
 env={compact,wide,deep,tallGuide,head,topbar,bottom,sceneTop,sceneBottom,span,startRect,W0,Y0:center};
 view.style.setProperty('--titleY',px((sceneTop+center-vw*.431)*.5));
 view.style.setProperty('--captionY',px((sceneBottom+center+vw*.445)*.5));
 dpr=Math.min(Math.max(1.35,devicePixelRatio),liveGL?2.5:1.55,2800/vw,2600/vh);
 main.width=Math.round(vw*dpr);main.height=Math.round(vh*dpr);

 focusPhase='';redraw()
}
function reveal(k){
 const {startRect:s,W0,Y0}=env;
 const t=sm(.005,.28,k),width=mix(s.w,W0,t),height=mix(s.h,W0*7/16,t);
 const band=s.band*(1-sm(.015,.2,k));
 let y=mix(s.y+s.h/2,Y0,t);
 posterBox.style.cssText='left:'+px((vw-width)/2)+';top:'+px(y-height/2-band)+';right:auto;bottom:auto;width:'+px(width)+';height:'+px(height+band*2)+';opacity:'+(1-sm(.248,.294,k))+';visibility:'+(k>.3?'hidden':'visible')+';';
 $('#art').style.inset=px(band)+' 0';
 let fade=1-sm(.006,.18,k);
 $('#lettering').style.opacity=fade;
 $('#identity').style.marginLeft=px(-62*(1-fade));
 const upp=$('.upper'),low=$('.lower');
 upp.style.opacity=low.style.opacity=1-sm(0,.14,k);
 upp.style.transform='translateY('+px(-63*(1-fade))+')';low.style.transform='translateY('+px(63*(1-fade))+')';
 $('#desk').style.opacity=$('#margin').style.opacity=fade;
 $('#desk').style.transform='translateY('+px((1-fade)*44)+')';
 view.style.setProperty('--fog',sm(.02,.27,k));
 view.style.setProperty('--shade',sm(.2,.335,k)*(1-sm(.82,.98,k)));
 view.style.setProperty('--progress',k);view.classList.toggle('dark',k>.145)
}
function renderScene(){
 const raw=cl(Math.max(0,scrollY)/env.span);
 scrollK=animateIt?raw:(raw>.37?1:0);
 let focus=scrollK>=.94?(canUse()?'show':'blocked'):scrollK<.145?'start':'moving';
 if(focusPhase!==focus){
  $('#forward').hidden=focus!=='moving';
  if(focus!=='show'&&(riding||ride)){riding=false;ride=rideGoal=look=targetLook=0;hover=-1;refreshSeat()}
  for(const n of [posterBox,$('#desk'),$('#margin')])n.inert=focus!=='start';
  updateAct();focusPhase=focus
 }
 if(renderScene.last!==scrollK||needsFrame){reveal(scrollK);renderScene.last=scrollK}
 let cross=sm(.217,.271,scrollK),s=sm(.274,.992,scrollK);
 main.style.opacity=homeMode||!canUse()?0:cross;
 $('#living').style.opacity=homeMode&&canUse()?cross:0;
 view.style.setProperty('--night',ride*.94);
 if(scrollK<.23||homeMode||!canUse())$('#floorShadow').style.cssText='opacity:0';
 if(scrollK>.19&&canUse()){
  if(homeMode)drawLounge(s);else buildHall(s,ride)
 }
 if(!$('#scrubber').hidden&&full()){
  $('#reel').value=Math.min(999,Math.round((playTime%period)*1000/period));
  $('#frameCode').textContent=pad(Math.floor(playTime*24))+' / '+Math.floor(period*24)
 }
}
function redraw(){needsFrame=true;if(!raf&&visible&&!host.hasAttribute("data-suspended"))raf=requestAnimationFrame(draw)}
function draw(ts){
 raf=0;if(!env||document.hidden||!visible||host.hasAttribute("data-suspended"))return;
 clock=ts/1000;const dt=cl((ts-lastAnim)*.001,0,.109);lastAnim=ts;
 let isPlaying=running&&!dialog.open&&!(scrollK>.29&&!canUse());
 if(ride!==rideGoal){
  const k=sm(0,1,(ts-moveStart)/(rideGoal?1010:745));ride=mix(rideFrom,rideGoal,k);
  if(k>.999)ride=rideGoal;needsFrame=true
 }
 const follow=(a,b,speed)=>Math.abs(a-b)<.002?b:mix(a,b,1-Math.exp(-speed*dt));
 if(look!==targetLook||lit!==+lampOn||mouseX!==goalX||mouseY!==goalY){
  look=follow(look,targetLook,8.9);lit=follow(lit,+lampOn,7.8);mouseX=follow(mouseX,goalX,6);mouseY=follow(mouseY,goalY,6);needsFrame=true
 }
 const stride=scrollK>.32&&!liveGL?89:50;
 let fresh=isPlaying&&ts-lastPaint>=stride-1;
 if(fresh){playTime=(playTime+Math.min(.13,(ts-lastPaint)*.001))%period;lastPaint=ts;frameFilm()}
 if(needsFrame||fresh||Math.abs(scrollY/env.span-scrollK)>.002){renderScene();needsFrame=false}
 if(isPlaying||ride!==rideGoal||look!==targetLook||lit!==+lampOn||mouseX!==goalX||mouseY!==goalY)raf=requestAnimationFrame(draw)
}

let activeSheet='',focusOwner=null,frameNotes=[],activeStamp=null,draftSeat=19,tmpMood=1,tmpLimit=0,tmpMax=1350;
const glyph=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
function panelShow(name,label){
 let opening=!dialog.open;
 if(opening){focusOwner=root.activeElement;compare(false);lightHint(-1)}
 activeSheet=name;dialog.dataset.sheet=name;$('#panelTitle').textContent=label;
 for(let s of $$('#content>section'))s.hidden=s.id!==name;
 if(opening){
  dialog.showModal();document.documentElement.style.overflow='hidden';
  transition(dialog,[{opacity:0,transform:'translateY(10px) scale(.985)'},{opacity:1,transform:'none'}],245)
 }
 $('#content').scrollTop=0;
 $('#x').focus({preventScroll:true});redraw()
}
function shut(){if(dialog.open)dialog.close()}
dialog.addEventListener('close',()=>{
 if(activeStamp){delete activeStamp.src;activeStamp=null;$('#print').removeAttribute('src')}
 activeSheet='';document.documentElement.style.overflow='';
 if(focusOwner?.isConnected)focusOwner.focus({preventScroll:true});
 lastPaint=performance.now();requestAnimationFrame(sizeUp)
});
$('#x').onclick=shut;
dialog.onclick=e=>{if(e.target===dialog){let q=dialog.getBoundingClientRect();if(e.clientX<q.left||e.clientY<q.top||e.clientX>q.right||e.clientY>q.bottom)shut()}};
function openTune(){
 if(homeMode){tmpMood=show.id;tmpLimit=within;panelShow('sofa','今晚，想怎么过？');paintMood()}
 else{tmpMax=until;$('#limit').value=tmpMax;panelShow('times','选一场赶得上的电影');paintTimes()}
}
function paintTimes(){
 $('#timecode').textContent=formatTime(tmpMax);
 const good=db.filter(v=>!v.sold&&timeInMinutes(v.end)<=tmpMax);
 $('#shows').innerHTML=db.map((s,i)=>{
  let valid=good.includes(s),hold=i===selected&&valid,delay=timeInMinutes(s.end)-tmpMax;
  let status=s.sold?'售罄':!valid?'晚 '+delay+' 分':hold?'已选 ✓':'可选';
  return '<button class="choice" data-slot="'+i+'" aria-pressed="'+hold+'" '+(valid?'':'disabled')+'><span><b>'+works[s.id].name+'</b><em>'+s.time+' – '+s.end+'</em><small>'+status+'</small></span><i style="--end:'+((tmpMax-1110)/240*100)+'%"><sub style="left:'+((timeInMinutes(s.time)-1110)/240*100)+'%;width:'+works[s.id].len/2.4+'%"></sub></i></button>'
 }).join('');
 $('#helpTime').textContent=good.length?'竖线是最晚散场时间。点选可用场次，保留时间限制。':'没有赶得上的场次。最早一场 20:14 散场，还差 '+(1214-tmpMax)+' 分钟。';
 $('#rescueHome').hidden=$('#timeReset').hidden=!!good.length
}
$('#switchHome').onclick=$('#rescueHome').onclick=()=>{
 if(dialog.open){until=tmpMax;shut()}
 setRoute(true);if(!canUse())openTune()
};
$('#limit').oninput=e=>{tmpMax=+e.target.value;paintTimes()};
$('#timeReset').onclick=()=>{tmpMax=1214;$('#limit').value=tmpMax;paintTimes();$('#shows button').focus({preventScroll:true})};
$('#shows').onclick=e=>{
 const b=e.target.closest('[data-slot]');if(!b||b.disabled)return;
 const i=Number(b.dataset.slot),s=db[i];until=tmpMax;
 if(!allowed(s))return;
 if(i!==selected||show.id!==s.id)assign(s.id,i);else {labels();publish()}
 shut();if(!full())$('#sr').textContent=s.time+' 开场，'+s.end+' 散场';redraw()
};
let landscapeCache=[];
function stillFor(id){
 if(!landscapeCache[id]){
   const hold=[show,land];
   show=works[id];landscape();const before=playTime;playTime=id?6.2:4.85;landscapeCache[id]=paintHomeStrip();playTime=before;
   [show,land]=hold
 }
 return landscapeCache[id]
}
function paintMood(){
 const m=works[tmpMood],blocked=tmpLimit>0&&m.len>tmpLimit;
 $$('[data-vibe]').forEach(n=>press(n,+n.dataset.vibe===tmpMood));
 $$('[data-max]').forEach(n=>press(n,+n.dataset.max===tmpLimit));
 $('#candidate').innerHTML='<img src="'+stillFor(tmpMood)+'" alt="'+m.name+'画面"><h4>'+(blocked?'还差 '+(m.len-tmpLimit)+' 分钟':m.title)+'</h4>'+(blocked?'《'+m.title+'》需要 '+m.len+' 分钟。想保留这份心情，还是准时看完？':m.kind+'　·　'+m.len+' 分钟　·　'+m.vibe);
 if(!blocked)$('#candidate h4').textContent=m.name;
 $('#sofaOptions').innerHTML=blocked?'<button data-fix="long">保留心情，放宽时长</button><button data-fix="short">保留时长，改看《海风来信》</button>':'<button class="primary" data-fix="yes">选这部 '+glyph('arr')+'</button>';
}
$('#sofa').onclick=e=>{
 const button=e.target.closest('button');if(!button)return;
 const {vibe,max,fix}=button.dataset;
 if(vibe!=null)tmpMood=+vibe;if(max!=null)tmpLimit=+max;
 if(fix==='long')tmpLimit=0;
 if(fix==='short')tmpMood=0;
 if(fix==='yes'){within=tmpLimit;assign(tmpMood);shut();return}
 paintMood()
};
function showGrid(){
 draftSeat=seat;$('#grid').innerHTML=Array.from({length:40},(_,i)=>'<button data-seat="'+i+'" aria-label="'+measureSeat(i)+(taken.has(i)?' 已售':'')+'" '+(taken.has(i)?'disabled':'')+'>'+(taken.has(i)?'×':pad(i%8+1))+'</button>').join('');
 paintGrid();panelShow('list',db[selected].room+' · 选座')
}
function paintGrid(){
 $$('[data-seat]').forEach(k=>press(k,+k.dataset.seat===draftSeat));$('#pickLabel').textContent=db[selected].time+'　'+measureSeat(draftSeat)+'　·　× 已售'
}
$('#grid').onclick=e=>{let b=e.target.closest('button');if(b&&!b.disabled){draftSeat=+b.dataset.seat;paintGrid()}};
$('#fly').onclick=()=>{shut();chooseChair(draftSeat,true)};
function makeStub(item){
 const film=works[item.id];
 const picture=item.id===show.id?land:filmArtwork(item.id);
 let a=can(2140,1100),c=pen(a),tint=item.id?'#173a33':'#233c51',xtra=1698,gold='#9e7545';
 const bg=grad(c,0,240,2140,160,'#fcecc6','#f8ebcb','#f1dcac','#f9ecc8');
 c.save();c.beginPath();c.roundRect(0,0,2140,1100,25);
 for(let x of [0,2140])for(let j=0;j<25;j++){c.moveTo(x+8,22+j*44);c.arc(x,22+j*44,9,0,2*pi)}
 for(let y of [0,1100]){c.moveTo(xtra+30,y);c.arc(xtra,y,28,0,2*pi)}
 c.clip('evenodd');box(c,0,0,2140,1100,bg);
 for(let k of [0,10]){
  frame(c,38+k,36+k,1620-2*k,1028-2*k,tint,k?2:5,16);
  frame(c,1735+k,36+k,365-2*k,1028-2*k,tint,k?2:5,16)
 }
 for(let x of [80,1618,1774,2064])for(let y of [79,1023])star(c,x,y,13,tint);
 c.setLineDash([12,11]);ln(c,xtra,37,xtra,1060,tint,3);c.setLineDash([]);
 txt(c,'NIANA PICTURES',113,98,'bold 33px '+ENG,tint,'left',8);
 wings(c,857,94,1.35,tint);
 txt(c,item.home?'居 家 放 映  ·  私 人 票 根':'街 角 影 院  ·  纪 念 票 根',1584,99,'bold 30px '+CJK,tint,'right',2);
 c.drawImage(picture.poster(item.at),95,149,1505,658.44);
 frame(c,95,149,1505,658.44,tint,4,2);frame(c,105,159,1485,638,'#fcebc187',2,0);
 ln(c,96,847,1598,847,tint,1);ln(c,96,854,1598,854,tint,2);
 txt(c,item.name,108,933,'bold 116px '+CJK,tint,'left',17);
 txt(c,film.en,117,1010,'bold 24px '+ENG,gold,'left',5);
 ln(c,773,890,773,1017,tint,2);
 if(item.home){
  txt(c,'今 晚 的 心 情',857,914,'bold 32px '+CJK,tint,'left');
  txt(c,item.vibe,857,987,'bold 60px '+CJK,tint,'left',6);
  txt(c,'片 长   /   MIN',1336,913,'bold 28px '+ENG,tint,'left');txt(c,''+item.len,1336,983,'bold 88px '+ENG,tint,'left')
 }else{
  for(let [x,y,label] of [[856,item.start,'开 映   /   START'],[1287,item.end,'散 场   /   END']]){
   txt(c,label,x,912,'bold 29px '+CJK,tint,'left',1.3);txt(c,y,x,987,'bold 88px '+ENG,tint,'left')
  }
 }
 txt(c,item.home?'AT HOME':'ADMIT ONE',1917,112,'bold 33px '+ENG,tint,'center',4);ln(c,1784,159,2050,159,tint,2);
 const rows=item.home?[['观 影','在家'],['灯 光',item.lamp?'暖灯':'熄灯'],item.kitty?['同 行','小猫']:['片 长',item.len+'′']]:[['影 厅   HALL',pad(film.hall)],['排   ROW',pad(row(item.seat)+1)],['座   SEAT',pad(item.seat%8+1)]];
 rows.forEach(([label,val],i)=>{
  const y=221+217*i;
  txt(c,label,1916,y,'bold 30px '+CJK,tint,'center',2);
  txt(c,val,1916,y+98,(item.home?'bold 80px ':'italic bold 115px ')+CJK,i?tint:rust,'center',6);
  ln(c,1791,y+160,2046,y+160,tint,1.45)
 });
 let rnd=rng(item.frame+57);
 for(let x=1793;x<2036;){let w=2+Math.floor(rnd()*5);box(c,x,866,w,66,tint);x+=w+2+Math.floor(rnd()*5)}
 txt(c,'FRAME  '+String(item.frame).padStart(4,'0'),1917,989,'bold 26px '+ENG,tint,'center',3);
 seal(c,1428,696,1.34,'#a33728e8',item.home);
 if(item.kitty){
  c.save();c.translate(1244,744);c.rotate(-.45);
  for(let [x,y,k] of [[0,3,25],[-32,-25,10],[-10,-39,11],[15,-36,11],[34,-18,9]]){
   dot(c,x,y,k+4,'#fce7be');dot(c,x,y,k,'#ab412b')
  }
  c.restore()
 }
 paper(c,.24);c.restore();
 return a.toDataURL('image/png')
}
function issue(){
 if(!full()||!homeMode&&!riding||targetLook||dialog.open)return;
 const shot=archive.recordFrame({home:homeMode,id:show.id,seat,at:playTime,lamp:lampOn,kitty:hasCat});
 if(!shot)return;
 const item=describe(shot);
 frameNotes.unshift(item);
 dispatchEvent(new Event('filmpaint'));
 $('#total').textContent=frameNotes.length;
 transition($('#flash'),[{opacity:0},{opacity:.62,offset:.19},{opacity:0}],260);
 receipt(item,true)
}
function receipt(item,fresh=false){
 activeStamp=item;item.src=makeStub(item);
 $('#print').src=item.src;$('#print').alt='《'+item.name+'》 '+item.line+'纪念票根';
 $('#receipt').textContent='《'+item.name+'》　'+item.line;
 panelShow('stub',fresh?'这一帧，已收入票夹':'我的纪念票根');
 if(fresh)transition($('#print'),[{transform:'translateY(-100%) rotate(-1deg)'},{transform:'translateY(-47%)',offset:.44},{transform:'translateY(-39%)',offset:.58},{transform:'none'}],1080)
}
function escapeLabel(value){
 const node=document.createElement('span');node.textContent=value;
 return node.innerHTML
}
function wallet(){if(activeStamp){delete activeStamp.src;activeStamp=null;$('#print').removeAttribute('src')}
 panelShow('wallet','我的票夹　'+frameNotes.length);
 $('#wallet').innerHTML=frameNotes.length?frameNotes.map((item,i)=>'<button class="entry" data-index="'+i+'"><img src="'+thumbnail(item)+'" alt=""><div><b>'+escapeLabel(item.name)+'</b><small>'+escapeLabel(item.line)+'</small></div>'+glyph('arr')+'</button>').join('')+'<small>票夹仅在本次访问中保留，喜欢的画面可以下载为 PNG。</small>':'<div id="empty">'+glyph('voucher')+'<h3>第一张票，留给哪一帧？</h3><p>进影厅试坐，或在家放映。拖动胶片后，点「印下这一帧」。</p><button class="primary" id="returnPlay">继续看电影</button></div>'
}
$('#wallet').onclick=e=>{
 let button=e.target.closest('button');if(!button)return;
 if(button.id==='returnPlay'){shut();if(!full())toScreen(true);return}
 receipt(frameNotes[+button.dataset.index])
};
$('#save').onclick=()=>{
 if(!activeStamp)return;
 const a=document.createElement('a');a.href=activeStamp.src;a.download='如影随心-'+activeStamp.name+'-'+(activeStamp.home?'居家':activeStamp.start.replace(':','')+'-'+measureSeat(activeStamp.seat).replaceAll(' ',''))+'-'+activeStamp.frame+'.png';
 document.body.append(a);a.click();a.remove()
};
$('#pocket').onclick=$('#all').onclick=wallet;

function skip(){
 if(dialog.open)return;
 assign(1-show.id)
}
$('#prev').onclick=$('#next').onclick=skip;

$('#why').onclick=()=>panelShow('notes','设计手记');
$('#motion').onclick=()=>{manualMotion=true;changeMotion(!animateIt)};
$('#theatre').onclick=()=>setRoute(false);
$('#home').onclick=()=>setRoute(true);
$('#forward').onclick=$('#enter').onclick=$('#scrollTip').onclick=()=>toScreen(true);
$$('.return').forEach(el=>el.onclick=()=>toScreen(false));
$('#timetable').onclick=$('#info').onclick=$('#tune').onclick=$('#pickAgain').onclick=openTune;
$('#seatList').onclick=showGrid;
$('#sit').onclick=()=>chooseChair(seat);
$('#back').onclick=()=>fly(false);
$('.print').onclick=issue;$$('.print').forEach(el=>el.onclick=issue);
$('#switchLight').onclick=$('#lamp').onclick=()=>{
 lampOn=!lampOn;archive.save({lampOn});$('#lamp span').textContent=lampOn?'关灯':'开灯';press($('#lamp'),!lampOn);
 if(!animateIt)lit=+lampOn;redraw()
};
$('#cat').onclick=()=>{
 hasCat=true;archive.save({hasCat});press($('#cat'),true);
 for(let [j,b] of $$('#cat i').entries()){
  for(let animation of b.getAnimations())animation.cancel();
  if(animateIt)b.animate([{opacity:0,transform:'translateY(0) scale(.4)'},{opacity:1,offset:.27},{opacity:0,transform:'translate('+(j-1)*17+'px,-50px) scale(1.28)'}],{duration:1120,delay:145*j,easing:'ease-out'})
 }
 if(env.tallGuide)$('#instruction').textContent='小猫也来陪你看了，票根上见。';else say('小猫也来陪你看了，票根上见。')
};
$('#togglePlay').onclick=$('#freeze').onclick=()=>{running=!running;updatePlaying();lastPaint=performance.now();redraw()};
$('#reel').oninput=()=>{
 running=false;playTime=+$('#reel').value/1000*period;updatePlaying();frameFilm();redraw()
};
const hold=$('#compare');
hold.onpointerdown=e=>{if(e.isPrimary&&!e.button){hold.setPointerCapture(e.pointerId);compare(true)}};
for(let k of ['pointerup','lostpointercapture','pointercancel'])hold.addEventListener(k,()=>compare(false));
hold.oncontextmenu=e=>e.preventDefault();
hold.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();compare(true)}};
hold.onkeyup=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();compare(false)}};
hold.onblur=()=>compare(false);
let drag=null;
posterBox.onpointerdown=e=>{
 if(e.button||!e.isPrimary||e.target.closest('button'))return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY};posterBox.setPointerCapture(e.pointerId)
};
posterBox.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;
 if(Math.abs(dx)>32&&Math.abs(dx)>1.25*Math.abs(dy))skip();
 else if(Math.abs(dx)+Math.abs(dy)<10)toScreen(true)
};
posterBox.onpointercancel=()=>{drag=null};
let pressSeat=null;
main.onpointerdown=e=>{
 if(!full()||e.button||!e.isPrimary||riding||ride>.06||homeMode)return;
 pressSeat={id:e.pointerId,x:e.clientX,y:e.clientY,index:findSeat(e.clientX,e.clientY-view.getBoundingClientRect().top)};
 if(pressSeat.index>=0)lightHint(pressSeat.index);
 main.setPointerCapture(e.pointerId);redraw()
};
main.onpointermove=e=>{
 if(!full()||homeMode||riding||pressSeat||e.pointerType==='touch')return;
 if(animateIt){goalX=cl((e.clientX/vw-.5)*1.67,-1,1);goalY=cl((e.clientY/vh-.5)*1.45,-1,1)}
 let i=findSeat(e.clientX,e.clientY-view.getBoundingClientRect().top);lightHint(i);
 main.style.cursor=i<0?'default':taken.has(i)?'not-allowed':'pointer';redraw()
};
function unpoint(){goalX=goalY=0;lightHint(-1);redraw()}
main.onpointerleave=unpoint;
main.onpointercancel=()=>{pressSeat=null;unpoint()};
main.onpointerup=e=>{
 const start=pressSeat;if(e.pointerId!==start?.id)return;
 pressSeat=null;unpoint();if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<19)chooseChair(start.index)
};
addEventListener('keydown',e=>{
 const target=e.composedPath()[0];
 if(!e.composedPath().includes(host)&&!(e.target===document.body&&scrollY<=env.span))return;
 if(dialog.open||e.altKey||e.metaKey||e.ctrlKey||target.matches('input'))return;
 const key=e.key;
 if(key==='Escape'&&scrollK>0){e.stopPropagation();e.preventDefault();if(riding)fly(false);else toScreen(false);return}
 if(scrollK<.175){
  if(['ArrowLeft','ArrowRight'].includes(key)){e.preventDefault();if(!e.repeat)skip()}
  if(key==='Enter'&&!target.closest('button')){e.preventDefault();toScreen(true)}
  return
 }
 if(!full())return;
 if(!homeMode&&!riding&&key.startsWith('Arrow')){
  let dx=({ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8})[key];
  if(dx){e.preventDefault();let k=seat+dx;while(taken.has(k))k+=dx;
    if(k>=0&&k<40)chooseChair(k,false);else if(dx===-8)toScreen(false)
  }return
 }
 if(target.closest('button'))return;
 if(key==='Enter'&&!e.repeat){e.preventDefault();if(homeMode||riding)issue();else chooseChair(seat)}
 if(key===' '&&riding){e.preventDefault();compare(true)}
},true);
addEventListener('keyup',e=>{if(e.key===' ')compare(false)});
addEventListener('blur',()=>{if(targetLook)compare(false);pressSeat=drag=null});
addEventListener('visibilitychange',()=>{if(document.hidden)compare(false);else{lastPaint=performance.now();redraw()}});
prefers.addEventListener?.('change',()=>{if(!manualMotion)changeMotion(!prefers.matches)});
addEventListener('scroll',redraw,{passive:true});addEventListener('resize',sizeUp);
main.addEventListener('webglcontextlost',e=>e.preventDefault());
main.addEventListener('webglcontextrestored',()=>{renderer=createEngine();sizeUp();frameFilm();redraw()});
view.style.setProperty('--teeth','url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 30 12%27 preserveAspectRatio=%27none%27%3E%3Crect x=%277%27 width=%2716%27 height=%2712%27 rx=%272.5%27/%3E%3C/svg%3E")');
$('#dust').style.backgroundImage='url('+grain.toDataURL()+')';
function prepareProjector(){if(!renderer){renderer=createEngine();
 if(!liveGL&&dpr>1.55){
   dpr=1.55;main.width=Math.round(vw*dpr);main.height=Math.round(vh*dpr)
 }}}
// Read back immutable choices, never a reference to the current chair or clock.
function describe(shot){
 const line=shot.home?'在家看 · '+shot.vibe+' · '+shot.len+' 分钟 · '+(shot.lamp?'暖灯':'熄灯')+(shot.kitty?' · 小猫同行':''):
   shot.start+' – '+shot.end+' · '+shot.room+' · '+measureSeat(shot.seat);
 return {...shot,line:line+' · 第 '+shot.frame+' 帧'}
}
function thumbnail(item){
 if(item.preview)return item.preview;
 const picture=item.id===show.id?land:filmArtwork(item.id);
 const thumb=can(320,140);picture.drawStrip(pen(thumb),item.at);
 return item.preview=thumb.toDataURL('image/jpeg',.86)
}
const available=k=>Number.isInteger(k)&&k>=0&&k<40&&!taken.has(k)?k:19;
function publish(){
 const patch={scene:homeMode?'home':'cinema',shortFilms:!!within,until:formatTime(until)};
 if(homeMode)patch.home=show.id;
 else {patch.movie=show.id;patch.slot=selected;patch.seat=seat;lastSlot=selected}
 archive.save(patch);
 if(!homeMode&&canUse())archive.selectFilm(db[selected],seat);
 dispatchEvent(new Event('filmpaint'))
}
function restore(){
 const m=archive.get();
 const wasHome=homeMode;
 homeMode=m.scene==='home';within=m.shortFilms?100:0;
 if(homeMode!==wasHome){clearHall();wallpapers=[]}
 until=timeInMinutes(m.until||'22:30');
 db.forEach((_,i)=>chairs[i]=available(i===m.slot?m.seat:m.chairs?.[i]));
 for(let id of order)if(db[m.tunes?.[id]]?.id===id)tunes[id]=m.tunes[id];
 const id=homeMode?m.home??0:m.movie??db[m.slot]?.id??1;
 selected=db[m.slot]?.id===id?m.slot:tunes[id];
 lampOn=m.lampOn??true;lit=+lampOn;hasCat=m.hasCat??false;
 $('#lamp span').textContent=lampOn?'关灯':'开灯';press($('#lamp'),!lampOn);press($('#cat'),hasCat);
 frameNotes=(m.filmFrames||[]).filter(v=>works[v.id]&&Number.isFinite(v.at)).map(describe);
 $('#total').textContent=frameNotes.length;
 if(!land||id!==show.id||homeMode!==wasHome||!homeMode&&(seat!==chairs[selected]||lastSlot!==selected))newFilm(id,!land);
 else {labels();redraw()}
 lastSlot=selected
}
let visible=true,lastSlot=-1;
 // The supporting reel uses the same art as the feature, without a second render loop.
 const reel=document.querySelector('main #reel .filmFrame');
 function illustrateReel(){
   if(!reel)return;
   const id=archive.get().home??0;
   if(reel.dataset.movie===String(id))return;
   const still=document.createElement('img');still.src=stillFor(id);still.alt='';
   still.style.cssText='height:100%;width:100%;object-fit:cover';
   reel.replaceChildren(still);reel.dataset.movie=id;
 }
 const reelWatch=new IntersectionObserver(entries=>{
   if(entries[0].isIntersecting)illustrateReel()
 });
 if(reel)reelWatch.observe(reel);
 addEventListener('filmchoice',()=>{if(reel?.dataset.movie)illustrateReel()});
 addEventListener('filmpaint',()=>{if(reel?.dataset.movie)illustrateReel()});
function suspend(){
 cancelAnimationFrame(raf);raf=0;pressSeat=drag=null;look=targetLook=0;
 clearHall();wallpapers=[];
}
function resume(){
 if(host.hasAttribute('data-suspended')){suspend();return}
 restore();sizeUp();lastPaint=performance.now();redraw()
}
addEventListener('openwallet',wallet);
addEventListener('showscreen',()=>{restore();toScreen(true)});
addEventListener('filmchoice',restore);
addEventListener('visitupdate',restore);
addEventListener('storyresume',resume);
addEventListener('pagehide',suspend);
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting;
 if(visible){lastPaint=performance.now();redraw()}
 else suspend()
},{rootMargin:'40px'}).observe(host);
new ResizeObserver(sizeUp).observe(view);
root.querySelector('link').addEventListener('load',sizeUp);
liveGL=true;sizeUp();restore();redraw();
})();