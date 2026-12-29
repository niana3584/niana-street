// The story is part of the case's scroll flow, with a private SVG and style scope.
(() => {
 const host=document.querySelector('#story');
 // A direct visit to the studio has no street toolbar above its cases.
 const source=new URLSearchParams(location.search);
 if(window===parent&&source.get('from')==='studio'){
   const href='about.html#note-'+Math.min(4,Math.max(1,Number(source.get('entry'))||1));
   for(const a of document.querySelectorAll('[data-case-back], [data-home], .sig')){
     a.href=href;
     a.setAttribute('aria-label','返回工作室');
     if(a.hasAttribute('data-case-back'))a.textContent='← 返回工作室';
     a.addEventListener('click',e=>{
       if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
       const previous=document.referrer&&new URL(document.referrer);
       if(previous&&previous.origin===location.origin&&previous.pathname.endsWith('/about.html')){
         e.preventDefault();history.back()
       }
     })
   }
 }

 if(!host.hasAttribute("data-native-reader")){
 if(!host.shadowRoot){
   const template=host.querySelector('template');
   host.attachShadow({mode:'open'}).append(template.content);
 }
 const root=host.shadowRoot, reader=document.querySelector('.reading-index');
 const skip=root.querySelector('#readCase');
 skip.onclick=()=>{
   reader.tabIndex=-1;
   reader.focus({preventScroll:true});
   reader.scrollIntoView({behavior:'instant'});
 };
 root.querySelector('#brand').onclick=()=>document.querySelector('[data-home]').click();
 // A dialog inside the shadow tree must consume Esc before the street reader.
 window.addEventListener('keydown',e=>{
   const modal=root.activeElement?.closest('dialog[open]')||root.querySelector('dialog[open]');
   if(modal && e.key==='Escape'){
     e.stopImmediatePropagation();e.preventDefault();modal.close();
   }
 },true);
 // Size the shadow story before resolving a direct read. Leave history restores alone.
 if(location.hash==='#reading' && !['reload','back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type)
    && !(window.frameElement && parent.history.state?.readerPlace)){
   const stop=new AbortController();
   for(const type of ['wheel','pointerdown','keydown','touchstart']){
     addEventListener(type,()=>stop.abort(),{signal:stop.signal,passive:true,once:true});
   }
   addEventListener('load',()=>{
     const align=()=>{
       if(stop.signal.aborted||location.hash!=='#reading')return;
       reader.scrollIntoView({block:'start',behavior:'instant'});
       reader.focus({preventScroll:true});
     };
     align();
     // Recheck once after the shadow layout settles, unless the visitor took over.
     requestAnimationFrame(()=>{align();stop.abort()});
   },{once:true});
 }
 const touch=matchMedia('(pointer:coarse)');
 function hints(){
   const hint=root.querySelector('#viewHint');
   if(hint)hint.textContent=touch.matches?'轻触编号看取景':'点击编号看取景';
   const scroller=root.querySelector('#scrollTip');
   if(scroller)scroller.lastChild.textContent=touch.matches?'上滑，走进海报':'向下滚动，走进海报';
   const enter=root.querySelector('#enter .down + span');
   if(enter)enter.textContent=touch.matches?'上滑，把这杯收进菜单':'向下滚动，把这杯收进菜单';
 }
 hints();touch.addEventListener('change',hints);
 }
 const paneHost=window.frameElement?.closest('.sheet-pane');
 const resume=()=>{
   const paused=document.hidden||!!paneHost?.hidden||document.documentElement.classList.contains('static-opening');
   host.toggleAttribute('data-suspended',paused);
   if(!paused)window.dispatchEvent(new Event('storyresume'));
 };
 document.addEventListener('visibilitychange',resume);
 window.addEventListener('pageshow',resume);
 if(window.frameElement){
   const pane=window.frameElement.closest('.sheet-pane');
   let place=0;
   if(pane){
     // Back removes a street sheet. Forward recreates it in the original history entry.
     // Store the place on that entry only, never on a subsequent fresh case visit.
     const key=JSON.stringify(parent.history.state?.sheetStack);
     const saved=parent.history.state?.readerPlace;
     const restore=saved?.key===key&&saved.y>0;
     let ready=!restore,timer;
     const remember=()=>{
       clearTimeout(timer);
       if(!ready||pane.hidden||!pane.isConnected)return;
       const state=parent.history.state;
       if(key!==JSON.stringify(state?.sheetStack))return;
       try{parent.history.replaceState({...state,readerPlace:{key,y:scrollY}},'')}catch{}
     };
     if(restore)addEventListener('load',()=>{
       requestAnimationFrame(()=>{
         scrollTo({top:saved.y,behavior:'instant'});ready=true;
       });
     },{once:true});
     addEventListener('scroll',()=>{if(!pane.hidden&&ready)place=scrollY;clearTimeout(timer);timer=setTimeout(remember,120)},{passive:true});
     addEventListener('scrollend',remember);
   }
   if(pane)new MutationObserver(()=>{
     host.toggleAttribute('data-suspended',pane.hidden);
     resume();
     if(!pane.hidden&&place>0){
       const y=place;
       requestAnimationFrame(()=>scrollTo({top:y,behavior:'instant'}))
     }
   }).observe(pane,{attributes:true,attributeFilter:['hidden']});
 }
})();
