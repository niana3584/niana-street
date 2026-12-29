(()=>{'use strict';const host=document.querySelector('#story'),root=host.shadowRoot;
const {lines,base,cost,floor,goal,minRate,quote,commit,pricing,customer}=storeQuote;
const frames={"0":"assets/zhimu-market-2.webp","1":"assets/zhimu-market-3.webp","2":"assets/zhimu-market-4.webp","3":"assets/zhimu-market-5.webp","4":"assets/zhimu-market-6.webp","5":"assets/zhimu-market-7.webp","6":"assets/zhimu-market-8.webp","7":"assets/zhimu-market-9.webp","-2":"assets/zhimu-market-0.webp","-1":"assets/zhimu-market-1.webp"};

// A cutaway shop, drawn in metres. It is an illustrative model, not a site plan.
const shots=[
 ['正门入口',[-2.94,2.54,3.48],[-1.10,.4,-.86],'进店的人与门口的通行情况'],
 ['临窗货架',[-4.71,2.76,1.16],[-.55,.63,-1.1],'临窗过道和货架外侧'],
 ['西侧通道',[-4.63,2.91,-3.38],[-2.78,.44,1.40],'西侧过道和陈列台'],
 ['后场货架',[-.78,3.15,-3.38],[.53,.58,1.13],'货架前的取货区域'],
 ['库房门口',[2.18,3.09,-3.40],[-.38,.5,-.46],'库房出入口与后场通道'],
 ['冷柜区',[4.70,2.98,-2.10],[1.23,.63,.72],'冷柜外侧与顾客动线'],
 ['东侧通道',[4.7,2.53,.07],[.50,.63,.26],'侧边过道与中央货架'],
 ['收银区',[4.71,2.52,3.46],[2.12,.9,1.68],'收银台、商品与交接位置']
];
const pi=Math.PI,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(x,y,t)=>x+(y-x)*t,step=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const sub=(p,q)=>p.map((v,i)=>v-q[i]),add=(p,q)=>p.map((v,i)=>v+q[i]),mul=(v,k)=>v.map(x=>x*k),unit=v=>mul(v,1/Math.hypot(...v)),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
function model(){
 let seed=87;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rnd()*a.length)];
 const vertices=[],labels=[],rgb=c=>[16,8,0].map(s=>((c>>s)&255)/255);
 let pos=v=>v,dir=v=>v;
 const axis=(o,r,u,d,fn)=>{let old=pos,od=dir;let to=v=>[0,1,2].map(i=>r[i]*v[0]+u[i]*v[1]+d[i]*v[2]);pos=v=>old(add(o,to(v)));dir=v=>od(to(v));fn();pos=old;dir=od};
 const turn=(x,y,z,k,f)=>axis([x,y,z],[Math.cos(k),0,-Math.sin(k)],[0,1,0],[Math.sin(k),0,Math.cos(k)],f);
 const sRGB=(c,v)=>rgb(c).map(t=>t*v);
 function strip(a,b,c,d,n,col,m=0,uv=null){
  let q=[a,b,c,d].map(pos),normal=dir(n),color=rgb(col);
  for(let i of [0,1,2,0,2,3])vertices.push(...q[i],...normal,...color,m,...(uv?uv[i]:[0,0]))
 }
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
 function block(x,y,z,w,h,d,c,m=0){
  let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,j=y+h,t=[a,j,l],u=[b,j,l],v=[b,j,r],k=[a,j,r],o=[a,y,l],p=[b,y,l],q=[b,y,r],s=[a,y,r];
  strip(k,v,u,t,Y,c,m);strip(s,q,v,k,Z,c,m);strip(p,o,t,u,[0,0,-1],c,m);
  strip(q,p,u,v,X,c,m);strip(o,s,k,t,[-1,0,0],c,m);strip(o,p,q,s,[0,-1,0],c,m)
 }
 function cylinder(x,y,z,r,h,c,top=r,N=12,m=0){
  const l=(a,y,r)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r];
  for(let j=0;j<N;j++){
   let a=j*2*pi/N,b=(j+1)*2*pi/N,d=l(a,y+h,top),e=l(b,y+h,top);
   strip(l(a,y,r),l(b,y,r),e,d,unit([Math.cos((a+b)*.5),(r-top)/h,Math.sin((a+b)*.5)]),c,m);
   strip(d,e,[x,y+h,z],[x,y+h,z],Y,c,m)
  }
 }
 function ball(x,y,z,w,h,d,c,n=7,layers=5,m=0){
  const pt=(a,b)=>[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)],put=p=>[x+w*p[0],y+h*p[1],z+d*p[2]];
  for(let i=0;i<n;i++){
   let a=i*2*pi/n,b=(i+1)*2*pi/n;
   for(let j=0;j<layers;j++){
    let v=(j/layers-.5)*pi,u=v+pi/layers;
    strip(put(pt(a,v)),put(pt(b,v)),put(pt(b,u)),put(pt(a,u)),pt((a+b)/2,(u+v)/2),c,m)
   }
  }
 }
 function bar(a,b,w,c,t=w){
  const f=sub(b,a),v=unit(f),r=unit(cross(Math.abs(v[1])>.98?Z:Y,v));
  axis(a,r,v,cross(r,v),()=>block(0,0,0,w,Math.hypot(...f),t,c))
 }
 function type(x,y,z,w,h,t,color='#fff3c8',font='Georgia',weight='bold'){
  const i=labels.length;labels.push({t,color,font,weight});
  let a=x-w/2,b=x+w/2,v=i/16,u=(i+1)/16;
  strip([a,y,z],[b,y,z],[b,y+h,z],[a,y+h,z],Z,0xffffff,4,[[0,u],[1,u],[1,v],[0,v]])
 }
 const blue=0x284b68,navy=0x1c354f,ink=0x1b3142,wood=0xb07748,oak=0xd59e66,maple=0xf7cb8a,white=0xfff9ed,wall=0xf0e5cc,sand=0xbfa474,brass=0xebbc6c,lead=0x526477;
 const stock=[0xc74f39,0xf9cf7b,0x6e8c73,0xf0e2b3,0x4e738c,0xc07b49,0x793e35,0xddd7b5];
 block(0,-.52,0,10.44,.45,7.85,navy);block(0,-.366,0,10.476,.047,7.88,brass);
 block(0,-.2,0,10.53,.15,7.94,0xeadbc6);block(0,-.071,0,10.32,.078,7.76,0xaba695);
 for(let i=0;i<13;i++)for(let j=0;j<10;j++)block((i-6)*.784,0,(j-4.5)*.758,.777,.026,.75,pick([0xeee5d5,0xf3ead8,0xefe6d7,0xe6ddca]));
 block(0,0,-3.704,10.27,3.35,.22,wall);block(0,3.32,-3.704,10.39,.118,.34,blue);
 block(0,3.21,-3.558,10.07,.07,.074,brass);
 block(-5.01,0,0,.185,.67,7.58,wall);block(-5.01,.65,.07,.24,2.60,7.35,0xc3d8d9);
 for(let j=0;j<6;j++){let z=-3.47+j*1.416;block(-5,.53,z,.314,2.89,.126,blue);block(-4.94,.44,z,.273,.2,.16,wood)}
 for(let y of [.54,2.55,3.25])block(-5,y,.05,.346,.12,7.56,blue);
 block(-4.85,.54,0,.41,.096,7.48,oak);
 for(let i=0;i<20;i++){
  let z=-3.49+i*.361;
  bar([-5.10,3.23,z],[-4.33,2.84,z],.362,i%2?white:blue,.08);
  block(-4.35,2.66,z,.082,.211,.362,i%2?white:blue)
 }
 // Long wall display and counter.
 function shelf(x,y,z,w,n,depth){
  const dx=w/n;
  for(let i=0;i<n;i++){
   let X=x-w/2+dx*(i+.5),j=i%4,C=pick(stock);
   if(j===0||j===1){
    let h=.24+.09*rnd();
    block(X,y,z,dx*.87,h,depth,C);block(X,y+h*.39,z+depth*.504,dx*.75,h*.29,.012,pick([maple,white,wall,blue]));
    block(X,y+.052,z+depth*.504,dx*.55,.025,.014,navy)
   }else{
    const r=dx*.384;
    cylinder(X,y,z,r,.194,C,r,7);cylinder(X,y+.19,z,r,.064,C,r*.39,7);
    cylinder(X,y+.248,z,r*.39,.055,brass,r*.39,7);cylinder(X,y+.045,z,r+.003,.094,white,r+.003,7)
   }
  }
 }
 function wallRack(x,w,n){
  block(x,0,-3.235,w,.48,.68,blue);block(x,.47,-3.53,w,1.99,.129,0x745134);
  for(let i=-1;i<=1;i++)block(x+i*(w/2-.034),.45,-3.235,.095,1.96,.651,wood);
  for(let j=0;j<4;j++){
   let y=.48+j*.47;
   block(x,y,-3.20,w,.07,.73,oak);block(x,y+.017,-2.835,w,.028,.025,maple);
   for(let i of [-1,1])shelf(x+w*i*.245,y+.073,-3.128,w*.446,n,.254)
  }
  block(x,2.35,-3.193,w+.084,.071,.8,wood);block(x,2.42,-3.18,w+.089,.061,.82,maple)
 }
 wallRack(-2.78,3.78,7);
 block(-2.78,2.48,-3.44,3.87,.663,.18,blue);
 type(-2.635,2.552,-3.341,3.13,.507,'N I A N A   M A R K E T');
 for(let x of [-4.64,-.96])block(x,2.51,-3.329,.022,.58,.022,brass);
 block(.16,.03,-3.47,1.57,2.66,.28,wood);block(.16,.04,-3.31,1.4,2.531,.064,0x486066);
 block(.16,1.35,-3.262,1.05,.925,.03,0xb8d0cf);
 block(.71,1.05,-3.186,.039,.45,.066,brass);block(.16,1.63,-3.213,.74,.264,.06,white);type(.16,1.66,-3.175,.65,.18,'STAFF','#284054');
 // Network cupboard with a switch and recorder.
 block(1.62,.034,-3.26,1.16,.698,.625,oak);
 block(1.62,.72,-3.32,1.09,1.33,.45,lead);block(1.62,.793,-3.083,.94,1.17,.042,ink);
 for(let j=0;j<3;j++){
  block(1.62,.924+j*.332,-3.028,.889,.195,.114,0x476176);
  for(let k=0;k<7;k++)block(1.29+k*.078,1.02+j*.332,-2.959,.038,.024,.03,k%4===2?0xf3c470:0x77f3c1,1)
 }
 block(1.62,2.08,-3.32,1.12,.076,.6,oak);
 block(1.62,2.42,-3.5,1.03,.59,.06,white);type(1.62,2.495,-3.45,.87,.411,'08','#415d70','Georgia');
 // "Deli" cooler.
 block(3.598,.036,-3.073,2.494,2.56,.94,navy);block(3.6,.21,-2.59,2.28,1.98,.045,0xa0bab8);
 for(let y of [.27,.743,1.213,1.685]){
   shelf(3.6,y+.04,-2.445,2.18,10,.167);block(3.6,y,-2.456,2.28,.051,.4,0xe0e5dd);
 }
 for(let x of [2.39,3.6,4.799])block(x,.114,-2.27,.115,2.23,.163,blue);
 block(3.6,.04,-2.375,2.47,.235,.434,blue);block(3.6,2.22,-2.375,2.47,.428,.452,blue);
 type(3.6,2.26,-2.138,1.71,.33,'C O L D   B A R');block(3.6,2.645,-2.74,2.55,.06,1.32,brass);
 function planter(x,z,r,h){
  cylinder(x,.035,z,r*.75,.64*h,0xba6944,r,14);cylinder(x,h*.602,z,r*1.06,.127*h,0xd18452,r*1.07,16);
  cylinder(x,h*.734,z,r,.016,0x543923,r,13);
  for(let i=0;i<21;i++){
   let a=i*2.4,b=(.3+rnd())*.54*h,f=(.36+rnd())*.95*h;
   turn(x,h*.7,z,a,()=>{
    bar([0,0,0],[0,f,b],.012,0x53714b);
    let v=[0,.6*f,.47*b];
    axis(v,X,unit([0,1.33*f,b]),unit([0,-b,1.33*f]),()=>ball(0,f*.35,0,r*.42,r*.87,r*.189,pick([0x40704c,0x84a34e,0x598544,0x306947,0x738e4b]),6,4))
   })
  }
 }
 planter(-4.232,2.82,.389,1.07);planter(-4.34,-2.17,.28,.69);
 // Fruit crates.
 function stand(x,z,w,d){
  block(x,.03,z,w-.18,.143,d-.137,ink);block(x,.17,z,w,.65,d,wood);
  for(let j=0;j<5;j++)block(x,.2+j*.12,z,w+.087,.09,d+.066,j%2?oak:0xc78c52);
  for(let s of [-1,1])for(let t of [-1,1])block(x+s*w*.476,.175,z+t*d*.48,.078,.645,.085,wood);
  block(x,.796,z,w+.118,.097,d+.119,maple);block(x,.894,z,w,.025,d,0x60402c);
 }
 stand(-2.38,-.12,1.57,2.81);
 const colors=[0xeab634,0xabbb4e,0xcd4638,0xe8a232,0x91a849,0xdb6a33];
 for(let i=0;i<2;i++)for(let j=0;j<3;j++){
  let x=-2.744+i*.754,z=-1.021+j*.92;
  for(let d of [-1,1]){block(x+.38*d,.91,z,.055,.17,.932,oak);block(x,.91,z+.45*d,.75,.17,.047,maple)}
  for(let a=0;a<3;a++)for(let b=0;b<4;b++){
    const up=a===1&&b%3?.125:.026;ball(x+(a-1)*.215,1.023+up+.04*rnd(),z+(b-1.5)*.21,.119,.121,.111,colors[i*3+j],6,4)
  }
 }
 block(-2.38,.358,1.333,1.077,.34,.045,blue);type(-2.38,.39,1.363,.9,.264,'F R E S H');
 stand(.323,-.233,1.352,2.55);block(.323,.89,-.233,.075,.76,2.57,oak);
 for(let d of [-1,1])turn(.323,.91,-.233,d*pi*.5,()=>{
  for(let y of [0,.41]){block(0,y,.252,2.594,.051,.63,maple);shelf(0,y+.056,.352,2.53,11,.281)}
 });
 block(.323,1.703,-.233,.32,.078,2.622,oak);
 // Cash desk and the shop fascia.
 block(2.9,.03,2.185,3,.16,1.06,ink);block(2.90,.175,2.185,3.173,.882,1.198,wood);
 for(let i=0;i<29;i++)block(1.376+i*.108,.201,2.804,.075,.84,.06,i%3?oak:0xc88f55);
 block(2.9,1.026,2.185,3.34,.073,1.34,navy);block(2.9,1.10,2.185,3.364,.084,1.352,0xffefd4);
 block(2.868,.387,2.87,1.764,.48,.069,blue);type(2.868,.426,2.91,1.52,.401,'N i a n a .','#fceac4');
 block(2.82,1.187,2.075,.718,.064,.43,ink);block(2.82,1.235,2.065,.183,.392,.148,lead);
 block(2.82,1.479,2.02,.956,.57,.089,ink);block(2.82,1.5,1.97,.888,.5,.012,0x82bace,1);block(2.82,1.63,2.076,.46,.19,.02,lead);
 block(3.65,1.19,2.22,.49,.355,.436,lead);block(3.65,1.55,2.212,.421,.018,.08,ink);block(3.65,1.56,2.212,.28,.18,.032,white);
 turn(1.71,1.183,2.23,.1,()=>planter(0,0,.183,.346));
 block(2.92,.03,1.074,1.193,.01,.689,lead);
 // Welcome mat.
 block(-.98,.031,3.016,2.05,.019,.93,blue);
 for(let a of [-1,1]){block(-.98,.05,3.016+a*.37,1.88,.01,.017,maple);block(-.98+a*.94,.05,3.016,.018,.012,.763,maple)}
 axis([-.98,.056,3.19],X,[0,0,-1],Y,()=>type(0,0,0,1.55,.382,'W E L C O M E'));
 if(arguments[0]){
   block(5.07,0,0,.08,4,7.7,0xefe3ca);block(4.999,0,0,.08,.23,7.7,blue);
   for(let z of [-2.27,-.75,.77,2.29]){
    block(4.984,.78,z,.09,1.49,1.32,blue);block(4.918,.85,z,.055,1.35,1.2,0xd0dfda);
    block(4.87,.96,z,.08,.33,.93,brass);block(4.87,1.46,z,.08,.57,.78,0x638e95)
   }
   block(0,0,3.87,10,.31,.18,blue);block(0,0,3.99,10,4,.12,0xc8dbe1,1);
   for(let x=-5;x<=5;x+=1.25)block(x,0,3.845,.076,3.95,.16,blue);
   for(let y of [1.03,2.47,3])block(0,y,3.83,10,.09,.12,blue);
   for(let i of [0,2,4,6]){
    let x=-4.042+i*1.386;
    cylinder(x,3.41,-2.072,.016,.95,ink,.016,6);cylinder(x,3.23,-2.072,.249,.28,blue,.07,12);cylinder(x,3.215,-2.072,.19,.033,0xffd581,.19,12,1)
   }
 }
 // Mounts and lenses.
 const mounts=[];
 for(let i=0;i<8;i++){
  const [name,base,target]=shots[i];let [x,y,z]=base,high=[1,2,3,4,5].includes(i);
  if(!high){
   cylinder(x,0,z,.054,y+.102,blue,.059,12);cylinder(x,.014,z,.153,.134,navy,.132,12);cylinder(x,y-.114,z,.088,.161,brass,.084)
  }else bar(i===1?[-4.99,y,z]:[x,y,-3.60],base,.101,blue);
  const f=unit(sub(target,base)),u=unit(cross(Y,f)),v=cross(f,u);
  axis(base,u,v,f,()=>{
   block(0,-.119,.194,.354,.269,.538,0xfcf9ec);block(0,-.092,.47,.31,.211,.042,navy);
   block(0,.138,.242,.38,.055,.61,white);
   ball(0,.017,.497,.075,.076,.042,0x132737,8,4);ball(.021,.044,.535,.026,.026,.011,0x709fbc,7,4,1)
  });
  mounts.push(add(base,mul(f,.481)))
 }
 return {vertices:new Float32Array(vertices),labels,mounts}
}


