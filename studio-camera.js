export function initCamera({$,id,all,group,btns,media,less,space,limit,notify,wait,mode,openRoom}){
const lab=id('cam'),letter=id('mail'),film=id('film'),card=id('card'),F=film.getContext('2d'),paper=card.getContext('2d',{willReadFrequently:true}),wide=film.width,high=film.height;
const frames=[['street','白昼街角'],['ngt','入夜以后'],['market','智眸小店'],['room','午夜旅店']];
const lenses=frames.map(([k])=>{return new Image()});
let scene=0,zoom=35,grade=0,ox=.5,oy=.5,drag=null,framed=false,activeShot=false,front=0,cachedShot=null,picTitle='';
const scaleBar=id('lens'),caption=id('caption'),inkChoice=[['咖啡','COFFEE','#a03d29'],['影院','CINEMA','#275846'],['智眸','ZHIMU','#315669'],['旅店','NIGHTCAST','#80304a']];
$('.scenes').innerHTML=frames.map(([name,title],i)=>'<button aria-label="'+title+'" title="'+title+'"><img data-frame="'+media[name]+'" alt=""><span>'+title+'</span></button>').join('');
const frameBtns=all('.scenes button');
function calc(){
 let img=lenses[scene],r=Math.max(wide/img.naturalWidth,high/img.naturalHeight)*zoom/35;
 let w=img.naturalWidth*r,h=img.naturalHeight*r;
 return {img,w,h,mx:Math.max(0,w-wide),my:Math.max(0,h-high)}
}
function expose(){
 id('shutter').disabled=!lenses[scene].naturalWidth;
 if(!lenses[scene].naturalWidth)return;
 let {img,w,h,mx,my}=calc();
 F.save();F.fillStyle=['#f6f4eb','#1a242b','#e9e3d5','#251719'][scene];F.fillRect(0,0,wide,high);
 F.filter=['none','sepia(35%) saturate(112%) contrast(107%)','grayscale(1) contrast(116%)'][grade];
 F.imageSmoothingQuality='high';F.drawImage(img,-ox*mx,-oy*my,w,h);F.restore();
 group(btns('tone'),grade);group(frameBtns,scene);scaleBar.value=zoom;
 id('mm').textContent=zoom+' mm';$('.hud.tl').textContent='NIANA　 /　 '+zoom+'mm';$('.hud.br').textContent='0'+(scene+1)+'　 '+frames[scene][1];film.style.cursor=zoom>35?'grab':'crosshair'
}
function recenter(){zoom=35;ox=oy=.5;expose()}
lenses.forEach((im,i)=>{
 im.onload=()=>{if(i===scene&&mode()==='cam')expose()};
 im.onerror=()=>{if(i===scene)notify('场景载入失败，请切换场景。')};
});
frameBtns.forEach((b,i)=>b.onclick=()=>{scene=i;framed=true;recenter()});
btns('tone').forEach((b,i)=>b.onclick=()=>{grade=i;framed=true;expose()});
scaleBar.oninput=()=>{framed=true;zoom=Number(scaleBar.value);expose()};
id('gridBtn').onclick=()=>{let absent=$('.viewport').classList.toggle('nogrid');id('gridBtn').setAttribute('aria-pressed',!absent)};
id('resetFrame').onclick=()=>{grade=0;recenter()};
film.ondblclick=recenter;
film.onpointerdown=e=>{if(!e.isPrimary||e.button!==0||!lenses[scene].naturalWidth)return;
 let {mx,my}=calc();drag={x:e.clientX,y:e.clientY,ox,oy,mx,my,id:e.pointerId};
 film.setPointerCapture(e.pointerId);
 const b=film.getBoundingClientRect(),cross=$('.cross');cross.style.left=limit(e.clientX-b.left,18,b.width-18)+'px';cross.style.top=limit(e.clientY-b.top,16,b.height-16)+'px';
 if(!less.matches)cross.animate([{scale:1.7,opacity:.3},{scale:1,opacity:1}],{duration:330})
};
film.onpointermove=e=>{if(e.pointerId!==drag?.id)return;let b=film.getBoundingClientRect();
 ox=limit(drag.ox-(e.clientX-drag.x)*wide/b.width/(drag.mx||1),0,1);oy=limit(drag.oy-(e.clientY-drag.y)*high/b.height/(drag.my||1),0,1);expose()
};
film.onpointerup=e=>{if(drag&&zoom===35&&drag.mx<wide*.15&&drag.my<high*.15&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>25)notify('调长焦距，就能拖动取景。');drag=null};
film.onpointercancel=film.onlostpointercapture=()=>{if(drag){ox=drag.ox;oy=drag.oy;drag=null;expose()}};
const moveKey=(e)=>({ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]})[e.key];
film.onkeydown=e=>{let m=moveKey(e);if(!m)return;e.preventDefault();ox=limit(ox+m[0]*.075,0,1);oy=limit(oy+m[1]*.075,0,1);expose()};
function freeze(){
 capture={scene,zoom,grade,ox,oy};
 expose();cachedShot=document.createElement('canvas');cachedShot.width=wide;cachedShot.height=high;cachedShot.getContext('2d').drawImage(film,0,0);picTitle=frames[scene][1];front=scene
}
async function snap(){
 if(activeShot||lab.hidden||mode()!=='cam')return;
 if(!lenses[scene].naturalWidth){notify('画面正在载入，请稍候。');return}
 activeShot=true;freeze();retain();
 if(!less.matches){
   id('shutter').animate([{scale:1},{scale:.89,offset:.32},{scale:1}],{duration:250});
   $('.cross').animate([{scale:1.5},{scale:.87},{scale:1}],{duration:200})
 }framed=true;$('.print span').textContent=picTitle;
 if(!less.matches)$('.shine').animate([{opacity:0},{opacity:.96,offset:.15},{opacity:.68,offset:.28},{opacity:0}],{duration:420});
 await wait(288);activeShot=false;if(space.open&&mode()==='cam')openRoom('mail',id('shutter'),true)
}
id('shutter').onclick=snap;
id('inks').innerHTML=inkChoice.map(([t,k,c])=>'<button style="--accent:'+c+'">'+t+'</button>').join('');
const inkBtns=btns('inks');
let sealMoving=null,pxCache=false;
 const previous=StreetVisit.get(),record=previous.postcard;
 let capture=record?.capture,selected=record?.selected??0;
 const seals=record?.seals??inkChoice.map((_,i)=>{
   const old=previous.marks?.[i];
   return old?{x:limit(old.x,165,1335),y:limit(old.y,165,835),r:old.r,visible:true}:
    {x:[1260,915,665,370][i],y:[810,245,190,263][i],r:[-12,8,-5,-16][i],visible:i===0}
 });
 caption.value=previous.letter??caption.value;
 // Store the crop, not a full-resolution data URI. Reopening uses the same camera renderer.
 function retain(){
  if(!capture)return;
  StreetVisit.save({letter:caption.value,postcard:{capture,selected,seals}})
 }
