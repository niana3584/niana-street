// Extend the original chapters without replacing their material or the embedded app.
(()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const {items,cats,get,save,pick,playing,programme,allowed,selectFilm,seatName,taken}=StreetVisit;
const page=document.body.dataset.case, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const at=s=>$(s)?.scrollIntoView({block:'start',behavior:'instant'});
const update=fn=>{fn();addEventListener('visitupdate',fn)};
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
const on=(s,fn)=>$(s).onclick=fn;
function gesture(el,start,move,end){
 let grip;
 el.onpointerdown=e=>{
  if(e.button||!e.isPrimary)return;
  grip={x:e.clientX,y:e.clientY,id:e.pointerId};start(grip,e);
  el.setPointerCapture(e.pointerId)
 };
 el.onpointermove=e=>{if(grip?.id===e.pointerId)move(grip,e)};
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
  if(grip?.id!==e.pointerId)return;
  const g=grip;grip=null;end(g,e.type!=='pointerup',e)
 }
}
function inspect(img){
 const opener=document.activeElement, lens=document.createElement('dialog');
 lens.className='tripLens';lens.ariaLabel=img.alt;
 const copy=img.cloneNode();copy.removeAttribute('id');copy.removeAttribute('style');copy.loading='eager';
 lens.innerHTML='<button aria-label="关闭原图">关闭 ×</button>';lens.append(copy);
 document.body.append(lens);lens.showModal();
 lens.onclick=e=>{if(e.target===copy)copy.classList.toggle('actual');else lens.close()};
 lens.onclose=()=>{lens.remove();opener?.focus({preventScroll:true})}
}
function inspectable(img){
 img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','放大'+img.alt);
 img.onclick=()=>inspect(img);
 img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();inspect(img)}}
}
function add(before,markup){$(before).insertAdjacentHTML('beforebegin',markup)}
let actions={};
if(page==='cafe'){
 all('main img').forEach(inspectable);
 const source={latte:'a05c0400ad',iced:'f2f58580f6',black:'08947ded5a',pine:'1cb130c549',mocha:'012583c564',aff:'2dc2c3a708'};
 const photo=id=>'assets/coffee-'+source[items[id].img]+'.webp';
 const book=Object.keys(items);
 add('#experience',`<section class="tripStudy cafeStudy" id="clash">
 <div class="storyCopy"><small class="notation">LINK COFFEE　 /　 找口味</small>
 <h2>奶香浓郁，<br>还要清爽轻盈？</h2>
 <p>我把偏好拆成奶感和口感。两项加在一起找不到饮品时，我想先告诉你，放宽哪一项能多出哪些选择。</p>
 <div class="tripTools"><button id="pour">＋ 加奶</button><button id="feel" aria-pressed="true">清爽轻盈</button></div>
 <div id="match" role="status"></div><div class="tripTools" id="loosen"><button id="noMilk">放宽奶感</button><button id="noFeel">放宽口感</button></div>
 </div><div class="tasteLab"><div class="tripTools"><button id="round" aria-pressed="true">风味转盘</button><button id="flat" aria-pressed="false">平铺对照</button></div>
 <div id="flavour" tabindex="0" role="group" aria-label="转动或用左右键选择饮品">
 ${book.map((id,i)=>`<button data-drink="${id}" style="--index:${i}" aria-label="${items[id].name}"><img src="${photo(id)}" alt=""><small>${items[id].name}</small></button>`).join('')}
 <div id="cupNow"><img alt=""><b></b><span></span></div></div>
 <div class="tripTools"><button id="prevCup" aria-label="上一杯">←</button><button id="chooseCup"></button><button id="nextCup" aria-label="下一杯">→</button></div></div>
 </section>`);
 add('#experience',`<section class="tripStudy cafeStudy" id="curve">
 <div class="storyCopy"><small class="notation">LINK COFFEE　 /　 逛菜单</small>
 <h2>选好口味，<br>再看看同类。</h2><p>上面的菜单只露出相邻几杯。这里把七类都摊开，让你核对同一类里的配方，再带进点单原型。</p>
 <div class="tripTools"><button aria-pressed="true" id="bend">弧形导航</button><button aria-pressed="false" id="straight">等宽排列</button></div></div>
 <div class="categoryLab"><div id="curveMenu">${cats.map((c,i)=>`<button data-cat="${i}"><img alt="" src="${photo(c.ids[0])}">${c.name}</button>`).join('')}</div><div class="tripTools" id="choices"></div>
 <button class="solid" id="takeCup"></button></div></section>`);
 const wheel=$('#flavour');
 const publish=(id,cat)=>{
   pick(id,cat);
   dispatchEvent(new Event('cupchange'));
 };
 let milk=false,feel=true,idx=0,spin=0;
 const fits=id=>(!milk||items[id].milk.includes(milk))&&(!feel||items[id].feel.includes('清爽轻盈'));
 function showCup(){
   const id=book[idx],it=items[id];
   $('#cupNow img').src=photo(id);$('#cupNow b').textContent=it.name;$('#cupNow span').textContent=it.milk.at(-1)+' · '+it.feel[0];
   $('#chooseCup').textContent=(fits(id)?'选择':'忽略偏好，选')+it.name+'　¥'+it.price;
   wheel.style.setProperty('--spin',spin);
   all('[data-drink]').forEach(b=>{pressed(b,id===b.dataset.drink);b.classList.toggle('muted',!fits(b.dataset.drink))});
   $('#pour').textContent=milk?'已加奶 · '+milk:'＋ 加奶';pressed($('#pour'),!!milk);pressed($('#feel'),feel);
   pressed($('#lightMilk'),milk==='轻乳脂感');
   const matches=book.filter(fits);
   $('#match').textContent=matches.length?'符合偏好的 '+matches.length+' 杯 · '+matches.slice(0,3).map(i=>items[i].name).join('、')+(matches.length>3?'…':''):'没有同时符合的饮品。'+milk+'的配方里，没有标记为清爽轻盈的选项。';
   $('#loosen').hidden=!!matches.length;
 }
 function turn(n){spin=Math.round(n);idx=((spin%12)+12)%12;showCup()}
 function filter(){
   const match=book.findIndex(fits);
   if(!fits(book[idx]) && match>=0)turn(match);
   else showCup();
   if(!get().cup)curve()
 }
 // Hold to pour, or use the discrete milk settings.
 const button=$('#pour');
 button.insertAdjacentHTML('afterend','<button id="lightMilk">轻乳脂感</button>');
 $('#match').insertAdjacentHTML('beforebegin','<canvas width="560" height="680" id="pourCanvas" aria-hidden="true" hidden></canvas><small class="pourHint">按住加奶，松开定量。轻点可直接切换浓郁奶感。</small>');
 const liquid=$('#pourCanvas').getContext('2d'),less=()=>reduced.matches;
 function illustrate(value,tick,flow){
 const g=liquid,pi=Math.PI,pi2=pi*2;
 const shade=(...colors)=>'rgb('+colors.map((a,i)=>Math.round(a[0]+(a[1]-a[0])*value)).join(',')+')';
 const grad=(from,to,list,y=false)=>{let m=y?g.createLinearGradient(0,from,0,to):g.createLinearGradient(from,0,to,0);list.forEach(([i,c])=>m.addColorStop(i,c));return m};
 const oval=(x,y,w,h,paint,stroke,line=1)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,pi2);if(paint){g.fillStyle=paint;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=line;g.stroke()}};
 const path=(d,paint,line,width)=>{let p=new Path2D(d);if(paint){g.fillStyle=paint;g.fill(p)}if(line){g.lineWidth=width;g.strokeStyle=line;g.stroke(p)}return p};
 g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,280,340);
 const y=206-85*value,phase=less()?0:tick*.0055;
 const glass='M43 104 C46 159 54 261 63 292 Q68 316 140 317 Q212 316 217 292 C226 226 234 152 237 104 Q234 79 140 77 Q47 79 43 104 Z';
 const glassFill=grad(43,236,[[0,'#89471a8a'],[.03,'#fff8ed96'],[.14,'#f4e1ba86'],[.24,'#fffefbfa'],[.42,'#fff4db8e'],[.8,'#f3d8ac9f'],[.95,'#fffce9'],[1,'#aa622887']]);
 oval(145,311,79,12,'#622a1229');oval(140,298,75,14,'#a968343a');path(glass,glassFill,'#be916374',1.65);
 oval(140,105,96,27,'#f1d5a654','#fffdf7',2.8);
 const inner='M48 105 Q55 203 66 286 Q70 304 140 305 Q210 304 214 286 Q225 203 232 105Z';
 const chocolate=shade([68,196],[24,133],[9,75]),edge=shade([107,231],[39,181],[9,123]);
 g.save();g.clip(new Path2D(inner));
 g.fillStyle=grad(y,303,[[0,edge],[.12,chocolate],[.8,shade([53,169],[20,102],[8,56])],[1,edge]],true);g.fillRect(40,y,200,194);
 if(value>.01){
  g.save();g.beginPath();g.rect(45,y,190,203);g.clip();
  for(let i=0;i<13;i++){
   let sign=i%2?-1:1,dx=sign*(18+i*4.3+6*Math.sin(phase*1.16+i*.4)),j=y+(303-y)*(.26+.75*i/13);
   g.fillStyle='rgba(255,235,193,'+(.038+.14*Math.sin(value*Math.PI*.96))+')';
   g.beginPath();g.moveTo(141,y-4);g.bezierCurveTo(110+18*Math.sin(phase+i*.7),y+65,141+dx*1.87,j-36,141+dx*.86,j+8);g.bezierCurveTo(147+dx*.4,j+39,165+dx*.93,j-12,138,y);g.fill()
  }
  g.restore();
 }
 const width=81+value*9;
 oval(140,y,width,21,edge,'#e6b37a',2);
 oval(140,y+2,width-4,18,shade([92,227],[41,178],[14,122]));
 for(let i=0;i<64;i++){const a=i*6.283/64;oval(140+Math.cos(a)*(width-7-(i%8)*.75),y+Math.sin(a)*(18-i%4),.6+(i%4)*.49,.5+(i%5)*.3,'#fff5d99c')}
 if(value>.01){
   for(let i=0;i<4;i++){let r=((i+phase*.8)%4);oval(140+Math.sin(phase)*2,y,15*r,4*r,null,'rgba(255,248,227,'+(1-r/4)*.71+')',1.95)}
   oval(140,y,14+7*value,5,'#fff6db');
 }
 const shine=grad(46,235,[[0,'#0003'],[.06,'#fff1'],[.14,'#ffdfae4d'],[.34,'#fffaeb00'],[.84,'#2a080021'],[.96,'#fff9cd45'],[.99,'#78310055']]);g.fillStyle=shine;g.fillRect(40,100,196,205);
 g.restore();
 path('M55 112Q60 199 74 281M67 121l6 60',null,'#fff8df82',3);path('M220 117Q215 195 202 277',null,'#fffde825',9);
 oval(140,104,96,27,null,'#fffcf0',2.5);oval(140,103,98,29,null,'#a472524e',1.2);
 if(flow&&value<1){
  g.save();g.lineCap='round';
  const s=2*Math.sin(phase*1.33);
  path('M178 19Q'+(136+s)+' 38 140 '+y,null,'#dbaa7466',11);path('M178 19Q'+(136+s)+' 38 140 '+y,null,'#fff9e5',8);
  path('M177 15Q185 9 203 12Q210 -1 233 4L268 16Q275 19 269 30L257 55Q253 62 246 59L201 38Q196 35 194 24L179 22Z',grad(182,268,[[0,'#ac937b'],[.16,'#ece0cd'],[.29,'#fffbf6'],[.42,'#e4cdad'],[.69,'#fff8e4'],[.98,'#9e8974']]),'#8f6b456b',1);
  path('M180 18Q193 10 202 16L197 20Z','#fff6db');path('M209 8Q209 12 201 20Q198 26 200 33M260 14Q264 27 247 58',null,'#9e785451',1);
  path('M216 16L248 28M214 21L246 33',null,'#fffdfa90',2);g.restore()
 }
 g.textAlign='center';g.fillStyle='#fff5da';g.font='italic bold 28px Georgia';g.fillText('Link.',140,253);
 g.font='10px Georgia';g.fillText('C O F F E E',140,270);
}
 let brew,animation,hide,mute=0;
 function pour(v,flow=false){
  const next=v<.24?false:v<.68?'轻乳脂感':'奶香浓郁';
  if(milk!==next){milk=next;filter()}
  clearTimeout(hide);liquid.canvas.hidden=false;illustrate(v,performance.now(),flow);
  if(!flow)hide=setTimeout(()=>liquid.canvas.hidden=true,900)
 }
 function stopPour(cancel){
  if(!brew)return;
  const elapsed=performance.now()-brew.time;
  cancelAnimationFrame(animation);
  pour(cancel?brew.saved:elapsed<240?(brew.saved===1?0:1):Math.min(1,elapsed/1450));
  brew=null;mute=performance.now()+380
 }
 button.onpointerdown=e=>{
  if(e.button||!e.isPrimary)return;
  button.setPointerCapture(e.pointerId);brew={saved:milk==='奶香浓郁'?1:milk ? .5 : 0,time:performance.now()};
  function tick(){if(!brew)return;const v=Math.min(1,(performance.now()-brew.time)/1450);if(v>.16)pour(v,!less());if(v<1)animation=requestAnimationFrame(tick)}
  tick()
 };
 button.onpointerup=()=>stopPour(false);button.onlostpointercapture=button.onpointercancel=()=>stopPour(true);
 button.oncontextmenu=e=>e.preventDefault();
 addEventListener('blur',()=>stopPour(true));
 on('#pour',e=>{if(!e.detail||performance.now()>mute)pour(milk==='奶香浓郁'?0:1)});
 on('#lightMilk',()=>pour(milk==='轻乳脂感'?0:.5));
 on('#feel',()=>{feel=!feel;filter()});
 on('#noMilk',()=>{milk=false;liquid.canvas.hidden=true;filter()});on('#noFeel',()=>{feel=false;filter()});
 for(const s of ['round','flat'])on('#'+s,()=>{wheel.classList.toggle('isGrid',s==='flat');pressed($('#flat'),s==='flat');pressed($('#round'),s==='round')});
 on('#prevCup',()=>turn(spin-1));on('#nextCup',()=>turn(spin+1));
 wheel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(spin+(e.key==='ArrowRight'?1:-1))}};
 const ang=e=>{let r=wheel.getBoundingClientRect();return Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)};
 gesture(wheel,(g,e)=>{g.angle=ang(e);g.start=spin;g.drink=e.target.closest('[data-drink]')?.dataset.drink},
 (g,e)=>{if(wheel.classList.contains('isGrid'))return;
   const d=ang(e)-g.angle;if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>5)g.moved=true;
   if(g.moved)wheel.style.setProperty('--spin',g.value=g.start-Math.atan2(Math.sin(d),Math.cos(d))*6/Math.PI)
 },(g,cancel)=>{if(cancel)turn(g.start);else if(g.moved)turn(g.value);else if(g.drink)turn(book.indexOf(g.drink))});
 all('[data-drink]').forEach(b=>b.onclick=e=>{if(!e.detail)turn(book.indexOf(b.dataset.drink))});
 function curve(){
   const {cup=book[idx],cat=2}=get();
   $('#takeCup').dataset.drinkId=cup;
   all('[data-cat]').forEach((b,i)=>{const d=(i-cat+10)%7-3;b.style.order=d+3;b.style.setProperty('--d',Math.abs(d));pressed(b,i===cat)});
   $('#choices').innerHTML=cats[cat].ids.map(id=>`<button data-choice="${id}" aria-pressed="${id===cup}">${items[id].name}</button>`).join('');
   all('[data-choice]').forEach(b=>b.onclick=()=>{publish(b.dataset.choice,cat);curve();$('[data-choice="'+b.dataset.choice+'"]').focus({preventScroll:true})});
   $('#takeCup').textContent='点这杯 · '+items[cup].name+'　¥'+items[cup].price+' ↗';
 }
 update(()=>{
   const selected=book.indexOf(get().cup);
   if(selected<0)filter();
   else {turn(selected);curve()}
 });
 all('[data-cat]').forEach((b,i)=>b.onclick=()=>{publish(cats[i].ids[0],i);curve()});
 for(const s of ['bend','straight'])on('#'+s,()=>{$('#curveMenu').classList.toggle('straight',s==='straight');pressed($('#bend'),s==='bend');pressed($('#straight'),s==='straight')});
 on('#chooseCup',()=>{publish(book[idx]);curve();at('#curve')});
 const steps=['home','order','taste','conflict','detail','bag','done'],captions=['首页与快捷入口','按品类点单','从口味找','处理偏好冲突','核对规格','修改购物袋','模拟结算'];
 const frame=$('#demo');let pending=false;
 frame.insertAdjacentHTML('afterend',`<div class="tripStudy backup" id="linkBackup"><small>本地静态步骤 · 原型准备中</small><img loading="lazy" src="assets/link-step-home.jpg" alt="点单步骤"><div class="tripTools"><button id="beforeStep">←</button><span id="stepText"></span><button id="afterStep">→</button></div></div>`);
 let step=0;
 function showStep(delta){step=(step+delta+7)%7;$('#linkBackup img').src='assets/link-step-'+steps[step]+'.jpg';$('#stepText').textContent=(step+1)+'/7 '+captions[step]}
 showStep(0);on('#beforeStep',()=>showStep(-1));on('#afterStep',()=>showStep(1));inspectable($('#linkBackup img'));
 const ready=()=>{try{return !!frame.contentDocument&&typeof frame.contentWindow.openDetail==='function'}catch{return false}};
 function connect(){
  const ok=ready();$('#linkBackup').hidden=ok;frame.style.visibility=ok?'':'hidden';
  if(!ok){$('#linkBackup small').textContent='原型暂未就绪 · 可浏览本地步骤';return}
  if(pending){
   pending=false;
   $('[data-page="order"]').click();frame.contentWindow.openDetail(get().cup||'latte');
  }
 }
 frame.addEventListener('load',connect);frame.addEventListener('error',connect);connect();
 function order(){if(!get().cup)publish($('#takeCup').dataset.drinkId,2);pending=true;frame.loading='eager';connect();at('#experience')}
 on('#takeCup',order);
 addEventListener('cuporder',order);
 addEventListener('cupchange',()=>{
   const n=book.indexOf(get().cup);
   if(n!==-1){turn(n);curve()}
 });
 addEventListener('storage',e=>{
   if(e.key!=='niana.visit.2')return;
   const prev=JSON.parse(e.oldValue||'{}'), next=get();
   if(next.cup!==prev.cup||next.cat!==prev.cat)dispatchEvent(new Event('cupchange'));
 });actions={order,curve:()=>at('#curve')};
}

