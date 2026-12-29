import {initJournal} from './studio-journal.js';
import {initCamera} from './studio-camera.js';
const media={
  "street": "assets/street-four-day.webp",
  "ngt": "assets/street-four-night.webp",
  "market": "assets/zhimu-market-1.webp",
  "room": "assets/nc-inn.webp",
  "draft": "assets/case-coffee-2a3357d3a8.webp",
  "film": "assets/studio-film.jpg",
  "quote": "assets/zhimu/desk-added.png",
  "client": "assets/zhimu/desk-client.png",
  "nc": "assets/nc-rehearse.jpg",
  "cup0": "assets/coffee-08947ded5a.webp",
  "cup1": "assets/coffee-a05c0400ad.webp",
  "cup2": "assets/coffee-f2f58580f6.webp",
  "cup3": "assets/coffee-012583c564.webp"
};

const $=s=>document.querySelector(s),all=(s,d=document)=>Array.from(d.querySelectorAll(s)),id=n=>document.getElementById(n),less=window.matchMedia('(prefers-reduced-motion:reduce)'),wait=t=>new Promise(r=>setTimeout(r,less.matches?0:t)),limit=(n,a,b)=>Math.min(b,Math.max(n,a));
const group=(a,k)=>a.forEach((e,i)=>e.setAttribute('aria-pressed',i===k)),btns=(n)=>all('button',id(n)),ico=(n,cl='')=>'<svg class="'+cl+'"><use href="#'+n+'"/></svg>';
all('[data-source]').forEach(img=>img.src=media[img.dataset.source]);
$('.leaves').innerHTML='<svg viewBox="0 0 500 560"><g transform="translate(530 125) rotate(25)" fill="currentColor" stroke="none">'+[0,1,2,3,4,5,6].map(j=>'<g transform="rotate('+(j*13-29)+')scale('+(j%2?.89:1.2)+')"><path d="M0 0Q-93 137-305 169Q-120 120 0 0"/>'+Array.from({length:8},(_,i)=>'<ellipse rx="'+(38-i*1.6)+'" ry="'+(8+(i%3)*2.6)+'" transform="translate('+(-48-i*31)+' '+(51+i*26-i*i*1.31)+')rotate('+(i%2?-52:7)+')"/>').join('')+'</g>').join('')+'</g></svg>';
const night=id('night'),space=id('space'),large=id('large'),toast=$('.toast'),hover=$('.deskHint');
let dark=false,mode='',snack,enter=null,closing=false;
function notify(t){
 (space.open?space:document.body).appendChild(toast);toast.textContent=t;toast.classList.add('show');clearTimeout(snack);snack=setTimeout(()=>toast.classList.remove('show'),2300)
}
night.onclick=()=>{dark=!dark;history.replaceState({...history.state,deskNight:dark},'');document.body.classList.toggle('night',dark);night.setAttribute('aria-pressed',dark);night.innerHTML=ico(dark?'sun':'moon')+'<span>'+(dark?'日间':'入夜')+'</span>';if(!$('.print').classList.contains('ready'))$('.print img').src=media[dark?'ngt':'street'];$('meta[name="theme-color"]').content=dark?'#172322':'#f6f1e4'};
all('.copy').forEach(button=>button.onclick=async()=>{
 let address='3584632738@qq.com',ok=false;
 try{await navigator.clipboard.writeText(address);ok=true}catch{}
 if(!ok){let tmp=document.createElement('textarea');tmp.style.cssText='position:fixed;left:0;top:0;width:1px;opacity:0';tmp.value=address;(space.open?space:document.body).append(tmp);tmp.focus();tmp.select();try{ok=document.execCommand('copy')}catch{}tmp.remove();button.focus()}
 notify(ok?'邮箱已复制':'联系邮箱　'+address)
});
for(const obj of all('.object')){
 const d=$('.worktable');
 obj.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||less.matches)return;
  const b=obj.getBoundingClientRect(),r=d.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  obj.style.setProperty('--dx',x*12+'deg');obj.style.setProperty('--dy',-y*12+'deg');obj.style.setProperty('--shine',x*6+'px');
  hover.textContent=({notes:'翻开手记',cam:'拿起相机',mail:'写明信片'})[obj.dataset.open]+' ↗';
  hover.style.left=limit(e.clientX-r.left,0,r.width-60)+'px';hover.style.top=(e.clientY-r.top-8)+'px';hover.classList.add('on')
 });
 obj.addEventListener('pointerleave',()=>{obj.style.cssText='';hover.classList.remove('on')})
}

