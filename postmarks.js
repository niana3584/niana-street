// Each stop owns one local key, so repeat visits and parallel tabs are idempotent.
const collectMark = (() => {
 const book=$('stampBook'), plain=$('plainBook'), card=$('postcard');
 const {projects,key,earned,mark}=StreetProjects;
 const stops=projects.map(p=>[p.short,p.stamp,p.color,p.tilt,p.path]);
 const owned=new Set();
 const links=stops.map(([name,label,color,angle,path],i)=>{
  const link=document.createElement('a');
  link.href=projects[i].route+'?from=street';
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
  const n=owned.size,all=n===projects.length,regular=projects.filter(p=>!p.limited).every(p=>owned.has(p.id)),midnight=owned.has('nightcast');
  links.forEach((link,i)=>{
   const marked=owned.has(projects[i].id);
   link.classList.toggle('inked',marked);
   link.querySelector('small').textContent=marked?'已盖章 ↗':projects[i].limited?'午夜限定 ↗':'读案例 ↗';
   link.setAttribute('aria-label',stops[i][0]+(marked?'，已盖章':'，待盖章')+'，阅读案例');
  });
  document.querySelectorAll('.stamp-count').forEach(el=>el.textContent=n+'/'+projects.length);
  book.setAttribute('aria-label','打开街角纪念卡，已有 '+n+' 枚邮戳，共 '+projects.length+' 枚');
  $('postCount').textContent=n+' / '+projects.length+' 枚';
  $('postNote').textContent=all?'四枚邮戳都齐了。去工作室挑一张街景，写下这趟行程。':regular?'还差午夜旅店的一枚。去街角右边，推开那扇酒红色的门。':midnight?'13 号房的钥匙收好了。还有 '+(projects.length-n)+' 枚邮戳等你收集。':'在咖啡店抽签，到影院取票，去智眸拿简报，再走进午夜旅店。读案例也能盖章。';
  $('postTitle').textContent=all?'四站都逛过了':regular?'下一站，午夜旅店':midnight?'午夜限定已解锁':'街角纪念卡';
  $('postcard').classList.toggle('complete',all);
 }
 function restore(){
  try{for(const shop of projects)if(earned(shop.id))owned.add(shop.id)}catch{}
  paint();
 }
 restore();
 window.addEventListener('pageshow',restore);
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
  const i=projects.findIndex(shop=>shop.id===id);
  if(i<0||owned.has(id))return;
  owned.add(id);
  mark(id); // Session memory survives storage restrictions.
  latest=i;
  paint();
 }
 window.addEventListener('caseopened',e=>{
  const shop=projects.find(s=>s.route===e.detail);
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
