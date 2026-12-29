/* Use the same camera state for buttons, gestures and keyboard access. */
const zoomOutput=document.getElementById('zoomLevel');
const zoomIn=document.getElementById('zoomIn');
const zoomOut=document.getElementById('zoomOut');
const sceneGuide=document.getElementById('sceneGuide');
function updateCameraControls(){
 // Free the scene for inspection when the camera leaves its initial framing.
 const turn=(yaw-(active<0?homeYaw:active===3?-20:-7))*Math.PI/180;
 const exploring=zoom>1.05||Math.cos(turn)<.975||Math.abs(pitch-(active<0?homePitch:active===3?-17:-13))>5;
 document.body.classList.toggle('exploring',exploring);
 if(active>=0||pointersInMotion()||zoom!==1||Math.abs(pitch-homePitch)>1||Math.cos(turn)<.999)
  document.body.classList.add('gestures-known');
 const label=Math.round(zoom*100)+'%';
 if(zoomOutput.textContent!==label)zoomOutput.textContent=label;
 if(zoomIn.disabled!==(zoom>=1.65))zoomIn.disabled=zoom>=1.65;
 if(zoomOut.disabled!==(zoom<=.75))zoomOut.disabled=zoom<=.75;
}
function changeZoom(delta){document.body.classList.add('adjust-camera');zoom=Math.max(.75,Math.min(1.65,Number((zoom+delta).toFixed(2))));position();}
zoomIn.onclick=()=>changeZoom(.1);
zoomOut.onclick=()=>changeZoom(-.1);
window.addEventListener('streetcamerachange',updateCameraControls);
function updateStreetGuide(){
 sceneGuide.textContent=active<0?'':shops[active].note;
}
window.addEventListener('streetviewchange',updateStreetGuide);
const gestureHint=document.getElementById('gestureHint');
const touchStreet=matchMedia('(pointer:coarse)');
function gestureText(){
 gestureHint.textContent=touchStreet.matches?'轻点探索 · 拖动旋转 · 双指缩放':'点击建筑 · 拖动旋转 · 滚轮缩放';
}
gestureText();touchStreet.addEventListener('change',gestureText);
document.getElementById('homeMark').onclick=()=>{
 if(simpleRequested)showSimpleView(false);
 overview(true);
 viewport.focus({preventScroll:true});
};
viewport.addEventListener('keydown',event=>{
 if(event.target!==viewport||event.altKey||event.ctrlKey||event.metaKey)return;
 const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[event.key];
 if(delta){document.body.classList.add('adjust-camera');event.preventDefault();yaw+=delta[0];pitch=Math.max(-56,Math.min(-4,pitch+delta[1]));position();}
 else if(['+','=','-','_'].includes(event.key)){event.preventDefault();changeZoom(event.key==='-'||event.key==='_'?-.1:.1);}
 else if(event.key==='Home'){event.preventDefault();overview(true);}
});
for(const button of document.querySelectorAll('footer [data-go]')){
 const building=buildings[Number(button.dataset.go)];
 building.addEventListener('pointerenter',e=>{
  if(active<0&&e.pointerType==='mouse'&&!e.buttons)button.classList.add('on-street');
 });
 const clear=()=>button.classList.remove('on-street');
 building.addEventListener('pointerleave',clear);
 building.addEventListener('focusin',()=>{if(active<0)button.classList.add('on-street')});
 building.addEventListener('focusout',clear);
 window.addEventListener('streetviewchange',clear);
 const show=()=>building.classList.add('is-previewed');
 const hide=()=>building.classList.remove('is-previewed');
 button.addEventListener('pointerenter',show);button.addEventListener('pointerleave',hide);
 button.addEventListener('focus',show);button.addEventListener('blur',hide);
 button.addEventListener('click',hide);
}
updateCameraControls();updateStreetGuide();

