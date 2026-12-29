// Four optional close-ups. This frame owns the WebGL contexts and releases them on exit.
(()=>{
const {items,cats,programme,playing,allowed,taken,selectFilm}=StreetVisit;
const quoteKit=window.storeQuote, blocks=['coffee','film','quote'];
const originPage=parent.document, less=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const exit=(id,action)=>parent===window?location.assign('index.html'):parent.tripExit(id,action);
const takeDocument=()=>exit(3,'card');
const memory=new Proxy(StreetVisit.get(),{set(o,k,v){o[k]=v;StreetVisit.save({[k]:v});return true}});
const el=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],codes=Object.keys(items),num=v=>String(v).padStart(2,'0');
const $=el, $$=all, root=document.documentElement, wrap=$('.rail'), ease='cubic-bezier(.22,.78,.19,1)', clamp=t=>Math.max(0,Math.min(1,t));
const animate=(target,frames,duration=490,delay=0,easing=ease)=>{
 const n=typeof target==='string'?$(target):target;
 if(n&&!less()&&n.animate)return n.animate(frames,{duration,delay,easing,fill:'backwards'});
};
const visualMark=($node,label,body)=>{
 const svg='<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="47" stroke-width="2.2"/><circle cx="50" cy="50" r="41" stroke-dasharray="3 1"/><path d="M17 65H83" stroke-width="1.3"/><g stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">'+body+'</g><text x="50" y="79" font-family="Georgia" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">'+label+'</text></svg>';
 $node.innerHTML=svg
};
const marks={
coffee:['COFFEE','<path d="M29 35h35v7q0 17-17 17T29 42ZM64 37q20 0 3 13h-4M25 59h45M39 29q4-4 1-10m9 10q5-6 0-11m10 11q5-6 0-9"/>'],
film:['CINEMA','<circle cx="45" cy="38" r="21"/><circle cx="45" cy="38" r="2"/><path d="M45 59h28"/><circle cx="34" cy="38" r="4"/><circle cx="56" cy="38" r="4"/><circle cx="45" cy="27" r="4"/><circle cx="45" cy="49" r="4"/>'],
quote:['ZHIMU','<path d="M31 19H61l7 9v31H31ZM58 19v10h10M39 29h11M39 40h21M39 49h9m5 0 3 3 7-8"/>']
};
const stage=$('#encStage'),dialog=$('#encore'),storyBar=$('#encTitle'),back=$('#encBack'),read=$('#encRead');
const PI=Math.PI,TAU=2*PI,mix=(a,b,k)=>a+(b-a)*k,smooth=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)},night=()=>document.body.classList.contains('evening');
const Z=s=>stage.querySelector(s),allQ=s=>Array.from(stage.querySelectorAll(s));
const routeList=[...blocks,'about'],editions=[],quiet=less;
const stops=[
 ['Link Coffee.','转动咖啡杯','把杯口翻向自己，用杯耳挑口味。','#9f3d2a'],
 ['Niana Pictures.','掀开电影票','进放映厅试坐，带走最喜欢的一帧。','#23574b'],
 ['ZHIMU.','拆开报价单','把一张单据拆开，找出相差的 300 元。','#325d7f'],
 ['Niana Street.','翻开街角手记','看这次在街角，留下了什么。','#825327']
];
let mode=-1,release,fromBook=false;
function stop(){
 release?.();release=null;stage.replaceChildren();read.onclick=null;stage.className='';stage.style.cssText='';mode=-1
}
function mount(i){
 stop();mode=i;dialog.dataset.entry=i;storyBar.textContent=stops[i][0];
 read.textContent=i===3?'关于我 ↗':'读案例 ↗';
 read.onclick=()=>exit(i);
 if(i!==3&&fromBook)back.textContent='← 回手记';
 else back.textContent='← 返回';
 release=editions[i]?.();stage.scrollTop=0;
 parent.tripStamp?.(i);
}
function dragOn(el,start,move,end){
 let held;
 function finish(e,cancel=false){
  if(!held||e.pointerId!==held.id)return;let a=held;held=null;
  end(a,e,cancel)
 }
 el.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;let a={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,dx:0,dy:0};if(start(a,e)===false)return;held=a;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(!held||e.pointerId!==held.id)return;held.dx=e.clientX-held.x;held.dy=e.clientY-held.y;if(Math.hypot(held.dx,held.dy)>4)held.moved=true;if(held.moved)move(held,e)};
 el.onpointerup=e=>finish(e);el.onpointercancel=e=>finish(e,true);el.onlostpointercapture=e=>{if(e.target===el)finish(e,true)};
 el.oncontextmenu=e=>e.preventDefault();
}
function motionKit(){
 let frame=0;
 function stop(){cancelAnimationFrame(frame);frame=0}
 const run=(a,b,d,fn,end)=>{
  stop();if(quiet()||Math.abs(a-b)<.001){fn(b);end?.();return}
  const start=performance.now();
  function f(t){let k=clamp((t-start)/d);fn(mix(a,b,.5-.5*Math.cos(k*PI)));if(k<1)frame=requestAnimationFrame(f);else{frame=0;end?.()}}
  frame=requestAnimationFrame(f)
 };return{run,stop}
}

