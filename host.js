// One optional scene above the existing street or the reader. Never navigate its source.
(()=>{
 const $=s=>document.querySelector(s), home=!!$('#world'), embedded=window!==parent&&!!parent.launchTrip;
 const pages=[];pages[3]='about';
 if(!window.StreetProjects)return;
 const {projects}=StreetProjects;
 const labels=[],themes=[],titles=[];
 labels[3]='翻开街角手记';themes[3]='#855931';titles[3]='翻开立体街景，把这次选择寄给自己。';
 
 for(const p of projects){pages[p.activity]=p.route.slice(0,-5);labels[p.activity]=p.action;titles[p.activity]=p.hint;themes[p.activity]=p.color}
 const me=pages.findIndex(n=>n&&location.pathname.endsWith(n+'.html'));
 let focus,frame,dialog,returnTo,closing=false,next=null;
 const idFor=i=>projects.find(p=>p.activity===i)?.id;
 window.tripStamp=i=>{if(i<3&&home)collectMark(idFor(i))};
 const refresh=()=>{
   dispatchEvent(new Event('visitupdate'));
   if(home)document.querySelectorAll('.sheet-pane:not([hidden]) iframe').forEach(f=>f.contentWindow?.dispatchEvent(new Event('visitupdate')));
 };
 function done(){
   frame?.contentWindow?.releaseScene?.();
   dialog?.close();dialog?.remove();
   dialog=frame=null;closing=false;
   if(focus?.isConnected)focus.focus({preventScroll:true});else $('#tryMap')?.focus({preventScroll:true});
   refresh();
   const run=next;next=null;run?.();
 }
 function exit(i,action){
   if(closing||!dialog)return;
   closing=true;
   if(i!=null)next=()=>{
     const doc=returnTo?.ownerDocument||document,win=doc.defaultView;
     if(win?.location.pathname.endsWith(pages[i]+'.html')){
       if(action)win.dispatchEvent(new CustomEvent('tripaction',{detail:action}));
       return
     }
     const target=pages[i]+'.html'+(action?'?experience='+encodeURIComponent(action):'');
     if(home)openSheet(target);else location.assign(target)
   };
   if(history.state?.inTrip)history.back();else done()
 }
 window.tripExit=exit;
 addEventListener('popstate',e=>{
   if(dialog&&!e.state?.inTrip){e.stopImmediatePropagation();done()}
   else if(!dialog&&e.state?.inTrip){e.stopImmediatePropagation();launch(e.state.inTrip-1,document.activeElement,true)}
 },true);
 function overlay(name){
   dialog=document.createElement('dialog');dialog.id='tripView';dialog.ariaLabel=name;
   document.body.append(dialog);dialog.oncancel=e=>{e.preventDefault();exit()};
   dialog.showModal();
   dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();exit()}})
 }
 function launch(i,source,restored=false){
   if(frame||closing)return;
   if(i>4){if(dialog)exit(i);else if(home)openSheet(pages[i]+'.html');else location.assign(pages[i]+'.html');return}
   if(!dialog){
     focus=returnTo=source;
     if(!restored)history.pushState({...history.state,inTrip:i+1},'');
     overlay(labels[i]||'互动地图')
   }else{dialog.replaceChildren();history.replaceState({...history.state,inTrip:i+1},'')}
   if(i===4){
     dialog.className='tripMap';
     dialog.innerHTML=`<button aria-label="关闭互动地图" class="mapClose">×</button>
     <small>NIANA STREET　 /　 四件作品</small><h2>街角互动地图<span>.</span></h2>
     <p>挑一件小物，看看它会变成什么。</p>
     ${[...projects.map(p=>p.activity),3].map((k,j)=>`<button class="tripStop" style="--ink:${themes[k]}" data-stop="${k}"><i>${k===3?'✳':projects[j].number}</i><span>${labels[k]}<small>${titles[k]}</small></span>↗</button>`).join('')}
     <p>作品集互动提案 · 记录仅留在本次访问</p>`;
     $('.mapClose').onclick=()=>exit();
     $('.mapClose').focus();return
   }
   dialog.className='';dialog.ariaLabel=labels[i];
   frame=document.createElement('iframe');frame.title=labels[i];
   const scene=frame;
   const failed=()=>{
     if(!scene.isConnected||scene!==frame)return;
     dialog.innerHTML='<div class="tripFailure"><p>互动场景暂未载入。</p><button>重新载入</button><a href="'+pages[i]+'.html#reading">直接阅读</a><button>返回</button></div>';
     const [retry,link,back]=dialog.querySelectorAll('button,a');
     retry.onclick=()=>{frame=null;launch(i,focus,true)};
     link.onclick=e=>{e.preventDefault();exit(i)};back.onclick=()=>exit();back.focus()
   };
   const guard=setTimeout(failed,17000);
   scene.onload=()=>{
     clearTimeout(guard);
     if(!scene.contentDocument?.querySelector('dialog[open]'))failed()
   };
   frame.src='encore.html?i='+i;
   dialog.append(frame);frame.focus()
 }
 window.launchTrip=launch;
 document.addEventListener('click',e=>{
   const btn=e.target.closest('[data-stop]');if(!btn||e.detail>1)return;
   if(embedded)parent.launchTrip(+btn.dataset.stop,btn);else launch(+btn.dataset.stop,btn)
 });
 if(home){
   const near=$('#nearAct');
   function bind(){
     // Stop 3 in the activity map is the studio. The inn door is a street interaction.
     const project=projects.find(p=>p.building===active);
     near.hidden=!project||project.id==='nightcast';
     if(near.hidden){delete near.dataset.stop;near.textContent='';return}
     near.dataset.stop=project.activity;
     near.textContent=['转杯选品','掀开影票','拆报价单'][project.activity];
   }
   bind();addEventListener('streetviewchange',bind);
 }else if(me>=0&&!$("#studio")){
   const intro=['一只杯耳，如何指向七种分类？','坐在哪儿，看到的画面有什么不同？','门店监控 · 8 个点位，30 天录像','把这次选择留在纸上。'];
   const row=document.createElement('div');row.className='tripEntry';row.style.setProperty('--trip',themes[me]);
   row.innerHTML=`<span><small>0${me+1}　 /　 ${['肖茵独立设计','肖茵独立设计','门店模拟试算','本次访问'][me]}　·　作品集互动提案</small>${intro[me]}</span><button data-stop="${me}">${labels[me]}　↗</button>`;
   (me===2?$('#interaction .study-head')||$('#budget-title').parentNode:$('main section')).after(row);
   document.querySelectorAll('main a[href^="#"]').forEach(a=>{
    if(me===2)return;
    a.addEventListener('click',e=>{const dest=$(a.hash);if(dest){e.preventDefault();dest.scrollIntoView();history.replaceState(history.state,'',a.hash)}})
   });
 }
})();