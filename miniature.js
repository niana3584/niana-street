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
    // Keep the 3D anchor fixed while the artwork moves in its own plane.
    if(['tree','ivy','coffee-steam'].includes(cls)){
      const layer=document.createElement('span');
      layer.className='air-layer';
      layer.style.backgroundImage=p.style.backgroundImage;
      p.style.backgroundImage='none';
      if(x>0 && cls==='tree')layer.style.animationDelay='-1.3s';
      p.append(layer);
    }
    parent.append(p);
    return p;
  }
  const ground=(parent,cls,x,z,w,h,y=-.7)=>plane(parent,cls,x,y,z,w,h,'','rotateX(90deg)');
  const plant='<path fill="#566d42" d="M20 35Q-9 18 2 11Q11 10 18 27Q5 1 14 0Q23 0 21 23Q25 2 34 4Q41 8 24 27Q40 10 40 19L24 36Z"/><path fill="#899550" d="M18 33Q-5 29 2 20Q9 18 18 33M22 30Q12 10 20 8Q25 8 22 30M22 34Q31 19 38 24Q39 33 22 34"/><path fill="#b76240" d="M8 31H34L31 49H11Z"/><path stroke="#f3c894" stroke-width="3" d="M7 32H35"/>';
  const poster='<rect width="32" height="47" fill="#e7cd98"/><path fill="#ae503a" d="M2 2H30V45H2Z"/><path fill="#294d49" d="M2 41L30 6V45H2Z"/><circle cx="16" cy="20" r="11" fill="#f5dfad"/>'+repeat(5,i=>'<circle cx="16" cy="14" r="2.7" transform="rotate('+i*72+' 16 20)" fill="#524432"/>')+'<path stroke="#fff0cb" d="M8 37H24M12 40H20"/>';
  const artPrint='<rect width="32" height="47" fill="#eedab2"/><path fill="#40675d" d="M2 2H30L2 43Z"/><circle fill="#cb733e" cx="20" cy="31" r="10"/><path d="M2 2L30 45H18Z" fill="#273b3b"/><path stroke="#fef2c7" stroke-width="2" d="M5 40L27 5"/>';
  // A shallow plinth and narrower carriageway leave room for the shopfronts.
  ground(world,'base-shadow',0,60,1039,399,22.1);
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
        art+=repeat(46,()=>{
          const a=random()*6.28,r=Math.sqrt(random())*21;
          return '<ellipse cx="'+(cx+Math.cos(a)*r).toFixed(1)+'" cy="'+(cy+Math.sin(a)*r*.84).toFixed(1)+'" rx="3.4" ry="2.45" fill="'+['#516739','#768638','#899f4f','#a6b451','#bbc35d'][Math.floor(random()*5)]+'"/>';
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

  // Bake a fine, repeatable material grain once. Text, controls and the
  // transparent panes are deliberately excluded from this texture.
  const texture=document.createElement('canvas');
  texture.width=texture.height=96;
  const context=texture.getContext('2d');
  if(context){
    const grain=context.createImageData(96,96);
    for(let k=0;k<grain.data.length;k+=4){
      const value=random()<.5?250:28;
      grain.data[k]=grain.data[k+1]=grain.data[k+2]=value;
      grain.data[k+3]=Math.floor(17*random());
    }
    context.putImageData(grain,0,0);
    world.style.setProperty('--grain','url("'+texture.toDataURL()+'")');
  }

  // Local floor planes stay attached to their subjects through orbit/zoom.
  const shade=(parent,x,z,w,h,y=-.8)=>ground(parent,'footprint',x,z,w,h,y);
  for(const side of [-1,1]){
    const x=448*side;
    shade(world,x,137,43,28,-5.4);
    ground(world,'pole-cast',x+34,120,78,43,-5.5);
    plane(world,'light-halo',x,-139,146,88,88);
    plane(world,'lamp-cage',x,-141,145.5,25,44,
      '<path stroke="#25362f" stroke-width="1.6" d="M3 14L6 35M22 14L19 35M12 14V35"/><path fill="#293a32" d="M0 13L12 4L25 13Z"/><circle cx="12" cy="4" r="2.8" fill="#9d7647"/>');
    const bed=plane(world,'groundcover',side*475,-23,64,44,18,
      repeat(60,()=>'<ellipse cx="'+(3+random()*38).toFixed(1)+'" cy="'+(5+random()*8).toFixed(1)+'" rx="2.4" ry="4" fill="'+['#53683a','#839248','#a7aa55','#697d40'][Math.floor(random()*4)]+'"/>'));
    bed.style.borderBottom='2px solid #675331';
    shade(world,side*475,45,90,67,-5);
    ground(world,'tree-cast',side*475+19,15,81,98,-5.2);
  }
  shade(bench,385,140,116,41,-5.2);
  for(const [x,z,w,h] of [[-122,119,105,21],[6,137,117,40],[102,127,46,24]])shade(cafe,x,z,w,h);
  for(const x of [-118,-72,72,118])shade(film,x,127,29,18);
  // Warm reflections are confined to the road under each lamp.
  for(const x of [-448,448])ground(world,'road-glimmer',x,207,121,98,-.45);
  ground(cafe,'canopy-shadow',-9,94,243,43,-1.6);
  ground(film,'canopy-shadow',-8,98,253,53,-1.5);
  // Street lights and shop interiors are separate light sources.
  for(const [b,w,z] of [[cafe,270,116],[film,310,116],[studio,280,113]]){
    ground(b,'window-spill',0,z,w,Math.min(119,(165-z-(b===cafe?4:0))*2),-1.25);
    ground(b,'wall-foot',0,76,276,32,-.5);
  }
  ground(film,'door-mat',31,114,75,34,-1.6);
  for(const d of [-1,1]){
    const x=d*101;
    addBlock(film,'brass',[x,-103,79],[17,3,9]);
    plane(film,'poster-light',x,-76,84,56,64);
  }
  plane(film,'foyer-light',0,-96,105,249,53);
  plane(film,'ticket-window',-47,-59,96,52,46,
    '<path stroke="#bf9a65" stroke-width="1.4" d="M4 0V45M48 0V45M0 34H52"/><path fill="#f8d693" d="M12 24L16 15H25L29 24Z"/><path stroke="#997044" stroke-width="2" d="M20 24V33M15 33H25"/><path stroke="#ffebbc" stroke-width="1.5" d="M33 29H43M34 31H44"/><path d="M6 0H20L7 32Z" fill="#fff9e5" opacity=".13"/>');
  const leafGroups=repeat(20,()=>{
    const x=Math.floor(random()*954+18),y=Math.floor(random()*69+1);
    return '<ellipse transform="rotate('+Math.floor(random()*160)+' '+x+' '+y+')" cx="'+x+'" cy="'+y+'" rx="3.8" ry="1.6" fill="'+['#9f632c','#b79338','#d4ab49','#965136'][Math.floor(random()*4)]+'"/>';
  });
  plane(world,'leaves',0,-5.45,125,1000,78,leafGroups,'rotateX(90deg)');
  // Recessed kerb drains and a slatted bench.
  for(const x of [-370,337])ground(world,'drain',x,176,39,10,-1);
  for(const x of [350,412])plane(bench,'arm-rest',x,-24,141,28,35,
    '<path d="M2 0V31M2 8H17Q26 8 26 17V34" fill="none" stroke="#364336" stroke-width="3"/>','rotateY(-90deg)');

  // Kerb joints and flush service covers sit below the street furniture.
  for(const x of [-206,276]){
    ground(world,'service-cover',x,191,23,23,-.55);
  }
  for(const x of [-448,448]){
    ground(world,'lamp-apron',x,149,122,31,-5.65);
  }
  // Coffee bar. Keep the interactive jar and terminal on the counter plane.
  addBlock(cafe,'stone',[0,-194,0],[258,8,149]);
  addBlock(cafe,'roof-well',[0,-198,0],[243,2,134]);
  // A raised coping and its shallow inner shadow frame the recessed roof.
  for(const side of [-1,1]){
    addBlock(cafe,'coping',[0,-201,side*70],[255,6,6]);
    addBlock(cafe,'coping',[side*124,-201,0],[7,6,135]);
  }
  ground(cafe,'planter-shadow',79,46,92,38,-199.4);
  addSign(cafe,'LINK COFFEE',[0,-169,73],[229,34,6]);
  // Recessed board, twin enamel rosettes, metal arms under the canvas.
  for(const d of [-1,1]){
    plane(cafe,'bean-mark',d*89,-169,76.6,16,16,
      '<circle cx="8" cy="8" r="7.5" fill="#884732"/><g transform="rotate(33 8 8)"><ellipse cx="8" cy="8" rx="3.3" ry="5.4" fill="#f9e6c4"/><path d="M8 2C4 7 12 9 8 14" fill="none" stroke="#884732" stroke-width="1.2"/></g>');
    addBlock(cafe,'canvas-arm',[d*115,-106,95],[2.5,2.5,56],38);
    addBlock(cafe,'wood-post',[d*110,-92,76],[6,91,7]);
  }
  addBlock(cafe,'bar-room lamp-lit',[0,-99,72],[220,98,3]);
  plane(cafe,'bar-art',0,-96,75,216,94,
    '<path stroke="#bc9165" stroke-width="4" d="M0 28H216M0 51H216"/>'+
    repeat(10,i=>'<rect x="'+(i*21+5)+'" y="'+(i%3*3+9)+'" width="13" height="'+(17-i%3*3)+'" rx="2" fill="'+['#a87955','#c2ae87','#596251'][i%3]+'"/>')+
    repeat(6,i=>'<path fill="#fbe2b8" d="M'+(i*31+15)+' 38h16l-2 11h-12z"/>')+
    '<path d="M1 84H215" stroke="#54381e" stroke-width="2"/>');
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
  // Wheels, basket and handlebars occupy different depth planes.
  const spokes=repeat(8,i=>'<path d="M0 -14V14" transform="rotate('+i*22.5+')" stroke="#7a7461" stroke-width=".5"/>');
  for(const x of [-147,-97]){
    plane(cafe,'wheel',x,-16,119,34,34,'<g transform="translate(17 17)">'+spokes+'<circle r="15" stroke="#3a3329" stroke-width="2.4" fill="none"/><circle r="2" fill="#594132"/></g>');
    shade(cafe,x,119,30,8);
  }
  plane(cafe,'bike',-122,-24,120,82,48,
    '<g fill="none" stroke-linecap="round"><path d="M66 32L55 4H63M30 5L41 32H16L31 13H58L41 32" stroke="#94502b" stroke-width="2.8"/><path d="M26 5H35M54 4H61M16 30L41 32L46 37" stroke="#3b3933" stroke-width="2.4"/><circle cx="41" cy="32" r="5" stroke="#49392e" stroke-width="1.6"/></g>');
  addBlock(cafe,'basket',[-95,-35,120],[16,12,12]);
  addBlock(cafe,'street-iron',[-107,-44,120],[3,2,17]);
  for(const x of [-26,32]){
    addBlock(cafe,'seat',[x,-17,132],[20,3,18]);
    for(const d of [-1,1])for(const z of [125,139])addBlock(cafe,'chair-frame',[x+d*8,-8,z],[2,16,2]);
    plane(cafe,'chair',x,-25,124,24,22,'<path d="M4 22L4 13Q-2 2 12 2T20 13V22M5 8H19" stroke="#694628" stroke-width="2.6" fill="none"/>');
  }
  addBlock(cafe,'street-iron',[3,-13,143],[3,26,3]);
  ground(cafe,'tabletop',3,143,42,42,-27);
  plane(cafe,'',-5,-36,140,16,20,'<g transform="scale(.4)">'+plant+'</g>');

  ground(cafe,'saucer',10,148,14,14,-27.7);
  addBlock(cafe,'porcelain',[10,-31,148],[8,6,8]);
  ground(cafe,'coffee-surface',10,148,6,6,-34.2);
  shade(cafe,3,143,39,18);
  ground(cafe,'tabletop table-lip',3,143,42,42,-25);
  plane(cafe,'counter-menu',34,-80,78,27,49,
    '<rect x="1" y="1" width="25" height="47" rx="1" stroke="#ab875c" fill="#27352d"/><text x="13" y="10" fill="#fff6ce" text-anchor="middle" font-size="5">MENU</text>'+repeat(5,i=>'<path d="M5 '+(16+i*6)+'h11m3 0h3" stroke="#f2dab0" stroke-width="1"/>'));

  // A shallow planter at the roof edge breaks up the straight cornice.
  addBlock(cafe,'terracotta',[89,-204,53],[58,11,25]);
  const leafColor=['#48613c','#7a8d47','#99a651','#aeb652','#587941'];
  function ivy(count){
    return repeat(count,i=>{
      const x=4+random()*61, end=13+random()*25, tilt=random()*5-2.5;
      const path='<path d="M'+x+' 8l'+tilt+' '+(end-8)+'" stroke="#506436" fill="none"/>';
      return path+repeat(7,j=>{
        const y=5+(end-5)*j/7;
        return '<ellipse rx="2.5" ry="3.8" fill="'+leafColor[Math.floor(random()*5)]+'" transform="translate('+(x+tilt*j/7+(j%2?2:-2)).toFixed(1)+' '+y.toFixed(1)+') rotate('+(j%2?-44:44)+')"/>';
      });
    });
  }
  plane(cafe,'ivy',89,-194,78,70,43,ivy(13));
  plane(cafe,'ivy',89,-203,60,70,43,ivy(9));
  plane(cafe,'bar-shade',0,-92,76,218,85);
  for(const x of [-73,79]){
    plane(cafe,'copper-drop',x,-106,81,27,31,
      '<path stroke="#3c3025" stroke-width="2" d="M13 0V13"/><path fill="#a46537" d="M2 25Q3 14 13 12Q24 14 25 25"/><ellipse cx="13" cy="25" rx="12" ry="2.5" fill="#fff5c3"/>');
    plane(cafe,'counter-glow',x,-78,84,106,78);
  }
  plane(cafe,'espresso',-1,-67,82,57,38,
    '<defs><linearGradient id="metal"><stop stop-color="#85786a"/><stop offset=".24" stop-color="#eee3cb"/><stop offset=".68" stop-color="#ad9e89"/><stop offset="1" stop-color="#d9cbb2"/></linearGradient></defs>'+
    '<rect x="0" y="1" width="57" height="37" rx="3" fill="url(#metal)"/><rect x="4" y="12" width="49" height="22" fill="#3e362c"/><circle cx="28" cy="7" r="4.5" stroke="#403527" fill="#fff0d5"/><path d="M28 8L30 5" stroke="#493728"/>'+
    '<path stroke="#c6ad89" stroke-width="3" d="M15 13V20M40 13V20M9 15H22M35 15H47"/><path fill="#f6e7cf" d="M9 24h13l-2 8H11ZM35 24h13l-2 8H37Z"/><circle fill="#874532" cx="47" cy="7" r="2"/><circle fill="#566b40" cx="10" cy="7" r="2"/>');
  for(const x of [-90,-53,-3,58]) shade(cafe,x,87,45,17,-49.4);

  // Art Deco theatre. The stepped crown continues around the back.
  for(let i=0;i<3;i++){
    addBlock(film,'cinema-cap',[0,-255-i*19,0],[201-56*i,19,140-i*5]);
    for(const d of [-1,1]){
      const h=122+i*19;
      addBlock(film,'fin',[d*(99-i*28),-149-h/2,73],[12,h,7]);
      addBlock(film,'brass',[d*(96-i*28),-149-h/2,77],[2,h-4,2]);
    }
  }
  // Recessed fan motifs sit between the theatre's vertical fins.
  for(const d of [-1,1]){
    for(const col of [0,1]){
      const x=d*(57+28*col);
      plane(film,'fan-panel',x,-203,71,16,78,
        '<path fill="#264a42" d="M0 9L8 0L16 9V78H0Z"/><g stroke="#d9b579" stroke-width=".85" fill="none"><path d="M1 77V10L8 2L15 10V77M8 15V70M2 12L8 37L14 12M2 29L8 50L14 29"/><path fill="#d9b579" d="M8 56L11 62L8 68L5 62Z"/></g>');
    }
  }
  addBlock(film,'brass',[0,-244,86],[40,164,24]);
  const blade=addSign(film,'CINEMA',[0,-244,99],[39,166,6],'cinema-sign');
  blade.querySelector('.plane-front').innerHTML=Array.from('CINEMA',(l,i)=>'<span style="--i:'+i+'">'+l+'</span>').join('');
  // The sign rises above the building's main hit area.
  blade.onclick=()=>{if(active!==1&&!dragged)visit(1)};
  for(const d of [-1,1]){
    addBlock(film,'poster-box',[d*101,-64,71],[38,53,3]);
    addBlock(film,'brass',[d*116,-63,79],[2,50,2]);
    for(const x of [72,118])addBlock(film,'brass',[d*x,-2,127],[10,3,10]);
  }
  for(const x of [-13,77])addBlock(film,'door-jamb',[x,-61,78],[5,121,7]);
  addBlock(film,'brass',[32,-92,79],[86,2,3]);
  addBlock(film,'brass',[32,-9,79],[86,5,3]);
  addBlock(film,'doorway',[32,-58,74],[88,115,7]);
  for(const x of [26,38])addBlock(film,'brass',[x,-53,80],[3,23,4]);
  addBlock(film,'box-base lamp-lit',[-47,-48,83],[59,95,24]);
  for(const y of [-33,-96])addBlock(film,'brass',[-47,y,84],[65,5,28]);
  addSign(film,'TICKET',[-47,-89,98],[57,12,3],'ticket-title');
  for(const d of [-1,1]){
    plane(film,'print-art',d*101,-64,73,32,47,d===1?artPrint:poster);
    plane(film,'rope',d*95,-20,127,55,40,'<path d="M4 7Q27 39 51 7" fill="none" stroke="#9e342b" stroke-width="4"/><path d="M4 6V39M51 6V39M0 39H9M46 39H55" stroke="#aa7833" stroke-width="3"/><g fill="#d5a450"><circle cx="4" cy="5" r="4"/><circle cx="51" cy="5" r="4"/></g>');
  }
  addBlock(film,'step',[0,-2,86],[194,4,42]);
  addBlock(film,'brass',[0,-150,95],[264,5,58]);
  const marquee=addBlock(film,'marquee',[0,-135,95],[262,26,56]);
  marquee.querySelector('.plane-front').innerHTML=repeat(18,i=>'<b style="--i:'+i+'"></b>');

  const board=plane(film,'show-board',0,-139,123.6,241,14);
  board.textContent='✦　 N I A N A　 P I C T U R E S　 ✦';
  plane(film,'booth-glass',-47,-59,97,50,45);
  ground(film,'box-shadow',-47,95,100,58,-4.3);

  // The street-facing walls are glass. Place the work surfaces, shelving and
  // lights at separate depths so that the view through the corner has parallax.
  addBlock(studio,'stone',[0,-243,0],[262,12,152]);
  addBlock(studio,'skylight',[5,-252,0],[141,7,84]);
  addBlock(studio,'stone',[0,-121,0],[257,22,146]);
  addSign(studio,'ZHIMU',[0,-121,76],[246,26,8]);
  addBlock(studio,'stone',[0,-4,0],[253,8,143]);
  for(const d of [-1,1]){
    addBlock(studio,'fascia',[0,-121+d*10,80.5],[249,1.5,2]);
    addBlock(studio,'fascia',[0,d===1?-9:-236,72],[249,3,5]);
  }
  const corner=addElevation(studio,90);
  const glints=[];
  for(const [level,y] of [['downstairs',-59],['upstairs',-184]]){
    const h=level==='downstairs'?103:106;
    plane(studio,'plaster '+level,0,y,-68,249,h);
    plane(studio,'plaster return-wall',-124,y,0,139,h,'','rotateY(90deg)');
    ground(studio,'oak-floor '+level,0,0,250,140,level==='downstairs'?-8.4:-132.4);
    plane(studio,'ceiling',0,y-h/2,0,250,140,'','rotateX(-90deg)');
    for(const x of [-121,121])addBlock(studio,'mullion',[x,y,68],[7,h,5]);
    for(const x of [-67,-25,25,68])addBlock(corner,'mullion',[x,y,123],[3,h,4]);
    glints.push(plane(corner,'glaze corner-window',0,y,125,140,h));
    glints.push(plane(studio,'glaze '+level,0,y,71,247,h));
  }
  // Skylight projection on the meeting floor, with the mullions left in shadow.
  ground(studio,'sun-grid',-12,14,155,95,-133.1);
  for(const x of [-67,-25,25,68]){
    ground(studio,'window-shadow',x,52,4,37,-8.8);
  }
  // Only the glass changes with the camera. No animation loop while idle.
  window.addEventListener('streetcamerachange',()=>{
    const angle=yaw*Math.PI/180;
    const front=(50+Math.sin(angle)*45).toFixed(1)+'% 50%, 50% 50%';
    const side=(50+Math.cos(angle)*45).toFixed(1)+'% 50%, 50% 50%';
    for(const pane of glints){
      pane.style.backgroundPosition=pane.classList.contains('corner-window')?side:front;
    }
  });
  const books=(count)=>repeat(count,i=>{
    const h=13+(i*13%9);
    return '<rect x="'+(i*5)+'" y="'+(23-h)+'" width="4" height="'+h+'" fill="'+['#a35337','#354438','#dfc09a','#f1debd','#827355'][i%5]+'"/>';
  });
  const shelf='<path d="M1 0V94M51 0V94M1 25H51M1 54H51M1 82H51" stroke="#704626" fill="none" stroke-width="3"/><g transform="translate(4 0)">'+books(7)+'</g><g transform="translate(20 29)">'+books(6)+'</g><g transform="translate(5 57)">'+books(8)+'</g>';
  for(const y of [-227,-202,-173,-145]){
    addBlock(studio,'walnut',[-89,y,-57],[55,2.5,18]);
  }
  for(const x of [-115,-63])addBlock(studio,'walnut',[x,-181,-57],[2.5,94,18]);
  for(const x of [-42,42]){
    addBlock(studio,'leather',[x,-152,-12],[33,4,26]);
    addBlock(studio,'leather',[x,-162,-24],[32,19,5],-7);
  }
  // Suspended warm rail, recessed cove and window reveal.
  for(const x of [-32,32])addBlock(studio,'wire',[x,-226,7],[1,22,1]);
  addBlock(studio,'rail',[0,-215,7],[72,3,4]);
  plane(studio,'rail-light',0,-213,9.4,70,2.4);
  plane(studio,'shelf-wash',-89,-188,-46,57,78);
  for(const y of [-184,-59]){
    plane(studio,'reveal',0,y+49,69,244,5);
  }
  plane(studio,'bookcase',-89,-180,-55,52,94,shelf);
  plane(studio,'wall-art',69,-188,-65,32,47,artPrint);
  plane(studio,'studio-plant',89,-159,16,40,50,plant);
  ground(studio,'contact',0,12,162,95,-133);
  for(const x of [-42,42]){
    shade(studio,x,-18,49,28,-133);
    plane(studio,'lounge-chair',x,-153,-18,38,42,
      '<path d="M7 41L11 22H29L32 41" stroke="#53381e" stroke-width="3" fill="none"/><path d="M4 25L1 8Q1 1 8 1H29Q36 1 37 8L34 25Z" fill="#c29361"/><rect x="4" y="5" width="30" height="17" rx="4" fill="#e0bd88"/>');
  }
  addBlock(studio,'walnut',[0,-148,15],[9,32,9]);
  ground(studio,'meeting-edge',0,15,113,65,-162);
  ground(studio,'meeting-top',0,15,114,66,-165);
  plane(studio,'desk-vase',-9,-173,19,14,18,'<g transform="scale(.35)">'+plant+'</g>');
  plane(studio,'task-light',73,-209,-6,37,54,
    '<path stroke="#303933" stroke-width="3" d="M18 0V25" fill="none"/><path fill="#313e36" d="M2 39L12 23H24L34 39Z"/><ellipse cx="18" cy="39" rx="16" ry="3" fill="#fff1be"/>');
  plane(studio,'read-light',73,-186,0,105,74);
  addBlock(studio,'walnut',[-17,-73,-54],[167,4,18]);
  plane(studio,'bookcase',-60,-86,-48,65,23,books(12));
  plane(studio,'studio-plant',40,-86,-49,20,25,'<g transform="scale(.5)">'+plant+'</g>');
  plane(studio,'studio-plant',-95,-40,30,53,65,'<g transform="scale(1.3)">'+plant+'</g>');
  plane(studio,'task-light',-61,-64,39,35,42,
    '<path d="M17 39V13M6 39H28" stroke="#614225" stroke-width="3"/><path fill="#f4dfb5" d="M2 20L9 2H26L33 20Z"/><ellipse cx="17" cy="20" rx="15" ry="2" fill="#fff4cb"/>');
  plane(studio,'read-light',-61,-64,47,93,68);
  ground(studio,'contact',9,34,211,68,-9);
  for(const x of [-69,91])addBlock(studio,'walnut',[x,-24,36],[5,31,14]);
  addBlock(studio,'walnut',[10,-40,33],[181,6,56]);
  addBlock(studio,'terminal-case',[-12,-49,32],[7,14,7]);
  addBlock(studio,'terminal-case',[-12,-71,32],[65,40,6]).querySelector('.plane-front').classList.add('quote-monitor');
  plane(studio,'quote-screen',-12,-71,35.35,58,33,
    '<rect width="58" height="33" fill="#f7f5e9"/><path fill="#214e43" d="M0 0H58V6H0Z"/><path fill="#ccd6c8" d="M0 6H12V33H0Z"/><path stroke="#f4eac8" stroke-width="2" d="M3 3H19"/>'+repeat(4,i=>'<path stroke="#768e82" stroke-width="1.3" d="M16 '+(10+5*i)+'h'+(14+i*3)+' M46 '+(10+5*i)+'h8"/>')+'<path stroke="#ad653c" stroke-width="2" d="M40 30H54"/>');
  addBlock(studio,'printer-tray',[65,-65,45],[31,2,20]);
  ground(studio,'plans',31,43,24,29,-43.6);

  ground(studio,'keyboard',-12,47,51,13,-44);
  addBlock(studio,'printer',[65,-54,44],[38,21,30]);
  plane(studio,'quote-strip',65,-30,62,27,40);
  const trigger=document.createElement('button');
  trigger.type='button';trigger.className='print-brief';trigger.textContent='取简报';
  trigger.setAttribute('aria-label','从打印机取出需求简报');
  studio.append(trigger);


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