if(page==='film'){
 all('main img').forEach(inspectable);
 const notify=()=>dispatchEvent(new Event('filmchoice'));
 const keys=['居家选片','影院订票','观影之后'];
 const branches=[['在家看','心情 / 时长','影片详情','观看方式'],['去影院','散场时间','场次 / 选座','核对票面'],['我的票根','放映画面','影片 / 座位','保存图片']];
 add('#watch',`<section class="tripStudy filmStudy" id="architecture">
 <div class="storyCopy"><small class="notation">NIANA PICTURES　 /　 信息架构</small>
 <h2>同样是今晚，<br>先问的问题却不同。</h2>
 <p>在家，我把心情放在片名之前。出门看电影，我先让人排除赶不上末班车的场次。两条路最后都能回到自己的观影记录。</p></div>
 <div class="routes">${branches.map((arr,i)=>`<button data-path="${i}"><b>0${i+1}　${keys[i]}</b><span>${arr.join('　→　')}</span></button>`).join('')}</div></section>`);
 $('main').insertAdjacentHTML('beforeend',`<section class="tripStudy filmStudy" id="sofa">
 <div class="storyCopy"><small class="notation">01　/　居家 · 虚构片单与交互提案</small><h2>想给电影留多久？</h2>
 <p>拖动胶片挑片。心情和空闲时间都合适，再把这部片留到今晚。</p>
 <div class="tripTools"><button data-mood="0">放松一下</button><button data-mood="1">静静想想</button><button id="timeLimit">只看 100 分钟内</button></div></div>
 <div class="reelBox"><div id="reel"><small></small><b></b><span></span></div><input id="scrub" type="range" min="0" max="1" aria-label="拨动胶片选片"><button id="homePick"></button><button id="startLounge">到客厅放映 ↗</button></div>
 </section>
 <section class="tripStudy filmStudy" id="outing">
 <div class="storyCopy"><small class="notation">02　/　影院 · 模拟场次</small><h2>散场后，<br>还赶得上末班车吗？</h2>
 <p>我用线段表示一场电影占用的时间。把最晚散场时间往前移，不合适的场次会留在原位，方便比较。</p>
 <label for="lastTime">最晚散场　<output id="deadline"></output></label><input id="lastTime" type="range" min="1200" max="1350" step="1">
 </div><div id="timeline"></div><div class="tripTools" hidden id="noShows"><button id="relaxTime">放宽到 20:14</button><button id="goLounge">改在家看 ↗</button></div></section>
 <section class="tripStudy filmStudy" id="seatcase">
 <div class="auditorium"><div class="screenLine">银　幕</div><div id="seatRows"></div><small>空座　 /　实心为试坐　 /　× 已售</small></div>
 <div class="storyCopy"><small class="notation">03　/　核对场次</small><h2>最后一眼，核对什么？</h2><p>换座时保留片名、场次和影厅。我想让人看着同一张票走进放映厅，再用座位视角比较远近。</p>
 <p id="seatText" role="status"></p><div class="tripTools"><button class="solid" id="startShow">进影厅试坐 ↗</button><button data-stop="1" id="toFilm">掀开这张票 ↗</button></div>
 </div></section>
 <section class="tripStudy filmStudy" id="archivefilm"><div class="storyCopy"><small class="notation">04　/　票根</small><h2>留下那一帧。</h2><p>印下画面后，可以在票面保存图片。片单、座位和场次仅作作品集演示。</p></div><div id="archive"></div></section>`);
 const paths=all('#watch .choices button'),clock=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0'),minutes=t=>+t.slice(0,2)*60 + +t.slice(3);
 paths.forEach((btn,i)=>btn.addEventListener('click',()=>{save({scene:i?'cinema':'home'});if(i&&get().slot==null){const s=allowed(playing[3])?playing[3]:playing.find(allowed);if(s)selectFilm(s,19);schedule()}$('#sofa').hidden=!!i;$('#outing').hidden=$('#seatcase').hidden=!i;if(!restoring)notify()}));
 all('[data-path]').forEach((b,i)=>b.onclick=()=>{paths[i]?.click();at(['#sofa','#outing','#archivefilm'][i])});
 let restoring=false,mood=get().home??0,short=get().shortFilms??false;
 function homeFilm(){
  const movie=programme[mood],late=short&&movie.length>100;
  $('#scrub').value=mood;all('[data-mood]').forEach((b,i)=>pressed(b,i===mood));pressed($('#timeLimit'),short);
  $('#reel').classList.toggle('moonlit',!!mood);
  $('#reel small').textContent='0'+(mood+1)+'　 /　 '+movie.kind;
  $('#reel b').textContent=late?'暂无匹配影片':movie.title;
  $('#reel span').textContent=late?'这部片有 '+movie.length+' 分钟，试试放宽时长。':movie.vibe+'　·　'+movie.length+' 分钟';
  $('#homePick').textContent=late?'放宽时长 ↺':get().homeStub===mood?'已收入居家片单 ✓':'留下这部片　＋';
 }
 const backdrop=document.createElement('div');backdrop.className='filmFrame';
 backdrop.innerHTML=document.querySelector('#filmLandscape').innerHTML;$('#reel').prepend(backdrop);
 all('[data-mood]').forEach((b,i)=>b.onclick=()=>{mood=i;save({home:i});homeFilm();notify()});
 $('#scrub').oninput=e=>all('[data-mood]')[+e.target.value].click();
 on('#timeLimit',()=>{short=!short;save({shortFilms:short});homeFilm();notify()});
 on('#homePick',()=>{if(short&&mood){short=false;save({shortFilms:false})}else save({homeStub:mood});homeFilm();archive();notify()});
 function archive(){
   const m=get(),s=m.screen,box=$('#archive');
   box.replaceChildren();
   if(m.homeStub!=null){
     const title=document.createElement('p');
     title.textContent='居家片单　《'+programme[m.homeStub].title+'》';box.append(title)
   }
   const ticket=document.createElement('button');
   ticket.className='ticketStub';
   ticket.textContent=s?s.time+'　·　'+s.short:'还没有印过的票根';
   const name=document.createElement('b');
   name.textContent=(s?programme[s.id].title+'　':'')+'打开票夹 ↗';
   ticket.append(name);box.append(ticket);
   ticket.onclick=()=>dispatchEvent(new Event('openwallet'))
 }
 on('#startLounge',()=>dispatchEvent(new Event('showscreen')));
 on('#startShow',()=>dispatchEvent(new Event('showscreen')));
 on('#relaxTime',()=>{$('#lastTime').value=1214;$('#lastTime').dispatchEvent(new Event('input'))});
 on('#goLounge',()=>{paths[0].click();at('#sofa')});
 const timeline=$('#timeline');
 timeline.innerHTML=playing.map((s,i)=>`<button data-show="${i}"><b>${programme[s.id].title}</b> ${s.time} — ${s.end}<small></small><i style="margin-left:${(minutes(s.time)-1110)/2.5}%;width:${programme[s.id].length/2.5}%"></i></button>`).join('')+'<p role="status"></p>';
 $('#seatRows').innerHTML=Array.from({length:40},(_,i)=>`<button data-seat="${i}" aria-label="${seatName(i)}${taken.includes(i)?' 已售':''}">${taken.includes(i)?'×':i%8+1}</button>`).join('');
 function schedule(){
  const time=get().until||'22:30';$('#lastTime').value=minutes(time);$('#deadline').textContent=time;
  const valid=playing.filter(allowed),active=playing[get().slot],slot=allowed(active)?active:!active?valid[0]:null;
  const seat=get().seat??19;
  $('#timeline p').textContent=slot?'':valid.length?'所选影片散场太晚，请改选可用场次。':'没有合适场次，试试把时间推迟到 20:14。';
  all('[data-show]').forEach((b,i)=>{const s=playing[i];b.disabled=!allowed(s);pressed(b,s===slot);b.querySelector('small').textContent=s.sold?'售罄':b.disabled?'太晚':s===slot?'已选':'可选'});
  all('[data-seat]').forEach((b,i)=>{b.disabled=!slot||taken.includes(i);pressed(b,!!slot&&i===seat)});
  $('#noShows').hidden=valid.length>0;
  $('#startShow').disabled=$('#toFilm').disabled=!slot;
  $('#seatText').textContent=slot?programme[slot.id].title+'　'+slot.time+'　'+slot.room+'　'+seatName(seat):'请先选择可用场次';
 }
 all('[data-show]').forEach((b,i)=>b.onclick=()=>{selectFilm(playing[i],get().chairs?.[i]??19);schedule();notify()});
 all('[data-seat]').forEach((b,i)=>b.onclick=()=>{selectFilm(playing.find(s=>allowed(s)&&s===playing[get().slot])||playing.find(allowed),i);schedule();notify()});
 $('#lastTime').oninput=e=>{save({until:clock(+e.target.value)});
   const m=get(),s=playing[m.slot],first=playing.find(row=>allowed(row)&&row.id===s?.id)||playing.find(allowed);
   if(!allowed(s)&&first)selectFilm(first,m.chairs?.[playing.indexOf(first)]??19);
   schedule();notify()};
 on('#film-step',()=>{
   at('#outing');
   $('#lastTime').focus({preventScroll:true});
 });
 const cinema=()=>paths[1].click();
 let initial=new URLSearchParams(location.search).get('mode');
 function syncPage(){
  const m=get();restoring=true;
  mood=m.home??0;short=m.shortFilms??false;
  paths[(initial||m.scene)==='home'?0:1].click();
  restoring=false;initial=null;homeFilm();schedule();archive()
 }
 if(get().slot==null&&allowed(playing[3])&&get().scene!=='home')selectFilm(playing[3],19);
 update(syncPage);addEventListener('filmpaint',syncPage);
 $('main').insertAdjacentHTML('beforeend','<section class="endpaper" id="review"><div><small>NIANA PICTURES　 /　 设计复盘</small><h2>让人能改主意，<br>也能留下这一晚。</h2></div><div><p>我独立完成了选片流程、信息架构、界面与交互设计。把类型放在影片详情里作参照，把今晚的时间留在筛选区，是因为同一部片，今天赶不上，明天也许就合适。</p><p>我保留了超时场次，让人看到自己只差几分钟。选座可以改，印过的票根则停在按下快门的那一刻。</p><p>还需要观察的是，面对更长的真实片单，保留不可选场次会帮助比较，还是会让人更难找到能看的那一场。</p><a href="#story">回到今晚的海报 ↑</a></div></section>');
 actions={home:()=>{paths[0].click();at('#sofa')},outing:()=>{cinema();at('#outing')},seatcase:()=>{cinema();at('#seatcase')}};
}
if(page==='security'){
 const {quote,money,minRate,cost,customer}=storeQuote;
 add('#devices',`<section class="tripStudy audit" id="handover"><div class="storyCopy"><small class="notation">ZHIMU　 /　 递单前核查</small><h2>递出之前，<br>哪些行该划掉？</h2><p>客户联只用已确认的报价。划去不该递出的字段，再核对客户联。演示不发送数据，也不验证后台权限。</p></div><div><div id="auditPaper"></div><button id="retryAudit" hidden>重新核查 ↺</button></div></section>`);
 function audit(){
   $('#retryAudit').hidden=true;
   const {total}=customer(),q=quote(total),box=$('#auditPaper');
   const fields=[['配置与施工','8 点位 · 30 天',false],['内部成本',money(cost),true],['毛利率下限',minRate+'%',true],['预计毛利',money(q.profit),true],['对外报价',money(total),false]];
   box.innerHTML=fields.map(([name,value],i)=>`<button aria-pressed="false" data-field="${i}">${name}<b>${value}</b></button>`).join('')+'<p role="status"></p><button class="solid" id="auditCheck">核对客户联 →</button>';
   all('[data-field]').forEach(b=>b.onclick=()=>{pressed(b,b.ariaPressed!=='true');$('#auditPaper p').textContent=''});
   on('#auditCheck',()=>{
     const warn=box.querySelector('p');
     if(customer().total!==total){audit();return}
     if(all('[data-field]').some((b,i)=>(b.ariaPressed==='true')!==fields[i][2])){warn.textContent='保留设备和报价，划掉仅供销售核算的项目。';return}
     const client=customer();
     box.innerHTML=`<div class="delivery">门店监控报价单　/　模拟客户联<p>8 个点位 · 30 天录像</p>${client.items.map(i=>`<div>${i.name}　${i.count}${i.unit}<b>${money(i.price*i.count)}</b></div>`).join('')}<p>整单优惠 ${money(client.discount)}</p><strong>报价合计　${money(client.total)}</strong></div>`;
     $('#retryAudit').hidden=false;
     $('#retryAudit').focus({preventScroll:true})
   })
 }
 audit();
 on('#retryAudit',()=>{audit();$('#auditPaper button').focus()});
 let auditedTotal=customer().total;
 function refreshAudit(){
   const {total}=customer();
   if(total===auditedTotal)return;
   auditedTotal=total;
   audit()
 }
 for(const event of ['quote-confirmed','storage','pageshow','visitupdate'])addEventListener(event,refreshAudit);
 actions.trial=()=>{
   const detail=get().pendingTrial;
   if(detail==null)return;
   save({pendingTrial:null});
   dispatchEvent(new CustomEvent('quote-preview',{detail}));
   at('.budget')
 };
}

