// The same seven cup nodes travel from the cover into the measured phone slot.
(()=>{
'use strict';
const host=document.getElementById('story'),root=host.shadowRoot;
const {items,cats,photo:img,covers}=StreetVisit;
const pictures={
 sketch:'assets/case-coffee-2a3357d3a8.webp',cat:'assets/case-coffee-3773d0c8f0.webp',
 app:'assets/link-step-order.jpg',taste:'assets/link-step-taste.jpg'
};
const $=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
const fmt=n=>String(n).padStart(2,'0'), cap=(n,l=0,r=1)=>Math.min(r,Math.max(l,n)),mix=(a,b,k)=>a+(b-a)*k,
 curve=(l,r,x)=>{let a=cap((x-l)/(r-l));return a*a*(3-2*a)},px=v=>v.toFixed(2)+'px',
 mod=n=>(n%7+7)%7,wrap=n=>mod(n+3.5)-3.5;
const words=['清爽点','不加奶','经典点','慢萃','有果香','奶味足','特别点'];
const english=['LIGHT & CLEAN','BLACK COFFEE','LINK PICKS','COLD BREW','FRUIT COFFEE','MILK COFFEE','SIGNATURE MIX'];
const picks=covers.slice();
const startGroup={latte:5,oat:5,americano:1,flatwhite:5,coldbrew:3,yuzu:4,grape:4,dirty:6,caramel:5,pineapple:4,mocha:6,affogato:6};
const sys=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:870px),(max-aspect-ratio:4/5)'),wideShort=matchMedia('(max-height:480px) and (orientation:landscape)');
const stage=$('#stage'),rail=$('#rail'),phone=$('#phone'),hinge=$('#slot'),title=$('#title'),caption=$('#caption'),modal=$('#modal');
let insideStory=true;
let quiet=sys.matches,pinMotion=false,current=5,pos=5,aim=5,bow=1,targetBow=1,raf=0,lastTime=0,box=null,grip=null,lastPhase=-1,progress=0;
const pressed=(el,b)=>el.setAttribute('aria-pressed',String(b));
const mode=[...all('.end')],opening=[...all('.start'),title];
all('[data-asset]').forEach(n=>{if(n.closest('dialog'))n.loading='lazy';n.src=pictures[n.dataset.asset]});
const svg=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
const vapour='<svg class="steam" viewBox="0 0 100 100" aria-hidden="true"><path d="M24 96 C-1 65 45 55 30 30"/><path d="M55 100 C35 71 80 61 48 12"/><path d="M77 95 C55 74 99 61 71 34"/></svg>';
const cups=cats.map((cat,i)=>{
 let cup=document.createElement('div');cup.className='cup';cup.dataset.i=i;cup.setAttribute('aria-hidden','true');
 cup.innerHTML='<div class="photo"><img alt="" draggable="false">'+vapour+'</div><span class="tag">'+cat.name+'<i></i></span>';
 $('#cups').append(cup);
 let node={cup,main:cup.querySelector('.photo'),pic:cup.querySelector('img'),tag:cup.querySelector('.tag'),en:cup.querySelector('i'),steam:cup.querySelector('.steam')};
 node.en.textContent=english[i].toLowerCase();
 return node
});
function renew(i){
 let {main,pic,steam}=cups[i],id=picks[i],onPlate=['pine','aff','mocha'].includes(items[id].img);
 pic.src=img(id);pic.classList.toggle('plate',onPlate);main.classList.toggle('glow',onPlate);steam.style.display=items[id].img==='latte'?'block':'none';
 pic.style.clipPath=onPlate?'url(#'+items[id].img+')':'none';
 pic.style.transform=onPlate?(items[id].img==='aff'?'scale(1.45) translateY(2%)':'scale(1.17) translateY(1%)'):'none';
}
cats.forEach((_,i)=>renew(i));
function motion(){
 host.classList.toggle('quiet',quiet);
 $('#motionWord').textContent=quiet?'动效关':'动效开';pressed($('#motion'),!quiet);
 if(quiet){pos=aim;bow=targetBow}
 if(box)tick();
}
const switchMotion=()=>{pinMotion=true;quiet=!quiet;motion()};
let motionGrip=null,touchTime=-Infinity;
$('#motion').onpointerdown=e=>{if(e.pointerType==='touch')motionGrip={x:e.clientX,y:e.clientY,id:e.pointerId}};
$('#motion').onpointercancel=()=>{motionGrip=null};
$('#motion').onpointerup=e=>{
 if(e.pointerId!==motionGrip?.id)return;
 const short=Math.hypot(e.clientX-motionGrip.x,e.clientY-motionGrip.y)<10;
 motionGrip=null;touchTime=performance.now();
 if(short)switchMotion()
};
$('#motion').onclick=e=>{if(e.detail===0||performance.now()-touchTime>600)switchMotion()};
sys.addEventListener('change',()=>{if(!pinMotion){quiet=sys.matches;motion()}});
motion();
function animate(el,frames,d=260){if(!quiet)el.animate(frames,{duration:d,easing:'cubic-bezier(.22,.8,.26,1)'})}
function sync(pop=true){
 const unit=cats[current],id=picks[current],it=items[id];
 const prev=$('#phrase').textContent;
 const note=(current===5&&id==='oat')?'燕麦味':words[current];
 $('#phrase').textContent=note;$('#phrase').setAttribute('aria-label',note+'，点选下一品类');
 $('#drink').textContent=it.name;$('#price').textContent='¥'+it.price;
 $('#zone').textContent=unit.name+' · '+english[current];$('#count').textContent=fmt(current+1)+' / 07';
 $('#selection strong').textContent=unit.name+'饮品';
 $('#showAll').textContent='查看全部 '+unit.ids.length+' 款  ›';
 const others=unit.ids.filter(n=>n!==id);
 const oldFocus=root.activeElement?.classList.contains('row');
 $('#rows').innerHTML=[id,...others.slice(0,1)].map((key,k)=>{
   const x=items[key];
   return '<button class="row" data-id="'+key+'" aria-pressed="'+(k===0)+'" aria-label="'+x.name+'，'+x.price+'元，'+(k?'选这一杯':'已选，核对规格')+'"><img alt="" src="'+img(key)+'"><span><b>'+x.name+'</b><small>'+x.desc+'</small><i>¥ '+x.price+'</i></span>'+(k?'<i class="ring"></i>':svg('check'))+'</button>'
 }).join('');
 if(oldFocus)$('#rows .row').focus({preventScroll:true});
 if(pop){
  $('#announce').textContent=unit.name+'，'+it.name+'，'+it.price+'元。';
  if(prev!==words[current])animate($('#phrase'),[{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}]);
  animate($('#caption>div'),[{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}]);
  animate($('#rows'),[{opacity:.5},{opacity:1}])
 }
}
function choose(k){
 aim=Math.round(k);const next=mod(aim);
 if(next!==current){current=next;sync();commit()}
 if(quiet)pos=aim;
 tick()
}
function goDir(n){choose(aim+n)}
$('#prev').onclick=()=>goDir(-1);$('#next').onclick=$('#phrase').onclick=()=>goDir(1);
function goTo(z){window.scrollTo({top:z?box.span:0,behavior:quiet?'instant':'smooth'})}
$('#up').onclick=()=>goTo(0);$('#enter').onclick=()=>goTo(1);
// A drink may belong to several categories. Keep the selected cup and
// reuse the other covers wherever possible without showing it twice.
function setCup(i,id){
 const next=[];
 function assign(j){
  if(j===cats.length)return true;
  const choices=j===i?[id]:[picks[j],covers[j],...cats[j].ids];
  for(const key of new Set(choices)){
   if(next.includes(key)||(key===id&&j!==i))continue;
   next.push(key);
   if(assign(j+1))return true;
   next.pop()
  }
  return false
 }
 if(!assign(0)){picks[i]=id;renew(i);return}
 next.forEach((key,j)=>{if(key!==picks[j]){picks[j]=key;renew(j)}})
}
function selectDrink(id,i){
 if(!cats[i]?.ids.includes(id))return;
 setCup(i,id);
 let same=current===i;
 choose(aim+wrap(i-current));if(same){sync();commit()}
 if(modal.open)modal.close();
 animate(cups[i].pic,[{opacity:.3,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],305);
 if(progress>.15&&progress<.85)goTo(progress>.49?1:0)
}
$('#rows').onclick=e=>{
 let d=e.target.closest('[data-id]')?.dataset.id;if(!d)return;
 if(d===picks[current])order();else selectDrink(d,current)
};
function compare(k){
 targetBow=k;if(quiet)bow=k;pressed($('#flat'),!k);pressed($('#bend'),!!k);
 $('#railHelp').textContent=k?'左右滑动，轻松选择分类':'点选品类，七类同时可见';
 $('#rationale').textContent=k?'我把当前品类放大、抬高，两边各留几杯。滑动时，正中间的那杯告诉你停在哪里。':'七类饮品排在同一行。切换时每类留在原位，用颜色标记当前选择。';
 $('#tradeOff').textContent=k?'弧形给焦点留出更多空间，代价是边缘的品类需要滑动才能看全。':'等宽排列方便扫一遍所有分类，每个入口的空间也变小了。换回弧形，看看哪种更好找。';
 $('#leftSide h2').innerHTML=k?'选中的那杯<br>站在<span>弧顶。</span>':'七个品类<br><span>排成一行。</span>';
 $('#announce').textContent=$('#railHelp').textContent;tick()
}
$('#bend').onclick=()=>compare(1);$('#flat').onclick=()=>compare(0);
function layout(){
 if(!stage.clientWidth||host.hasAttribute("data-suspended"))return;
 const w=stage.clientWidth,h=stage.clientHeight,sh=wideShort.matches,compact=small.matches&&!sh,thin=w<=650,head=$('#header').offsetHeight;
 const span=Math.max(350,Math.round(h*.98));
 const rotated=box&&(box.w>box.h)!==(w>h)&&insideStory&&progress>0;
 $('#runway').style.setProperty('--span',span+'px');
 const top=head+(compact?66:sh?8:22),tail=compact?50:sh?10:30;
 const phW=Math.floor(Math.min((h-top-tail)/1.88,compact?w*.84:w*.354,429)),phH=phW*1.88;
 const py=top+Math.max(0,(h-top-tail-phH)/2);
 Object.assign(phone.style,{width:px(phW),height:px(phH),left:px((w-phW)/2),top:px(py),transform:'none'});
 stage.style.setProperty('--phoneW',phW+'px');
 const sr=stage.getBoundingClientRect(),slot=hinge.getBoundingClientRect();
 const sw=slot.width,slotX=slot.left-sr.left,slotY=slot.top-sr.top;
 let titleBottom=title.offsetTop+title.offsetHeight,baseTop=$('#base').offsetTop-(thin&&!sh?.063*h:0);
 let l=titleBottom+(sh?4:(thin?.055:.043)*h);
 const capHeight=caption.offsetHeight;
 const hLimit=baseTop-capHeight-(sh?4:(thin?.057:.045)*h);
 const gap=sh?6:Math.min(31,.034*h);
 const diameter=Math.max(50,Math.min(hLimit-l-gap,w*(thin?.65:compact?.395:.302),h*(sh?.38:thin?.348:.427),560));
 const cy=(l+hLimit-gap)/2;
 const step=Math.min(thin?w*.425:compact?w*.29:w*.28,diameter*(thin?1.04:1.54));
 const arch=Math.min(diameter*(thin?.23:.183),h*.078);
 const cp=cy+diameter/2+gap;
 caption.style.top=px(cp);
 box={w,h,sh,compact,thin,head,span,sw,slotX,slotY,slotH:slot.height,diameter,cy,step,arch,phW};
 if(rotated)scrollTo({top:progress*span,behavior:"instant"});
 paint()
}
const place=(el,left,top,w,h)=>Object.assign(el.style,{left:px(left),top:px(top),width:px(w),height:px(h)});
function setEnable(nodes,state){
 nodes.forEach(n=>{n.inert=!state;n.style.pointerEvents=state?'auto':'none';n.setAttribute('aria-hidden',String(!state))});
 title.style.pointerEvents='none'
}
function drawTrack(cx,y,spacing,sag,k,b){
 const {w,sw}=box,half=mix(w/2+3,sw*.52,k),x0=cx-half,x1=cx+half;
 let end=y+sag*(half/spacing)**2;
 $('#track').setAttribute('d','M'+x0+' '+end+'Q'+cx+' '+(2*y-end)+' '+x1+' '+end);
 $('#track').style.opacity=mix(.68,.45,k)*b;
 if(k<.89){
  const ix=Math.floor(half/(box.thin?7:10));
  let d='';
  for(let n=-ix;n<=ix;n++){
   const x=n*half/ix,ty=y+sag*(x/spacing)**2,angle=Math.atan(2*sag*x/(spacing*spacing)),height=(n%10?3:7)*(1-k);
   d+='M'+(cx+x).toFixed(1)+' '+(ty+3).toFixed(1)+'l'+(-height*Math.sin(angle)).toFixed(1)+' '+(height*Math.cos(angle)).toFixed(1)
  }
  $('#ticks').setAttribute('d',d);
 }
 $('#ticks').style.opacity=(1-curve(.05,.84,k))*.52
}
function paint(){
 const {w,h,sh,thin,sw,slotX,slotY,slotH,diameter,cy,step,arch}=box;
 let t=progress=cap(scrollY/box.span),m=quiet?(t>=.46?1:0):t;
 const k=curve(.035,.915,m),off=curve(.045,.315,m),show=curve(.57,.925,m);
 let phase=t<.34?0:t>.77?2:1;if(quiet)phase=m*2;
 if(phase!==lastPhase){setEnable(opening,phase===0);setEnable(mode,phase===2);lastPhase=phase}
 let b=mix(1,bow,k),spacing=mix(step,sw*.178,k),cx=w*.5,y=mix(cy,slotY+sw*.177,k)+Math.sin(k*Math.PI)*h*.025;
 const sag=mix(arch,sw*.021,k)*b,fall=y-(slotY+sw*.177);
 stage.style.setProperty('--wash',k);
 $('#prog').style.transform='scaleX('+t+')';
 $('#light').style.opacity=1-k;
 title.style.transform='translate3d(0,'+px(-off*63)+',0)';title.style.opacity=1-off;
 caption.style.opacity=1-off;$('#base').style.opacity=1-off;
 phone.style.opacity=curve(.21,.77,m);phone.style.transform='translate3d(0,'+px(fall)+',0)';
 stage.style.setProperty('--screenAlpha',curve(.49,.81,m));
 for(let el of mode)if(el!==phone)el.style.opacity=show;
 const clip=curve(.25,.93,m);
 rail.style.clipPath='inset('+px(clip*slotY)+' '+px(clip*slotX)+' '+px(clip*(h-slotY-slotH))+' '+px(clip*slotX)+')';
 const touchTop=mix(cy-diameter*.54,slotY,k);
 place($('#touch'),0,touchTop,w,mix(diameter*1.06,slotH,k));
 drawTrack(cx,y,spacing,sag,k,b);
 let slide=quiet?aim:pos;
 cups.forEach((node,i)=>{
  const d=wrap(i-slide),u=Math.abs(d),focus=1-curve(0,1.23,u),big=1-curve(0,1,u);
  const startSize=diameter*(1-.47*curve(0,1,u)-.20*curve(1,2.12,u)-.06*curve(2,3,u));
  const flatSize=sw*.106,arcSize=sw*(.119+focus*.036),target=mix(flatSize,arcSize,b);
  let fat=mix(startSize,target,k),x=mix(cx+(i-3)*sw*.141,cx+d*spacing,b),yy=y+sag*d*d;
  let opacity=mix(1,1-curve(2.94,3.45,u),b);
  let shape=items[picks[i]].img,plated=['pine','mocha','aff'].includes(shape);
  let hh=fat,ww=fat*(plated?1:.92);
  const {cup,tag,steam,en}=node;
  Object.assign(cup.style,{height:px(hh),width:px(ww),transform:'translate3d('+px(x-ww/2)+','+px(yy-hh/2)+',0)',opacity,zIndex:Math.round(30-u*6)});
  cup.dataset.now=i===current;
  const alpha=cap(1-(1-k)*curve(0,.74,big));
  const labelSmall=Math.min(18,Math.max(12,w*.0118));
  let offset=mix(thin?9:12,sw*.016,k);
  const f=mix(labelSmall,mix(sw*.035,sw*(i===current?.041:.036),b),k);
  Object.assign(tag.style,{opacity:alpha,fontSize:px(f),marginTop:px(offset),fontWeight:k>.65?(i===current?'700':'500'):'500'});
  en.style.display=k<.1&&!thin&&!sh?'block':'none';
  steam.style.opacity=big*(1-k);
 });
}
function tick(){if(box&&!raf&&!host.hasAttribute("data-suspended"))raf=requestAnimationFrame(stepMotion)}
function stepMotion(now){
 raf=0;const time=Math.min(50,now-lastTime||16);lastTime=now;
 if(!grip){
  const diff=aim-pos;
  if(Math.abs(diff)<.0006||quiet)pos=aim;
  else if(Math.abs(diff)>.0006)pos+=diff*(1-Math.exp(-time/79))
 }
 const a=targetBow-bow;
 if(Math.abs(a)<.001||quiet)bow=targetBow;else bow+=a*(1-Math.exp(-time/69));
 paint();if((pos!==aim&&!grip)||bow!==targetBow)tick()
}
rail.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 let who=e.target.closest('.cup')?.dataset.i;
 grip={x:e.clientX,y:e.clientY,id:e.pointerId,begin:pos,prev:aim,who:who!=null?Number(who):null,move:false,at:performance.now()};
 rail.setPointerCapture(e.pointerId);rail.classList.add('grab')
});
rail.addEventListener('pointermove',e=>{
 if(!grip||e.pointerId!==grip.id)return;
 const dx=e.clientX-grip.x,dy=e.clientY-grip.y;
 if(!grip.move){
  if(Math.abs(dx)<5||Math.abs(dy)>Math.abs(dx))return;
  grip.move=true
 }
 const spacing=mix(box.step,box.sw*.178,curve(.035,.915,progress));
 if(progress>.8&&!targetBow)return;
 pos=grip.begin+cap(-dx/spacing,-3,3);tick()
});
function lift(e){
 const g=grip;if(!g||g.id!==e.pointerId)return;
 grip=null;rail.classList.remove('grab');
 if(e.type!=='pointerup'){choose(g.prev);return}
 if(g.move){
  let delta=pos-g.begin;
  if(Math.abs(delta)>.19&&Math.abs(delta)<.5)delta=Math.sign(delta);
  choose(Math.round(g.begin+delta))
 }else if(g.who!=null&&Math.abs(e.clientY-g.y)<12){
  if(current!==g.who)choose(aim+wrap(g.who-current));else if(progress<.5)goTo(1);else openPanel('list')
 }else choose(aim)
}
['pointercancel','pointerup','lostpointercapture'].forEach(s=>rail.addEventListener(s,lift));
document.addEventListener('keydown',e=>{
 if(!e.composedPath().includes(host)&&!(e.target===document.body&&scrollY<=box.span))return;
 if(e.composedPath().includes(rail)&&e.key==='Escape'&&grip){choose(grip.prev);grip=null;rail.classList.remove('grab');return}
 const target=e.composedPath()[0];
 if(modal.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();goDir(e.key==='ArrowLeft'?-1:1)
 }
 if(target===rail&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(progress>.55)openPanel('list');else goTo(1)}
});
let tab='notes',pref=StreetVisit.get().tastePref||{milk:'',feel:'清爽轻盈'},returnTo=null;
function match(p){return Object.keys(items).filter(id=>['milk','feel'].every(k=>!p[k]||items[id][k].includes(p[k])))}
function list(){
 if(tab==='taste')StreetVisit.save({tastePref:pref});
 const filter=tab==='taste';
 $('#prefs').hidden=!filter;
 all('#prefs button').forEach(b=>pressed(b,pref[b.parentElement.dataset.type]===b.textContent));
 const ids=filter?match(pref):cats[current].ids;
 $('#summary').textContent=filter?(ids.length?'符合偏好 · '+ids.length+' 杯。再点一次可取消条件。':'这两种偏好没有交集。你想保留哪一个？'):'共 '+ids.length+' 杯，选一杯放到弧顶。';
 $('#results').innerHTML=ids.length?ids.map(id=>{
  let it=items[id];return '<button class="pick" data-pick="'+id+'"><img src="'+img(id)+'" alt=""><span>'+it.name+'<small>'+it.desc+'</small></span><em>¥'+it.price+'</em>'+svg(id===picks[current]?'check':'arrow')+'</button>'
 }).join(''):['milk','feel'].map(key=>'<button class="relax" data-only="'+key+'">只保留「'+pref[key]+'」<span>'+match({[key]:pref[key]}).length+' 杯  ↗</span></button>').join('');
}
function openPanel(which){
 if(modal.open)return;
 tab=which;returnTo=root.activeElement;modal.classList.toggle('wide',tab==='notes');
 $('#notes').hidden=tab!=='notes';$('#chooser').hidden=tab==='notes';
 $('#dTitle').textContent=tab==='notes'?'设计手记':tab==='taste'?'你想喝什么口味？':cats[current].name+' · 选一杯';
 if(tab!=='notes')list();
 modal.showModal();document.documentElement.style.overflow='hidden';$('#inside').scrollTop=0;
 animate(modal,[{opacity:.15,transform:'translateY(15px)'},{opacity:1,transform:'none'}])
}
all('[data-open]').forEach(b=>b.onclick=()=>openPanel(b.dataset.open));
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target!==modal)return;let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()};
modal.onclose=()=>{document.documentElement.style.overflow='';returnTo?.focus({preventScroll:true});requestAnimationFrame(layout)};
$('#prefs').onclick=e=>{let b=e.target.closest('button');if(!b)return;let k=b.parentElement.dataset.type;pref[k]=pref[k]===b.textContent?'':b.textContent;list()};
$('#results').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.only){const k=b.dataset.only;pref[k==='milk'?'feel':'milk']='';list();$('#results button')?.focus({preventScroll:true});return}
 const id=b.dataset.pick;selectDrink(id,tab==='list'?current:startGroup[id])
};
function original(order){
 $('#originalPic').src=order?pictures.app:pictures.taste;
 $('#originalPic').alt=(order?'点单':'找口味')+'原型原图';
 pressed($('#seeOrder'),order);pressed($('#seeTaste'),!order)
}
$('#seeOrder').onclick=()=>original(true);$('#seeTaste').onclick=()=>original(false);

function commit(){
 const id=picks[current],saved=StreetVisit.get();
 if(saved.cup===id&&saved.cat===current)return;
 StreetVisit.pick(id,current);
 dispatchEvent(new Event('cupchange'));
}
function restore(){
 const {cup,cat}=StreetVisit.get();
 if(!cats[cat]?.ids.includes(cup)||current===cat&&picks[current]===cup)return;
 setCup(cat,cup);current=pos=aim=cat;sync(false);tick();
}
function order(){
 commit();
 dispatchEvent(new Event('cuporder'));
}
$('#toOrder').onclick=order;
for(const type of ['cupchange','visitupdate','storyresume'])addEventListener(type,restore);
new IntersectionObserver(([entry])=>host.toggleAttribute('data-away',!entry.isIntersecting)).observe(host);
new ResizeObserver(layout).observe(stage);
root.querySelector('link').addEventListener('load',layout);
sync(false);layout();restore();

addEventListener('scroll',()=>{if(!box)return;insideStory=scrollY<=box.span+3;if(insideStory||progress<1)tick()},{passive:true});addEventListener('resize',layout);
if(document.fonts)document.fonts.ready.then(layout);

})();