function basis(angle,pitch){
 let a=angle*pi/180,p=pitch*pi/180;
 let r=[Math.cos(a),0,-Math.sin(a)],b=[Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)];
 return [r,cross(b,r),b]
}
function perspective(i){
 const [name,pos,t]=shots[i],b=unit(sub(pos,t)),r=unit(cross(Yaxis,b)),up=cross(b,r);
 return [r,up,b,add(pos,mul(b,-.595))]
}
const Yaxis=[0,1,0],pivot=[0,1.25,.0];
function project(P,d,span=13.9){
 let v=sub(P,pivot);
 return [.5+dot(v,d[0])/span,.5-dot(v,d[1])/(span*.795)]
}
function makeGPU(surface,G){
 const gl=surface.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
 if(!gl)return null;
 let vert=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 pt;
 layout(location=1) in vec3 no;
 layout(location=2) in vec3 col;
 layout(location=3) in float style;
 layout(location=4) in vec2 tex;
 uniform mat3 lens; uniform mat3 sun;
 uniform vec3 ctr;
 uniform vec2 wh;
 uniform highp int mode;
 out vec3 P; out vec3 N; out vec3 C; out vec3 V; out vec2 T; flat out float flag;
 void main(){
  P=pt;N=no;C=col;flag=style;T=tex;
  V=vec3(pt*sun)/vec3(7.3,7.3,-14.);
  vec3 v=(pt-ctr)*lens;
  if(mode==0)gl_Position=vec4(V,1.);
  if(mode==1)gl_Position=vec4(v.xy*2./wh,-v.z/15.,1.);
  if(mode==2)gl_Position=vec4(v.x*.87,v.y*1.547,-1.005*v.z-.120,-v.z);
 }`;
 let frag=`#version 300 es
 precision highp float;precision highp sampler2DShadow;
 in vec3 P; in vec3 N; in vec3 C; in vec3 V; in vec2 T; flat in float flag;
 uniform mat3 sun;uniform sampler2DShadow depth;uniform sampler2D sheet;uniform highp int mode;
 uniform float plan;
 out vec4 result;
 float shade(){
   vec3 uv=V*.5+.5;
   float vis=0.;
   float bias=.0008+(1.-max(dot(N,sun[2]),.0))*.001;
   vec2 q=vec2(.0011,.0);
   for(int i=0;i<13;i++){
    vis+=texture(depth,vec3(uv.xy+q*sqrt(float(i)),uv.z-bias));
    q=mat2(-.7374,.6755,-.6755,-.7374)*q;
   }
   return vis/13.;
 }
 float boxAO(vec2 ctr,vec2 halfw){
  vec2 d=abs(P.xz-ctr)-halfw;
  return exp(-8.*length(max(d,0.)));
 }
 void main(){
   if(mode==0){result=vec4(1.);return;}
   vec3 base=C;
   if(flag==4.){vec4 t=texture(sheet,T);if(t.a<.38)discard;base=t.rgb;}
   float lit=max(0.,dot(N,sun[2]));
   float sh=shade();
   vec3 ambient=vec3(.73,.78,.86)+vec3(.179,.133,.064)*N.y+vec3(-.12,-.11,-.10)*N.x+vec3(.118,.085,.044)*N.z;
   float contact=1.-.18*exp(-max(.0,P.y)*3.0)-.098*exp(-abs(P.z+3.59)*3.)-.07*exp(-abs(P.x+4.94)*3.);
   if(N.y>.85&&P.y<.065){
     float q=boxAO(vec2(2.90,2.185),vec2(1.52,.6))+boxAO(vec2(.323,-.233),vec2(.695,1.27))+boxAO(vec2(-2.38,-.12),vec2(.80,1.405));
     q+=boxAO(vec2(-4.23,2.82),vec2(.27,.23))+boxAO(vec2(0.,-3.513),vec2(4.97,.68));
     contact=.946-.30*q-.25*exp(-abs(P.x+4.97)*3.);
   }
   if(P.y<-.02)contact=.96;
   float rim=pow(max(0.,dot(N,normalize(sun[2]+vec3(0.45,.79,.42)))),34.);
   vec3 col=base*(ambient*contact+sh*lit*vec3(.40,.327,.24))+vec3(.063,.060,.05)*rim*sh;
   if(flag==1.)col=base*1.12+.035;
   if(flag==4.)col=base;
   float luma=dot(col,vec3(.25,.60,.15));
   vec3 bp=mix(vec3(.086,.26,.43),vec3(.957,.978,1.),smoothstep(.05,1.,luma));
   col=mix(col,bp,plan);
   result=vec4(clamp(col,0.,1.),1.);
 }`;
 const prog=gl.createProgram();
 function stage(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)}
 stage(gl.VERTEX_SHADER,vert);stage(gl.FRAGMENT_SHADER,frag);gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
 const U=name=>gl.getUniformLocation(prog,name),unitId=(name,n)=>gl.uniform1i(U(name),n),matrix=(n,d)=>gl.uniformMatrix3fv(U(n),false,d.slice(0,3).flat());
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,G.vertices,gl.STATIC_DRAW);
 for(let [i,size,off] of [[0,3,0],[1,3,3],[2,3,6],[3,1,9],[4,2,10]]){gl.vertexAttribPointer(i,size,gl.FLOAT,false,48,off*4);gl.enableVertexAttribArray(i)}
 let count=G.vertices.length/12;
 let label=document.createElement('canvas');label.width=1024;label.height=2048;
 let c=label.getContext('2d');c.textBaseline='middle';c.textAlign='center';
 G.labels.forEach(({t,color,font,weight},i)=>{c.font=weight+' 96px '+font;let w=c.measureText(t).width;
 c.fillStyle=color;c.save();c.translate(512,i*128+64);c.scale(969/w,1.1);c.fillText(t,0,0);c.restore()});
 function tex(num){
  gl.activeTexture(gl.TEXTURE0+num);let a=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,a);
  for(let t of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,t,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return a
 }
 const light=basis(28,60);matrix('sun',light);
 tex(0);unitId('sheet',0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,label);gl.generateMipmap(gl.TEXTURE_2D);
 const dep=tex(1);unitId('depth',1);
 const size=2048;
 gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,size,size,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
 let fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dep,0);
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
 gl.bindTexture(gl.TEXTURE_2D,null);
 gl.viewport(0,0,size,size);gl.clear(gl.DEPTH_BUFFER_BIT);unitId('mode',0);gl.drawArrays(gl.TRIANGLES,0,count);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,dep);gl.clearColor(0,0,0,0);
 return function draw(d,span,plan=0,eye=false){
  gl.viewport(0,0,surface.width,surface.height);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);unitId('mode',eye?2:1);matrix('lens',d);
  gl.uniform3fv(U('ctr'),eye?d[3]:pivot);gl.uniform2f(U('wh'),span,span*.795);gl.uniform1f(U('plan'),plan);
  gl.drawArrays(gl.TRIANGLES,0,count)
 }
}

const $=id=>root.getElementById(id), each=(s,cb)=>root.querySelectorAll(s).forEach(cb), money=n=>(n<0?'−':'')+'¥'+Math.abs(n).toLocaleString('en-US'), fmt=n=>n.toLocaleString('en-US'), percent=n=>Number(n.toFixed(2))+'%', num=n=>(n+1).toString().padStart(2,'0');
const icons={
  book:'M12 6C9 4 5 4 2 5v14q5-2 10 0 5-2 10 0V5q-5-2-10 1v13',
  reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  rotate:'M18 16c2.5-.8 4-2.3 4-4 0-3-4.5-5-10-5S2 9 2 12s4.5 5 10 5h1m-3-3 3 3-3 3',
  down:'M12 3v18m-7-7 7 7 7-7',right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',
  x:'M5 5l14 14M19 5 5 19',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  swipe:'M7 14l-3-3a1.6 1.6 0 0 0-2 2.3l6 7.2h9l1-7c.2-1.4-.4-2-2-2.6l-6-1.8V4.8a1.5 1.5 0 1 0-3 0V14ZM14 5h8m-3-3 3 3-3 3'
};
each('[data-i]',i=>{i.setAttribute('aria-hidden','true');i.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i.dataset.i]}"/></svg>`});
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),compact=matchMedia('(max-height:620px) and (max-width:760px),(max-height:580px) and (min-width:761px)');
let toastTimer;
function dismiss(){clearTimeout(toastTimer);$('message').classList.remove('show');$('message').textContent=''}
for(let type of ['pointerdown','keydown','input'])document.addEventListener(type,dismiss,true);
function say(t){clearTimeout(toastTimer);$('message').textContent=t;$('message').classList.add('show');toastTimer=setTimeout(()=>$('message').classList.remove('show'),2500)}
const stage=$('stage'),obj=$('object'),pins=$('markers'),ledger=$('ledger'),work=$('work'),startImg=$('still'),planImg=$('flat'),markerList=[],planList=[];
startImg.src=frames[-1];planImg.src=$('planimage').src=frames[-2];
let active=true,chosen=7,ang=32,progress=0,rotate=null,job=0,stageState=-1,hand=false,roll=0,opening=0,gpu,canvasReady=false,origin,final,across,midView,flat=false,latest='',scheduled=0,busy=false,slide=null;
function pinPos(btn,x,y){btn.style.left=(x*100)+'%';btn.style.top=(y*100)+'%'}
const strip=root.querySelector('.strip');
shots.forEach(([name,pos],i)=>{
  for(const full of [false,true]){
    let btn=document.createElement('button');
    btn.className='pin';btn.setAttribute('aria-label',num(i)+' '+name+'，查看模拟取景');
    btn.innerHTML=`${num(i)}<b></b><em>${name}</em>`;
    btn.onclick=()=>peek(i);
    if(full){$('planpins').append(btn);planList.push(btn);pinPos(btn,...project(pos,basis(0,90),11.2))}
    else{pins.append(btn);markerList.push(btn)}
  }
  const tb=document.createElement('button');tb.innerHTML=`<img alt="" loading="lazy" src="${frames[i]}">${num(i)}`;
  tb.setAttribute('aria-label',num(i)+' '+name);tb.onclick=()=>peek(i);strip.append(tb);
});
function choose(i){
 chosen=(i+8)%8;markerList.forEach((p,j)=>{p.classList.toggle('active',chosen===j);planList[j].classList.toggle('active',chosen===j);strip.children[j].setAttribute('aria-pressed',String(chosen===j))})
}
function peek(i){
 choose(i);
 const [name,,,info]=shots[chosen],img=$('live');img.classList.remove('loaded');
 img.src=frames[chosen];img.alt=name+'模拟取景';void img.offsetWidth;img.classList.add('loaded');
 $('channel').textContent='CAM '+ num(chosen)+' / 08';$('place').textContent=name;$('frameinfo').textContent=info;
 if(!$('monitor').open)$('monitor').showModal();
}
$('prev').onclick=()=>peek(chosen-1);$('next').onclick=()=>peek(chosen+1);
$('plan').onclick=()=>$('map').showModal();$('notes').onclick=()=>$('journal').showModal();
each('[data-close]',el=>el.onclick=()=>el.closest('dialog').close());
each('dialog',el=>{el.addEventListener('click',e=>{
 if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}
})});
root.addEventListener('keydown',e=>{
 if($('monitor').open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();peek(chosen+(e.key==='ArrowLeft'?-1:1))}
});
function positionPins(d,span){
 let narrow=origin.w<520,arr=[];
 shots.forEach((s,i)=>{
  let [x,y]=project(s[1],d,span);
  let lift=narrow?11:Math.min(origin.w*.035,31);
  if(i===0||i===7)lift*=1.14;
  if(i===2||i===3)lift*=.8;
  const avg=narrow?27:37;
  let bx=x*origin.w,by=y*origin.w*.795-lift;
  for(let [tx,ty] of arr)if(Math.abs(bx-tx)<avg&&Math.abs(by-ty)<avg){let d=ty-by+avg+4;lift+=d;by-=d}
  arr.push([bx,by]);pinPos(markerList[i],x,y);markerList[i].style.setProperty('--lift',lift+'px')
 });
}
function fallback(){
 gpu=null;flat=true;ang=32;stage.style.opacity='0';startImg.style.opacity='1';$('draghint').hidden=$('align').hidden=true;
 pins.style.cursor='default';latest='';queuePaint()
}
stage.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
function init3d(){
 if(canvasReady)return;
 canvasReady=true;
 try{stage.width=innerWidth<760?840:1280;stage.height=Math.round(stage.width*.795);gpu=makeGPU(stage,model());if(!gpu)fallback()}
 catch(e){fallback()}
}
function measure(){
 if(!work.clientWidth)return;
 let a=work.getBoundingClientRect(),rect=el=>{let p=el.getBoundingClientRect();return {x:p.left+p.width/2-a.left,y:p.top+p.height/2-a.top,w:p.width}};
 origin=rect($('sceneTarget'));final=rect($('plan'));const transform=getComputedStyle($('paper')).transform;if(transform!=='none')final.y-=new DOMMatrixReadOnly(transform).m42;
 across=Math.max(1,$('track').offsetHeight-$('view').offsetHeight);midView={x:a.width*.5,y:a.height*.46,w:Math.min(a.height*.98,a.width*1.02,origin.w*1.24)};
 latest='';queuePaint()
}
function jumpChapter(n){
 const isStart=n===1;
 
 let top=isStart?0:across;
 if(!isStart&&!canvasReady&&!reduced.matches)init3d();
 scrollFlight(top);
}
function navigation(n){
 if(stageState===n)return;
 stageState=n;['one','two','three'].forEach((id,i)=>{if(n===i+1)$(id).setAttribute('aria-current','step');else $(id).removeAttribute('aria-current')});
 $('scroll').classList.toggle('go',n>=2);
 $('scroll').querySelector('span').textContent=n===1?(compact.matches?'展开报价':(innerWidth<=760?'上滑看报价':'向下滚动，展开报价')):n<1?'继续展开':n===2?'回到现场':'返回试算';
}
function queuePaint(){if(!scheduled&&!host.hasAttribute("data-suspended"))scheduled=requestAnimationFrame(paint)}
function paint(){
 scheduled=0;
 if(!origin||!work.clientWidth)return;
 progress=clamp(window.scrollY/across);
 let t=reduced.matches?(progress<.47?0:1):progress;
 let oa=1-step(.025,.255,t),ob=step(.485,.925,t),front=t<.22,last=t>.9;
 $('first').style.opacity=oa;ledger.style.opacity=ob;$('first').inert=!front;ledger.inert=!last;
 $('intro').style.transform=$('toPrice').style.transform=`translateY(${-46*(1-oa)}px)`;
 $('left').style.transform=$('actions').style.transform=`translateY(${38*(1-ob)}px)`;
 $('bridge').style.opacity=step(.18,.38,t)*(1-step(.49,.65,t));
 pins.inert=!front;pins.style.pointerEvents=front?'auto':'none';pins.style.opacity=oa;
 navigation(front?1:last?(hand?3:2):0);
 const a=step(0,.445,t),b=step(.51,1,t),round=step(.025,.415,t),blue=step(.25,.519,t);
 obj.style.visibility=t>=.999?'hidden':'visible';
 $('plan').style.setProperty('--docked',t>=.999?1:0);
 $('paper').style.transform='translateY('+(72*(1-ob))+'px)';
 wires.style.opacity=step(.368,.441,t);
 wires.firstChild.firstChild.style.strokeDashoffset=String(1-step(.393,.56,t));
 const f=k=>mix(mix(origin[k],midView[k],a),final[k],b);
 let w=f('w'),x=f('x')-w/2,y=f('y')-w*.3975;
 obj.style.transform=`translate3d(${x}px,${y}px,0)`;obj.style.width=w+'px';obj.style.height=w*.795+'px';
 obj.style.setProperty('--shadeA',.14*(1-blue));obj.style.setProperty('--shade',1-blue);
 if(t>0&&t<.52&&!canvasReady)init3d();
 let alpha=flat?32:ang,dir=basis(alpha*(1-round),32+58*round),span=mix(13.9,11.2,round);
 const key=alpha.toFixed(2)+':'+round.toFixed(4)+':'+blue.toFixed(4);
 if(latest===key)return;latest=key;
 let use=gpu&&t<.52&&(t>0||Math.abs(ang-32)>.03);
 if(use)gpu(dir,span,blue);
 stage.style.opacity=use?1:0;
 let blend=use?0:step(.155,.54,t);
 startImg.style.opacity=use?0:1-blend;planImg.style.opacity=blend;
 if(!use&&t>0&&t<.6&&!reduced.matches)startImg.style.transform=`perspective(1200px) rotateX(${-23*round}deg) rotate(${-10*round}deg)`;else startImg.style.transform='';
 if(t<.27)positionPins(dir,span);
 let quad=[[-5.27,-.22,3.97],[-5.27,-.22,-3.96],[5.27,-.22,-3.96],[5.27,-.22,3.97]].map(v=>project(v,dir,span).map(n=>100*n+'%').join(' '));
 $('shadow').style.clipPath=`polygon(${quad.join()})`;$('shadow').style.opacity=.14*(1-blue);
}
pins.addEventListener('pointerdown',e=>{
 if(flat||e.button!==0||e.target.closest('button')||!e.isPrimary)return;
 init3d();if(!gpu)return;
 cancelAnimationFrame(job);rotate={x:e.clientX,y:e.clientY,ang,id:e.pointerId};pins.setPointerCapture(e.pointerId);pins.classList.add('hold')
});
pins.addEventListener('pointermove',e=>{
 if(!rotate||rotate.id!==e.pointerId)return;
 let dx=e.clientX-rotate.x;
 ang=clamp(rotate.ang-90*dx/origin.w,-7,71);queuePaint()
});
function finishOrbit(){rotate=null;pins.classList.remove('hold')}
for(let event of ['pointerup','pointercancel','lostpointercapture'])pins.addEventListener(event,finishOrbit);
$('align').onclick=()=>{
 let from=ang,start=performance.now();cancelAnimationFrame(job);
 function tick(ts){let v=reduced.matches?1:step(0,475,ts-start);ang=mix(from,32,v);queuePaint();if(v<1)job=requestAnimationFrame(tick)}
 job=requestAnimationFrame(tick)
};
window.addEventListener('scroll',()=>{if(active)queuePaint()},{passive:true});window.addEventListener('resize',measure);
reduced.addEventListener('change',measure);new ResizeObserver(measure).observe(work);