function writeText(c,txt,x,y,style,color,alignment='left',max=1600){c.fillStyle=color;c.font=style;c.textAlign=alignment;c.textBaseline='middle';c.fillText(txt,x,y,max)}
function stampInk(c,x,y,n){
 const [,eng,ink]=inkChoice[n];
 // Light ink keeps postmarks legible over dark interiors and the evening sky.
 const [r,g,b]=paper.getImageData(Math.floor(x),Math.floor(y),1,1).data;
 const color=.21*r+.72*g+.07*b<105?['#ffb79d','#b3eee0','#b4dafe','#ffd79e'][n]:ink;
 c.save();c.translate(x,y);c.rotate(seals[n].r*Math.PI/180);c.globalAlpha=.92;c.strokeStyle=color;c.fillStyle=color;c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
 let circle=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.stroke()};
 let p=(d)=>c.stroke(new Path2D(d));
 circle(0,0,106);c.lineWidth=2.1;circle(0,0,96);
 for(let i=0;i<3;i++){let q=6+i*12;p('M72 '+q+'q23 9 41 0t44-1')}
 let title='NIANA STREET';for(let i=0;i<title.length;i++){c.save();c.rotate((i-(title.length-1)/2)*.173);writeText(c,title[i],0,-76,'bold 17px Georgia',color,'center');c.restore()}
 c.lineWidth=4;
 if(n===0)p('M-39 -15H29L25 12Q22 30 -6 30Q-33 30 -36 9ZM30 -10Q61 -15 42 5L27 9M-48 36H43M-18 -24Q-8 -29 -16 -42M4 -25Q14 -29 5 -42');
 if(n===1){p('M-37 -39H37V35H-37ZM-23 -39V35M23 -39V35M-8 -15L13 -1L-8 15Z');for(let a=-30;a<=30;a+=15){c.fillRect(-33,a-3,7,6);c.fillRect(27,a-3,7,6)}}
 if(n===2)p('M-44 -23H15V19H-44ZM15 -10L40 -22V18L15 7M-28 19V33H8M-4 33V19M-34 -12H-16');
 if(n===3){p('M-34 -22Q0 -49 34 -22V38H-34ZM-6 -34Q-12 -49 0 -49T6 -34');writeText(c,'13',0,5,'italic 53px Georgia',color,'center')}
 writeText(c,eng,0,64,'bold 19px Georgia',color,'center');c.restore()
}
function draw(){
 if(!cachedShot)return;
 const c=paper;
 c.fillStyle='#fffbef';c.fillRect(0,0,1500,1000);
 c.strokeStyle='#b7a383';c.lineWidth=1.5;c.strokeRect(24,24,1452,952);
 c.drawImage(cachedShot,55,56);
 const text=caption.value.trim()||'很高兴，在街角遇见你。';
 const chars=Array.from(text);
 const lines=chars.length<=26?[text]:[chars.slice(0,Math.ceil(chars.length/2)).join(''),chars.slice(Math.ceil(chars.length/2)).join('')];
 lines.forEach((v,i)=>writeText(c,v,83,lines.length===1?838:814+43*i,(lines.length===1?'46':'36')+'px "Songti SC",SimSun,serif','#32251b','left',1010));
 writeText(c,'Niana.',81,924,'italic bold 52px Georgia','#9c4028');
 writeText(c,'STREET   /   0'+(front+1)+'   ·   '+picTitle,300,926,'23px "Microsoft YaHei",sans-serif','#73614f');
 seals.forEach(({x,y,visible},i)=>{if(visible)stampInk(c,x,y,i)});
 const seal=seals[selected];
 inkBtns.forEach((b,i)=>{b.classList.toggle('inked',seals[i].visible);b.setAttribute('aria-pressed',seal.visible&&i===selected)});
 id('rotation').value=seal.r;id('degree').textContent=seal.r+'°';
 id('rotation').disabled=id('clearstamp').disabled=!seal.visible;
 id('length').textContent=caption.value.length+' / 80';
 id('stampTip').textContent=seal.visible?'已选「'+inkChoice[selected][0]+'」。拖动或按方向键移动。':'选择装饰邮戳，或直接保存。';
 pxCache=false
}
function pressMark(){
 if(!less.matches)$('.paperpic').animate([{scale:1},{scale:.982},{scale:1}],{duration:290,easing:'ease-out'})
}
function edit(){draw();retain()}
inkBtns.forEach((b,i)=>b.onclick=()=>{selected=i;seals[i].visible=true;edit();pressMark()});
caption.oninput=edit;
id('rotation').oninput=e=>{seals[selected].r=+e.target.value;edit()};
id('clearstamp').onclick=()=>{seals[selected].visible=false;edit()};
id('insertTrip').onclick=()=>{
 const line=StreetVisit.trip().join(' · ');
 if(!line)return notify('还没有行程。选一杯咖啡、印票或试算后再来。');
 if(caption.value.includes(line))return;
 const before=caption.defaultValue===caption.value?'':caption.value.trim();
 const next=[before,line].filter(Boolean).join(' · ');
 if(next.length>caption.maxLength)return notify('行程放不下了，请先缩短留言。');
 caption.value=next;edit()
};
function cg(e){
 const r=card.getBoundingClientRect(),tf=getComputedStyle($('.paperpic')).transform;
 const pt=new DOMPoint(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
   .matrixTransform((tf==='none'?new DOMMatrix():new DOMMatrix(tf)).inverse());
 return {x:(.5+pt.x/card.clientWidth)*card.width,y:(.5+pt.y/card.clientHeight)*card.height}
}
function moveStamp(x,y){
 Object.assign(seals[selected],{x:limit(x,165,1335),y:limit(y,165,835),visible:true});draw()
}
card.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||sealMoving)return;
 const pt=cg(e),before=selected;
 const hit=seals.findLastIndex(s=>s.visible&&Math.hypot(pt.x-s.x,pt.y-s.y)<114);
 if(hit>=0)selected=hit;
 const stamp=seals[selected];
 sealMoving={id:e.pointerId,before,orig:{...stamp},dx:hit>=0?stamp.x-pt.x:0,dy:hit>=0?stamp.y-pt.y:0};
 card.setPointerCapture(e.pointerId);moveStamp(pt.x+sealMoving.dx,pt.y+sealMoving.dy)
};
card.onpointermove=e=>{if(e.pointerId!==sealMoving?.id)return;let pt=cg(e);moveStamp(pt.x+sealMoving.dx,pt.y+sealMoving.dy)};
card.onpointerup=e=>{if(e.pointerId===sealMoving?.id){sealMoving=null;retain();pressMark()}};
card.onpointercancel=card.onlostpointercapture=()=>{
 if(!sealMoving)return;
 seals[selected]=sealMoving.orig;selected=sealMoving.before;sealMoving=null;draw()
};
card.onkeydown=e=>{
 const m=moveKey(e);if(!m)return;
 e.preventDefault();const step=e.shiftKey?45:12,{x,y}=seals[selected];
 moveStamp(x+m[0]*step,y+m[1]*step);retain()
};
id('save').onclick=function(){
 if(!cachedShot){notify('相片正在显影。');return false}
 if(!pxCache){this.href=card.toDataURL('image/png');pxCache=true}
};
function tuck(){
 if(!cachedShot)return;
 const photo=$('.print');photo.classList.add('ready');photo.dataset.open='mail';
 photo.setAttribute('aria-label','继续编辑明信片');
 const mini=document.createElement('canvas');mini.width=600;mini.height=400;
 mini.getContext('2d').drawImage(card,0,0,600,400);
 photo.querySelector('img').src=mini.toDataURL('image/jpeg',.94)
}
let version=0;
async function develop(dark){
 const ticket=++version;
 if(!cachedShot){
   const settings=capture||{scene:Number(previous.paperNight??dark),zoom:35,grade:0,ox:.5,oy:.5};
   const source=lenses[settings.scene];
   if(!source.hasAttribute('src'))source.src=media[frames[settings.scene][0]];
   try{await source.decode()}catch{notify('请重新取景。');return}
   if(ticket!==version||mode()==='cam')return;
   const old={scene,zoom,grade,ox,oy};
   ({scene,zoom,grade,ox,oy}=settings);
   freeze();
   if(framed)({scene,zoom,grade,ox,oy}=old)
 }
 draw();retain();tuck()
}
function aim(dark){
 frameBtns.forEach((button,i)=>{
   const thumb=button.querySelector('img');
   if(!thumb.hasAttribute('src'))thumb.src=media[frames[i][0]];
   if(!lenses[i].hasAttribute('src'))lenses[i].src=thumb.src
 });
 ++version;
 if(!framed){scene=dark?1:0;grade=0;recenter()}
 $('.cross').style.cssText='';expose()
}
if(capture){
 framed=true;
 ({scene,zoom,grade,ox,oy}=capture);
 develop(false)
}
return {aim,develop,tuck,locked:()=>activeShot}


}
