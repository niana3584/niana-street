// Each project has its own street address. Street activity indices are kept for old map links.
window.StreetProjects=(()=>{
 const projects=[
  {id:'cafe',name:'零刻咖啡',en:'LINK COFFEE',short:'零刻咖啡',building:0,route:'coffee-case.html',color:'#a4442f',summary:'口味筛选与点单交互',question:'第一次点咖啡，怎么找到合口味的一杯？',note:'从奶味和口感开始，比较弧形与平铺菜单。',cover:'assets/street-b9dd4083cd.webp',activity:0,action:'转动咖啡杯',hint:'杯耳指向哪一类，菜单就翻到哪一页。',stamp:'COFFEE',tilt:-10,path:'M29 49h36v6q0 16-18 16T29 55ZM65 51h4a6 6 0 1 1 0 12h-6M24 74h48M39 44c5-5-5-6 0-12m8 12c5-5-5-6 0-15m8 15c5-5-5-6 0-12'},
  {id:'film',name:'如影随心',en:'NIANA PICTURES',short:'如影随心',building:1,route:'film-case.html',color:'#326655',summary:'选片流程与信息架构',question:'今晚去影院，还是在家看电影？',note:'居家先看心情，去影院先看散场时间。',cover:'assets/street-58b80cc357.webp',activity:1,action:'掀开电影票',hint:'坐到银幕前，比较两个座位的视野。',stamp:'CINEMA',tilt:7,path:'M26 36h48v10a6 6 0 0 0 0 12v10H26V58a6 6 0 0 0 0-12ZM36 42v20m28-20v20M46 44l11 8-11 8Z'},
  {id:'living',name:'智眸报价',en:'ZHIMU',short:'智眸报价',building:2,route:'security-case.html',color:'#435e79',summary:'销售报价与双端协作',question:'一句客户需求，如何变成可核对的报价？',note:'把需求确认、选品核对、预算调整和客户报价串成一条工作流程。',cover:'assets/security-cover.svg',activity:2,action:'拆开报价单',hint:'拆开四层纸，看看少了 300 元会怎样。',stamp:'ZHIMU',tilt:-6,path:'M24 69h52M29 69V38h42v31M26 38v-6h48v6M29 52h42M43 38v14m14-14v14M36 69V58h10v11M53 59h12v11'},
  {id:'nightcast',name:'NightCast 万圣夜行',en:'NightCast',short:'万圣夜行',building:3,route:'nightcast-case.html',color:'#813447',summary:'多人装扮策划与协作',question:'两个人都赶得上，才算定案吗？',note:'一起试装，看看要改谁的道具、重新问谁。',cover:'assets/nc-inn.webp',activity:5,action:'按响 13 号房的铃',hint:'午夜旅店 · 试穿轻装，等两个人都点头。',stamp:'NIGHTCAST',limited:true,tilt:9,path:'M31 72V42Q50 20 69 42V72ZM41 50l5-3v16m-5 0h9m4-14q10-6 9 2 0 4-5 4 7 0 5 6-2 5-10 1M52 25a5 5 0 1 1-5-5q-2 7 5 5M26 38l-2 6m-2-4 6 2'}
 ].map((p,i)=>({...p,number:String(i+1).padStart(2,'0')}));
 const key=id=>'niana.street.postmark.v1.'+id;
 const earned=id=>{try{return sessionStorage.getItem(key(id))==='1'}catch{return false}};
 const mark=id=>{try{sessionStorage.setItem(key(id),'1')}catch{}};
 const index=projects.findIndex(p=>location.pathname.endsWith('/'+p.route));
 const current=projects[index];
 // Embedded cases are stamped by their reader only after a successful document load.
 if(current&&parent===window)mark(current.id);
 return {projects,current,key,earned,mark,adjacent:d=>projects[(index+d+projects.length)%projects.length]}
})();


