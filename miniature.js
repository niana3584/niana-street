// The street uses the same 3D coordinates as the camera. Fine details sit on
// individual planes so a poster or a tree needs only one composited surface.
function buildStreetModel(world) {
  const cafe=world.querySelector('.cafe'), film=world.querySelector('.film'), studio=world.querySelector('.living');
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function plane(parent,cls,x,y,z,w,h,art='',turn='') {
    const p=document.createElement('div');
    p.className='detail '+cls;
    p.setAttribute('aria-hidden','true');
    p.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(-w/2)+'px;top:'+(-h/2)+'px;transform:translate3d('+x+'px,'+y+'px,'+z+'px) '+turn;
    if(art) p.style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+art+'</svg>')+'")';
    parent.append(p);
    return p;
  }
  const ground=(parent,cls,x,z,w,h,y=-.7)=>plane(parent,cls,x,y,z,w,h,'','rotateX(90deg)');
  const plant='<path fill="#566d42" d="M20 35Q-9 18 2 11Q11 10 18 27Q5 1 14 0Q23 0 21 23Q25 2 34 4Q41 8 24 27Q40 10 40 19L24 36Z"/><path fill="#899550" d="M18 33Q-5 29 2 20Q9 18 18 33M22 30Q12 10 20 8Q25 8 22 30M22 34Q31 19 38 24Q39 33 22 34"/><path fill="#b76240" d="M8 31H34L31 49H11Z"/><path stroke="#f3c894" stroke-width="3" d="M7 32H35"/>';
  const poster='<rect width="32" height="47" fill="#e7cd98"/><path fill="#ae503a" d="M2 2H30V45H2Z"/><path fill="#294d49" d="M2 41L30 6V45H2Z"/><circle cx="16" cy="20" r="11" fill="#f5dfad"/>'+repeat(5,i=>'<circle cx="16" cy="14" r="2.7" transform="rotate('+i*72+' 16 20)" fill="#524432"/>')+'<path stroke="#fff0cb" d="M8 37H24M12 40H20"/>';
  const artPrint='<rect width="32" height="47" fill="#eedab2"/><path fill="#40675d" d="M2 2H30L2 43Z"/><circle fill="#cb733e" cx="20" cy="31" r="10"/><path d="M2 2L30 45H18Z" fill="#273b3b"/><path stroke="#fef2c7" stroke-width="2" d="M5 40L27 5"/>';
  // A shallow plinth and narrower carriageway leave room for the shopfronts.
  ground(world,'base-shadow',13,79,1030,392,25);
  addBlock(world,'foundation',[0,13,60],[1040,18,400]);
  addBlock(world,'asphalt',[0,2,60],[1038,4,398]);
  addBlock(world,'sidewalk',[0,-2,13],[1038,4,304]);
  addBlock(world,'curbstone',[0,-2,166],[1038,5,5]);
  for(let x=-469;x<=493;x+=80)if(Math.abs(x-140)>43)ground(world,'road-paint',x,213,34,2,-.6);
  for(let z=177;z<258;z+=13)ground(world,'road-paint',140,z,54,7,-.7);

  // Deterministic leaf clusters, two offset silhouettes per tree.
  let seed=95;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function tree(side){
    const x=side*475;
    ground(world,'tree-shadow',x+8,51,91,70,-4.7);
    addBlock(world,'stone',[x,-10,45],[45,12,45]);
    addBlock(world,'soil',[x,-16,45],[38,2,38]);
    for(const angle of [67,0]){
      let art='<path fill="#6b5133" d="M48 162L50 40L54 117L54 162Z"/>';
      for(const [cx,cy] of [[26,62],[69,63],[43,47],[78,36],[24,35],[51,22],[54,76]]){
        art+='<path d="M51 '+(cy+49)+' Q50 '+(cy+27)+' '+cx+' '+cy+'" stroke="#765633" stroke-width="2" fill="none"/>';
        art+=repeat(34,()=>{
          const a=random()*6.28,r=Math.sqrt(random())*21;
          return '<ellipse cx="'+(cx+Math.cos(a)*r).toFixed(1)+'" cy="'+(cy+Math.sin(a)*r*.84).toFixed(1)+'" rx="4.2" ry="3.1" fill="'+['#516739','#768638','#899f4f','#a6b451','#bbc35d'][Math.floor(random()*5)]+'"/>';
        });
      }
      plane(world,'tree',x,-97,45,104,162,art,'rotateY('+angle+'deg)');
    }
  }
  for(const side of [-1,1]){
    tree(side);
    const x=side*448,z=137;
    for(const [y,w,h] of [[-8,15,8],[-17,8,12],[-74,4,110],[-128,15,4],[-151,22,4],[-155,12,6],[-160,5,6]])
      addBlock(world,'street-iron',[x,y,z],[w,h,w]);
    addBlock(world,'lantern-pane',[x,-139,z],[15,19,15]);
    ground(world,'pavement-light',x,z,150,78,-5);
  }
  addSign(world,'Niana Street',[472,-102,140],[77,20,4],'lane-sign');
  const bench=addElevation(world,0);bench.classList.add("bench");
  for(const x of [351,412]) for(const z of [131,149])addBlock(bench,'street-iron',[x,-13,z],[3,18,3]);
  for(const y of [-28,-36])addBlock(bench,'timber',[381,y,130],[80,7,3]);
  for(const x of [351,412])addBlock(bench,'street-iron',[x,-30,128],[3,22,3]);
  addBlock(bench,'timber',[381,-21,140],[80,4,22]);

  // Coffee bar. Keep the interactive jar and terminal on the counter plane.
  addBlock(cafe,'stone',[0,-194,0],[258,8,149]);
  addBlock(cafe,'roof-well',[0,-198,0],[243,2,134]);
  addSign(cafe,'LINK COFFEE',[0,-169,73],[229,34,6]);
  addBlock(cafe,'bar-room lamp-lit',[0,-99,72],[220,98,3]);
  plane(cafe,'bar-art',0,-96,75,216,94,
    '<path stroke="#bc9165" stroke-width="4" d="M0 28H216M0 51H216"/>'+
    repeat(10,i=>'<rect x="'+(i*21+5)+'" y="'+(i%3*3+9)+'" width="13" height="'+(17-i%3*3)+'" rx="2" fill="'+['#a87955','#c2ae87','#596251'][i%3]+'"/>')+
    repeat(6,i=>'<path fill="#fbe2b8" d="M'+(i*31+15)+' 38h16l-2 11h-12z"/>')+
    '<rect x="76" y="53" width="57" height="41" rx="4" fill="#d5ccb5"/><path fill="#413f38" d="M81 64H128V89H81Z"/><path stroke="#c6b18c" stroke-width="4" d="M91 65V73M115 65V73"/><path fill="#faf1dc" d="M85 78H98L96 88H87ZM109 78H122L120 88H111Z"/><circle cx="103" cy="59" r="4" fill="#65594d"/>');
  addBlock(cafe,'awning',[0,-138,96],[247,4,57],-22);
  plane(cafe,'valance',0,-120,123,247,17,repeat(13,i=>'<path fill="'+(i%2?'#ffefcd':'#b4543d')+'" d="M'+(19*i)+' 0h19v8a9.5 8 0 0 1 -19 0Z"/>'));
  addBlock(cafe,'cladding',[0,-23,73],[222,46,6]);
  addBlock(cafe,'counter-sill',[0,-46,85],[233,6,32]);
  const screen=addBlock(cafe,'terminal-case',[59,-65,88],[26,32,6],-8);
  screen.querySelector('.plane-front').classList.add('menu-screen');
  const cat=addElevation(cafe,0);cat.classList.add('cat-model');
  plane(cat,'cat-figure',-53,-67,88,34,38,
    '<path stroke="#ae5437" stroke-width="2.8" d="M11 16L8 3M16 13V0M21 15L25 3"/><path fill="#fff1ce" stroke="#ba9466" d="M5 37Q2 33 7 25Q2 19 5 6L13 11H21L29 6Q32 19 27 25Q32 33 29 37Z"/><path stroke="#ac4e36" stroke-width="2.6" d="M7 26H27"/><circle fill="#eeb243" cx="17" cy="28" r="3"/><path d="M9 18q2-4 4 0m8 0q2-4 4 0M15 20q2 4 4 0" stroke="#5f4234" stroke-width="1.6" fill="none"/>');
  plane(cafe,'',-91,-67,87,32,40,'<g transform="scale(.78)">'+plant+'</g>');
  plane(cafe,'coffee-steam',8,-88,88,23,33,'<path d="M5 32C19 18 -3 17 10 2M15 31Q23 24 16 14" stroke="#fff5e0" stroke-width="2" fill="none"/>');
  plane(cafe,'',102,-20,127,32,40,'<path fill="#b58350" d="M0 40L4 0H28L32 40H28V36H4V40Z"/><rect x="5" y="3" width="22" height="30" fill="#37413c"/><path d="M10 14h10q0 13-10 0M10 23h12M16 11q-4-2 0-5" fill="none" stroke="#fdf1d6"/>');
  plane(cafe,'bike',-122,-24,119,82,48,'<g fill="none" stroke="#423b2a" stroke-width="2.2"><circle cx="16" cy="31" r="15"/><circle cx="66" cy="31" r="15"/><path d="M66 31L55 3H63M25 3H35M30 3L41 32H16L31 12H57L41 32" stroke="#8b5430" stroke-width="3"/></g>');
  for(const x of [-25,32]){
    plane(cafe,'chair',x,-17,132,24,34,'<path d="M4 34L6 16Q-4 1 12 1T18 16L21 34M2 17H22" stroke="#694628" stroke-width="2.8" fill="none"/>');
  }
  addBlock(cafe,'street-iron',[3,-13,143],[3,26,3]);
  ground(cafe,'tabletop',3,143,42,42,-27);
  plane(cafe,'',3,-36,143,16,20,'<g transform="scale(.4)">'+plant+'</g>');

  // Art Deco theatre. The stepped crown continues around the back.
  for(let i=0;i<3;i++){
    addBlock(film,'cinema-cap',[0,-255-i*19,0],[201-56*i,19,140-i*5]);
    for(const d of [-1,1]){
      const h=122+i*19;
      addBlock(film,'fin',[d*(99-i*28),-149-h/2,73],[12,h,7]);
      addBlock(film,'brass',[d*(96-i*28),-149-h/2,77],[2,h-4,2]);
    }
  }
  addBlock(film,'brass',[0,-244,86],[40,164,24]);
  const blade=addSign(film,'CINEMA',[0,-244,99],[39,166,6],'cinema-sign');
  blade.querySelector('.plane-front').innerHTML=Array.from('CINEMA',(l,i)=>'<span style="--i:'+i+'">'+l+'</span>').join('');
  // The sign rises above the building's main hit area.
  blade.onclick=()=>{if(active!==1&&!dragged)visit(1)};
  addBlock(film,'doorway',[32,-58,74],[88,115,7]);
  for(const x of [26,38])addBlock(film,'brass',[x,-53,80],[3,23,4]);
  addBlock(film,'box-base lamp-lit',[-47,-48,83],[59,95,24]);
  for(const y of [-33,-96])addBlock(film,'brass',[-47,y,84],[65,5,28]);
  addSign(film,'TICKET',[-47,-91,96],[57,12,3],'ticket-title');
  for(const d of [-1,1]){
    plane(film,'print-art',d*101,-64,73,32,47,d===1?artPrint:poster);
    plane(film,'rope',d*95,-20,127,55,40,'<path d="M4 7Q27 39 51 7" fill="none" stroke="#9e342b" stroke-width="4"/><path d="M4 6V39M51 6V39M0 39H9M46 39H55" stroke="#aa7833" stroke-width="3"/><g fill="#d5a450"><circle cx="4" cy="5" r="4"/><circle cx="51" cy="5" r="4"/></g>');
  }
  addBlock(film,'step',[0,-2,86],[194,4,42]);
  addBlock(film,'brass',[0,-150,95],[264,5,58]);
  const marquee=addBlock(film,'marquee',[0,-135,95],[262,26,56]);
  marquee.querySelector('.plane-front').innerHTML=repeat(18,i=>'<b style="--i:'+i+'"></b>');

  // Two storeys of the quote studio, with the same window line on both faces.
  addBlock(studio,'stone',[0,-243,0],[262,12,152]);
  addBlock(studio,'skylight',[5,-252,0],[141,7,84]);
  for(const y of [-60,-183]){
    addBlock(studio,'atelier lamp-lit',[3,y,72],[231,102,4]);
    const corner=addElevation(studio,90);
    addBlock(corner,'atelier side-glass lamp-lit',[0,y,126],[138,102,3]);
    plane(corner,'side-art',0,y,128,136,100,'<path stroke="#34453e" stroke-width="4" d="M46 0V100M92 0V100"/><path fill="#fff9db" opacity=".12" d="M0 95L44 0H74L30 100Z"/><g transform="translate(85 50)">'+plant+'</g>');
    for(const x of [-112,116])addBlock(studio,'street-iron',[x,y,76],[4,105,6]);
  }
  addBlock(studio,'stone',[0,-121,0],[257,22,146]);
  addSign(studio,'ZHIMU',[0,-121,76],[246,26,8]);
  const shelf='<path d="M6 0V92M40 0V92M6 29H40M6 60H40" stroke="#825e40" fill="none" stroke-width="4"/>'+repeat(6,i=>'<rect x="'+(9+5*i)+'" y="'+(14-i%3*4)+'" width="4" height="'+(13+i%3*4)+'" fill="'+['#cc9458','#665541','#f8e5b9'][i%3]+'"/>');
  plane(studio,'room-art',0,-183,75,224,100,shelf+
    '<g transform="translate(180 9) scale(.9)">'+artPrint+'</g><path stroke="#353d34" d="M44 59L96 22L155 12L160 26" stroke-width="3.5" fill="none"/><path fill="#37413b" d="M146 37L154 24H165L174 37Z"/><ellipse cx="159" cy="38" rx="14" ry="2.5" fill="#fff0a9"/><path d="M71 67Q55 32 84 45L96 64M135 65Q145 34 162 49L158 65" fill="#ecce91"/><path d="M112 70V99M82 68L75 94M151 68L158 94" stroke="#664731" stroke-width="5"/><ellipse cx="115" cy="65" rx="54" ry="11" fill="#ac6638"/><ellipse cx="115" cy="62" rx="54" ry="10" fill="#d89550"/><g transform="translate(175 50)">'+plant+'</g>');
  plane(studio,'room-art',0,-61,75,224,100,'<path stroke="#795034" stroke-width="4" d="M25 23H180M49 70V100M191 70V100"/><g transform="translate(3 49)">'+plant+'</g><g transform="translate(145 2) scale(.4)">'+plant+'</g><path fill="#fff0c9" d="M39 47L45 31H57L63 47Z"/><path d="M51 47V70" stroke="#523d28" stroke-width="2"/>');
  addBlock(studio,'timber',[10,-39,81],[181,6,16]);
  addBlock(studio,'terminal-case',[-12,-49,79],[7,14,7]);
  addBlock(studio,'terminal-case',[-12,-74,80],[65,40,6]).querySelector('.plane-front').classList.add('quote-monitor');
  addBlock(studio,'printer',[65,-53,83],[38,21,16]);
  plane(studio,'quote-strip',65,-29,93,27,40);
  const trigger=document.createElement('button');
  trigger.type='button';trigger.className='print-brief';trigger.textContent='取简报';
  trigger.setAttribute('aria-label','从打印机取出需求简报');
  studio.append(trigger);
  for(const y of [-60,-183])plane(studio,'glaze',0,y,96,224,101);

  for(const building of [cafe,film,studio]){
    ground(building,'cast',23,-10,263,155);
    for(const angle of [-90,90]){
      if(building===studio&&angle===90)continue;
      const side=addElevation(building,angle);
      addWindow(side,0,-70,66,69,126);
      if(building!==cafe)addWindow(side,0,-181,66,63,126);
    }
    const rear=addElevation(building,180);
    const label=building.querySelector('.rear');
    addSign(rear,label.textContent,[0,-parseFloat(building.style.getPropertyValue('--h'))+24,74],[218,19,3],'back-sign');
    label.textContent='';
    addWindow(rear,-55,-76,66,58,72);
    addBlock(rear,'back-door',[56,-43,74],[42,83,5]);
    addBlock(rear,'window-sill',[56,-86,76],[51,3,15]);
    if(building!==cafe)addWindow(rear,0,-164,156,55,72);
  }
}