function returnFromScene(){
 if(fromBook&&mode!==3){mount(3);back.focus();return}
 exit()
}
editions[1]=()=>{
 const ok=playing.filter(allowed);
 if(!ok.length){
  stage.innerHTML='<div style="margin:auto;padding:30px;color:#ffeaca;text-align:center"><h2>场次都太晚了。</h2><p style="margin:22px 0">换个散场时间，再来选座。</p><button class="eLink" id="changeCut">重选场次 ↗</button>　<button class="eLink" id="goHomeFilm">在家看 ↗</button>　<button class="eLink" id="noFilm">返回</button></div>';
  Z('#goHomeFilm').onclick=()=>exit(1,'home');Z('#changeCut').onclick=()=>exit(1,'outing');Z('#noFilm').onclick=returnFromScene;return
 }
 const preferred=memory.scene==='home'&&ok.find(slot=>slot.id===memory.home);
 const pref=preferred||(ok.includes(playing[memory.slot])?playing[memory.slot]:ok[0]);
 const options=[0,1].map(k=>pref.id===k?pref:ok.find(z=>z.id===k));
 const seats=options.map(s=>s?memory.chairs?.[playing.indexOf(s)]??19:19);
 const selected=memory.slot===playing.indexOf(pref)?memory.seat??19:seats[pref.id];
 const cuts=options.map((s,k)=>memory.tickets?.[s?.time]||null);
 window.__roll=()=>({film:pref.id,reduced:quiet(),seat:selected,seats,cuts,options});
 window.__foldaway=returnFromScene;
 window.__chair=(id,num)=>{if(selectFilm(options[id],num))seats[id]=num};
 window.__cut=(id,where,at)=>{
  if(!selectFilm(options[id],where))return;
  seats[id]=where;
  StreetVisit.recordFrame({id,seat:where,at});
 };
 window.__toMovie=(id,num)=>{if(selectFilm(options[id],num))exit(1,'seatcase')};
 const frame=document.createElement('iframe');frame.setAttribute('title','纸上放映厅 · 虚构片单与交互提案');frame.src='cinema.html';stage.append(frame);
 frame.onload=()=>{if(dialog.open&&mode===1)frame.focus({preventScroll:true})}
 return ()=>{frame.remove();for(let n of ['__cut','__toMovie','__foldaway','__roll','__chair'])delete window[n]}
};
function artwork(size=640){let b=document.createElement('canvas');b.width=b.height=size;return b}
function latte(id){
 const tile=artwork(),ctx=tile.getContext('2d'),types=codes.indexOf(id);
 const black=['coldbrew','americano','grape','pineapple','yuzu'].includes(id),cold=['grape','pineapple','yuzu','mocha','coldbrew','dirty'].includes(id);
 let seed=19+types*6;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const bg=ctx.createRadialGradient(269,355,4,320,320,322),bases=black?['#31130a','#351409','#81401d','#361809']:id==='mocha'?['#7c391c','#51200e','#c7955a','#552419']:['#bc6528','#8c4017','#e9ac65','#7c3414'];
 [0,.77,.963,1].forEach((u,i)=>bg.addColorStop(u,bases[i]));
 ctx.fillStyle=bg;ctx.fillRect(0,0,640,640);ctx.translate(320,320);
 for(let i=0;i<4600;i++){
 let a=rand()*TAU,d=rand()**.16*313;
 ctx.fillStyle=i%4?'#ffd9952e':'#380c0924';ctx.beginPath();ctx.arc(d*Math.cos(a),d*Math.sin(a),rand()*(d>282?3.8:1.7),0,TAU);ctx.fill()
 }
 if(cold){
  for(let i=0;i<11;i++){
   ctx.save();ctx.rotate(rand()*TAU);ctx.translate(i%3===0?42:134,0);ctx.rotate(rand()*TAU);
   let g=ctx.createLinearGradient(-45,-80,52,60);g.addColorStop(0,'#ffeace99');g.addColorStop(.26,'#ce957437');g.addColorStop(.81,'#b8876013');g.addColorStop(1,'#ffd09d77');
   ctx.beginPath();ctx.roundRect(-77,-65,150,142,23);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#edd4aa74';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#fff8ea8a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-67,-18);ctx.lineTo(-60,-44);ctx.lineTo(-34,-51);ctx.stroke();ctx.restore()
  }
 }
 if(black&&id!=='americano'&&id!=='coldbrew'){
  ctx.translate(-32,-68);ctx.rotate(-.34);ctx.beginPath();ctx.arc(0,0,181,0,TAU);ctx.fillStyle='#ffe5a3';ctx.fill();ctx.strokeStyle='#d28b2e';ctx.lineWidth=11;ctx.stroke();
  for(let i=0;i<11;i++){ctx.rotate(TAU/11);ctx.beginPath();ctx.moveTo(14,0);ctx.arc(0,0,156,-.251,.251);ctx.fillStyle=id==='grape'?'#a64335':id==='pineapple'?'#e89d17':'#ec7c18';ctx.fill();
   for(let k=0;k<130;k++){let x=rand()*129+26,y=(rand()-.5)*x*.41;ctx.fillStyle='#ffffc936';ctx.fillRect(x,y,4+rand()*10,3)}}
 }else if(!black&&id!=='mocha'){
  ctx.rotate(-.25+types*.061);ctx.scale(.91,.95);
  for(let s=0;s<10;s++){
   let a=s*.4;
   ctx.beginPath();ctx.ellipse(0,-8+s*2,268-s*9,245-s*5,a,.4*PI,1.5*PI);ctx.strokeStyle='#ffdb9d55';ctx.lineWidth=3;ctx.stroke()
  }
  function mark(s,ink){ctx.fillStyle=ink;ctx.fill(new Path2D(s))}
  const milk='#fff2cc';
  for(let i=0;i<9;i++)for(let d of [-1,1]){
   ctx.save();ctx.scale(d,1);ctx.translate(0,164-32*i);
   let w=265-i*16;
   mark(`M-3 11 Q${.7*w} 28 ${.88*w} -93 C${w} -139 ${.96*w} -64 ${.8*w} -43 Q${.53*w} 28 -3 34Z`,i%2?milk:'#f5d5a0');
   ctx.restore()
  }
  for(let i=0;i<3;i++){
   ctx.save();ctx.translate(0,63-i*100);ctx.scale(1-i*.18,1-i*.18);
   mark('M0 68 C-40 26 -169 -16 -115 -65 Q-56 -109 0 -45 Q65 -108 113 -65 C176 -11 33 30 0 68Z',milk);ctx.restore()
  }
  mark('M-7 -158 Q-17 -10 -3 244 Q0 252 3 244 Q16 10 7 -158Z',milk)
 }
 return tile
}
function potter(canvas){
 const g=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});
 let recipe='',top=null,pitch=0;
 const ticket=artwork(1024),ink=ticket.getContext('2d');
 ink.textAlign='center';ink.fillStyle='#963a22';ink.font='bold 167px Georgia';ink.fillText('LINK',512,586);ink.font='bold 64px Georgia';ink.fillText('C O F F E E',512,685);
 ink.lineWidth=11;ink.strokeStyle='#963a22';ink.beginPath();ink.ellipse(512,362,74,44,-.61,0,TAU);ink.moveTo(450,398);ink.bezierCurveTo(530,403,483,322,570,327);ink.stroke();
 if(!g)return downMix(canvas,ticket);
 const pr=g.createProgram();
 for(let [t,s] of [[g.VERTEX_SHADER,`
 in vec3 p;in vec3 n;in vec2 uv;in float type;out vec2 tex;out float kind;out vec3 nn;out vec3 at;
 uniform float angle;uniform float open;uniform float twist;
 void main(){
 float C=cos(twist),S=sin(twist);
 mat3 rot=mat3(C,0.,S, 0.,1.,0., -S,0.,C);
 kind=type;tex=uv;nn=n;vec3 P=p;
 if(type<3.5){P=rot*P;nn=rot*nn;}else{P.xz*=mix(.75,1.,open);}
 at=P;float a=sin(angle),b=cos(angle);
 float h=P.y-.818*(1.-open);
 vec2 pos=vec2(P.x-.121*(1.-open),b*h-a*P.z);
 float d=a*h+b*P.z;float den=1.-.061*d;
 gl_Position=vec4(pos*mix(.451,.36,open),-.15*d,den);
 }`],[g.FRAGMENT_SHADER,`
 precision highp float;
 in vec3 nn;in vec3 at;in vec2 tex;in float kind;
 uniform sampler2D labelImg;uniform sampler2D foam;uniform float angle;uniform float twist;
 out vec4 color;
 void main(){
 vec3 N=normalize(nn),L=normalize(vec3(-.6,.82,.52)),V=normalize(vec3(0.,sin(angle),cos(angle))-.061*at);
 float diffuse=max(0.,dot(N,L));float rim=pow(1.-max(0.,dot(N,V)),3.);
 vec3 H=normalize(V+L);
 vec3 base=vec3(.985,.93,.796);
 float radius=length(at.xz);
 if(kind>3.5)base*=smoothstep(.54,1.8,radius)*.43+.58;
 if(kind<.5){
 vec2 u=(tex-.5)*vec2(3.6,1.2)+.5;
 if(max(abs(u.x-.5),abs(u.y-.5))<.5){vec4 logo=texture(labelImg,u);base=mix(base,logo.rgb,logo.a);}
 base*=.65+.35*smoothstep(.15,.87,at.y);
 }
 if(abs(kind-2.)<.1){
 vec3 v=texture(foam,at.xz*.538+.5).rgb;float occ=.88+.18*(1.-smoothstep(.77,.95,radius));
 color=vec4(v*occ+.042*pow(max(0.,dot(H,N)),5.),1.);return;}
 bool gold=abs(kind-3.)<.1||kind>4.5;
 if(gold)base=vec3(.88,.56,.213);
 vec3 m=base*(.53+.55*diffuse)+vec3(.1,.054,.037)*(1.-N.y);
 if(kind>3.5){
  float shade=length((at.xz-vec2(.28,-.09))*vec2(.92,1.2));
  m*=.58+.42*smoothstep(.64,1.56,shade);
  float h=length((at.xz-1.21*vec2(cos(twist),sin(twist)))*vec2(1.,1.6));m*=.73+.27*smoothstep(.12,.46,h);
 }
 vec3 R=reflect(-V,N);
 float spec=pow(max(0.,dot(N,H)),gold?26.:70.);
 float sky=smoothstep(.73,.98,dot(R,normalize(vec3(1.,.6,-.45))));
 m+=vec3(1.,.96,.88)*(.1*rim+spec*.44+sky*.23);
 color=vec4(m,1.);
 }`]]){
  let sh=g.createShader(t);g.shaderSource(sh,'#version 300 es\nprecision highp float;'+s);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(pr,sh)
 }
 g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));g.useProgram(pr);
 const mesh=[],ind=[];
 function surface(rows,cols,sample){
  let base=mesh.length/9;
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   mesh.push(...sample(i/cols,j/rows,j));
   if(i<cols&&j<rows){let a=base+j*(cols+1)+i,b=a+cols+1;ind.push(a,b,a+1,b,b+1,a+1)}
  }
 }
 function vessel(nodes,type){
  surface(nodes.length-1,146,(u,v,j)=>{
   let [r,y]=nodes[j],a=(u-.5)*TAU,f=nodes[Math.max(0,j-1)],t=nodes[Math.min(nodes.length-1,j+1)];
   let cos=Math.cos(a),sin=Math.sin(a),x=t[1]-f[1],z=f[0]-t[0];
   return [r*sin,y,r*cos,x*sin,z,x*cos,u,1-(y-.12)/1.52,type]
  })
 }
 vessel([[.001,.12],[.495,.12],[.51,.135],[.517,.21],[.57,.246],[.64,.29],[.721,.37],[.79,.47],[.85,.59],[.904,.724],[.949,.88],[.987,1.075],[1.007,1.28],[1.006,1.46],[1,1.53],[.992,1.55],[.975,1.562],[.954,1.559],[.939,1.54],[.93,1.47],[.923,1.32],[.91,1.24]],0);
 vessel([[1.003,1.501],[1.003,1.517],[.999,1.539]],3);
 vessel([[.518,.152],[.521,.19]],3);
 vessel([[.952,1.436],[.916,1.42],[.7,1.419],[.001,1.419]],2);
 vessel([[.011,.087],[1,.087],[1.25,.098],[1.5,.123],[1.94,.196],[2.25,.245],[2.433,.25],[2.47,.222],[2.468,.187],[2.43,.160],[1.72,.048],[1.4,.016],[.01,.015]],4);
 vessel([[2.365,.251],[2.39,.255],[2.412,.253]],5);
 vessel([[1.36,.116],[1.37,.118]],5);
 function handle(t){let q=1-t;return [.94*q**3+3*1.74*q*q*t+3*1.72*q*t*t+.76*t**3,1.196*q**3+3*1.57*q*q*t+3*.64*q*t*t+.512*t**3]}
 surface(72,24,(u,t)=>{
  let [x,y]=handle(t),a=u*TAU,h=handle(t-.001),j=handle(t+.001),b=Math.atan2(j[1]-h[1],j[0]-h[0]);
  let X=-Math.sin(b)*Math.cos(a),Y=Math.cos(b)*Math.cos(a),Z=Math.sin(a),r=.099+.035*Math.pow(Math.cos(PI*t),8);
  return [x+X*r,y+Y*r,Z*.117,X,Y,Z,u,t,1]
 });
 let b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(mesh),g.STATIC_DRAW);
 let off=0;for(let [name,n] of [['p',3],['n',3],['uv',2],['type',1]]){
  let ix=g.getAttribLocation(pr,name);g.enableVertexAttribArray(ix);g.vertexAttribPointer(ix,n,g.FLOAT,false,36,off);off+=n*4
 }
 let list=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,list);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ind),g.STATIC_DRAW);
 const loc=name=>g.getUniformLocation(pr,name),tones=[g.createTexture(),g.createTexture()];
 function tex(i,t){
  g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,tones[i]);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,t);g.generateMipmap(g.TEXTURE_2D);g.uniform1i(loc(i?'foam':'labelImg'),i)
 }
 tex(0,ticket);g.enable(g.DEPTH_TEST);g.clearColor(0,0,0,0);
 const draw=(p,t,id)=>{
  if(id!==recipe){recipe=id;top=latte(recipe);tex(1,top)}
  g.viewport(0,0,canvas.width,canvas.height);g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);
  g.uniform1f(loc('angle'),mix(.38,PI/2,p));g.uniform1f(loc('twist'),t);g.uniform1f(loc('open'),p);
  g.drawElements(g.TRIANGLES,ind.length,g.UNSIGNED_SHORT,0)
 };
 draw.finish=()=>{g.deleteBuffer(b);g.deleteBuffer(list);for(let tex of tones)g.deleteTexture(tex);g.deleteProgram(pr)};
 return draw
}
function downMix(cv,badge){
 const c=cv.getContext('2d');let prev,foam;
 return (p,a,id)=>{
  if(id!==prev){prev=id;foam=latte(id)}
  c.setTransform(cv.width/800,0,0,cv.height/800,0,0);c.clearRect(0,0,800,800);
  const oval=(x,y,w,h,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fill()};
  const q=1-p,cy=400+135*q,dx=400-34*q,h=400-130*q,R=150+43*q,Y=R*(.39+.61*p),g=c.createLinearGradient(163,0,570,0);
  ['#b07e51','#fff4dc','#f5e9ca','#c5a078','#966345'].forEach((x,i)=>g.addColorStop(i/4,x));
  oval(dx,cy,350,350-205*q,g);oval(dx,cy-9,351,350-205*q,'#fae4c0');oval(dx,cy,252,241-130*q,'#bb956c');
  c.save();c.translate(dx,mix(366,400,p));c.rotate(a);c.strokeStyle='#eedabf';c.lineWidth=30;c.beginPath();c.ellipse(175,0,65,58,0,0,TAU);c.stroke();c.restore();
  c.beginPath();c.moveTo(dx-R,h);c.bezierCurveTo(dx-R,h+q*323,dx+R,h+q*323,dx+R,h);c.fillStyle=g;c.fill();
  oval(dx,h,R,Y,'#fff5dc');c.save();oval(dx,h,R*.928,Y*.92,'#a66a33');c.clip();c.drawImage(foam,dx-R,h-Y,2*R,2*Y);c.restore();
  if(p<.4){c.save();c.globalAlpha=1-p/.4;c.drawImage(badge,dx-128,h+27,256,256);c.restore()}
 }
}