const shared={$,id,all,btns,group,less,media,large,space,ico,wait,limit,notify,openRoom,mode:()=>mode};
const rooms={notes:'01　 设计手记',cam:'02　 街角相机',mail:'03　 明信片',profile:'肖茵　 /　 个人档案'};
const objects={notes:$('.notebook'),cam:$('.apparatus'),mail:$('.envelope'),profile:id('bioLink')};
const studioPane=window.frameElement?.closest('.sheet-pane');
let boundJournal;
const notebook=()=>boundJournal??=initJournal(shared);
const camera=initCamera(shared);
arrangePapers();
const params=new URLSearchParams(location.search);
if(history.state?.deskNight??(params.has('night')?params.get('night')==='1':studioPane?parent.document.body.classList.contains('evening'):StreetVisit.get().night))night.click();

function moveRoom(n,back=false){
 if(less.matches)return;
 const item=objects[n],panel=id(n),a=item.getBoundingClientRect(),b=panel.getBoundingClientRect();
 const x=a.left+a.width/2-b.left-b.width/2,y=a.top+a.height/2-b.top-b.height/2;
 const posture={
  notes:'rotateZ(-11deg) rotateY(-57deg)',
  cam:'rotateZ(12deg) rotateX(-19deg)',
  mail:'rotateZ(-9deg) rotateX(34deg)',
  profile:'rotateZ(-2deg)'
 }[n];
 const first='translate('+x+'px,'+y+'px) perspective(1100px) '+posture+' scale('+limit(a.width/b.width,.14,.75)+')';
 return panel.animate([{transform:first,opacity:0},{opacity:1,offset:.43},{transform:'none',opacity:1}],
   {direction:back?'reverse':'normal',duration:back?222:n==='notes'?510:425,easing:back?'cubic-bezier(.65,0,.9,.55)':'cubic-bezier(.17,.78,.21,1)'})
}
function openRoom(n,trigger,exposed=false){
 if(closing||camera.locked()||!Object.hasOwn(rooms,n))return;
 const already=space.open;
 if(!already)enter=trigger||objects[n];
 hover.classList.remove('on');
 mode=space.dataset.mode=n;
 if(n==='notes')notebook();
 for(const k of Object.keys(rooms))id(k).hidden=k!==n;
 id('place').textContent=rooms[n];
 if(!already)space.showModal();
 space.scrollTop=0;
 if(n==='cam')camera.aim(dark);
 if(n==='mail'){
   camera.develop(dark);
   if(exposed&&!less.matches)$('.paperpic').animate([
     {filter:'sepia(1) brightness(2.4) opacity(.55)',transform:'translateY(-20%) rotate(-7deg)'},
     {filter:'none',transform:getComputedStyle($('.paperpic')).transform}
   ],{duration:1020,easing:'ease-out'})
 }
 id('return').focus({preventScroll:true});
 if(!already)moveRoom(n);
 else if(!less.matches)id(n).animate([{opacity:.25,translate:exposed?'0 -28px':'0 14px'},{opacity:1,translate:'0'}],{duration:280});
 if(!studioPane)history.replaceState({...history.state,deskRoom:n},'','#'+n)
}
function shut(){
 if(closing||!space.open)return;
 closing=true;
 const anim=moveRoom(mode,true);
 if(anim)anim.finished.then(()=>space.close(),()=>space.close());
 else space.close()
}
all('[data-open]').forEach(b=>b.onclick=()=>openRoom(b.dataset.open,b));
id('return').onclick=id('close').onclick=shut;
space.onscroll=()=>space.classList.toggle('scrolled',space.scrollTop>10);
space.oncancel=e=>{e.preventDefault();shut()};
space.addEventListener('click',e=>{if(e.target===$('.interior')||e.target===space)shut()});
space.onclose=()=>{
 if(mode==='mail'){
   camera.tuck();
   if(!less.matches)$('.print').animate([{translate:'0 34%'},{translate:'0 -14%',offset:.6},{translate:'0 0'}],{duration:640,easing:'ease-out'})
 }
 if(!studioPane){
   const url=new URL(location.href);url.hash='';url.searchParams.delete('experience');
   history.replaceState({...history.state,deskRoom:null},'',url)
 }
 closing=false;mode='';enter?.focus({preventScroll:true});toast.classList.remove('show')
};
document.addEventListener('keydown',e=>{
 if(!space.open||large.open||e.target.matches('input,textarea'))return;
 if(mode==='notes'&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();if(!e.repeat)notebook().turn(e.key==='ArrowRight'?1:-1)
 }
 if(mode==='cam'&&e.code==='Space'&&!e.target.matches('button,a')){e.preventDefault();id('shutter').click()}
});
id('art').onclick=()=>large.classList.toggle('actual');
id('art').onkeydown=e=>{
 if(['Enter',' '].includes(e.key)){e.preventDefault();id('art').click()}
};
large.addEventListener('close',()=>{large.classList.remove('actual');large.scrollTop=large.scrollLeft=0});
id('caption').onfocus=e=>setTimeout(()=>{if(document.activeElement===e.target)e.target.scrollIntoView({block:'center'})},320);
function deepLink(){
 const name=location.hash.slice(1);
 const page=/^note-([1-4])$/.exec(name);
 if(page)notebook().read(+page[1]-1);
 const section=page?'notes':({making:'profile',resume:'profile',entries:'profile',work:'notes',notebook:'notes',card:'mail',camera:'cam'})[name]||name;
 if(new URLSearchParams(location.search).get('experience')==='card'&&!name)openRoom('mail');
 else if(Object.hasOwn(rooms,section))openRoom(section);
 if(name==='making'&&id('making').getBoundingClientRect().top>innerHeight/2)space.scrollTop=space.scrollHeight
}
deepLink();
addEventListener('hashchange',deepLink);
addEventListener('tripaction',e=>{if(e.detail==='card')openRoom('mail')});
if(studioPane)new MutationObserver(()=>{
 if(!studioPane.hidden){
   dispatchEvent(new Event('visitupdate'));
   if(space.open)(mode==='notes'?notebook().goToProject():id('return')).focus({preventScroll:true})
 }
}).observe(studioPane,{attributes:true,attributeFilter:['hidden']});


