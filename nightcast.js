(()=>{'use strict';
const $=id=>document.getElementById(id),play=$('play'),booth=$('booth'),cord=$('cord'),rmo=matchMedia('(prefers-reduced-motion: reduce)');
const pics=["assets/nc-conflict.jpg","assets/nc-rehearse.jpg","assets/nc-adopt.jpg","assets/nc-reply.jpg"];
let page=0,light=false,me=false,other='',busy=false,grab,ix=0;
const states=['lead','trade','reply','end'],bars=['initial','trialActions','agreeActions','finishActions'];
const delay=t=>new Promise(r=>setTimeout(r,rmo.matches?0:t));
let tick=0;
let effects;
const effectCache={};
let audioOn=false;
const quiet=()=>Object.values(effectCache).forEach(f=>f.pause());
function effect(n){
 if(!audioOn||document.hidden||$('story').hasAttribute('data-suspended'))return;
 try{if(!effects)return;const fx=effectCache[n]||(effectCache[n]=new Audio(effects[n]));fx.volume=.29;fx.currentTime=0;fx.play()?.catch(()=>{})}catch{}
}
$('fx').onclick=()=>{
 audioOn=!audioOn;
 $('fx').setAttribute('aria-pressed',String(audioOn));
 $('fx').setAttribute('aria-label',$('fx').title=audioOn?'关闭音效':'开启音效');
 $('fx').querySelector('path').setAttribute('d','M3 9h4l6-5v16l-6-5H3z'+(audioOn?'M16 8q4 4 0 8m3-11q6 7 0 14':'M17 10l5 5m-5 0 5-5'));
 if(!audioOn)quiet();
 else if(effects)effect(0);
 else import('./nightcast-fx.js').then(mod=>{effects=mod.default;effect(0)}).catch(()=>{
   if(audioOn)$('fx').click();
   $('fx').title='音效暂时不可用';
 })
};
for(let i=0;i<18;i++){
 const el=document.createElement('i');
 el.style.cssText=`left:${(17*i+29)%96}%;top:${20+(31*i)%78}%;animation-duration:${5+(23*i)%8}s;animation-delay:${-(17*i)%13}s`;
 $('dust').append(el)
}
const memory=StreetVisit.get().nightcast || {};
let restored=false;
function remember(){
 if(restored)StreetVisit.save({nightcast:{page,light,me,other,mode,reversed,own,signed,refused,ix}});
}
function updatePrice(){
 remember();
 play.classList.toggle('light',light);
 $('old').setAttribute('aria-hidden',String(light));$('new').setAttribute('aria-hidden',String(!light));
 $('case').setAttribute('aria-pressed',String(!light));$('card').setAttribute('aria-pressed',String(light));
 cord.setAttribute('aria-pressed',String(light));
 $('tryTitle').textContent=light?'这下，赶得上了。':'小满赶得上吗？';
 const line=light?'保留墨镜，用手边的纸写一张 13 号房卡。<br>省下 35 元，小满也少准备 15 分钟。':'小满的装扮要准备 25 分钟，她只有 10 分钟。<br>试试把手提箱留在前台。';
 $('tryText').innerHTML=line;
 $('money').textContent=light?'¥47':'¥82';$('balance').textContent=light?'余下 ¥13':'超出 ¥22';
 $('time').textContent=light?'10 分钟':'25 分钟';$('delta').textContent=light?'刚好赶上':'超时 15 分钟';
 $('swap').firstChild.nodeValue=light?'采用轻装':'试试轻装';
 $('undo').textContent=light?'撤销预演':'返回开场';
 $('hint').textContent=light?'再拉一下，可以对比原装扮':'拉下 13 号牌，替小满换装'
}
function confirmations(){
 remember();
 $('me').setAttribute('aria-pressed',String(me));$('me').querySelector('b').textContent=me?'已确认 ✓':'本人确认';
 $('her').querySelector('b').textContent=other==='yes'?'已接受 ✓':other==='no'?'想再改改':'代录回复';
 $('her').classList.toggle('ok',other==='yes');
 $('shoot').disabled=!me||other!=='yes';
 $('replyStatus').textContent=other==='no'?'小满想再改改，先返回试排或更新回执。':me&&other==='yes'?'两人都已确认，准备合影。':me?'等小满的回复。':other==='yes'?'还差你本人确认。':'还需要 2 人确认。'
}
// The first scene needs only the original outfit. Fetch the props near the first act.
const unpack=()=>document.querySelectorAll('[data-prop]').forEach(img=>{
 img.src=img.dataset.prop;delete img.dataset.prop
});
if('IntersectionObserver' in window){
 const storage=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){unpack();storage.disconnect()}
 });
 storage.observe($('bagArt'));storage.observe($('desk'));
}else unpack();
function prepareCostume(){
 if(!$('new').hasAttribute('src'))$('new').src=$('new').dataset.costume
}
function stage(n){
 if(n)prepareCostume();
 page=n;play.dataset.state=n;
 states.forEach((id,i)=>{$(id).hidden=$(bars[i]).hidden=n!==i});
 cord.hidden=n!==1;$('bell').inert=n!==0;$('print').hidden=n!==3;
 updatePrice();confirmations();
 if(restored){
   const next=$(['start','cord','me','save'][n]);
   next.focus({preventScroll:true});
   if(play.getBoundingClientRect().top< -8)play.scrollIntoView({behavior:'instant'});
 }

}
function rewind(){
 ++tick;busy=false;light=false;me=false;other='';grab=null;
 booth.classList.remove('closeW','flashing');$('drop').classList.remove('fall');$('bell').classList.remove('ring');
 cord.classList.remove('drag');cord.style.setProperty('--pull','0px');
 $('photo').removeAttribute('src');$('save').removeAttribute('href');stage(0);play.scrollIntoView({behavior:'instant'})
}
async function start(){
 prepareCostume();
 if(busy||page)return;busy=true;let token=++tick;$('bell').classList.add('ring');effect(0);
 await delay(150);if(token!==tick)return;booth.classList.add('closeW');
 await delay(480);if(token!==tick)return;stage(1);busy=false;booth.classList.remove('closeW');$('bell').classList.remove('ring');
 
}
async function change(to){
 if(busy||page!==1||to===light)return;
 let token=++tick;busy=true;
 effect(to?1:2);if(to)$('drop').classList.add('fall');
 const target=document.querySelector('.person.b');
 if(!rmo.matches)target.animate([{transform:'rotate(0)'},{transform:'rotate(-3deg) translateY(-7px)',offset:.36},{transform:'none'}],{duration:540,easing:'ease-out'});
 await delay(106);if(token!==tick)return;light=to;other='';updatePrice();
 if(!rmo.matches)document.querySelector('.figures').animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:320});
 await delay(540);if(token===tick){busy=false;$('drop').classList.remove('fall')}
}
$('replay').onclick=$('again').onclick=rewind;$('bell').onclick=$('start').onclick=start;
$('case').onclick=()=>change(false);$('card').onclick=()=>change(true);
// A browser may suppress the compatibility click immediately after a pull.
const undo=$('undo');
let finger=null,handled=false;
function undoPreview(){
 if(page!==1)return;
 if(busy){++tick;busy=false;$('drop').classList.remove('fall')}
 light?change(false):rewind()
}
undo.addEventListener('pointerdown',e=>{
 handled=false;
 finger=e.isPrimary&&e.pointerType==='touch'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
});
undo.addEventListener('pointercancel',()=>{finger=null});
undo.addEventListener('pointerup',e=>{
 if(!finger||e.pointerId!==finger.id)return;
 const inside=undo.contains(document.elementFromPoint(e.clientX,e.clientY));
 handled=inside&&Math.hypot(e.clientX-finger.x,e.clientY-finger.y)<9;
 finger=null;
 if(handled)undoPreview()
});
undo.onclick=e=>{if(!handled||!e.detail)undoPreview();handled=false};
$('swap').onclick=()=>{if(!light)return change(true);if(!busy&&page===1)stage(2)};
$('me').onclick=()=>{me=!me;confirmations()};
$('her').onclick=()=>$('answer').showModal();
for(const id of ['yes','no'])$(id).onclick=()=>{other=id;confirmations();$('answer').close()};
$('revise').onclick=()=>stage(1);
cord.addEventListener('pointerdown',e=>{
 if(busy||grab||e.button!==0||!e.isPrimary)return;
 grab={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};cord.classList.add('drag');cord.setPointerCapture(e.pointerId)
});
cord.addEventListener('pointermove',e=>{
 if(!grab||e.pointerId!==grab.id)return;
 if(Math.hypot(e.clientX-grab.x,e.clientY-grab.y)>6)grab.moved=true;
 cord.style.setProperty('--pull',Math.max(0,Math.min(90,(e.clientY-grab.y)*.8))+'px')
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])cord.addEventListener(name,e=>{
 if(!grab||e.pointerId!==grab.id)return;
 const dy=e.clientY-grab.y,dx=e.clientX-grab.x,tap=!grab.moved&&Math.hypot(dx,dy)<=6;
 grab=null;cord.classList.remove('drag');cord.style.setProperty('--pull','0px');
 if(e.type==='pointerup'&&(tap||(dy>30&&dy>Math.abs(dx))))change(!light)
});
// Pointer gestures finish on release. Only keyboard/AT activation uses click.
cord.onclick=e=>{if(e.detail===0&&!e.pointerType)change(!light)};
async function loadCast(){
 prepareCostume();
 await Promise.all([$('inn'),document.querySelector('.person.a img'),$('new')].map(img=>img.decode()));
}
function poster(scene){
 const cv=document.createElement('canvas');cv.width=1080;cv.height=1440;
 const c=cv.getContext('2d');
 const text=(t,y,size,col='#382027',font='Georgia, "Songti SC", SimSun,serif',w='normal')=>{c.fillStyle=col;c.font=w+' '+size+'px '+font;c.textAlign='center';c.fillText(t,540,y)};
 c.fillStyle='#f1debd';c.fillRect(0,0,1080,1440);c.strokeStyle='#8e6944';c.lineWidth=2;c.strokeRect(23,23,1034,1394);c.strokeRect(31,31,1018,1378);
 text('✦     N I A N A    S T R E E T       ·       N º  0 4     ✦',92,25,'#87452d');
 text('NightCast',191,99,'#441f20','Georgia,serif','italic');
 c.save();c.beginPath();c.rect(64,235,952,929);c.clip();c.drawImage($('inn'),64,220,952,952);
 c.shadowColor='#140b0cbb';c.shadowBlur=20;c.shadowOffsetY=12;
 c.drawImage(document.querySelector('.person.a img'),scene?.reversed?580:146,368,364,728);
 c.drawImage($('new'),scene?.reversed?146:580,368,364,728);
 c.restore();c.strokeRect(64,235,952,929);
 text('午夜旅店　·　13 号房',1264,57,'#492020',undefined,'bold');
 {
  const row=['我 · 门童   ¥35','小满 · 住客   ¥'+(scene.own?0:12)];
  if(scene.reversed)row.reverse();
  text(row.join('　　　　　'),1325,33,'#553520');
  text('两人已确认   /   合计 ¥'+(scene.own?35:47)+'    ·    '+(scene.own?'自备墨镜':'购买墨镜'),1380,26,'#804939');
  c.save();c.translate(901,1154);c.rotate(-.23);c.strokeStyle=c.fillStyle='#8e2b23';c.lineWidth=4;
  c.fillStyle='#efd4a7';c.beginPath();c.arc(0,0,79,0,Math.PI*2);c.fill();c.stroke();c.beginPath();c.arc(0,0,71,0,Math.PI*2);c.stroke();
  c.fillStyle='#872722';c.font='bold 15px Georgia';c.fillText('R O O M',0,-29);c.font='italic 54px Georgia';c.fillText('13',0,13);c.font='19px SimSun,serif';c.fillText('已确认',0,46);c.restore()
 }
 return cv.toDataURL('image/png')
}
$('shoot').onclick=async()=>{
 if(busy||!light||!me||other!=='yes')return;
 let token=++tick;busy=true;effect(3);
 try{await loadCast()}catch{busy=false;$('replyStatus').textContent='合影素材未就绪，请再试一次。';return}
 if(token!==tick)return;
 $('print').disabled=false;const img=poster({own:false,reversed:false});$('save').href=$('photo').src=img;
 booth.classList.add('flashing');await delay(187);if(token!==tick)return;stage(3);
 await delay(710);if(token===tick){busy=false;booth.classList.remove('flashing')}
};
const notes=[
 ['先找出谁赶不上。','登记簿把两件事放在一起。小满超时 15 分钟，全组超支 22 元。如果先把两个人的时间加起来，很容易忽略真正需要调整的是小满。'],
 ['能试，也能反悔。','预演里，82 元变成了 47 元，手提箱换成了 13 号房卡。留意屏幕下方的合计，按下「确认采用」之前，它仍然显示原来的 82 元。'],
 ['点了采用，才真的改。','采用后，登记簿显示少花 35 元、少准备 15 分钟，并保留「撤销本次调整」。如果小满改变主意，不用从头再填一次。'],
 ['改了方案，谁来点头？','方案已经采用，回执仍然是 0 / 2。发起人要确认自己的分工，再把邀请发给小满。等她回复后，发起人才能代录结果。']
];
const variants=[
 {cost:82,time:25,body:'门童帽和手提箱都能换。门童省下的时间帮不了小满，得从她要带的东西里找办法。'},
 {cost:62,time:25,body:'用现成的红卡纸折帽子，门童省了 20 元。两人还差 2 元，小满也依然赶不上。'},
 {cost:47,time:10,body:'对照原方案，小满少花 35 元，少准备 15 分钟。手写房卡配上门童的钥匙，故事还在。'}
];
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v)),ease=t=>t*t*(3-2*t);
const bag=$('bagArt'),props=Array.from(document.querySelectorAll('[data-piece]')),choices=Array.from(document.querySelectorAll('[data-variant]'));
let amount=0,setByHand=null,bagID=0,raf=0,mode=0,nav=$('story').querySelector('.deskNav');
function pose(t){
 amount=clamp(t);
 const land=ease(clamp((amount-.52)/.48));
 bag.style.setProperty('--open',amount);bag.style.setProperty('--land',land);bag.style.setProperty('--lid',(101*amount)+'deg');
 bag.style.setProperty('--angle',(34+24*amount)+'deg');
 bag.style.setProperty('--lift',((1-amount)*-14)+'cqw');
 $('floaters').inert=amount<.72;
 $('bagOpen').setAttribute('aria-expanded',String(amount>.72));
 const c=amount>.72?'合上行李箱　↙':'打开行李箱　↗';
 if($('bagOpen').textContent!==c)$('bagOpen').textContent=c;
}
function fold(open){
 setByHand=open;cancelAnimationFrame(bagID);
 const from=amount,tar=open?1:0,t=performance.now();
 function move(stamp){let k=rmo.matches?1:clamp((stamp-t)/780);pose(from+(tar-from)*ease(k));if(k<1)bagID=requestAnimationFrame(move);else bagID=0}
 bagID=requestAnimationFrame(move)
}
function flipBag(){
 if(bagID)return;
 let willOpen=amount<=.72;effect(2);
 $('propHint').textContent=willOpen?'点一点道具，试着换装。':'再点一次，展开道具。';
 fold(willOpen)
}
$('bagOpen').onclick=flipBag;
document.querySelector('.trunkAngle').addEventListener('click',e=>{if(!e.target.closest('button')&&amount<.72)flipBag()});
const tipAt={hat:'门童自备红开衫，用卡纸折一顶帽子。',case:'住客自备黑外套，写一张房卡代替手提箱。',glasses:'黑框墨镜是住客的标志。下一幕可以试试自备。',key:'门童的钥匙是线索，要和住客的房卡对得上。'};
// Keep feedback close on short phones without moving the page during a drag.
function showResult(el){
 if(innerWidth>800||innerHeight>780)return;
 requestAnimationFrame(()=>{
   const gap=el.getBoundingClientRect().bottom-innerHeight+18;
   if(gap>8&&gap<innerHeight*.55)scrollBy({top:gap,behavior:rmo.matches?'instant':'smooth'});
 });
}
function vary(idx,quiet=false){
 if(!quiet){effect(1);if(amount<.98||bagID)fold(true)}
 let prev=mode;mode=idx;remember();bag.dataset.mode=idx;
 choices.forEach((el,n)=>el.setAttribute('aria-pressed',n===idx));
 $('propHint').textContent=idx===0?'点一点道具，试着换装。':tipAt[idx===1?'hat':'case'];
 [0,3].forEach((k,i)=>{
  const on=idx===i+1,el=props[k];
  el.setAttribute('aria-pressed',String(on));
  const title=i?(on?'房卡':'手提箱'):(on?'纸帽':'门童帽');
  el.querySelector('b').innerHTML=title+' <i>¥'+(on?0:i?35:20)+'</i>';
  el.setAttribute('aria-label',on?(i?'房卡，换回手提箱':'纸帽，换回门童帽'):(i?'把手提箱换成手写房卡':'把门童帽换成自制纸帽'));
 });
 if(!quiet)showResult($('overTime'));
 const item=variants[idx];
 $('sumPrice').textContent='¥'+item.cost;$('sumTime').innerHTML=item.time+' <small>分钟</small>';
 $('overPrice').textContent=item.cost>60?'超出 ¥'+(item.cost-60):'结余 ¥'+(60-item.cost);
 $('overTime').textContent=item.time>10?'超时 '+(item.time-10)+' 分钟':'按时赴约';
 $('take').textContent=item.body;
 $('luggage').classList.toggle('solved',item.cost<=60&&item.time<=10);
 if(!quiet&&!rmo.matches)for(let id of [variants[prev].time!==item.time?'sumTime':'','sumPrice','take'])if(id)$(id).animate([{transform:'translateY(6px)',opacity:.3},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
}
choices.forEach((el,i)=>el.onclick=()=>vary(i));
props.forEach(el=>el.onclick=()=>{
 const k=el.dataset.piece;
 if(k==='hat'||k==='case'){
  let n=k==='hat'?1:2;
  vary(mode===n?0:n)
 }else{
  effect(0);$('propHint').textContent=tipAt[k];
  if(!rmo.matches)el.querySelector('img').animate([{transform:'none'},{transform:'translateY(-8%) rotate(-8deg)'},{transform:'none'}],{duration:450})
 }
});
const sceneEls=['luggage','desk','archive','takeaway'].map($),tabs=Array.from(nav.querySelectorAll('.jump a,.toNote'));
let lastActive=-1;
function onFrame(){
 raf=0;const rect=$('story').getBoundingClientRect(),h=innerHeight;
 const stop=clamp(-rect.top/(rect.height-h));
 nav.style.setProperty('--read',stop);
 const active=rect.bottom<=h+2?3:sceneEls.reduce((n,el,i)=>el.getBoundingClientRect().top<.38*h?i:n,0);
 if(active!==lastActive){
  tabs.forEach((el,n)=>{if(n===active)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')});lastActive=active
 }
 if(setByHand!==null&&(rect.top>h*.98||$('luggage').getBoundingClientRect().bottom<0))setByHand=null;
 if(setByHand===null&&!bagID){
  const target=rmo.matches?1:ease(clamp((.71-rect.top/h)/.65));
  if(Math.abs(target-amount)>.00002)pose(target)
 }
}
function schedule(){if(!raf&&!document.hidden&&!$('story').hasAttribute('data-suspended'))raf=requestAnimationFrame(onFrame)}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
rmo.addEventListener('change',schedule);pose(0);vary(0,true);schedule();

// Each reply belongs to one person's agreed responsibilities. A position is display only.
let reversed=false,own=false,signed=false,refused=false,actorDrag=null,actorEnd=-1000;
const stubs=[$('mystub'),$('herstub')],actors=[$('actor0'),$('actor1')];
function performSwap(){
 reversed=!reversed;$('miniStage').classList.toggle('opposite',reversed);$('stubArea').classList.toggle('reordered',reversed);
 if(!rmo.matches)actors[reversed?0:1].animate([{transform:'none'},{transform:'translateY(-6%) scale(1.09)',offset:.48},{transform:'none'}],{duration:650,easing:'ease-in-out'});
 effect(2);explainSeats('move')
}
function explainSeats(reason){
 remember();
 const pending=own!==signed,request=pending&&refused;
 $('deskTotal').textContent='合计 ¥'+(own?35:47);
 $('keepsake').removeAttribute('src');$('saveKeepsake').removeAttribute('href');
 const label=request?'想简化':pending?'待确认':'已确认';
 $('sigCount').textContent=pending?'1 / 2':'2 / 2';
 $('statusTitle').textContent=pending?(request?'小满想再简化':'只需要小满再确认'):'两人都已确认';
 stubs[1].classList.toggle('pending',pending);
 stubs[1].querySelector('.stubcost').textContent=own?'¥0':'¥12';
 stubs[1].querySelector('.chop').textContent=label;$('supply').querySelector('span').textContent=own?'改回购买墨镜':'小满自备墨镜';
 $('supply').querySelector('i').textContent=own?'−':'＋';
 $('stampAct').textContent=pending?(request?'更新小满的回复 →':'代录小满的回复 →'):'冲印这张合影 ↗';
 $('stampAct').dataset.type=pending?'sign':'print';
 let actual=own?'自备墨镜后，小满不用再花 12 元。两人合计 35 元。':'小满需要花 12 元买墨镜。两人合计 47 元。';
 if(reason==='ready'&&!pending&&!own&&!reversed)$('decision').textContent='拖动合影里的人物，或点「交换站位」，看看回执会不会失效。';
 else if(reason==='move')$('decision').textContent='小满换到'+(reversed?'左':'右')+'边。站位不影响分工，'+(pending?'她之前的分工调整仍需确认。':'两张回执依然有效。');
 else if(request)$('decision').textContent='小满想再简化。先暂停冲印，商量好后再更新她的回复。';
 else if(reason==='confirmed')$('decision').textContent='已按小满的回复登记。门童的分工没变，无需再问。'+(own?'两人合计 35 元。':'两人合计 47 元。');
 else $('decision').textContent=actual+(pending?'分工变了，得再问一次小满。':'现在的分工和上次确认时一致。');
}
$('seats').onclick=$('swapSeat').onclick=performSwap;
$('supply').onclick=()=>{own=!own;effect(1);explainSeats('change');showResult($('stampLine'))};
$('resetAct').onclick=()=>{reversed=own=signed=refused=false;$('stubArea').classList.remove('reordered');$('miniStage').classList.remove('opposite');explainSeats('ready')};
function record(who){
 const my='门童需要 30 分钟。门童帽 20 元，钥匙 15 元，合计 35 元。';
 const her='小满需要 10 分钟，用手写房卡代替手提箱。'+(own?'墨镜自备，新增费用 0 元。':'墨镜需要 12 元。');
 const pending=signed!==own&&who===1;
 $('recordWho').textContent=who===0?'我 · 门童':who===1?'小满 · 住客':'两个人的准备清单';
 $('recordHow').textContent=who===0?my:who===1?her+(pending?' 请按小满的回复登记。':''):my+her;
 $('recordActions').hidden=!pending;$('record').showModal()
}
stubs.forEach((s,n)=>s.onclick=()=>record(n));
$('stampAct').onclick=async()=>{
 if(signed!==own){record(1);return}
 const priceState=own;
 try{await loadCast()}catch{$('decision').textContent='合影素材未就绪，请再试一次。';return}
 if(priceState!==own||signed!==own||document.querySelector('dialog[open]'))return;
 const print=$('keepsake');print.src=$('saveKeepsake').href=poster({own,reversed});
 print.alt='已确认的纪念合影，左边是'+(reversed?'小满':'我')+'，两人新增花费 '+(own?35:47)+' 元';
 $('imprint').showModal();effect(3)
};
$('stampOK').onclick=()=>{
 signed=own;refused=false;$('record').close();explainSeats('confirmed');effect(0);
 if(!rmo.matches)stubs[1].querySelector('.chop').animate([{opacity:.04,transform:'scale(2.1) rotate(10deg)'},{opacity:.98,transform:'scale(.88)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'})
};
$('stampNo').onclick=()=>{refused=true;$('record').close();explainSeats('change')};
actors.forEach(el=>{
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  if(actorDrag)return;
  actorDrag={id:e.pointerId,y:e.clientY,x:e.clientX,center:el.getBoundingClientRect().left+el.clientWidth*.5};
  el.setPointerCapture(e.pointerId)
 });
 el.addEventListener('pointermove',e=>{
  if(e.pointerId!==actorDrag?.id)return;
  const r=$('miniStage').getBoundingClientRect();let dx=clamp(e.clientX-actorDrag.x,r.left-actorDrag.center+26,r.right-actorDrag.center-26);
  if(Math.abs(dx)>5){el.classList.add('moving');el.style.setProperty('--drag',dx+'px')}
 });
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,e=>{
  if(e.pointerId!==actorDrag?.id)return;
  const r=$('miniStage').getBoundingClientRect(),dx=e.clientX-actorDrag.x,delta=r.left+r.width*.5-actorDrag.center;
  const dy=e.clientY-actorDrag.y;el.classList.remove('moving');actorDrag=null;actorEnd=performance.now();
  if(ev==='pointerup'&&(Math.hypot(dx,dy)<6||Math.abs(dy)<Math.abs(dx)&&Math.sign(dx)===Math.sign(delta)&&Math.abs(dx)>r.width*.16))performSwap()
 });
 el.addEventListener('click',e=>{if((!e.detail&&!e.pointerType)||performance.now()-actorEnd>650)performSwap()})
});
explainSeats('ready');
const spots=[[.41,.602],[.36,.49],[.742,.645],[.78,.558]];
let gx=.5,gy=.6,gripped=null;
const lens=$('loupe'),imageEl=$('evidence'),glass=$('glass');
function placeGlass(){
 const w=imageEl.getBoundingClientRect().width,h=imageEl.getBoundingClientRect().height,lg=glass.clientWidth,mag=innerWidth<700?2.55:2.12;
 if(!w||!h||!lg)return;
 gx=clamp(gx,lg/(2*w*mag),1-lg/(2*w*mag));gy=clamp(gy,lg/(2*h*mag),1-lg/(2*h*mag));
 lens.style.left=(imageEl.offsetLeft+w*gx)+'px';lens.style.top=(imageEl.offsetTop+h*gy)+'px';
 lens.classList.toggle('highArm',gy>.71);lens.classList.toggle('leftArm',gx>.64);
 glass.style.backgroundSize=(w*mag)+'px '+(h*mag)+'px';glass.style.backgroundPosition=(lg/2-gx*w*mag)+'px '+(lg/2-gy*h*mag)+'px';
}
function resetLens(){
 gripped=null;
 [gx,gy]=spots[ix];
 glass.style.backgroundImage='url("'+pics[ix]+'")';
 placeGlass()
}
lens.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary)return;
 lens.classList.add('manual');gripped={x:e.clientX,y:e.clientY,id:e.pointerId,fromX:gx,fromY:gy};
 lens.setPointerCapture(e.pointerId)
});
lens.addEventListener('pointermove',e=>{
 if(gripped?.id!==e.pointerId)return;
 gx=gripped.fromX+(e.clientX-gripped.x)/imageEl.clientWidth;
 gy=gripped.fromY+(e.clientY-gripped.y)/imageEl.clientHeight;
 placeGlass()
});
for(let name of ['pointerup','pointercancel','lostpointercapture'])lens.addEventListener(name,e=>{if(gripped?.id===e.pointerId){if(name==='pointercancel'){gx=gripped.fromX;gy=gripped.fromY;placeGlass()}gripped=null}});
lens.addEventListener('keydown',e=>{
 if(e.key==='Enter'||e.key===' '){e.preventDefault();magnify(imageEl);return}
 let d={ArrowUp:[0,-.027],ArrowDown:[0,.027],ArrowLeft:[-.06,0],ArrowRight:[.06,0]}[e.key];
 if(!d)return;e.preventDefault();gx+=d[0];gy+=d[1];placeGlass()
});
$('prev').onclick=()=>evidence((ix+3)%4);
$('inspect').onclick=resetLens;$('fullscreen').onclick=()=>magnify(imageEl);
new ResizeObserver(placeGlass).observe(imageEl);
imageEl.addEventListener('load',placeGlass);
function setStory(n){
 $('why').textContent=notes[n][0];$('words').textContent=notes[n][1];
 $('next').textContent=n<3?'下一张 →':'回到首张 ↺';
 if(!rmo.matches&&imageEl.getBoundingClientRect().top<innerHeight){
  $('analysis').animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280});
  lens.animate([{scale:.89},{scale:1}],{duration:320})
 }
 resetLens()
}
const steps=Array.from(document.querySelectorAll('[data-step]'));
function evidence(n){
 if(ix!==n){ix=n;remember()}
 steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 $('evidence').src=pics[ix];$('evidence').alt='NightCast 原型 · '+steps[ix].textContent;
 $('counter').textContent='0'+(ix+1)+' / 04';setStory(n);
}
steps.forEach((el,i)=>el.onclick=()=>evidence(i));$('next').onclick=()=>evidence((ix+1)%4);
function magnify(img){sizePhoto(false);$('zoomed').src=img.src;$('zoomed').alt=img.alt;$('large').showModal()}
$('zoom').onclick=()=>magnify($('evidence'));$('print').onclick=()=>magnify($('photo'));
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('[data-close]').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
// The rehearsal and the agreed-plan experiment are independent. Only the visit keeps them.
const chapter=location.hash.slice(1);
// Use one toolbar when the case is mounted by the street. Standalone links keep the full masthead.
const pane=window.frameElement?.closest('.midnightPane');
if(pane){
 const bar=pane.querySelector('.sheet-back');
 const tools=bar.ownerDocument.createElement('div');
 tools.className='midnightTools';
 const sound=$('fx').cloneNode(true);
 sound.removeAttribute('id');
 sound.onclick=()=>{
   $('fx').click();
   sound.setAttribute('aria-pressed',$('fx').getAttribute('aria-pressed'));
   sound.setAttribute('aria-label',$('fx').getAttribute('aria-label'));
   sound.innerHTML=$('fx').innerHTML;sound.title=$('fx').title;
 };
 const again=bar.ownerDocument.createElement('button');again.textContent='重演';
 again.onclick=rewind;
 const skip=bar.ownerDocument.createElement('button');skip.textContent='幕后 ↓';
 skip.onclick=()=>go($('story'));
 tools.append(sound,again,skip);
 bar.querySelector('.midnightTools')?.remove();bar.append(tools);
 document.body.classList.add('inReader');
}
let archiveLoaded=false;
function openFiles(){
 if(archiveLoaded)return;
 archiveLoaded=true;evidence(ix);
}
function sizePhoto(full){
 const win=$('large');
 win.classList.toggle('actual',full);
 $('naturalSize').setAttribute('aria-pressed',String(full));
 $('naturalSize').textContent=full?'适应屏幕 −':'原始尺寸 ＋';
 if(full){
   const shot=$('zoomed').src===imageEl.src;
   win.scrollLeft=win.scrollWidth*(shot?gx:.5)-win.clientWidth/2;
   win.scrollTop=win.scrollHeight*(shot?gy:.5)-win.clientHeight/2;
 }
}
$('naturalSize').onclick=$('zoomed').onclick=()=>sizePhoto(!$('large').classList.contains('actual'));
$('large').addEventListener('close',()=>{$('zoomed').removeAttribute('src')});
$('imprint').addEventListener('close',()=>{$('keepsake').removeAttribute('src');$('saveKeepsake').removeAttribute('href')});
const archiveWatch=new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting)){openFiles();archiveWatch.disconnect()}
},{rootMargin:'520px'});
archiveWatch.observe($('archive'));
function restore(){
 reversed=!!memory.reversed;own=!!memory.own;signed=!!memory.signed;refused=!!memory.refused;
 $('miniStage').classList.toggle('opposite',reversed);
 $('stubArea').classList.toggle('reordered',reversed);
 explainSeats('ready');
 if([0,1,2].includes(memory.mode))vary(memory.mode,true);
 if([1,2,3].includes(memory.ix))ix=memory.ix;
 const n=memory.page;
 light=!!memory.light;me=!!memory.me;other=['yes','no'].includes(memory.other)?memory.other:'';
 const printed=n===3&&me&&other==='yes'&&light;
 // Reserve the final page before lazy evidence starts restoring the archive.
 stage(printed?3:n===1?1:n===2&&light?2:0);
 restored=true;
 if(printed){
   const token=tick;
   $('print').disabled=true;
   loadCast().then(()=>{
     if(token!==tick||page!==3)return;
     $('save').href=$('photo').src=poster({own:false,reversed:false});
     $('print').disabled=false;
   }).catch(()=>{$('replyStatus').textContent='请重新冲印合影。'});
 }
}
restore();
function go(target,instant=false){
 if(!target)return;
 if(target.id==='archive')openFiles();
 target.tabIndex=-1;
 target.focus({preventScroll:true});
 target.scrollIntoView({behavior:instant||rmo.matches?'instant':'smooth'});
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 const id=link.hash.slice(1);
 go($(id));
 if(!window.frameElement)history.replaceState(history.state,'','#'+id);
});
if(['reading','story','luggage','desk','archive','takeaway'].includes(chapter)
   &&performance.getEntriesByType('navigation')[0]?.type==='navigate'){
 requestAnimationFrame(()=>go($(chapter),true));
}
const fromStreet=new URLSearchParams(location.search).get('from')==='street';
if(fromStreet&&!chapter&&!rmo.matches&&!memory.page){
 booth.classList.add('arrival');
 const unveil=()=>booth.classList.remove('arrival');
 setTimeout(unveil,760);play.addEventListener('pointerdown',unveil,{once:true});
 play.addEventListener('keydown',unveil,{once:true});
}
new IntersectionObserver(([entry])=>{play.classList.toggle('away',!entry.isIntersecting)}).observe(play);
function suspend(){
 const off=document.hidden||$('story').hasAttribute('data-suspended');
 document.body.classList.toggle('asleep',off);
 if(off){quiet();cancelAnimationFrame(raf);raf=0}
 else {schedule();placeGlass()}
}
addEventListener('storyresume',suspend);
document.addEventListener('visibilitychange',suspend);
addEventListener('pagehide',()=>{quiet();cancelAnimationFrame(raf);raf=0;cancelAnimationFrame(bagID);bagID=0});


})();