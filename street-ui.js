/* Use the same camera state for buttons, gestures and keyboard access. */
const zoomOutput=document.getElementById('zoomLevel');
const zoomIn=document.getElementById('zoomIn');
const zoomOut=document.getElementById('zoomOut');
const sceneGuide=document.getElementById('sceneGuide');
function updateCameraControls(){
 zoomOutput.textContent=Math.round(zoom*100)+'%';
 zoomIn.disabled=zoom>=1.65;zoomOut.disabled=zoom<=.75;
}
function changeZoom(delta){zoom=Math.max(.75,Math.min(1.65,Number((zoom+delta).toFixed(2))));position();}
zoomIn.onclick=()=>changeZoom(.1);
zoomOut.onclick=()=>changeZoom(-.1);
window.addEventListener('streetcamerachange',updateCameraControls);
function updateStreetGuide(){
 sceneGuide.textContent=active<0?'选择一座建筑，走近一个设计故事。':shops[active].note;
}
window.addEventListener('streetviewchange',updateStreetGuide);
const gestureHint=document.querySelector('footer>span');
gestureHint.textContent='点建筑进入 · 拖动环绕';
viewport.addEventListener('keydown',event=>{
 if(event.target!==viewport||event.altKey||event.ctrlKey||event.metaKey)return;
 const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[event.key];
 if(delta){event.preventDefault();yaw+=delta[0];pitch=Math.max(-56,Math.min(-4,pitch+delta[1]));position();}
 else if(['+','=','-','_'].includes(event.key)){event.preventDefault();changeZoom(event.key==='-'||event.key==='_'?-.1:.1);}
 else if(event.key==='Home'){event.preventDefault();overview(true);}
});
for(const button of document.querySelectorAll('footer [data-go]')){
 const building=world.querySelectorAll('.building')[Number(button.dataset.go)];
 const show=()=>building.classList.add('is-previewed');
 const hide=()=>building.classList.remove('is-previewed');
 button.addEventListener('pointerenter',show);button.addEventListener('pointerleave',hide);
 button.addEventListener('focus',show);button.addEventListener('blur',hide);
 button.addEventListener('click',hide);
}
updateCameraControls();updateStreetGuide();

requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('street-ready')));
