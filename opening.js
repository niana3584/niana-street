// The text and case links are independent of the interactive opening.
(function(){
 const node=document.currentScript, project=node.dataset.project;
 const native=project==='nightcast';
 let failed=false;
 function recover(){
   if(failed)return;failed=true;
   document.documentElement.classList.add('static-opening');
   const stage=document.querySelector(native?'#play':'#story');
   if(stage){stage.inert=true;stage.setAttribute('data-suspended','')}
 }
 const critical=['visit.js','case-reader.js','menu-story.js','film-art.js','cinema-story.js','quote-model.js','quote-story.js','nightcast.js'];
 window.addEventListener('error',e=>{
   const name=(e.target?.src||e.target?.href||e.filename||'').split('/').pop();
   if(name==='security-case.js'){
     document.documentElement.classList.add('static-budget')
   }
   if(critical.includes(name)||name==='quote-story.css'||name==='menu-story.css'||name==='cinema-story.css')recover();
   if(e.target?.tagName==='IMG'){
     if(native&&e.target.closest('#booth,.person,#bell'))recover();
     else if(e.target.closest('#reading,#story')){
       const img=e.target;if(img.parentNode.querySelector('.retryImage'))return;
       const retry=document.createElement('button');
       retry.className='retryImage';retry.textContent='重新加载图片 ↻';
       retry.onclick=event=>{event.stopPropagation();retry.remove();img.src=img.src};
       img.after(retry)
     }
   }
 },true);
 document.addEventListener('DOMContentLoaded',()=>{
  const story=document.getElementById('story');
  if(!native&&!story?.shadowRoot)recover();
  if(!window.StreetProjects)return;
  const {current,adjacent}=StreetProjects;
  if(!current)return;
  const nav=document.createElement('nav');
  nav.className='crossProjects';nav.ariaLabel='继续浏览作品';
  function item(p,dir){
    const link=document.createElement('a');link.href=p.route;
    link.style.setProperty('--project',p.color);
    link.innerHTML='<small>'+dir+'　/　'+p.number+'</small><strong>'+p.short+'</strong>';
    return link
  }
  const list=document.createElement('a');
  list.textContent='作品目录';list.href='journal-edition.html#'+Number(current.number);
  nav.append(item(adjacent(-1),'← 上一件'),list,item(adjacent(1),'下一件 →'));
  const target=native?document.querySelector('#takeaway'):document.getElementById('reading');
  const related=document.querySelector('.next-project');
  if(related)related.hidden=true;
  document.querySelector('.finishRow a[href*="journal-edition"]')?.remove();
  document.querySelector('body>footer a[data-directory]')?.remove();
  if(target)(native?target:document.querySelector('body>main:last-of-type')||target).after(nav)
 })
})();