editions[0]=()=>{
 const spin=motionKit(),lift=motionKit(),each=TAU/cats.length,defaultCat=5;
 let id=memory.cup||'latte',ci=memory.cat??defaultCat;
 if(!cats[ci]?.ids.includes(id))ci=cats.findIndex(x=>x.ids.includes(id));
 if(ci<0){ci=defaultCat;id=cats[ci].ids[0]}
 const angular=i=>(i-defaultCat)*each;
 const circ=k=>(k+cats.length*200)%cats.length;
 let j=cats[ci].ids.indexOf(id),angle=0,p=0,up=false;
 stage.innerHTML=`<div id="coffeeAct">
  <div class="tIntro"><p class="eLabel">01 &nbsp;/&nbsp; THE COFFEE DIAL</p>
  <h2 id="tHello">把杯子，<br>转成菜单。</h2><p class="eIntro" id="tHint">手指沿着杯身向上推，看看杯耳指向哪一类。</p></div>
  <div class="tScene">
   <div id="teacup" aria-label="向上拖动，转动杯耳挑口味" role="slider" tabindex="0" aria-valuemin="1" aria-valuemax="7" aria-valuenow="1">
    <div class="tMist" aria-hidden="true"><i></i><i></i><i></i></div><canvas id="clay" aria-hidden="true"></canvas>
    <div class="tCrown"></div>
   </div>
   <div id="tMarks" role="group" aria-label="咖啡分类" hidden>${cats.map((x,i)=>`<button type="button" style="left:${50+37.7*Math.cos(angular(i))}%;top:${50+37.7*Math.sin(angular(i))}%;" data-tcat="${i}">${x.name}</button>`).join('')}</div>
  </div>
  <div class="tBottom"><div class="tOption" hidden>
    <div class="tSpecies" aria-live="polite"><span id="tEnglish"></span><strong id="tDrink"></strong><span id="tPrice"></span></div>
    <div class="tSelector"><button id="tPrev" aria-label="上一杯">←</button><small id="tCount"></small><button id="tNext" aria-label="下一杯">→</button></div>
   </div>
   <div class="eCTAs"><button class="eMain" id="tilt">向上翻转　↑</button><button id="tUndo" class="eLink" hidden>放回桌面</button><span id="tSign">Seven tastes, one cup.</span></div>
  </div>
 </div>`;
 const c=Z('#clay'),v=Z('#teacup'),area=Z('.tScene'),marks=Z('#tMarks'),act=Z('#coffeeAct'),turn=Z('#tilt'),dial=potter(c);
 const render=()=>{dial(p,angle,id);area.style.setProperty('--side',(1-p).toFixed(3));area.style.setProperty('--high',p.toFixed(3));};
 const size=new ResizeObserver(()=>{if(!c.clientWidth)return;c.width=c.height=Math.min(1820,Math.ceil(c.clientWidth*Math.max(1.6,devicePixelRatio)));render()});size.observe(c);
 const save=()=>{
  memory.cat=ci;memory.cup=id;
 };
 function describe(){
  let item=items[id];
  allQ('[data-tcat]').forEach((b,i)=>b.setAttribute('aria-pressed',i===ci));
  v.setAttribute('aria-valuenow',ci+1);v.setAttribute('aria-valuetext',up?cats[ci].name+' · '+item.name:'侧面 · 按向上键翻转');
  Z('#tDrink').textContent=item.name;Z('#tEnglish').textContent=item.en||cats[ci].name;
  Z('#tPrice').textContent='¥'+item.price;Z('#tCount').textContent=num(j+1)+' / '+num(cats[ci].ids.length);
  if(up)save()
 }
 function change(i,k=0){
  if(i===ci&&k===j)return;
  ci=i;j=k;id=cats[ci].ids[j];describe()
 }
 function setUp(on){
  up=on;act.classList.toggle('tTop',up);marks.hidden=Z('.tOption').hidden=Z('#tUndo').hidden=!on;Z('#tSign').hidden=on;
  Z('#tHello').innerHTML=on?'杯耳指哪，<br>就喝哪一类。':'把杯子，<br>转成菜单。';
  Z('#tHint').textContent=on?'转动杯耳或点选杯碟，再用左右箭头换一杯。':'手指沿着杯身向上推，看看杯耳指向哪一类。';
  turn.textContent=on?'去点这杯　↗':'向上翻转　↑';
  describe()
 }
 const delta=x=>Math.atan2(Math.sin(x),Math.cos(x));
 function settle(i,any=false){
  spin.stop();if(any||ci!==i)change(i);
  spin.run(angle,angle+delta(angular(i)-angle),310,val=>{angle=val;render()});
 }
 function pose(yes){
  spin.stop();lift.stop();if(!yes)setUp(false);
  const dest=delta(angular(ci));lift.run(p,yes?1:0,940*(yes?1-p:p),k=>{p=k;angle=dest*smooth(.5,1,p);render()},()=>{if(yes)setUp(true)})
 }
 function find(e){
  let b=v.getBoundingClientRect(),dx=e.clientX-b.left-b.width*.5,dy=e.clientY-b.top-b.height*.5;
  return Math.hypot(dx,dy)>b.width*.085?Math.atan2(dy,dx):null
 }
 dragOn(v,(a,e)=>{spin.stop();lift.stop();a.fi=find(e);a.index=ci;a.item=j;a.was=up;a.p=p;a.angle=angle},(a,e)=>{
  if(!a.was){p=clamp(a.p-a.dy/Math.max(75,v.clientHeight*.31));angle=delta(angular(ci))*smooth(.5,1,p)}
  else{
   let now=find(e);if(a.fi!=null&&now!=null)angle+=delta(now-a.fi);a.fi=now;
   let i=circ(defaultCat+Math.round(angle/each));if(i!==ci)change(i)
  }
  render()
 },(a,e,cancel)=>{
  if(!a.was){pose(!cancel&&(!a.moved||p>.32));return}
  if(cancel){change(a.index,a.item);return settle(a.index)}
  if(!a.moved){const t=find(e);return settle(t==null?circ(ci+1):circ(defaultCat+Math.round(t/each)))}
  settle(ci)
 });
 v.onkeydown=e=>{
  let dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1,Enter:1,' ':1}[e.key];if(!dir&&!['Home','End'].includes(e.key))return;
  e.preventDefault();if(!up)return pose(true);
  settle(e.key==='Home'?0:e.key==='End'?cats.length-1:circ(ci+dir))
 };
 allQ('[data-tcat]').forEach(b=>b.onclick=()=>settle(+b.dataset.tcat));
 function next(d){let n=cats[ci].ids.length;change(ci,(j+d+n)%n);render()}
 Z('#tPrev').onclick=()=>next(-1);Z('#tNext').onclick=()=>next(1);
 Z('#tUndo').onclick=()=>pose(false);
 turn.onclick=()=>{if(!up)return pose(true);save();exit(0,'order')};
 read.onclick=()=>{if(up)save();exit(0,up?'curve':'')};
 describe();render();return ()=>{lift.stop();spin.stop();size.disconnect();dial.finish?.()}
};

