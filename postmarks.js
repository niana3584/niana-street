// Each stop owns one local key, so repeat visits and parallel tabs are idempotent.
const collectMark = (() => {
 const book=$('stampBook'), plain=$('plainBook'), card=$('postcard');
 const stops=[
  ['零刻咖啡','LINK COFFEE','#a4442f',-10,
   'M29 49h36v6q0 16-18 16T29 55ZM65 51h4a6 6 0 0 1 0 12h-6M24 74h48M39 44c5-5-5-6 0-12m8 12c5-5-5-6 0-15m8 15c5-5-5-6 0-12'],
  ['如影随心','CINEMA','#326655',7,
   'M26 36h48v10a6 6 0 0 0 0 12v10H26V58a6 6 0 0 0 0-12ZM61 36v5m0 5v4m0 5v4m0 5v4M45 42l3 7 7 1-5 5 1 7-6-4-7 4 2-7-6-5 8-1Z'],
  ['智眸报价','ZHIMU','#435e79',-6,
   'M24 69h52M29 69V38h42v31M26 38v-6h48v6M29 52h42M43 38v14m14-14v14M36 69V58h10v11M53 59h12m-12 5h8']
 ];
 const key=id=>'niana.street.postmark.v1.'+id;
 const owned=new Set();
 const links=stops.map(([name,label,color,angle,path],i)=>{
  const link=document.createElement('a');
  link.href=shops[i].url+'.html?from=street';
  link.style.setProperty('--ink',color);
  link.style.setProperty('--tilt',angle+'deg');
  link.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">
   <defs><path id="arc${i}" d="M13 50a37 37 0 1 1 74 0"/></defs>
   <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="32" stroke-width="1.4"/><path d="${path}"/>
   </g>
   <g fill="currentColor" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="10">
    <text letter-spacing="1.5"><textPath href="#arc${i}" startOffset="50%">${label}</textPath></text>
    <text x="50" y="93" letter-spacing="1">Nº 0${i+1}</text>
    <circle cx="10" cy="50" r="2"/><circle cx="90" cy="50" r="2"/>
   </g></svg><b>${name}</b><small></small>`;
  $('postStops').append(link);
  return link;
 });
 function paint(){
  const n=owned.size;
  links.forEach((link,i)=>{
   const marked=owned.has(shops[i].id);
   link.classList.toggle('inked',marked);
   link.querySelector('small').textContent=marked?'已盖章 ↗':'读案例 ↗';
   link.setAttribute('aria-label',stops[i][0]+(marked?'，已盖章':'，待盖章')+'，阅读案例');
  });
  document.querySelectorAll('.stamp-count').forEach(el=>el.textContent=n+'/3');
  book.setAttribute('aria-label','打开街角纪念卡，已有 '+n+' 枚邮戳，共 3 枚');
  $('postCount').textContent=n+' / 3 枚';
  $('postNote').textContent=n===3?'谢谢你来我的街角走了走。希望下一段设计故事，有机会和你一起完成。':'在店里抽签、取票、取简报，或直接阅读案例，都能留下对应的邮戳。';
  $('postTitle').textContent=n===3?'三站都逛过了':'街角纪念卡';
 }
 function restore(){
  try{for(const shop of shops)if(localStorage.getItem(key(shop.id))==='1')owned.add(shop.id)}catch{}
  paint();
 }
 restore();
 window.addEventListener('storage',e=>{if(e.key?.startsWith(key('')))restore()});
 const original=book.querySelector('.street-stamp');
 let latest=-1, resetTimer;
 function imprint(i){
  clearTimeout(resetTimer);
  const seal=links[i].querySelector('svg').cloneNode(true);
  seal.classList.add('street-stamp');
  seal.setAttribute('viewBox','0 0 121 100');
  seal.querySelector('defs path').id='recentArc';
  seal.querySelector('textPath').setAttribute('href','#recentArc');
  seal.style.setProperty('--recent',stops[i][2]);
  book.querySelector('.street-stamp').replaceWith(seal);
  resetTimer=setTimeout(()=>seal.replaceWith(original),2600);
 }
 function showMark(){
  if(latest<0||active!==-1||frames.length||card.open)return;
  const i=latest;
  latest=-1;
  const target=document.body.classList.contains('simple-view')?plain:book;
  $('markStatus').textContent=stops[i][0]+'已盖章，已收集 '+owned.size+' 枚邮戳';
  if(target===book&&!reducedMotion.matches)imprint(i);
  if(!reducedMotion.matches&&target.animate){
   target.animate([{transform:'scale(1.22) rotate(-7deg)',opacity:.35},{transform:'scale(.93)',opacity:1,offset:.62},{transform:'scale(1)',opacity:1}],{delay:170,duration:410,easing:'ease-out'});
  }
 }
 function collect(id){
  const i=shops.findIndex(shop=>shop.id===id);
  if(i<0||owned.has(id))return;
  owned.add(id);
  try{localStorage.setItem(key(id),'1')}catch{} // Session memory survives storage restrictions.
  latest=i;
  paint();
 }
 window.addEventListener('caseopened',e=>{
  const shop=shops.find(s=>s.url+'.html'===e.detail);
  if(shop)collect(shop.id);
 });
 window.addEventListener('streetviewchange',showMark);
 window.addEventListener('streetreturn',showMark);
 for(const trigger of [book,plain]){
  trigger.hidden=false;
  trigger.onclick=()=>{restore();card.showModal();document.body.classList.add("card-open");card.scrollTop=0};
 }
 card.addEventListener('close',()=>document.body.classList.remove('card-open'));
 $('foldCard').onclick=()=>card.close();
 card.addEventListener('click',e=>{
  if(e.target.closest('a'))card.close();
  if(e.target!==card)return;
  const r=card.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)card.close();
 });
 return collect;
})();
