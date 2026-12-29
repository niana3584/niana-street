// Experiments use the visit catalogue without changing orders or reservations.
export function initJournal({$,all,id,group,btns,ico,less,media,space,large,openRoom}){
const cases=[
 {tab:'零刻咖啡',kicker:'零刻咖啡　/　独立设计',color:'#a03e28',title:'点单时，手指滑到了哪一类？',body:'手指滑动时，容易挡住刚选的分类。我用杯耳指向弧线中央，左右各露出一个相邻分类。熟悉菜单的人可以切回平铺，直接看全七类。',img:'draft',caption:'菜单草图 · 分类导航',ask:'试着换一种排法',caption2:'点杯子选择分类，切换排法后再找它。'},
 {tab:'如影随心',kicker:'如影随心　/　独立设计',color:'#2e5c50',title:'要是十点前得散场呢？',body:'在家想找一部轻松的片子，到了影院，可能先得知道能不能赶上末班车。我把选片分成两条路，买票前先算出散场时间，再让人选座。',img:'film',caption:'虚构片单 · 月台以南座位视角',ask:'在家看，还是去影院？',caption2:'换个场景，留意第一步和结果有什么变化。'},
 {tab:'智眸',kicker:'智眸 / 主导设计 · 课程协作 · AI 辅助实现',color:'#315667',title:'同一份报价，谁在看？',body:'销售核价时，要知道改一个数字会影响多少利润。把屏幕转向客户时，要能讲清楚每笔钱花在哪儿。我梳理了从询价到交付的流程，主导信息架构、双端交互与方案迭代。',img:'quote',caption:'桌面端 · 内部核算原型',ask:'把报价递给客户',caption2:'切换视图，核对保留了哪些信息。'},
 {tab:'NightCast',kicker:'NightCast　/　主导设计 · AI 辅助实现',color:'#793347',title:'换个站位，也要重签吗？',body:'如果每挪一步都要重签，试排就很费力。可替朋友多安排一样东西，也得问她愿不愿意。我让确认跟着每个人的分工走，单纯交换站位时保留原来的回复。',img:'nc',caption:'万圣夜行 · 换装预演原型',ask:'交换位置，还是换分工？',caption2:'试排两个人的装扮，看看哪一次需要再问。'}
];
const notes=id('notes'),left=id('leftpage'),right=id('rightpage'),leaf=$('.leaf'),sheets=$('.sheets'),marks=id('bookmarks');
let chapter=0,turn=0,busyPage=false,choice=1,arc=true,home=true,relax=false,customer=false,own=false,flipped=false,signed=false;
const {cats,playing,programme}=StreetVisit;
const cups=cats.map(({name},i)=>[name,StreetVisit.photo(StreetVisit.covers[i])]);
const saved=StreetVisit.get().journal||{};
const {chapter:page=0}=saved;
let slot=saved.slot??playing.length-1;
choice=saved.choice??StreetVisit.get().cat??2;
arc=saved.arc??true;home=saved.home??true;relax=!!saved.relax;
customer=!!saved.customer;own=!!saved.own;flipped=!!saved.flipped;signed=!!saved.signed;
function remember(){
 StreetVisit.save({journal:{chapter,choice,arc,home,relax,slot,customer,own,flipped,signed}})
}
const projects=StreetProjects.projects.map(p=>p.route.slice(0,-5));
let makeBtn=(s,k)=>'<button data-n="'+k+'">'+s+'</button>';
marks.innerHTML=cases.map((v,i)=>'<button style="--flag:'+v.color+'" aria-label="'+v.tab+'" data-n="'+i+'">'+('0'+(i+1))+'</button>').join('');
btns('bookmarks').forEach((b,k)=>b.onclick=()=>flipTo(k));
function enlarge(key,txt){
 id('art').src=media[key]||key;id('art').alt=txt;$('#large p').textContent=txt;large.showModal()
}
$('#large button').onclick=()=>large.close();large.onclick=e=>{if(e.target===large)large.close()};
function proof(key,txt){
 id('proofimg').src=media[key];id('proofimg').alt=txt;id('proofname').textContent=txt;id('proof').onclick=()=>enlarge(key,txt)
}
function showCoffee(){
 id('layoutChoices').innerHTML=['弧形','平铺'].map(makeBtn).join('');
 const menu=id('miniMenu');menu.innerHTML=cups.map((c,i)=>'<button data-n="'+i+'"><img src="'+c[1]+'" alt=""><span>'+c[0]+'</span></button>').join('');
 const paint=()=>{
  group(btns('layoutChoices'),arc?0:1);menu.classList.toggle('arc',arc);group(btns('miniMenu'),choice);
  btns('miniMenu').forEach((el,i)=>{
   let d=((i-choice+10)%7)-3;
   el.style.left=arc?50+d*27+'%':((i<4?12.5:25)+(i%4)*25)+'%';el.style.top=arc?44+d*d*8+'%':(i<4?26:74)+'%';
   el.style.setProperty('--scale',arc?(d===0?1.19:Math.abs(d)===1?.78:.51):.7);el.style.opacity=arc&&Math.abs(d)>=2?0:1;el.inert=arc&&Math.abs(d)>=2;
  });
  remember();id('result').textContent=arc?'杯耳对准「'+cups[choice][0]+'」。两侧露出相邻分类。':'七类同时展开，保留刚才选中的「'+cups[choice][0]+'」。'
 };
 btns('layoutChoices').forEach((el,i)=>el.onclick=()=>{arc=!i;paint()});
 btns('miniMenu').forEach((el,i)=>el.onclick=()=>{choice=i;paint()});paint()
}
function showFilms(){
 id('filmModes').innerHTML=['在家看','去影院'].map(makeBtn).join('');
 const paint=()=>{
  group(btns('filmModes'),home?0:1);
  const screening=playing[slot],film=programme[home?Number(!relax):screening.id];
  const late=screening.end>'22:00';
  id('filmChoice').textContent=home?'心情 · '+film.vibe:screening.time+' 开场';
  id('filmSwitch').textContent=home?'换个心情 ↻':'换个场次 ↻';
  id('cinemacut').innerHTML='<em>NIANA PICTURES　 /　 '+(home?'HOME':'CINEMA')+'</em><b>'+film.title+'</b><span>'+film.length+' 分钟　·　'+(home?film.kind:screening.end+' 散场')+'</span>';
  id('result').textContent=home?'从心情开始，接着比较片长和类型。':screening.sold?'这一场已售罄。换个场次，再看散场时间。':late?'超过 22:00，赶不上末班车。试试换个场次。':'能在十点前看完。再比较一下开场时间。';
  id('result').classList.toggle('warn',!home&&(late||screening.sold));remember()
 };
 btns('filmModes').forEach((el,i)=>el.onclick=()=>{home=!i;paint()});
 id('filmSwitch').onclick=()=>{if(home)relax=!relax;else slot=(slot+1)%playing.length;paint()};paint()
}
function showQuote(){
 id('quoteMode').innerHTML=['内部核算','客户演示'].map(makeBtn).join('');
 function paint(){
  remember();group(btns('quoteMode'),Number(customer));id('deskDemo').classList.toggle('clean',customer);
  id('deskDemo').innerHTML='<small>园区道闸　/　节选 · 模拟数据</small><b>经济款雷达</b><div class="itemized"><span>1 台 × ¥2,099</span><strong>¥2,099</strong></div><div class="costline">'+(customer?'园区出入口 · 设备明细':'成本 ¥1,825　·　系数 115%')+'</div>';
  id('result').textContent=customer?'客户看到交付项目和金额，内部成本与系数已隐藏。':'先核对单价与成本。切到客户演示，比较最后一行。';
  proof(customer?'client':'quote',customer?'桌面端 · 客户演示原型':cases[2].caption)
 }
 btns('quoteMode').forEach((b,i)=>b.onclick=()=>{customer=!!i;paint()});paint()
}
function showNight(){
 function paint(){
  remember();const pending=signed!==own,r=id('passbook');r.classList.toggle('other',flipped);
  r.innerHTML='<div><small>我 · 门童</small><b>¥35</b><em>已确认</em></div><div class="'+(pending?'check':'')+'"><small>小满 · 住客</small><b>¥'+(own?0:12)+'</b><em>'+(pending?'待确认':'已确认')+'</em></div>';
  id('glasses').textContent=own?'改回购买墨镜':'小满自备墨镜';
  const total=own?35:47;
  id('result').textContent='合计 ¥'+total+'。'+(pending?'小满的分工变了，只有她需要重新确认。':flipped?'换了站位，分工没变，两份回执都有效。':'两人都已同意当前分工。');
  id('confirmChange').hidden=!pending;

 }
 id('confirmChange').onclick=()=>{
   signed=own;paint();
   id('glasses').focus({preventScroll:true})
 };
 id('swapPeople').onclick=()=>{flipped=!flipped;paint()};id('glasses').onclick=()=>{own=!own;paint()};paint()
}
const models=[
 '<div class="group" id="layoutChoices"></div><div class="coffeeToy"><div id="miniMenu"></div><div class="menuCursor"></div></div>',
 '<div class="group" id="filmModes"></div><div class="filmSelection"><span id="filmChoice"></span><button id="filmSwitch"></button></div><div id="cinemacut"></div>',
 '<div class="group" id="quoteMode"></div><div id="deskDemo"></div>',
 '<div class="group"><button id="swapPeople">交换站位</button><button id="glasses"></button></div><div id="passbook"></div><button id="confirmChange" hidden>模拟小满重新确认 ↗</button>'
];
function read(j){
 chapter=j;let v=cases[j];notes.style.setProperty('--accent',v.color);notes.dataset.j=j;
 left.innerHTML='<div class="bookid"><i>0'+(j+1)+'</i><span>'+v.kicker+'</span></div><h2>'+v.title+'</h2><p>'+v.body+'</p><button id="proof" aria-label="放大查看项目原图"><img id="proofimg" alt=""><span id="proofname"></span><b>＋</b></button>';
 right.innerHTML='<div class="experiment">动手试试 <i>✳</i></div><h3>'+v.ask+'</h3><p>'+v.caption2+'</p><div class="toy">'+models[j]+'</div><p id="result" aria-live="polite"></p><div class="goProject"><a href="'+projects[j]+'.html?from=studio&entry='+(j+1)+'">查看完整项目 ↗</a><small class="hand">Niana.</small></div>';
 proof(v.img,v.caption);[showCoffee,showFilms,showQuote,showNight][j]();
 group(btns('bookmarks'),j);id('where').textContent=v.tab+'　 /　0'+(j+1)+' of 04';id('prev').disabled=j===0;id('next').innerHTML=j===3?'拿起相机 '+ico('arrow'):'下一篇 '+ico('arrow')
}
function flipTo(j){
 if(j<0||j>3||busyPage||j===chapter)return;
 if(space.scrollTop>0)space.scrollTo({top:0,behavior:'instant'});
 if(less.matches){read(j);return}
 let fwd=j>chapter,one=matchMedia('(max-width:855px),(max-aspect-ratio:9/10)').matches;
 leaf.children[0].replaceChildren();leaf.children[1].replaceChildren();
 busyPage=true;leaf.className='leaf '+(fwd?'toLeft':'toRight');let ticket=++turn;
 {leaf.children[0].innerHTML='<span>'+cases[chapter].tab+'</span>'+ico('corner');leaf.children[1].innerHTML=ico('corner')+'<span>'+cases[j].tab+'</span>'}
 const bend=one?400:545;
 for(const face of leaf.children)face.animate([
  {borderRadius:'2%',filter:'brightness(1)'},
  {borderRadius:'6% 18% 17% 5% / 1% 5% 5% 1%',filter:'brightness(.79)',transformOrigin:'center',offset:.48},
  {borderRadius:'2%',filter:'brightness(1)'}
 ],{duration:bend});
 const anim=leaf.animate([{transform:'rotateY(0deg)',opacity:0},{opacity:1,offset:.09},{transform:'rotateY('+(fwd?-89:89)+'deg) skewY('+ (fwd?-4:4)+'deg)',opacity:1,offset:.51},{opacity:1,offset:.91},{transform:'rotateY('+(fwd?-179:179)+'deg)',opacity:0}],{duration:one?400:545,easing:'cubic-bezier(.32,.03,.23,1)'});
 const change=()=>{if(turn!==ticket)return;read(j);
 [left,right].forEach((el,i)=>el.animate([{opacity:.45,transform:'translateX('+(fwd?1:-1)*(i?8:4)+'px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'}))};
 setTimeout(change,one?135:197);
 anim.finished.then(()=>{if(turn===ticket){leaf.className='leaf';busyPage=false}})
}
id('prev').onclick=()=>flipTo(chapter-1);id('next').onclick=()=>{if(chapter===3)openRoom('cam');else flipTo(chapter+1)};
let s0;
sheets.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a'))s0=[e.clientX,e.clientY,e.pointerId]});
sheets.addEventListener('pointerup',e=>{if(e.pointerId!==s0?.[2])return;let dx=e.clientX-s0[0],dy=e.clientY-s0[1];if(Math.abs(dx)>37&&Math.abs(dx)>Math.abs(dy)*1.4)flipTo(chapter+(dx>0?-1:1));s0=null});
sheets.addEventListener('pointercancel',()=>s0=null);
// A narrow screen may only show the controls, not the result below them.
right.addEventListener('click',e=>{
 if(!e.target.closest('.toy button'))return;
 const delta=id('result').getBoundingClientRect().bottom-space.clientHeight+14;
 if(delta>0)space.scrollBy({top:delta,behavior:less.matches?'instant':'smooth'})
});
read(page);
return {read, enlarge, turn:d=>flipTo(chapter+d), goToProject:()=>right.querySelector('a')};

}