editions[2]=()=>{
 const {lines,quote,base,cost,drawings,goal,floor,cut,minRate,pct,money}=quoteKit;
 const gap=floor-goal,ani=motionKit();
 const confirmed=quoteKit.pricing().confirmed;
 let trial=quoteKit.valid(memory.quotePreview)?memory.quotePreview:(confirmed===base?goal:confirmed),level=0,opened=false,client=false,detail=-1;
 stage.innerHTML=`<div id="forms">
  <div class="qCopy"><p class="eLabel" id="qSlot">03 &nbsp;/&nbsp; ZHIMU &nbsp; + &nbsp; 模拟试算</p><h2 id="qHello">少了 ${gap} 元，<br>这单能签吗？</h2><p class="eIntro" id="qWhy"></p></div>
  <div class="qBoard" aria-label="四层报价单"><div class="qMesh"></div>
   <div class="qSpace"><div id="qStack"></div></div>
  </div>
  <div class="qBottom">
   <div id="qSwitch" role="group" aria-label="切换试算金额" hidden>
   <button data-price="${goal}">客户预算 <strong>${money(goal)}</strong></button><button data-price="${floor}">毛利底线 <strong>${money(floor)}</strong></button>
   </div>
   <div id="qNotice" role="status" hidden></div>
   <div class="eCTAs"><button class="eMain" id="separate">向上拆开　↑</button><button class="eLink" id="qMore">带入试算 ↗</button></div>
  </div></div>`;
 const act=Z('#forms'),zone=Z('.qBoard'),pack=Z('#qStack'),head=Z('#qHello'),explain=Z('#qWhy'),notice=Z('#qNotice'),btn=Z('#separate'),more=Z('#qMore');
 const icon=i=>`<svg aria-hidden="true" viewBox="0 0 48 48" fill="white" stroke="#405b6c" stroke-width="1.3" stroke-linejoin="round">${drawings[i]}</svg>`;
 const rows=(price)=>lines.map(([name,spec,count,unit,u,k],i)=>`<div class="qRow">${icon(i)}<span>${name}<small>${spec}</small></span><span>${count} ${unit}</span><span>${money(count*(price?u:k))}</span></div>`).join('');
 const material=rows(true),stock=rows(false);
 const title=(i,q)=>['设备与服务','内部成本','预计毛利',client?'试算预览':'拟报价'][i];
 const handle=(i,q)=>[money(base),money(cost),money(q.profit)+'　'+(q.profit<0?'亏损':pct(q.margin)),money(trial)][i];
 function printed(i,q){
   if(client){
    const ticket=quoteKit.preview(trial);
    const entries=ticket.items.map(({name,spec,count,unit,price},j)=>`<div class="qRow">${icon(j)}<span>${name}<small>${spec}</small></span><span>${count} ${unit}</span><span>${money(price*count)}</span></div>`).join('');
    return `<div class="qOver">ZHIMU / PREVIEW <span>试算预览</span></div><div class="qName">门店监控报价单<span>8 点位　|　30 天录像</span></div><div class="qRows">${entries}</div><div class="qSub">整单优惠 ${money(ticket.discount)}</div><div class="qFoot"><span>试算合计</span><b>${money(ticket.total)}</b></div>`;
   }
  const top=['配置明细','采购与实施','内部核算',client?'门店监控报价单':'门店监控 · 调价预览'][i];
  let body=i===2?`<div class="qReport"><span>试算金额<b>${money(trial)}</b></span><span>减去成本<b>${money(cost)}</b></span><span>预计毛利<b>${money(q.profit)}</b></span><strong>${q.profit<0?'亏损 '+money(-q.profit):pct(q.margin)}</strong><div class="qMeter"><i style="width:${Math.max(0,Math.min(100,q.margin*5))}%"></i></div><small>毛利率下限　${pct(minRate)}　 ／　 ${q.allowed?'可以预览':'暂缓报价'}</small></div>`:
   `<div class="qRows">${i===1?stock:material}</div><div class="qSub">${i===3?'原价 '+money(base)+'　优惠 '+money(q.discount):i===1?'模拟数据　·　仅内部可见':'不减少设备与施工范围'}</div>`;
  return `<div class="qOver">ZHIMU <i> / &nbsp; ${client?'QUOTATION':'SHEET 0'+(i+1)}</i><span>模拟数据　·　NO. 008</span></div>
   <div class="qName">${top}<span>8 点位　|　30 天录像</span></div>${body}
   <div class="qFoot"><span>${title(i,q)}</span><b>${handle(i,q)}</b></div>`
 }
 function layout(){
  const w=zone.clientWidth,h=zone.clientHeight,z=level;
  const scale=Math.min(w/mix(578,695,z),h/mix(594,776,z));
  pack.style.transform=`translate(-50%,-50%) scale(${scale}) rotateX(${mix(4,64,z)}deg) rotateZ(${mix(client?0:-5,-17,z)}deg)`;
  allQ('.qForm').forEach(el=>{
   const i=+el.dataset.layer;
   let x=client||detail>=0?0:i-1.5;
   el.style.transform=`translate3d(${x*mix(5,-4,z)}px,${x*mix(-7,0,z)}px,${x*mix(4,174,z)}px) rotateZ(${x*mix(2.1,0,z)}deg)`
  })
 }
 const reframe=new ResizeObserver(layout);reframe.observe(zone);
 function makeSheets(){
  const q=quote(trial);
  act.classList.toggle("singlePage",client||detail>=0);act.dataset.risk=+!q.allowed;act.dataset.client=+client;
  pack.innerHTML=(client?[3]:detail>=0?[detail]:[0,1,2,3]).map(i=>`<div role="${client?'group':'button'}" ${client?'':'tabindex="'+(opened||i===3?'0':'-1')+'"'} data-layer="${i}" aria-label="${title(i,q)+' '+handle(i,q)+(opened?'，查看详情':'')}" class="qForm">${printed(i,q)}</div>`).join('');
  layout()
 }
 function paint(){
  let q=quote(trial);const focus=detail>=0;
  act.classList.toggle('qSpread',opened);Z('#qSwitch').hidden=!opened||client||focus;notice.hidden=!opened||client||focus;
  Z('#qSlot').textContent='03　/　ZHIMU　·　'+'试算预览';
  allQ('[data-price]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.price===trial));
  notice.textContent=q.profit<0?'预计亏损 '+money(-q.profit)+'，不能递单。':q.allowed?'毛利率 '+pct(q.margin)+'，符合下限。可预览客户联。':'毛利率 '+pct(q.margin)+'，低于 '+pct(minRate)+' 下限，还差 '+money(floor-trial)+'。';
  if(client){
   head.innerHTML='客户会看到<br>哪些信息？';
   explain.textContent='这里只预览客户联的样式。带入工作台并确认后，才会更新对外报价。';
   btn.textContent='收回预览　↙';more.textContent='带入试算 ↗'
  }else if(focus){
   head.innerHTML=['八个点位，<br>一个也没少。','先算清，<br>要花多少钱。','差一点，<br>能差多少？','客户看到的，<br>只留这一张。'][detail];
   explain.textContent=['客户希望降低预算。点位、录像保留天数和施工范围都不能变。','核对设备、辅材和人工成本。成本只给销售看，交付客户时整层移除。','毛利率等于毛利除以报价。守住 '+pct(minRate)+' 的底线，最低可以报 '+money(floor)+'。','逐项列出对外报价，整单优惠单独列。只有通过毛利核对，才能抽出客户联。'][detail];
   btn.textContent='返回四层　↙';more.textContent='带入试算 ↗'
  }else if(opened){
   head.innerHTML=trial===floor?'加回 '+gap+' 元，<br>刚好守住底线。':'让价后，<br>毛利差多少？';
   explain.textContent=q.allowed?'向右抽出最上面一张，预览客户能看到的内容。':'点一层核对，或换个金额看哪两层会变。';
   btn.textContent=q.allowed?'预览客户联　→':'试算 '+money(floor)+'　→';more.textContent='合上单据　↓'
  }else{
   head.innerHTML='降价 '+pct(cut)+'，<br>这单能签吗？';
   explain.textContent='原价 '+money(base)+'，客户希望降价 '+pct(cut)+'。向上推开单据，看看销售需要先核对什么。';
   btn.textContent='向上拆开　↑';more.textContent='带入试算 ↗'
  }
  makeSheets()
 }
 function spread(on){
  detail=-1;client=false;opened=on;if(on)memory.quotePreview=trial;paint();
  ani.run(level,+on,870,val=>{level=val;layout()})
 }
 function vary(v){trial=v;memory.quotePreview=trial;paint();
  if(!quiet())allQ('[data-layer="2"] .qFoot b,[data-layer="3"] .qFoot b').forEach(el=>animate(el,[{opacity:.15,translate:'0 -14px'},{opacity:1,translate:'0 0'}],410))
 }
 function extract(){
  if(!quote(trial).allowed||!opened)return;
  ani.stop();client=true;opened=false;detail=-1;level=0;memory.quotePreview=trial;paint();
  if(!quiet())animate(pack.firstElementChild,[{transform:'translate3d(20px,-120px,15px) rotateZ(-12deg) rotateX(55deg)'},{transform:'translate3d(155px,-64px,120px) rotateZ(7deg) rotateX(26deg)',offset:.48},{transform:'none'}],760)
 }
 function see(i){
  if(client)return;
  if(detail>=0)return spread(true);
  if(!opened)return spread(true);
  ani.stop();level=0;opened=false;detail=i;paint();if(!quiet())animate(pack.firstElementChild,[{transform:'rotateX(63deg) rotateZ(-14deg)'},{transform:'none'}],480);btn.focus({preventScroll:true})
 }
 function continueAt(){
  StreetVisit.save({quotePreview:trial,pendingTrial:trial});
  exit(2,'trial')
 }
 btn.onclick=e=>{if(e.detail>1&&e.timeStamp-(btn.lastHit||0)<320)return;btn.lastHit=e.timeStamp;if(client||detail>=0||!opened)return spread(true);if(!quote(trial).allowed)return vary(floor);extract()};
 more.onclick=e=>{
  if(opened){spread(false);return}
  if(e.detail)StreetVisit.save({transfer:{time:Date.now(),x:e.clientX,y:e.clientY}});
  continueAt()
 };
 allQ('[data-price]').forEach(b=>b.onclick=()=>vary(+b.dataset.price));
 dragOn(zone,(a,e)=>{
  if(client)return false;ani.stop();a.layer=e.target.closest('[data-layer]');a.val=level;a.was=opened;
 },(a,e)=>{
  if(detail>=0)return;
  if(a.was&&a.dx>Math.abs(a.dy)&&quote(trial).allowed){pack.lastElementChild.style.translate=Math.min(a.dx*1.18,220)+'px 0';return}
  pack.lastElementChild.style.translate='';level=clamp(a.val-a.dy/(zone.clientHeight*.40));layout()
 },(a,e,cancel)=>{
  if(detail>=0)return spread(true);
  if(!a.moved&&!cancel&&a.layer)return see(+a.layer.dataset.layer);
  if(!cancel&&a.was&&a.dx>Math.max(44,zone.clientWidth*.14)&&a.dx>Math.abs(a.dy)&&quote(trial).allowed)return extract();
  spread(cancel?a.was:level>=.5)
 });
 pack.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&e.target.dataset.layer!=null){e.preventDefault();see(+e.target.dataset.layer)}};
 paint();return ()=>{ani.stop();reframe.disconnect()}
};