// The view settles on the eight camera positions, then becomes the drawing on the sheet.
const coords=shots.map(s=>{const [x,y]=project(s[1],basis(0,90),11.2);return [Math.round(1000*x),Math.round(795*y)]});
function overlay(kind){
 let paths='',badges='';
 coords.forEach(([x,y],j)=>{
  const d=`M 646 125 H ${x<500?102:904} V ${y} H ${x}`;
  const alt=`M 646 125 H ${x} V ${y}`;
  const path=j<2||j>5?d:alt;
  paths+=`<path d="${path}" pathLength="1" stroke-dasharray="1" />`;
  badges+=`<g transform="translate(${x} ${y})"><circle r="${kind==='tiny'?26:23}" fill="${j===7?'#ab4530':'#214d71'}" stroke="white" stroke-width="4"/>${kind==='tiny'?'':'<text y="8" font-family="monospace" font-size="22" text-anchor="middle" fill="white">'+num(j)+'</text>'}</g>`
 });
 return `<svg aria-hidden="true" viewBox="0 0 1000 795"><g class="cable" fill="none" stroke="#275a7f" opacity=".77" stroke-width="${kind==='tiny'?7:3.2}" stroke-linejoin="round">${paths}<path d="M630 108H662V141H630Z" fill="#fff" stroke-width="6"/></g>${kind==='map'?'':badges}</svg>`
}
const wires=$('wiring');
wires.innerHTML=overlay('full');
$('plan').innerHTML='<img draggable="false" alt="" src="'+frames[-2]+'">'+overlay('tiny');
$('planimage').insertAdjacentHTML('afterend',overlay('map'));
let travel=0;
function cancelTravel(){cancelAnimationFrame(travel);travel=0}
for(const event of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(event,cancelTravel,{passive:true});
function scrollFlight(top){
 cancelTravel();
 let from=window.scrollY,distance=top-from;
 if(reduced.matches||Math.abs(distance)<42){window.scrollTo({top,behavior:'instant'});return}
 const begin=performance.now(),duration=(distance>0?1660:970)*Math.max(.35,Math.abs(distance)/across);
 function move(now){
   const phase=clamp((now-begin)/duration);
   let u=phase<.43?mix(0,.44,step(0,.47,phase)):phase<.57?mix(.44*step(0,.47,.43),.516,(phase-.43)/.14):mix(.516,1,step(.57,1,phase));
   if(distance<0)u=step(0,1,phase);
   window.scrollTo({top:Math.round(from+distance*u),behavior:'instant'});
   if(phase<1)travel=requestAnimationFrame(move);else travel=0
 }
 travel=requestAnimationFrame(move)
}
let draft=goal,confirmed=base,prior=[],approved=false,writing=false,guard=0;
function persist(explicit=false){
 writing=true;commit(confirmed,prior,explicit);writing=false;
 document.getElementById('decisionNote').textContent=approved?'刚才，你替销售做了一次决定。':'从门店询价，到一张可以交付的报价单。'
}
function restorePrice(){
 if(writing)return;
 const state=StreetVisit.get(),saved=pricing(),preview=state.quotePreview;
 const next=Number.isSafeInteger(preview)&&preview>0&&preview<=base?preview:state.pricing?saved.confirmed:goal;
 if(confirmed===saved.confirmed&&draft===next&&approved===!!state.pricing&&JSON.stringify(prior)===JSON.stringify(saved.history))return;
 confirmed=saved.confirmed;prior=saved.history;approved=!!state.pricing;draft=next;
 document.getElementById('decisionNote').textContent=approved?'刚才，你替销售做了一次决定。':'从门店询价，到一张可以交付的报价单。';
 if($('preview').open)$('preview').close();
 setHand(false)
}
for(const type of ['draft-change','quote-confirmed','visitupdate','storage','pageshow'])addEventListener(type,restorePrice);
const pubItems=customer().items.map(({name,spec,count,unit,price})=>({name,spec,qty:count,unit,price}));
function clientData(){return {items:pubItems,subtotal:base,discount:customer().discount,total:customer().total}}
function table(privateSide){
 let header=privateSide?['销售核算联','数量','成本小计','报价小计']:['客户报价联','数量','单价','报价小计'];
 let html=`<div class="row head">${header.map(v=>'<span>'+v+'</span>').join('')}</div>`;
 pubItems.forEach(({name,spec,qty,unit,price},i)=>{
   html+=`<div class="row"><span><strong>${name}</strong><small>${spec}</small></span><span>${qty}<i class="unit">${unit}</i></span><span>${fmt(privateSide?qty*lines[i][5]:price)}</span><span>${fmt(price*qty)}</span></div>`
 });
 return html+'<div class="sumline"></div>';
}
$('carbon').innerHTML=table(true);$('public').innerHTML=table(false);
function refresh(){
 const n=draft,{profit:gross,margin:rate,gap,allowed}=quote(n),ok=n===base||allowed,diff=n-floor;
 $('spread').textContent=n<9000?'低于价格尺范围 · 预计亏损 '+money(-gross):(gap===0?'符合客户预算':(gap>0?'超预算 ':'低于预算 ')+money(Math.abs(gap)))+'　·　'+(rate===minRate?'恰达底线':(rate<minRate?'低于':'高于')+'底线 '+Number(Math.abs(rate-minRate).toFixed(2))+' 个百分点');
 ledger.classList.toggle('issue',!ok);$('meter').classList.toggle('match',n===floor);ledger.classList.toggle('match',n===floor);$('dial').step=n%50?'1':'50';$('dial').value=n;$('dial').setAttribute('aria-valuetext',fmt(n)+' 元');
 $('read').textContent=money(n);$('less').disabled=n<=9000;$('more').disabled=n>=base;
 $('meter').style.setProperty('--frac',100*Math.max(0,n-9000)/(base-9000)+'%');
 for(const [k,v] of [['want',goal],['safe',floor],['basePrice',base]])$(k).setAttribute('aria-pressed',String(n===v));
 $('profit').textContent=money(gross);$('margin').textContent=n<9000?'亏损':percent(rate);
 $('amountTitle').innerHTML=!ok?`还差 <strong>${fmt(-diff)}</strong> 元。`:n===floor?'刚好守住 <strong>'+minRate+'%</strong>。':n===base?'回到<strong>原价。</strong>':`还能让 <strong>${fmt(diff)}</strong> 元。`;
 $('explain').innerHTML=!ok?'这份报价的毛利率低于 '+minRate+'% 底线。<br>向右调价，找出保留 8 个点位的最低报价。':n===floor?'比原价少 '+money(base-floor)+'，仍比店主预算高 '+money(floor-goal)+'。<br>8 个点位和存储配置都保留。':`比店主预算高 ${money(n-goal)}，毛利率 ${percent(rate)}。<br>设备和施工清单保持不变。`;
 $('confirm').querySelector('span').textContent=!ok?'按 '+money(floor)+' 试算':(n===base?'确认原价':('确认 '+money(n)))+'，去递单';
 $('cancel').textContent=draft===confirmed?'重试目标价':'取消试算';
 $('undo').disabled=!prior.length;
 root.querySelector('#carbon .sumline').innerHTML=`<div><b>内部成本　${money(cost)}</b><b>整单优惠　${money(base-n)}</b></div><div><b>${hand?'确认报价':'试算报价'} · 元</b><strong>${money(n)}</strong></div>`;
 const data=clientData();
 root.querySelector('#public .sumline').innerHTML=`<div><b>清单合计　${money(data.subtotal)}</b><b>整单优惠　${money(data.discount)}</b></div><div><b>合计 · 元</b><strong>${money(data.total)}</strong></div>`;
 $('docstatus').textContent=hand?(roll===1?'客户联 · 模拟报价':'已确认 · 内部核算'):'仅供内部试算 · 金额单位为元';
}
function trial(n){
 if(hand)return;
 draft=clamp(n,9000,base);
 StreetVisit.save({quotePreview:draft===confirmed?null:draft,pendingTrial:null});
 window.dispatchEvent(new CustomEvent('ruler-change',{detail:draft}));
 refresh()
}
$('dial').oninput=e=>trial(Number(e.target.value));$('less').onclick=()=>trial(draft-50);$('more').onclick=()=>trial(draft+50);
$('want').onclick=()=>trial(goal);$('safe').onclick=()=>trial(floor);$('basePrice').onclick=()=>trial(base);
$('cancel').onclick=()=>{let revert=draft!==confirmed;trial(revert?confirmed:goal);if(revert)say((approved?'已回到确认价 ':'已回到原价 ')+money(confirmed))};
function peel(u){
 roll=clamp(u);$('layers').style.setProperty('--unroll',100*roll+'%');$('layers').style.setProperty('--roll',Math.min(1,8*roll,10*(1-roll)));
}
function sheetUI(){
 const done=roll===1;
 ledger.classList.toggle('clean',done);$('public').setAttribute('aria-hidden',!done);$('carbon').setAttribute('aria-hidden',done);
 $('sendTitle').innerHTML=done?'现在，<br><strong>可以递单了。</strong>':'这一联，<br><strong>留在手里。</strong>';
 $('guide').innerHTML=done?'店主能看见设备、数量、单价和优惠。<br>清单与合计可一并保存。':'向右抽走蓝色核算联，<br>看看交到店主手里的报价单。';
 $('dragguide').hidden=done;
 $('pass').querySelector('span').textContent=done?'预览客户报价':'抽走核算联';
 $('change').textContent=done?'重新核算':'改报价';
 $('docstatus').textContent=done?'客户联 · 模拟报价':'已确认 · 内部核算';
 $('grip').inert=done;if(done&&root.activeElement===$('grip'))$('pass').focus({preventScroll:true})
}
function pull(to,ms=520){
 cancelAnimationFrame(opening);
 let initial=roll,start=performance.now();busy=true;
 function anim(ts){
  const p=reduced.matches?1:clamp((ts-start)/ms);
  peel(mix(initial,to,1-Math.pow(1-p,3)));
  if(p<1)opening=requestAnimationFrame(anim);
  else{busy=false;peel(to);sheetUI()}
 }
 opening=requestAnimationFrame(anim)
}
function resetLayer(){
 cancelAnimationFrame(opening);busy=false;slide=null;
 $('layers').classList.remove('peeling');peel(0);sheetUI();$('clean').removeAttribute('src');$('save').removeAttribute('href')
}
function setHand(flag){
 hand=flag;
 ledger.classList.toggle('handoff',flag);$('price').hidden=$('pricing').hidden=flag;$('give').hidden=$('passing').hidden=!flag;
 resetLayer();refresh();queuePaint();
}
// In short windows the handoff controls are below the price ruler.
function returnToRuler(){
 setHand(false);
 if($('dial').getBoundingClientRect().top<0)window.scrollTo({top:across,behavior:'instant'});
 $('dial').focus({preventScroll:true});
}
function priceMode(){if(hand)setHand(false);jumpChapter(2)}
function confirmNow(){
 if(hand||performance.now()<guard)return;
 guard=performance.now()+410;
 if(draft<floor){trial(floor);$('dial').focus({preventScroll:true});return}
 if(draft!==confirmed){prior.push(confirmed);confirmed=draft}
 approved=true;persist(true);setHand(true);
 
 $('pass').focus({preventScroll:true})
}
$('confirm').onclick=confirmNow;
$('undo').onclick=()=>{
 if(!prior.length||performance.now()<guard)return;
 confirmed=draft=prior.pop();approved=confirmed!==base||prior.length>0;persist();returnToRuler();
 say('已撤销，回到 '+money(confirmed))
};
$('change').onclick=returnToRuler;
$('pass').onclick=()=>{if(!hand||busy||performance.now()<guard)return;if(roll===1)showCustomer();else pull(1,780)};
const layer=$('layers');
layer.addEventListener('pointerdown',e=>{
 if(!hand||busy||performance.now()<guard||roll===1||!e.isPrimary||e.button!==0)return;
 let rect=layer.getBoundingClientRect();
 slide={x:e.clientX,y:e.clientY,id:e.pointerId,width:Math.max(rect.width*.37,rect.right-e.clientX),grip:!!e.target.closest('#grip')};
 layer.classList.add('peeling');layer.setPointerCapture(e.pointerId)
});
layer.addEventListener('pointermove',e=>{if(slide&&e.pointerId===slide.id)peel((e.clientX-slide.x)/slide.width)});
function endSlide(e){
 if(!slide||e.pointerId!==slide.id)return;
 const tap=slide.grip&&Math.abs(e.clientX-slide.x)<6;
 const complete=e.type==='pointerup'&&(tap||roll>.46);slide=null;layer.classList.remove('peeling');pull(complete?1:0,complete?470:270)
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])layer.addEventListener(ev,endSlide);
$('grip').onclick=e=>{if(e.detail===0&&!busy&&!slide&&hand&&roll!==1)pull(1)};
$('one').onclick=()=>jumpChapter(1);
$('start').onclick=$('two').onclick=priceMode;
$('three').onclick=()=>{
 if(approved&&draft===confirmed){if(!hand)setHand(true);jumpChapter(2)}
 else{priceMode();say(draft<floor?'先把报价调到 '+money(floor)+' 或以上，再确认。':'请先确认试算报价。')}
};
$('scroll').onclick=()=>{if(stageState===2)jumpChapter(1);else priceMode()};
$('reset').onclick=()=>{
 cancelAnimationFrame(job);finishOrbit();ang=32;choose(7);draft=goal;prior=[];approved=false;confirmed=base;persist();
 setHand(false);jumpChapter(1);say('已恢复最初的门店与报价')
};

