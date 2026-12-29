(()=>{
 const sun=$('sunDial'),sky=$('skyTrack'),body=document.body;
 const toggle=timeOfDay.onclick;
 let initial=StreetVisit.get().day, current=0,drag=null,frame=0;
 function paint(x){
  current=Math.max(0,Math.min(1,x));
  const t=current,late=t>=.77,warm=Math.sin(Math.PI*t)**2;
  if(late!==body.classList.contains('evening'))toggle();
  sun.style.left=(100*t)+'%';sun.style.top=(5+18*(2*t-1)**2)+'px';
  sun.ariaValueNow=Math.round(t*100);sun.ariaValueText=['上午','午后','日落','夜晚'][late?3:t>.5?2:t>.26?1:0];
  sun.title=sun.ariaValueText+' · 横拖改变光线';
  body.style.setProperty('--warm',warm);
  body.style.setProperty('--shade',Math.min(.42,t*t*.68));
  body.style.setProperty('--sun-x',(1-2*t)*30+'px');
  body.style.setProperty('--sun-dir',t*180+'deg');
 }
 const save=()=>StreetVisit.save({day:current,night:current>=.77});
 timeOfDay.onclick=()=>{paint(current>=.77?0:1);save()};
 paint(params.has('night')&&!initial?1:initial??0);save();
 sun.onpointerdown=e=>{if(e.button||!e.isPrimary)return;e.stopPropagation();drag={x:e.clientX,t:current,id:e.pointerId,width:Math.max(1,sky.clientWidth),next:current};sun.setPointerCapture(e.pointerId)};
 function flush(){
  frame=0;
  if(drag&&drag.next!==current)paint(drag.next);
 }
 sun.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return;
  drag.next=Math.max(0,Math.min(1,drag.t+(e.clientX-drag.x)/drag.width));
  if(!frame)frame=requestAnimationFrame(flush);
 };
 sun.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return;
  cancelAnimationFrame(frame);flush();drag=null;save();
 };
 sun.onpointercancel=sun.onlostpointercapture=e=>{
  if(e.pointerId!==drag?.id)return;
  cancelAnimationFrame(frame);frame=0;paint(drag.t);drag=null;
 };
 sun.onkeydown=e=>{const x={ArrowLeft:current-.1,ArrowRight:current+.1,Home:0,End:1,' ':current>=.77?0:1,Enter:current>=.77?0:1}[e.key];if(x===undefined)return;e.preventDefault();e.stopPropagation();paint(x);save()};
})();