editions[3]=()=>{
 const record=StreetVisit.quoteRecord(memory);
 const {projects,earned}=StreetProjects;
 const memories=[memory.cup,memory.screen,record,memory.nightcast?.page===3];
 const seen=projects.map((p,i)=>memories[i]||earned(p.id)),count=seen.filter(Boolean).length;
 const markText=[memory.cup&&items[memory.cup].name,memory.screen&&('《'+programme[memory.screen.id].title+'》'),record?.amount,memories[3]?'旅店合影':''];
 const sub=[memory.cup&&cats[memory.cat].name,memory.screen?.short,record?.label||'',memories[3]?'已冲印':''];
 const slow=motionKit();let p=0,twist=0,tilt=0,open=false;
 const sun=night()?'☾':'☼';
 stage.innerHTML=`<div id="bookAct" class="${night()?'lateBook':''}">
 <div class="bCopy">
  <p class="eLabel">✳　/　FIELD NOTES</p><h2 id="bWords">一条街，<br>装进一本书。</h2>
  <p id="bHint" class="eIntro">捏住书的右边，向左翻。看看街区里留下了什么。</p>
 </div>
 <div id="bookView" role="button" tabindex="0" aria-label="向左拖动或点按，翻开立体手记" aria-expanded="false">
  <div id="hardcover">
   <div class="leaf bRight"><i></i><i></i><span>NIANA &nbsp; / &nbsp; STREET</span><strong>${sun} &nbsp; ${night()?'Night':'Day'} edition</strong><em>03　ZHIMU　　 04　NIGHTCAST</em></div>
   <div class="leaf bTurn">
    <div class="bFront"><div class="bRules">
     <p>✦　　NIANA STREET　　✦</p>
     <b>街角手记</b>
     <i>Notes from the corner.</i>
     <svg viewBox="0 0 500 255" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round" fill="none" aria-hidden="true">
      <path d="M14 212h472M5 220h490M56 230h369M48 212v-86h114v86m-126-86 14-29h110l14 29zM50 97V79h110v18M35 126q9 22 18 0 9 22 17 0 9 22 17 0 9 22 17 0 9 22 17 0 9 22 17 0 9 22 17 0 9 22 18 0M64 143h81v40H64zM58 186h94v4H58zM84 185v-12h21v12m-21-9q-14-5-4 7h4m6-17q-4-5 0-9m10 9q-4-5 0-9"/>
      <path d="M179 212V84h19V65h20V47h17V26h40v21h17v18h20v19h19v128M177 147h156v16H177zM196 211v-42h46v42m7 0v-42h65v42m-32-41v41M204 181h28v14h-28zM190 93v45m10-63v63m10-63v63m10-81v81m9-81v81m51-81v81m10-81v81m10-63v63m10-63v63m10-45v45M241 32h28v107h-28z"/>
      <path d="M343 212V69h113v143M339 69V57h121v12M354 80h91v56h-91zM354 165h91v39h-91zM343 141h113m-113 18h113M372 124h47m-23-12v23m-16 46h28v15h-28zM12 172h25l-5 17H17zM22 189v22m5-22v22m436-39h25l-5 17h-15zm10 17v22m5-22v22M59 97l-8 29m24-29-5 29m19-29-2 29m17-29v29m16-29 1 29m15-29 2 29m12-29 6 29"/>
      <g fill="currentColor" stroke="none" text-anchor="middle" font-family="Georgia,serif" font-size="13" letter-spacing="2"><text x="105" y="93">COFFEE</text><text x="400" y="155">ZHIMU</text><text x="256" y="49" style="writing-mode:vertical-rl" letter-spacing="3">CINEMA</text></g>
      <path d="M116 7q0 26-21 26 21 0 21 26 0-26 21-26-21 0-21-26Zm-46 24v24m-12-12h24m253-20v22m-11-11h22"/>
     </svg>
     <div class="bAutograph">Niana<span>.</span></div><small>肖 茵　 ·　 交 互 与 产 品 设 计</small>
    </div></div>
    <div class="bInner"><span>肖茵　·　街角手记</span><strong>Somewhere in a book.</strong><em>01　　LINK COFFEE　　　02　　CINEMA</em></div>
   </div>
   <div id="pageTown" aria-hidden="true" inert></div>
  </div>
 </div>
 <div class="bBottom"><div id="bRecords" hidden>${projects.map((x,i)=>`<button data-page="${i}" style="--mark:${x.color}" aria-label="${x.action}"><span></span><small>${seen[i]?sub[i]||'已到访':x.number+'　↗'}</small><b>${markText[i]||(x.id==='nightcast'?'午夜旅店':x.action)}</b></button>`).join('')}</div>
 <div class="eCTAs"><button id="turnBook" class="eMain">翻开手记　←</button><button id="refoldBook" class="eLink" hidden>合上手记</button></div></div>
 </div>`;
 const act=Z('#bookAct'),cover=Z('#hardcover'),turn=Z('.bTurn'),view=Z('#bookView'),tab=Z('#turnBook');
 allQ('[data-page]').forEach((b,i)=>{
  const project=projects[i];
  if(project.id==='nightcast'){
   visualMark(b.firstElementChild,project.stamp,'<path transform="translate(0 -11)" d="'+project.path+'"/>');
   b.onclick=()=>parent===window?location.assign(project.route):exit(project.activity);
   b.classList.toggle('notYet',!seen[i]);
   return
  }
  visualMark(b.firstElementChild,...marks[routeList[i]]);b.classList.toggle('notYet',!seen[i]);
  b.onclick=()=>{fromBook=true;mount(i);if(i!==1)back.focus({preventScroll:true})}
 });
 const orig=originPage;
 const host=Z('#pageTown'),book=host.attachShadow({mode:'open'});
 function copyStyles(doc){doc.querySelectorAll('style,link[rel="stylesheet"]').forEach(s=>book.append(s.cloneNode(true)))}
 const model=document.createElement('div');model.id='world';model.inert=true;
 function cloneStreet(doc){
    copyStyles(doc);
    const street=doc.querySelector('#world').cloneNode(true);
    model.replaceChildren(...street.children);
    model.querySelectorAll('.current-shop,.turned').forEach(n=>n.classList.remove('current-shop','turned'));
    model.querySelectorAll('iframe,dialog').forEach(n=>n.remove())
 }
 if(orig.querySelector('#world'))cloneStreet(orig);
 else {
   const src=document.createElement('iframe');src.hidden=true;src.title='街景模型';src.src='index.html';
   src.onload=()=>{if(src.contentDocument?.querySelector('#world'))cloneStreet(src.contentDocument);src.remove()};
   stage.append(src)
 }
 let extra=document.createElement('style');extra.textContent=`
 :host,.street-page,.street-page.evening{display:block!important;inset:0!important;position:absolute!important;transform-style:preserve-3d!important;background:transparent!important;width:auto!important;height:auto!important;isolation:auto!important;overflow:visible!important;contain:none!important;pointer-events:none!important;opacity:1!important;filter:none!important}
 #world{position:absolute!important;left:50%!important;top:50%!important;transform-style:preserve-3d!important;transition:none!important}
 #world *{animation:none!important;pointer-events:none!important;transition:none!important}
 #world .orderSheet,#world .fortune-slip,#world .refold,#world .stub,#world .print-brief,#world .terminal,#world .cinema-switch,#world .jar{display:none!important}
 `;book.append(extra);
 const wrapTown=document.createElement('div');wrapTown.className='street-page still'+(night()?' evening':'');
 wrapTown.append(model);book.append(wrapTown);
 function paint(){
  let w=view.clientWidth,h=view.clientHeight;
  let f=smooth(.02,.98,p),rise=smooth(.52,1,p);
  const scale=Math.min(w/mix(853,1460+Math.abs(twist)*6,f),h/mix(987,944+Math.abs(twist)*4,f));
  cover.style.transform=`translate(-50%,-50%) translateY(${h*.086*rise}px) scale(${scale}) rotateX(${mix(12,56+tilt,f)}deg) rotateZ(${mix(-8,-5+twist,f)}deg) translateX(${-300*(1-f)}px)`;
  turn.style.transform=`translateZ(8px) rotateY(${-179.5*p}deg)`;
  host.style.visibility=rise>0?'visible':'hidden';
  model.style.setProperty('transform',`translate3d(0,-36px,35px) rotateX(-90deg) scale3d(1,${Math.max(.004,rise)},1)`,'important')
 }
 const obs=new ResizeObserver(paint);obs.observe(view);
 function after(on){
  open=on;view.setAttribute('aria-expanded',open);view.setAttribute('aria-label',open?'拖动转动街景，点按合上书本':'向左拖动，翻开手记');
  Z('#bWords').innerHTML=open?(count?'这一次，<br>你带走了什么？':'第一站，<br>想去哪儿？'):'一条街，<br>装进一本书。';
  Z('#bHint').textContent=open?'拖动旋转街景，点邮戳再逛一次。':'捏住书的右边，向左翻。看看街区里留下了什么。';
  Z('#bRecords').hidden=Z('#refoldBook').hidden=!open;tab.textContent=open?'写张明信片　↗':'翻开手记　←';act.classList.toggle('bookOpen',open);
  paint()
 }
 function flip(on){
  slow.run(p,+on,Math.abs(+on-p)*1380,t=>{p=t;paint()},()=>{after(on);if(!on){twist=tilt=0}})
 }
 dragOn(view,(a,e)=>{slow.stop();a.val=p;a.twist=twist;a.tilt=tilt;a.full=p>.99},(a,e)=>{
  if(a.full){twist=mix(-34,34,clamp(.5+a.twist/68+a.dx/view.clientWidth));tilt=mix(-13,21,clamp((13+a.tilt)/34-a.dy/view.clientHeight))}
  else p=clamp(a.val-a.dx/(view.clientWidth*.55));
  paint()
 },(a,e,cancel)=>{if(cancel){twist=a.twist;tilt=a.tilt;paint();return flip(open)}if(!a.moved)return flip(!open);if(a.full){after(true);return}flip(p>.35)});
 view.onkeydown=e=>{if(open&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();twist=Math.max(-34,Math.min(34,twist+(e.key==="ArrowLeft"?-8:8)));paint();return}if([' ','Enter','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();flip(e.key==='ArrowLeft'?true:e.key==='ArrowRight'?false:!open)}};
 tab.onclick=()=>open?takeDocument():flip(true);
 Z('#refoldBook').onclick=()=>flip(false);
 if(fromBook){p=1;after(true)}
  else{const write=document.createElement('button');write.className='eLink';write.textContent='直接写明信片 ↗';write.onclick=()=>takeDocument();tab.after(write);const toggle=new MutationObserver(()=>write.hidden=open);toggle.observe(act,{attributes:true,attributeFilter:['class']})}
  paint();return ()=>{obs.disconnect();slow.stop();book.replaceChildren()}
};
back.onclick=returnFromScene;
dialog.oncancel=e=>{e.preventDefault();returnFromScene()};
document.body.classList.toggle('evening',!!memory.night);
dialog.showModal();
mount(Math.min(3,Math.max(0,+new URLSearchParams(location.search).get('i')||0)));
window.addEventListener('pagehide',stop,{once:true});
window.releaseScene=stop;
})();