// A small street cancellation appears on the white copy once the blue copy clears it.
const seal=`<svg class="seal" viewBox="0 0 136 106" aria-hidden="true">
 <g fill="none" stroke="currentColor" stroke-width="1.9">
 <circle cx="53" cy="53" r="49"/><circle cx="53" cy="53" r="44" stroke-width="1.1"/>
 <path id="letter" d="M 15,55 A 38,38 0 0,1 91,55" stroke="none"/>
 <path d="M87 42q10-5 22 1t24 0M87 49q10-5 22 1t24 0M87 56q10-5 22 1t24 0M87 63q10-5 22 1t24 0"/>
 <path d="M24 37h58M24 67h58" stroke-width="1.3"/>
 </g><g fill="currentColor" text-anchor="middle">
 <text font-size="10.5" letter-spacing="1" font-family="Georgia,serif"><textPath href="#letter" startOffset="50%">NIANA STREET</textPath></text>
 <text x="53" y="60" font-size="20" font-weight="bold">客户联</text><text x="53" y="82" font-size="11" letter-spacing="1.1" font-family="Georgia,serif">ZHIMU</text>
 </g></svg>`;
$('public').insertAdjacentHTML('beforeend',seal);
let areaTimeout;
const aim=document.createElementNS('http://www.w3.org/2000/svg','svg');
aim.id='aim';aim.setAttribute('viewBox','0 0 1000 795');aim.setAttribute('aria-hidden','true');
aim.innerHTML=`<defs><linearGradient id="aimcolor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff9d6" stop-opacity=".8"/><stop offset="1" stop-color="#ffbd50" stop-opacity=".2"/></linearGradient></defs><path id="beam" fill="url(#aimcolor)" stroke="#fbf9e5" stroke-width="2.1"/><g id="sight" stroke="white" stroke-width="2.6" stroke-linejoin="round" fill="none"><ellipse rx="28" ry="16"/><ellipse rx="7" ry="4" fill="#ffe298"/></g>`;
obj.insertBefore(aim,pins);
function dim(){clearTimeout(areaTimeout);aim.classList.remove('visible')}
function point(j){
 if(reduced.matches||stageState!==1)return;
 const d=basis(ang,32),screen=p=>project(p,d,13.9).map((v,i)=>Math.round(v*(i?795:1000)));
 const a=shots[j][1],b=shots[j][2],v=unit(sub(b,a)),p=add(a,mul(v,.553));
 const sx=unit(cross(Yaxis,v)),sy=cross(v,sx);
 const end=(x,y)=>screen(add(b,add(mul(sx,x),mul(sy,y)))).join(' ');
 $('beam').setAttribute('d',`M${screen(p).join(' ')} L ${end(-.85,.42)} L ${end(-.85,-.37)} L ${end(.85,-.37)} L ${end(.85,.42)} Z`);
 $('sight').setAttribute('transform','translate('+screen(b).join(' ')+')');
 clearTimeout(areaTimeout);aim.classList.add('visible')
}
markerList.forEach((btn,j)=>{
 btn.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!rotate)point(j)});
 btn.addEventListener('pointerleave',dim);
 btn.addEventListener('focus',()=>{if(btn.matches(':focus-visible'))point(j)});
 btn.addEventListener('blur',dim)
});
pins.addEventListener('pointerdown',dim);window.addEventListener('scroll',dim,{passive:true});
$('monitor').addEventListener('close',()=>{if(stageState===1){point(chosen);areaTimeout=setTimeout(dim,1550)}});