function arrangePapers(){
 const on=(s,fn)=>$(s).onclick=fn;
 const notes=[['case-coffee-2a3357d3a8.webp','我先并排画出两种分类方式，比较同样的宽度里，视线能不能跟上手指。'],['link-step-order.jpg','我把选中的品类放大，但没有藏起旁边的杯子。这样横滑时，还知道自己从哪里来。'],['zhimu/trial.png','做智眸时，我把反复试算和正式应用分开。手指点下去之前，销售要知道这次让价会改变什么。']];
 let index=0;
 const papers=$('#papers');
 papers.innerHTML=notes.map(([src,desc],i)=>`<button data-note="${i}"><img src="assets/${src}" loading="lazy" alt="${desc}"><span>0${i+1}　 /　 DESIGN NOTES</span></button>`).join('');
 function note(n){index=(n+3)%3;$('#process').textContent=notes[index][1];all('[data-note]').forEach((b,i)=>{b.setAttribute('aria-pressed',index===i);b.style.setProperty('--pile',(i-index+3)%3)})}
 all('[data-note]').forEach((b,i)=>b.onclick=()=>{if(index===i)notebook().enlarge(b.firstChild.getAttribute('src'),b.firstChild.alt);else note(i)});
 on('#prevNote',()=>note(index-1));on('#nextNote',()=>note(index+1));
 on('#scatter',e=>{e.target.textContent=papers.classList.toggle('loose')?'收拢散页':'摊开散页'});note(0);

}