/* Keep direct case links available if the spatial enhancement cannot start. */
const browseMode=document.getElementById('browseMode');
let simpleRequested=false;
// The four links remain usable even when the optional street photograph fails.
const retryPhoto=document.createElement('button');
retryPhoto.textContent='街景图未载入 · 重试 ↻';
retryPhoto.hidden=true;
retryPhoto.style.minHeight='44px';
simpleStreet.after(retryPhoto);
simpleStreet.addEventListener('error',()=>{
 simpleStreet.style.display='none';
 retryPhoto.hidden=false;
});
simpleStreet.addEventListener('load',()=>{
 simpleStreet.style.removeProperty('display');
 if(document.activeElement===retryPhoto)document.querySelector('.fallback-links a')?.focus({preventScroll:true});
 retryPhoto.hidden=true;
});
retryPhoto.onclick=()=>{simpleStreet.src=document.body.classList.contains('evening')?'assets/street-four-night.webp':dayStreet};
window.addEventListener('streetviewchange',()=>{
 if(spatial&&active>=0&&simpleRequested)showSimpleView(false);
});
function showSimpleView(simple){
 simpleRequested=simple;
 if(simple)simpleStreet.src=document.body.classList.contains('evening')?'assets/street-four-night.webp':dayStreet;
 if(simple&&active>=0)overview();
 document.body.classList.toggle('simple-view',simple);
 browseMode.querySelector('span').textContent=simple?'探索街区':'简洁浏览';
 browseMode.setAttribute('aria-pressed',String(simple));
 if(simple)document.querySelector('.street-fallback a').focus({preventScroll:true});
 else {position();viewport.focus({preventScroll:true});}
}
browseMode.onclick=()=>showSimpleView(!simpleRequested);
function finishStreetSetup(){
 const supportsScene=window.CSS&&CSS.supports('transform-style','preserve-3d');
 const hasScene=world.querySelectorAll('.building').length===shops.length;
 if(spatial&&supportsScene&&hasScene){
  // Embedded previews can start at zero width. Keep the static links available
  // until layout resolves, then use the real viewport size for the camera.
  let watcher;
  const activate=()=>{
   if(!viewport.clientWidth||viewport.clientHeight<151)return;
   if(watcher)watcher.disconnect();
   window.removeEventListener('resize',activate);
   position();
   document.body.classList.add('street-ready');
   browseMode.hidden=false;
  };
  if('ResizeObserver' in window){
   watcher=new ResizeObserver(activate);
   watcher.observe(viewport);
  }
  window.addEventListener('resize',activate);
  activate();
 }else{
  document.body.classList.add('simple-view');
  simpleStreet.src=document.body.classList.contains('evening')?'assets/street-four-night.webp':dayStreet;
  document.querySelectorAll('.view-tools,footer [data-go]').forEach(el=>{el.hidden=true});
 }
 syncUI();
 if(spatial&&new URL(location.href).searchParams.get('mode')==='read')showSimpleView(true);
 const shared=new URL(location.href).searchParams.get('page');
 if(shared&&!sheetTargets().length){
  let dest;try{dest=new URL(shared,location.href)}catch(error){return}
  const name=dest.pathname.split('/').pop();
  if(!docs[name])return;
  const base=new URL(location.href);base.searchParams.delete('page');
  safeReplaceState(appState(),'',base.href);
  openSheet(name+dest.search+dest.hash);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',finishStreetSetup,{once:true});
else finishStreetSetup();

const poster=document.getElementById('latePoster');
function allowPoster(){poster.tabIndex=active===1?0:-1}
allowPoster();addEventListener('streetviewchange',allowPoster);

// One document hint per visit, only after deliberate interest in an entrance.
// No iframe is created, so a hint never executes a case or awards a stamp.
if(window.StreetProjects && !navigator.connection?.saveData &&
   (!navigator.connection?.effectiveType || navigator.connection.effectiveType==='4g') &&
   (navigator.deviceMemory||4)>=4 && document.createElement('link').relList.supports?.('prefetch')){
 let timer,prepared=false;
 function prepare(e){
  if(prepared||document.hidden||e.pointerType==='touch')return;
  const link=e.target.closest('a[href]');
  if(!link||link.origin!==location.origin||link.contains(e.relatedTarget)||!StreetProjects.projects.some(p=>link.pathname.endsWith('/'+p.route)))return;
  const cancel=()=>clearTimeout(timer);
  cancel();
  timer=setTimeout(()=>{
   if(prepared||document.hidden||!link.isConnected||(!link.matches(':hover,:focus-visible'))||sheetTargets().length)return;
   const hint=document.createElement('link');
   hint.rel='prefetch';hint.href=link.href.split('#')[0];hint.fetchPriority='low';
   prepared=true;document.head.append(hint);
  },280);
  link.addEventListener(e.type==='focusin'?'blur':'pointerleave',cancel,{once:true});
 }
 document.addEventListener('pointerover',prepare);
 document.addEventListener('focusin',prepare);
}

// Static daylight materials use hex colour stops. Keep textured surfaces,
// switchable lamps and translucent glazing on the original rendering path.
function shadeMobileBlocks(){
 if(!matchMedia('(pointer:coarse), (max-width:850px)').matches)return;
 const palette=new Map(), faces=[];
 for(const block of world.querySelectorAll('.model-block:not(.lamp,.window-glass,.coffee-interior,.foundation,.sidewalk,.asphalt,.far-curb,.skylight,.awning,.cinema-cap,.brass,.marquee,.timber)')){
  const material=getComputedStyle(block).getPropertyValue('--material').trim();
  if(!/#[\da-f]{6}\b/i.test(material)||/url\(|var\(|transparent|rgba?\(/i.test(material))continue;
  if(!palette.has(material)){
   const shade=factor=>material.replace(/#([\da-f]{6})\b/gi,(_,hex)=>
    '#'+hex.match(/../g).map(pair=>Math.min(255,Math.round(parseInt(pair,16)*factor)).toString(16).padStart(2,'0')).join(''));
   palette.set(material,[shade(.8),shade(.9),shade(1.08)]);
  }
  faces.push([block,palette.get(material)]);
 }
 // Batch reads above and writes below to avoid repeated style calculation.
 for(const [block,[dim,soft,bright]] of faces){
  block.style.setProperty('--dim-side',dim);
  block.style.setProperty('--soft-side',soft);
  block.style.setProperty('--sun-top',bright);
  block.classList.add('sunlit');
 }
}
shadeMobileBlocks();