// Customer document is drawn from a whitelist. No capture of the sales interface.
function customerPNG({items,total,subtotal,discount}){
 let cv=document.createElement('canvas');cv.width=1440;cv.height=1800;
 let c=cv.getContext('2d');c.scale(2,2);const navy='#234866',ink='#162c3d',mute='#546b7d',hair='#c0d0d8';
 function line(y,heavy=false){c.fillStyle=heavy?navy:hair;c.fillRect(48,y,624,heavy?2:1)}
 function put(v,x,y,size=18,col=ink,align='left',w=400,f='"PingFang SC","Microsoft YaHei",sans-serif'){
  c.fillStyle=col;c.font=w+' '+size+'px '+f;c.textAlign=align;c.fillText(v,x,y)
 }
 c.fillStyle='#fffef9';c.fillRect(0,0,720,900);
 put('智眸   /   Z H I M U',48,59,18,navy,'left',650);put('QT–008   /   01',672,59,16,mute,'right',400,'monospace');
 line(78,true);put('门店安防报价单',48,140,36,ink,'left',650,'"Songti SC",SimSun,serif');
 put('街角便利店     ·     8 路监控     ·     目标存储 30 天',48,181,18,mute);
 c.save();c.translate(611,139);c.rotate(-.14);c.strokeStyle='#b8573d';c.lineWidth=2;c.strokeRect(-57,-20,113,40);c.strokeRect(-53,-16,105,32);put('模拟报价',0,7,20,'#b8573d','center',550);c.restore();
 c.fillStyle='#edf1f3';c.fillRect(48,213,624,46);
 put('设备与服务',58,243,17,navy,'left',600);
 ['数量','单价 / 元','小计 / 元'].forEach((t,i)=>put(t,[403,526,662][i],243,17,navy,'right',600));
 items.forEach(({name,spec,qty,unit,price},i)=>{
  let y=288+66*i;put(name,58,y,20,ink,'left',600);put(spec,58,y+23,15,mute);put(qty+' '+unit,403,y+10,18,ink,'right');
  put(fmt(price),526,y+10,19,ink,'right',400,'monospace');put(fmt(price*qty),662,y+10,19,ink,'right',400,'monospace');line(y+37)
 });
 put('清单合计',58,695,17,mute);put(money(subtotal),662,695,19,ink,'right');
 put('整单优惠',58,731,17,mute);put(money(-discount),662,731,19,ink,'right');
 line(751,true);put('合计金额',58,807,23,navy,'left',600);put(money(total),662,809,41,navy,'right',500,'Georgia,serif');
 line(833);put('情境演示，非正式报价。实际存储时长取决于码率与录像策略。',48,869,15,mute);
 return cv.toDataURL('image/png')
}
function showCustomer(){
 if(confirmed!==customer().total||!approved||confirmed!==draft||confirmed<floor||roll!==1)return;
 let url=customerPNG(clientData());$('clean').src=$('save').href=url;$('clean').alt=`街角便利店，8 路监控，目标存储 30 天。${pubItems.map(it=>it.name+' '+it.qty+it.unit+'，单价 '+it.price+' 元').join('。')}。优惠 ${base-confirmed} 元，合计 ${confirmed} 元。仅供模拟。`;
 $('preview').showModal()
}

choose(7);restorePrice();setHand(false);measure();cancelAnimationFrame(scheduled);paint();window.addEventListener('load',measure);

root.querySelector('link').addEventListener('load',measure);
const syncModal=()=>document.documentElement.style.overflow=root.querySelector('dialog[open]')?'hidden':'';
new MutationObserver(syncModal).observe(root,{subtree:true,attributeFilter:['open']});
pins.tabIndex=0;pins.setAttribute('aria-label','左右键旋转门店，Home 键恢复视角');
pins.addEventListener('keydown',e=>{
 if(e.key==='Home')$('align').click();
 if(!flat&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();init3d();ang=clamp(ang+(e.key==='ArrowLeft'?-6:6),-7,71);queuePaint()}
});

new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)measure();else cancelAnimationFrame(job)}).observe(host);
addEventListener('storyresume',measure);
addEventListener('pagehide',e=>{
 cancelTravel();cancelAnimationFrame(job);cancelAnimationFrame(opening);
 if(!e.persisted&&gpu)stage.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
});


})();