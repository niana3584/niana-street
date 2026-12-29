/* A progressively enhanced journal. Ordinary project links remain usable without this file. */
(() => {
  const body = document.body;
  if (!body.matches('.directory-page.has-tabs:not(.space)') ||
      getComputedStyle(body).getPropertyValue('--folio-enabled').trim() !== '1' ||
      typeof select !== 'function' || typeof readProject !== 'function') return;
  const area = body.querySelector('.spread');
  const menu = area.querySelector('nav'), rows = [...menu.children];
  const action = area.querySelector('#read');
  if (rows.length !== 4 || !action) return;
  const registry = window.StreetProjects?.projects;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const svg = (path,view='0 0 24 24') =>
    `<svg viewBox="${view}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45" aria-hidden="true"><path d="${path}"/></svg>`;
  const photo = file => `<img draggable="false" decoding="async" alt="" data-photo="assets/${file}">`;
  const print = (no, title, content) => `<span class="fp-edge"><b>${no}</b><span>${title}</span></span>${content}`;
  const screen = (no,title,file) => print(no,title,`<span class="fp-screen">${photo(file)}</span>`);
  const issues = [
    {
      ink:'#a4452e', shade:'latte', labels:['菜单草图','咖啡海报','点单界面'],
      pages:[
        print('01','草图手记',`<span class="fp-note">分类怎么排？</span>${photo('case-coffee-2a3357d3a8.webp')}<span class="fp-pencil">横向滑动　或　分栏列表</span>`),
        `<span class="fp-sun"></span><span class="fp-mark">零 刻 咖 啡</span><b class="fp-display">Link Coffee</b><span class="fp-orb"></span>${photo('coffee-a05c0400ad.webp')}<span class="fp-spark">✦</span><span class="fp-brand">EXPLORE THE MENU</span>`,
        screen('01','点单界面','link-step-order.jpg')
      ]
    },{
      ink:'#2e6251',shade:'cinema',labels:['入场券','放映画幅','选片界面'],
      pages:[
        `<span class="fp-tkt">NIANA<span>PICTURES</span></span><span class="fp-ticket-cut">入 场 券</span><span class="fp-time">20:30</span><span class="fp-seat">03 厅　·　06 排　08 座</span><span class="fp-barcode"></span>`,
        `<span class="fp-filmstill">${photo('studio-film.jpg')}</span><span class="fp-film-header">✦　 NIANA PICTURES　 ✦</span><b class="fp-film-title">如影随心</b><span class="fp-film-line">A NIGHT AT THE CINEMA</span><span class="fp-perf"></span>`,
        print('02','选片界面',`<span class="fp-films">${photo('case-film-e23513aa71.webp')}</span><span class="fp-foot">在家看　 /　 去影院</span>`)
      ]
    },{
      ink:'#3d5e79',shade:'plan',labels:['报价清单','门店图纸','手机配单'],
      pages:[
        print('03','内部核算',`<b class="fp-quote">报价清单</b><span class="fp-table">${[['金属壁装支架','184'],['经济款雷达','2,099'],['TMC3A3-ES','2,128'],['嵌入式终端','6,468']].map(x=>`<span>${x[0]}<b>¥${x[1]}</b></span>`).join('')}</span><span class="fp-total">¥10,879</span>`),
        `<span class="fp-register"></span><span class="fp-draw">ZHIMU</span><span class="fp-sku">智眸　/　安防报价</span>${photo('zhimu/store-study.svg')}<span class="fp-scale">门店示意图<span>FIG. 03</span></span>`,
        screen('03','手机配单','zhimu/phone-added.png')
      ]
    },{
      ink:'#803244',shade:'hotel',labels:['入住凭证','房间钥匙','试装界面'],
      pages:[
        `<span class="fp-reg-title">午夜旅店</span><span class="fp-reg-room">13</span><span class="fp-register-text">ROOM　 /　 GUEST</span>${photo('nc-bell.webp')}<span class="fp-reg-cut">凭此卡入住</span>`,
        `<span class="fp-arch"></span><span class="fp-star">✧</span><b class="fp-display">NightCast</b><span class="fp-hall">万 圣 夜 行</span><span class="fp-no">13</span>${photo('nc-key.webp')}<span class="fp-check">MIDNIGHT　 INN</span>`,
        screen('04','试装界面','nc-rehearse.jpg')
      ]
    }
  ];
  const deck=document.createElement('section');
  deck.className='fp-deck';
  deck.setAttribute('aria-label','项目图页');
  deck.innerHTML=`<div class="fp-board"></div><div class="fp-labels" role="group" aria-label="切换图页">${[0,1,2].map(()=>'<button type="button"></button>').join('')}</div>`;
  const board=deck.firstElementChild, labels=[...deck.lastElementChild.children];
  const fold=document.createElement('button');
  fold.type='button'; fold.className='fp-fold';
  fold.innerHTML=''+svg('M9 6V2h7v4M7 7l-4 2 4 12 2-1M18 7l4 2-4 12-2-1M9 6h7v15H9z')+'<span></span>';
  const piles=issues.map(({shade,pages,labels},n)=>{
    const pile=document.createElement('div');
    pile.className='fp-pile '+shade;
    pile.style.setProperty('--fp-ink',issues[n].ink);
    pile.setAttribute('aria-hidden','true');
    pile.innerHTML=pages.map((content,i)=>`<button type="button" tabindex="-1" aria-label="${labels[i]}" class="fp-paper fp-sheet${i}" data-pos="${i-1}"><span class="fp-face" aria-hidden="true">${content}</span></button>`).join('');
    pile.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{
      img.hidden=true;
      const paper=img.closest('.fp-paper');
      paper.classList.add('fp-missing');
      if(!paper.querySelector('.fp-placeholder')){
        const mark=document.createElement('span');mark.className='fp-placeholder';
        mark.textContent=rows[n].querySelector('small').textContent;
        paper.firstChild.append(mark);
      }
    }));
    board.append(pile);return pile;
  });
  const icons=['M3 8h14v5c0 9-14 9-14 0ZM17 9h2a3 3 0 0 1 0 6h-2M2 21h18M8 5V2m4 3V2','M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4ZM8 9v6','M2 4h20v13H2zM7 21h10m-5-4v4m-6-8V9m4 4V7m4 6v-3','M11 11a5 5 0 1 0-1-1L2 18l4 4 3-3-2-2 5-5'];
  const seal=i=>`<span class="fp-seal" aria-hidden="true"><span>${registry?.[i]?.path?svg(registry[i].path,'16 17 68 68'):svg(icons[i])}</span>${svg('M2 5c8-8 12 8 24-1M2 10c8-8 12 8 24-1M2 15c8-8 12 8 24-1','0 0 28 20')}</span>`;
  const counter=body.querySelector('.intro');
  let project=-1, center=1, hoverTimer=0, drag=null;
  const ring=(v)=>((v%3)+3)%3;
  function expand(value){
    deck.classList.toggle('fp-closed',!value);
    fold.setAttribute('aria-expanded',String(value));
    fold.lastElementChild.textContent=value?'收拢卡片':'展开卡片';
  }
  function front(card) {
    center=card;
    [...piles[project].children].forEach((paper,i)=>{
      const slot=ring(i-card+1)-1;
      paper.dataset.pos=slot;
      paper.setAttribute('aria-label',issues[project].labels[i]+(slot===0?'，'+action.textContent.replace(' ↗',''):'，放到最前'));
      labels[i].setAttribute('aria-pressed',String(i===card));
    });
    deck.classList.toggle('fp-detail',center!==1);
  }
  function settle(){
    if(!drag)return;
    const {paper,id}=drag;drag=null;
    paper.classList.remove('fp-dragging');
    paper.style.removeProperty('--drag');paper.style.removeProperty('--lean');
    if(paper.hasPointerCapture(id))paper.releasePointerCapture(id);
  }
  function activate(n,hard=false){
    clearTimeout(hoverTimer);
    const same=n===project,wasClosed=deck.classList.contains('fp-closed');
    if(same&&!hard&&!wasClosed)return;
    settle();
    if(!same){
      if(n!==active)select(n);
      project=n;
      board.style.setProperty('--travel',n%2?'4deg':'-4deg');
      body.style.setProperty('--fp-ink',issues[n].ink);
      labels.forEach((b,j)=>{b.textContent=issues[n].labels[j]});
      deck.setAttribute('aria-label',projects[n][0]+'图页');
      piles.forEach((pile,k)=>{
        const on=k===n;
        if(on)for(const im of pile.querySelectorAll('[data-photo]')){im.src=im.dataset.photo;im.removeAttribute('data-photo')}
        pile.setAttribute('aria-hidden',String(!on));
        [...pile.children].forEach(p=>p.tabIndex=on?0:-1);
      });
    }
    front(1);
    expand(true);
    if(same&&hard&&!wasClosed&&!reduce.matches){
      const live=piles[n];live.getAnimations?.().forEach(a=>{if(a.id==='refan')a.cancel()});
      live.animate?.([{transform:'scale(1)'},{transform:'scale(.945) translateY(1.4%)',offset:.24},{transform:'scale(1.015)'},{transform:'none'}],{id:'refan',duration:420,easing:'cubic-bezier(.22,.7,.32,1)'});
    }
  }
  const cancelHover=()=>clearTimeout(hoverTimer);
  // A click protects the trip down to the read button. Leaving the list re-enables preview.
  let locked=false;
  menu.addEventListener('pointerleave',()=>{locked=false;cancelHover()});
  rows.forEach((row,i)=>{
    row.style.setProperty('--ink',issues[i].ink);
    row.insertAdjacentHTML('beforeend',seal(i));
    row.onclick=e=>{locked=!!e.detail;activate(i,true)};
    row.addEventListener('pointerenter',e=>{
      cancelHover();
      if(!locked&&e.pointerType==='mouse'&&e.buttons===0)hoverTimer=setTimeout(()=>activate(i),90);
    });
    row.addEventListener('pointerleave',cancelHover);
    row.addEventListener('focus',()=>{if(row.matches(':focus-visible'))activate(i)});
    row.addEventListener('keydown',e=>{
      const k=e.key;if(!['ArrowUp','ArrowDown','Home','End'].includes(k))return;
      e.preventDefault();
      const n=k==='Home'?0:k==='End'?3:(i+(k==='ArrowUp'?3:1))%4;
      activate(n);rows[n].focus();
    });
  });
  fold.onclick=()=>expand(deck.classList.contains('fp-closed'));
  labels.forEach((b,i)=>b.onclick=()=>{front(i);expand(true)});
  board.addEventListener('click',e=>{
    const paper=e.target.closest('.fp-paper');
    if(!paper||paper.parentElement!==piles[project])return;
    if(e.detail&&paper.hasAttribute('data-slid')){paper.removeAttribute('data-slid');return}
    if(deck.classList.contains('fp-closed')){expand(true);return}
    const idx=[...piles[project].children].indexOf(paper);
    if(idx===center)action.click();else front(idx);
  });
  board.addEventListener('pointerdown',e=>{
    const paper=e.target.closest('.fp-paper');
    if(!paper||!e.isPrimary||e.button!==0||drag)return;
    paper.removeAttribute('data-slid');
    if(paper.dataset.pos!=='0'||deck.classList.contains('fp-closed'))return;
    drag={paper,x:e.clientX,y:e.clientY,id:e.pointerId,width:paper.offsetWidth,moved:false};
    paper.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x;
    if(!drag.moved && Math.abs(dx)<7)return;
    if(!drag.moved && Math.abs(e.clientY-drag.y)>Math.abs(dx)){settle();return}
    drag.moved=true;
    const t=Math.max(-.43,Math.min(.43,dx/drag.width))*(reduce.matches?0:1);
    drag.paper.setAttribute('data-slid','');
    drag.paper.classList.add('fp-dragging');
    drag.paper.style.setProperty('--drag',String(t*100)+'%');
    drag.paper.style.setProperty('--lean',String(t*23)+'deg');
  });
  board.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const d=e.clientX-drag.x;
    if(drag.moved&&Math.abs(d)>drag.width*.14)front(ring(center+(d>0?-1:1)));
    settle();
  });
  for(const type of ['pointercancel','lostpointercapture'])board.addEventListener(type,settle);
  window.addEventListener('blur',()=>{cancelHover();settle()});
  window.addEventListener('hashchange',()=>{if(/^#[1-4]$/.test(location.hash)) activate(Number(location.hash[1])-1)});
  area.prepend(deck);counter.append(fold);
  body.classList.add('with-fan');
  if(!reduce.matches) void board.offsetWidth;
  activate(active);
})();