// Shared only within this tab, including its case and prototype frames.
window.StreetVisit=(()=>{
 const key='niana.visit.2';
 let fallback={};
 function get(){
   try{
     const state=JSON.parse(sessionStorage.getItem(key)||'{}');
     // Legacy bill could hold a cancelled draft. It never establishes a confirmed price.
     if('bill' in state){
       if(!('quotePreview' in state)&&state.bill!==state.pricing?.confirmed)state.quotePreview=state.bill;
       delete state.bill;
     }
     // Recover tickets printed in the earlier paper-only opening in this tab.
     if(!state.filmFrames&&state.tickets){
       state.filmFrames=Object.entries(state.tickets).flatMap(([time,cut])=>{
         const s=playing.find(v=>v.time===time);
         if(!s||!cut||!Number.isFinite(cut.at))return [];
         return [{id:s.id,home:false,at:cut.at,frame:Math.floor(cut.at*24),
           name:programme[s.id].title,start:time,end:s.end,room:s.room,seat:cut.seat}]
       }).reverse()
     }
     return state
   }catch{return fallback}
 }
 function save(patch){fallback={...get(),...patch};try{sessionStorage.setItem(key,JSON.stringify(fallback))}catch{}}
 const items={"latte":{"name":"经典拿铁","en":"CLASSIC LATTE","price":22,"desc":"奶香柔和，口感顺滑","milk":["轻乳脂感","奶香浓郁"],"feel":["柔和顺滑"],"img":"latte"},"oat":{"name":"燕麦拿铁","en":"OAT LATTE","price":26,"desc":"谷物香气，口感圆润","milk":["轻乳脂感"],"feel":["柔和顺滑"],"img":"iced"},"americano":{"name":"经典美式","en":"CLASSIC AMERICANO","price":18,"desc":"香气直接，清爽利落","milk":["不加奶"],"feel":["清爽轻盈"],"img":"black"},"flatwhite":{"name":"澳白","en":"FLAT WHITE","price":24,"desc":"奶泡细腻，咖啡感鲜明","milk":["轻乳脂感","奶香浓郁"],"feel":["醇厚饱满","柔和顺滑"],"img":"flatwhite"},"coldbrew":{"name":"冷萃咖啡","en":"COLD BREW","price":20,"desc":"低温慢萃，柔和回甘","milk":["不加奶"],"feel":["清爽轻盈","柔和顺滑"],"img":"coldbrew"},"yuzu":{"name":"柚香美式","en":"YUZU AMERICANO","price":24,"desc":"柚香明亮，酸甜轻盈","milk":["不加奶"],"feel":["清爽轻盈"],"img":"yuzu"},"grape":{"name":"葡萄冷萃","en":"GRAPE COLD BREW","price":26,"desc":"葡萄果香，清爽轻盈","milk":["不加奶"],"feel":["清爽轻盈","柔和顺滑"],"img":"grape"},"dirty":{"name":"Dirty","en":"DIRTY","price":26,"desc":"冷热交融，醇厚有层次","milk":["轻乳脂感","奶香浓郁"],"feel":["醇厚饱满"],"img":"dirty"},"caramel":{"name":"海盐焦糖拿铁","en":"SEA SALT CARAMEL LATTE","price":28,"desc":"焦糖甜香，奶感丝滑","milk":["奶香浓郁"],"feel":["柔和顺滑","醇厚饱满"],"img":"caramel"},"pineapple":{"name":"菠萝美式","en":"PINEAPPLE AMERICANO","price":22,"desc":"菠萝果香，酸甜清爽","milk":["不加奶"],"feel":["清爽轻盈"],"img":"pine"},"mocha":{"name":"冰摩卡","en":"ICED MOCHA","price":22,"desc":"巧克力甜香，冰爽顺滑","milk":["奶香浓郁"],"feel":["柔和顺滑","醇厚饱满"],"img":"mocha"},"affogato":{"name":"阿芙佳朵","en":"AFFOGATO","price":22,"desc":"热浓缩邂逅香草冰淇淋","milk":["奶香浓郁"],"feel":["柔和顺滑","醇厚饱满"],"img":"aff"}}, cats=[{"name":"轻盈","ids":["americano","coldbrew","yuzu"]},{"name":"黑咖","ids":["americano","coldbrew","yuzu","grape","pineapple"]},{"name":"推荐","ids":["latte","oat","americano","flatwhite","coldbrew","dirty"]},{"name":"冷萃","ids":["coldbrew","grape"]},{"name":"果咖","ids":["yuzu","grape","pineapple"]},{"name":"奶咖","ids":["latte","oat","flatwhite","caramel","mocha"]},{"name":"特调","ids":["dirty","caramel","pineapple","mocha","affogato"]}];
 const source={latte:'a05c0400ad',iced:'f2f58580f6',black:'08947ded5a',pine:'1cb130c549',mocha:'012583c564',aff:'2dc2c3a708'};
 const photo=id=>'assets/coffee-'+(source[items[id].img]||items[id].img)+'.webp';
 const covers=['yuzu','americano','oat','coldbrew','pineapple','latte','mocha'];
 const num=v=>String(v).padStart(2,'0');
 const programme=[
 {title:'海风来信',vibe:'放松一下',kind:'治愈公路片',locale:'sunset',time:'18:40',length:94,room:'二号厅'},
 {title:'月台以南',vibe:'静静想想',kind:'剧情片',locale:'moon',time:'20:30',length:108,room:'三号厅'}
];
 const finish=f=>{const [hr,min]=f.time.split(':').map(Number),t=hr*60+min+f.length;return num(Math.floor(t/60))+':'+num(t%60)};
 const playing=[
 {id:0,time:'18:40',room:'二号厅'},
 {id:1,time:'19:15',room:'三号厅'},
 {id:0,time:'20:05',room:'二号厅'},
 {id:1,time:'20:30',room:'三号厅'}
];
playing.forEach(row=>row.end=finish({...programme[row.id],time:row.time}));
const seatName=which=>Math.floor(which/8)+1+' 排 '+(which%8+1)+' 座';
 // One sold-out show in the fictional schedule demonstrates unavailable inventory.
 playing[1].sold=true;
 const taken=[0,1,6,10,11,12,17,22,28,29,33,34];
 const allowed=s=>!!s&&!s.sold&&s.end<=(get().until||'22:30');
 function selectFilm(slot,seat){
   if(!allowed(slot)||!Number.isInteger(seat)||seat<0||seat>=40||taken.includes(seat))return false;
   const index=playing.indexOf(slot);
   if(index<0)return false;
   const m=get();
   save({slot:index,seat,scene:'cinema',movie:slot.id,
     chairs:{...m.chairs,[index]:seat},tunes:{...m.tunes,[slot.id]:index}});
   return true
 }
 function recordFrame({id,home=false,at,seat,lamp=true,kitty=false}){
   const m=get(),f=programme[id],s=playing[m.slot];
   if(!f||!Number.isFinite(at)||at<0)return;
   if(!home&&(!allowed(s)||s.id!==id||taken.includes(seat)||seat!==m.seat))return;
   const item={id,home,at,frame:Math.floor(at*24),name:f.title,len:f.length,vibe:f.vibe,
     start:home?'':s.time,end:home?'':s.end,room:home?'':s.room,
     seat:home?null:seat,lamp:home&&lamp,kitty:home&&kitty};
   const short=home?(kitty?'小猫同行':f.vibe):seatName(seat).replaceAll(' ','');
   const screen={id,at,where:item.seat,time:home?'居家':s.time,short};
   const patch={screen,filmFrames:[item,...(m.filmFrames||[])]};
   if(home)patch.homeStub=id;
   else patch.tickets={...m.tickets,[s.time]:{seat,at}};
   save(patch);
   return item
 }
 function pick(id,cat=get().cat){
   if(!Object.hasOwn(items,id))return;
   save({cup:id,cat:cats[cat]?.ids.includes(id)?cat:cats.findIndex(x=>x.ids.includes(id))})
 }
 function quoteRecord(m=get()){
   const trial=m.quotePreview;
   const total=trial??m.pricing?.confirmed;
   if(!Number.isSafeInteger(total)||total<=0)return null;
   const label=trial!=null?'试算预览':'已确认报价';
   const amount='¥'+total.toLocaleString('en-US');
   return {label,amount,text:label+' '+amount}
 }
 function trip(){
   const m=get(),s=m.screen;
   return [items[m.cup]?.name,s&&('《'+programme[s.id].title+'》 '+s.time+' '+s.short),quoteRecord(m)?.text,m.nightcast?.page===3?'午夜旅店合影':null].filter(Boolean)
 }
 return {get,save,items,cats,photo,covers,pick,trip,quoteRecord,programme,playing,seatName,allowed,taken,selectFilm,recordFrame}
})();