if(!page&&$('.resume')){
 add('.resume',`<section class="tripStudy noteStudy" id="making">
 <div class="storyCopy"><small class="notation">DESIGN NOTES　 /　 手记散页</small><h2>从纸上，<br>到指尖。</h2>
 <p id="process"></p><div class="tripTools"><button id="prevNote">← 上一页</button><button id="scatter">摊开散页</button><button id="nextNote">下一页 →</button></div></div><div id="papers"></div></section>
 <section class="tripStudy noteStudy" id="mail">
 <div class="storyCopy"><small class="notation">POSTCARD　 /　本次访问</small><h2>留一张街角明信片。</h2><p>选一枚印章，拖到喜欢的位置。方向键也可以移动，按住 Shift 加快。</p>
 <div class="tripTools" id="stampRack">${['咖啡','电影','智眸'].map((n,i)=>`<button data-mark="${i}">${n}</button>`).join('')}</div>
 <label>转动印章<input id="rotation" type="range" min="-180" max="180"></label>
 <label>写一句话<input id="letter" maxlength="54" placeholder="很高兴，在街角遇见你。"></label>
 </div><div class="printing"><canvas id="cardEdit" width="1400" height="930" tabindex="0" aria-label="明信片，方向键移动选中邮戳"></canvas>
 <div class="tripTools"><button id="printDay"></button><button id="insertTrip">填入足迹</button><button class="solid" id="downloadCard">保存 PNG ↓</button></div></div></section>`);
 const notes=[['case-coffee-2a3357d3a8.webp','我先并排画出两种分类方式，比较同样的宽度里，视线能不能跟上手指。'],['link-step-order.jpg','我把选中的品类放大，但没有藏起旁边的杯子。这样横滑时，还知道自己从哪里来。'],['zhimu/trial.png','做智眸时，我把反复试算和正式应用分开。手指点下去之前，销售要知道这次让价会改变什么。']];
 let index=0;
 const papers=$('#papers');
 papers.innerHTML=notes.map(([src,desc],i)=>`<button data-note="${i}"><img src="assets/${src}" loading="lazy" alt="${desc}"><span>0${i+1}　 /　 DESIGN NOTES</span></button>`).join('');
 function note(n){index=(n+3)%3;$('#process').textContent=notes[index][1];all('[data-note]').forEach((b,i)=>{pressed(b,index===i);b.style.setProperty('--pile',(i-index+3)%3)})}
 all('[data-note]').forEach((b,i)=>b.onclick=()=>{if(index===i)inspect(b.firstChild);else note(i)});
 on('#prevNote',()=>note(index-1));on('#nextNote',()=>note(index+1));
 on('#scatter',e=>{e.target.textContent=papers.classList.toggle('loose')?'收拢散页':'摊开散页'});note(0);
 const canvas=$('#cardEdit'),c=canvas.getContext('2d'),images=['fallback','night'].map(s=>{let img=new Image();img.onload=paint;img.src='assets/street-'+s+'.webp';return img});
 const stamps=get().marks||[0,1,2].map((i)=>({x:942+176*i,y:166+(i===1?35:0),r:[-14,8,-5][i]}));
 let selected=0,dark=get().paperNight??get().night??false;
 $('#letter').value=get().letter||'';
 function paint(){
   const color=dark?'#ffedd1':'#493b2e',pic=images[+dark],m=get();
   c.fillStyle=dark?'#19252f':'#f6f3ec';c.fillRect(0,0,1400,930);
   if(pic.naturalWidth){const h=795*pic.height/pic.width;c.drawImage(pic,25,411-h/2,795,h)}
   c.fillStyle=color;c.font='italic bold 78px Georgia';c.fillText('Niana.',65,120);c.font='25px Georgia';c.fillText('STREET POSTCARD      /      01 — 03',65,165);
   c.strokeStyle=color;c.lineWidth=1;c.beginPath();c.moveTo(850,95);c.lineTo(850,628);c.moveTo(65,703);c.lineTo(1330,703);c.stroke();
   c.font='38px SimSun,serif';c.fillText($('#letter').value||'很高兴，在街角遇见你。',65,796,1260);
   c.font='25px Georgia';c.fillText('NIANA    /    3584632738@qq.com',65,877);
   const lines=[items[m.cup]?.name,m.screen&&programme[m.screen.id].title+' '+m.screen.time+' '+m.screen.short,StreetVisit.quoteRecord(m)?.text];
   lines.forEach((s,i)=>{c.font='25px SimSun,serif';c.fillText('0'+(i+1)+'　'+(s||['零刻咖啡','如影随心','智眸'][i]),890,390+i*85,440)});
   stamps.forEach(({x,y,r},i)=>{
    c.save();c.translate(x,y);c.rotate(r*Math.PI/180);
    c.strokeStyle=c.fillStyle=(dark?['#f59973','#aed5bf','#8abada']:['#b04327','#316957','#2e5975'])[i];
    [79,70].forEach(radius=>{c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.lineWidth=radius===79?4:2;c.stroke()});
    c.textAlign='center';c.font='bold italic 38px Georgia';c.fillText('0'+(i+1),0,-10);c.font='bold 18px Georgia';c.fillText(['COFFEE','CINEMA','ZHIMU'][i],0,22);c.font='16px SimSun';c.fillText(i===2?StreetVisit.quoteRecord(m)?.label||'街角':lines[i]?.split(' ')[0]||'街角',0,45,94);c.restore()
   });
   $('#printDay').textContent=dark?'换成白天 ☼':'换成夜景 ☾';
 }
 function select(i){selected=i;all('[data-mark]').forEach((b,k)=>pressed(b,i===k));$('#rotation').value=stamps[i].r;paint()}
 function pos(e){const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*1400/b.width,(e.clientY-b.top)*930/b.height]}
 function move(x,y){Object.assign(stamps[selected],{x:Math.max(84,Math.min(1316,x)),y:Math.max(84,Math.min(846,y))});paint()}
 all('[data-mark]').forEach((b,i)=>b.onclick=()=>{select(i);canvas.focus({preventScroll:true})});
 gesture(canvas,(g,e)=>{let [x,y]=pos(e);const i=stamps.findIndex(a=>Math.hypot(a.x-x,a.y-y)<100);if(i>=0)select(i);g.orig={...stamps[selected]};g.dx=i>=0?x-g.orig.x:0;g.dy=i>=0?y-g.orig.y:0},
 (g,e)=>{const [x,y]=pos(e);move(x-g.dx,y-g.dy)},(g,cancel,e)=>{const [x,y]=pos(e);if(cancel)move(g.orig.x,g.orig.y);else move(x-g.dx,y-g.dy);save({marks:stamps})});
 canvas.onkeydown=e=>{const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!d)return;e.preventDefault();const v=e.shiftKey?40:10,s=stamps[selected];move(s.x+d[0]*v,s.y+d[1]*v);save({marks:stamps})};
 $('#rotation').oninput=e=>{stamps[selected].r=+e.target.value;save({marks:stamps});paint()};
 $('#letter').oninput=e=>{save({letter:e.target.value});paint()};
 on('#printDay',()=>{dark=!dark;save({paperNight:dark});paint()});
 on('#insertTrip',()=>{$('#letter').value=StreetVisit.trip().join(' · ').slice(0,54);$('#letter').dispatchEvent(new Event('input'))});
 on('#downloadCard',async()=>{await images[+dark].decode();paint();canvas.toBlob(blob=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Niana-Street.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
 })});
 update(()=>select(selected));actions.card=()=>at('#mail')
}
function receive(action){if(Object.hasOwn(actions,action))actions[action]()}
addEventListener('tripaction',e=>receive(e.detail));
const initial=new URLSearchParams(location.search).get('experience');
if(initial)requestAnimationFrame(()=>receive(initial));
})();