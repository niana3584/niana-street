// Motion is progressive. Text, figures and controls stay usable with no animations.
const caseMotion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Map();
  function run(node, frames, duration = 300, delay = 0) {
    if (!node || reduced.matches || !node.animate) return;
    active.get(node)?.cancel();
    const animation = node.animate(frames, {
      duration, delay, fill:'backwards', easing:'cubic-bezier(.2,.72,.24,1)'
    });
    active.set(node, animation);
    animation.finished.then(clear, clear);
    function clear() { if (active.get(node) === animation) active.delete(node); }
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) active.forEach(a => a.cancel());
  });
  function reveal(node, offset = 6) {
    run(node, [{opacity:.55, translate:'0 ' + offset + 'px'}, {opacity:1, translate:'0 0'}]);
  }
  function swap(img) {
    if (reduced.matches) return;
    const src = img.src;
    img.decode().then(() => {
      if (img.src === src) run(img, [{opacity:.52, scale:.991}, {opacity:1, scale:1}], 255);
    }, () => {});
  }
  function price(node, old, value) {
    if (value !== old) reveal(node, value > old ? 7 : -7);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const el = entry.target;
        if (el.matches('.study-label i')) {
          run(el,[{scale:'.1 1'},{scale:'1 1'}],410);
        } else if (el.matches('.radar-row')) {
          el.classList.add('in-sight');
        } else reveal(el);
      }
    }, {rootMargin:'0px 0px -9% 0px'});
    document.querySelectorAll('.study-label i,.shop-plan button i,.archive-detail,.work-spread .detail-label,.radar-row,.review-notes span').forEach(el=>observer.observe(el));
  }
  document.querySelectorAll('dialog').forEach(dialog => {
    let opener;
    dialog.addEventListener('beforetoggle', event => {
      if (event.newState === 'open') opener = document.activeElement;
    });
    dialog.addEventListener('close', () => {
      if (opener?.matches('button')) run(opener,[{opacity:.72},{opacity:1}],190);
    });
  });
  return {run, reveal, swap, price, stop: el => active.get(el)?.cancel()};
})();

// Track the section in view without adding history entries or changing scroll position.
(() => {
  // A shared chapter URL should open at its destination, even on a very long page.
  if (location.hash) {
    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';
    window.addEventListener('load', () => requestAnimationFrame(() =>
      requestAnimationFrame(() => html.style.removeProperty('scroll-behavior'))), {once:true});
  }
  const links = [...document.querySelectorAll('.chapter-nav a')];
  const targets = links.map(link => document.querySelector(link.hash));
  const nav = document.querySelector('.chapter-nav');
  const calculator = document.querySelector('.budget');
  const track = document.querySelector('.read-line');
  let current = -1, pending = false;
  function paint() {
    pending = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    const fraction = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
    const position = targets.findLastIndex(el => el.getBoundingClientRect().top <= innerHeight * .27);
    track.style.transform = 'scaleX(' + fraction + ')';
    const box = calculator.getBoundingClientRect();
    nav.classList.toggle('in-calculator', box.height > innerHeight - 55 && box.top < 48 && box.bottom > 90);
    if (position === current) return;
    links[current]?.removeAttribute('aria-current');
    current = position;
    links[current]?.setAttribute('aria-current','location');
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paint);
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.querySelector('main'));
  paint();
})();

// Chapter 03. One local scenario, in whole yuan. No product or customer data.
(() => {
  const root = document.querySelector('#interaction .budget');
  const {lines,base,cost,floor,goal,cut,minRate,money,pct,valid,quote,drawings} = window.storeQuote;
  document.querySelector('#budget-title [data-cut]').textContent = pct(cut);
  // Only distinct, confirmed totals enter the undo stack. Trial views have no side effects.
  let {confirmed:applied, history:previousTotals} = storeQuote.pricing();
  let draft = goal, view = 'list';

  const icon = i => `<svg aria-hidden="true" viewBox="0 0 48 48" fill="white" stroke="#405b6c" stroke-width="1.3" stroke-linejoin="round">${drawings[i]}</svg>`;
  const table = `<table id="store-lines" aria-label="设备及服务清单">
    <thead><tr><th>设备与服务</th><th>数量</th><th>单价 / 元</th><th>小计 / 元</th></tr></thead>
    <tbody>${storeQuote.customer().items.map(({name, spec, count, unit, price}, i) =>
      `<tr><th scope="row"><div>${icon(i)}<span>${name}<small>${spec}</small></span></div></th>
      <td>${count} ${unit}</td><td>${money(price)}</td><td>${money(price * count)}</td></tr>`).join('')}</tbody>
  </table>`;

  const button = (action, title, style = '') =>
    `<button type="button" data-do="${action}" class="${style}">${title}</button>`;
  const row = (label, value) => `<div class="calc-row"><span>${label}</span><strong>${value}</strong></div>`;
  const gapText = gap => gap === 0 ? '正好达到客户目标' :
    `比客户目标${gap > 0 ? '高' : '低'} ${money(Math.abs(gap))}`;
  function sheet(q, client, editing) {
    const details = editing ? `<button type="button" class="lines-toggle" aria-controls="store-lines" aria-expanded="false">查看 ${lines.length} 项明细</button>` : '';
    return `<div class="bill">
      <div class="bill-top"><div><strong>门店监控方案</strong>
      <span>${client ? '客户报价预览' : q.discount ? '已应用整单优惠' : '原始清单'}</span></div>
      ${client ? '<b>ZHIMU</b>' : (view === 'list' && !q.discount ? button('start', '开始试算 →', 'begin') : button('reset', '↺ 重新体验'))}</div>
      <div class="terms"><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 7V5a3 3 0 0 1 6 0v2M3 7h10v7H3zM8 9v3"/></svg>
      ${lines[0][2]} 个点位<i></i>录像保留 30 天<i></i>含施工与调试</div>
      ${details}${table}
      <div class="bill-foot">
        <div>${row('清单小计', money(base))}${row('整单优惠', money(-q.discount))}</div>
        <div class="bill-total">${client ? '报价合计' : '当前报价'}<strong>${money(q.total)}</strong></div>
      </div>
    </div>`;
  }
  const scale = Math.ceil(quote(base).margin / 5) * 5;
  const gaugePosition = q => Math.max(0, q.margin) / scale * 100 + '%';
  function gauge(q) {
    if (q.profit < 0) return '<div class="rate">' + row('模拟内部成本', money(cost)) + '</div>';
    return `<div class="rate" style="--limit:${minRate / scale * 100}%;--mark:${gaugePosition(q)}">
      ${row('毛利率', pct(q.margin))}
      <div class="rail" aria-hidden="true"><b></b><i></i></div>
      <div class="axis"><span>0%</span><span>底线 ${pct(minRate)}</span><span>${pct(scale)}</span></div>
    </div>`;
  }
  function entry() {
    return `<blockquote>“这个价格有点高，预算能不能再降 <em>${pct(cut)}</em>？监控数量和录像时间都不要变。”</blockquote>
      <div class="calc-data">${row('原始报价',money(base))}${row('客户目标',money(goal))}</div>
      <label for="target">试算金额（元）</label>
      <input id="target" type="text" inputmode="numeric" autocomplete="off" value="${draft}" aria-describedby="input-help">
      <div id="input-help" aria-live="polite"></div>
      <div class="calc-actions calc-pair try-pair">${button('try','按客户预算试算','primary')}${button('cancel','取消调整')}</div>`;
  }
  function panel(q) {
    if (view === 'edit') return entry();
    const trial = view === 'trial';
    const blocked = trial && !q.allowed;
    const loss = q.profit < 0;
    const label = trial ? '试算报价' : q.discount ? '调整后报价' : '原始报价';
    const facts = trial ?
      row('原始报价', money(base)) + row('预计让价', money(q.discount) + ' / ' + pct(q.reduction)) :
      row('模拟内部成本', money(cost)) + (q.discount ? row('实际让价', money(q.discount) + ' / ' + pct(q.reduction)) : '');
    let note, actions;
    if (blocked) {
      note = loss ? `<strong>报价低于成本，不能应用</strong>至少报 ${money(floor)} 才能保留 ${pct(minRate)} 毛利。当前价未改。` :
        `<strong>低于 ${pct(minRate)} 毛利底线，暂不能应用</strong>至少报 ${money(floor)}，还差 ${money(floor-q.total)}。当前价未改。`;
      actions = `<div class="calc-pair"><button disabled>应用优惠</button>${button('floor','试算 '+money(floor),'primary')}</div>`;
    } else if (trial || q.discount || previousTotals.length) {
      note = `<strong>${gapText(q.gap)}</strong><span>${trial ? '点位、录像天数与施工范围保持不变。' : '设备、录像天数与施工范围均未改动。'}</span>`;
      actions = trial ?
        `<div class="calc-pair confirm-pair">${button('apply','确认应用 '+money(q.total),'primary')}<span>尚未改价</span></div>` :
        `<div class="calc-pair preview-pair">${button('client','预览客户报价 ↗','primary')}<span>已更新清单</span></div>`;
    } else {
      note = '店主看过初次报价后，又发来一条消息。';
      actions = button('edit','查看客户调价要求　→','primary');
    }
    if (trial || q.discount || previousTotals.length) actions += `<div class="calc-links">${button('edit','修改目标')}${trial ? button('cancel','取消试算') : button('undo','撤销上次调整')}</div>`;
    return `<div class="calc-main">${label}<strong>${money(q.total)}</strong></div>
      <div class="calc-data">${facts}${loss ? row('预计亏损', money(-q.profit)) : row(trial ? '预计毛利' : '毛利', money(q.profit))}</div>
      ${gauge(q)}<div class="calc-note">${note}</div><div class="calc-actions">${actions}</div>`;
  }
  function checkInput() {
    const input = root.querySelector('input');
    const amount = /^\d+$/.test(input.value) ? Number(input.value) : NaN;
    const ok = valid(amount);
    const submit = root.querySelector('[data-do=try]');
    submit.disabled = !ok;
    submit.textContent = amount === goal ? '按客户预算试算' : '按输入金额试算';
    input.setAttribute('aria-invalid', !ok);
    root.querySelector('#input-help').textContent = ok ?
      '预计让价 ' + money(base-amount) + '，降幅 ' + pct(quote(amount).reduction) :
      '请输入大于零且低于 ' + money(base) + ' 的整数。';
    return amount;
  }
  function render(action, lastAmount, lastQuote) {
    const client = view === 'client', editing = view === 'edit' || view === 'trial';
    const q = quote(view === 'trial' ? draft : applied);
    root.dataset.view = view;
    root.classList.toggle('adjusted', view === 'list' && (applied !== base || previousTotals.length>0));
    root.classList.toggle('blocked', view === 'trial' && !q.allowed);
    const title = action === 'undo' ? '已撤销上次调整' : {list: applied === base ? '内部核算' : '调整已应用',edit:'客户的新要求',trial:'预算试算'}[view];
    root.innerHTML = sheet(client ? storeQuote.customer() : quote(applied), client, editing) + (client ?
      `<div class="bill-back">${button('back','← 返回内部核算')}</div>` :
      `<div class="calc"><div class="calc-head"><strong>${title}</strong><span>门店模拟</span></div>${panel(q)}</div>`);
    if (view === 'edit') checkInput();
    if (!action) return;
    const previous = quote(lastAmount);
    caseMotion.price(root.querySelector('.bill-total strong'), lastQuote, applied);
    if (view === 'trial' || lastQuote !== applied) {
      caseMotion.price(root.querySelector('.calc-main strong'), previous.total, q.total);
      caseMotion.price(root.querySelector('.calc-data .calc-row:last-child strong'), previous.profit, q.profit);
      caseMotion.price(root.querySelector('.rate strong'), previous.margin, q.margin);
      caseMotion.reveal(root.querySelector('.calc-note'), 4);
      const rail = root.querySelector('.rail');
      if (rail) {
        const from = gaugePosition(previous);
        const to = gaugePosition(q);
        caseMotion.run(rail.querySelector('b'), [{width:from},{width:to}], 380);
        caseMotion.run(rail.querySelector('i'), [{left:from},{left:to}], 380);
      }
    }
    const heading = root.querySelector(client || (view === 'list' && applied === base) ? '.bill-top strong' : '.calc-head strong');
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    const box = root.getBoundingClientRect();
    // Move only enough to reveal clipped controls, accounting for the chapter strip.
    const top = box.height > innerHeight - 55 ? 0 : 51;
    const visible = box.height > innerHeight && editing ?
      root.querySelector('.calc').getBoundingClientRect() : box;
    const delta = visible.top < top ? visible.top - top :
      Math.min(visible.top - top, Math.max(0, visible.bottom - innerHeight + 4));
    if (Math.abs(delta) > 1) window.scrollBy({top:delta, behavior:'instant'});
  }
  let lastTap;
  root.addEventListener('input', event => { if (event.target.id === 'target') { lastTap = null; checkInput(); } });
  root.addEventListener('keydown', event => {
    if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
    if (event.target.id === 'target' && event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      if (!event.repeat) root.querySelector('[data-do=try]').click();
    }
  });
  // A stationary tap burst belongs to the first action even if render replaces its button.
  // Moving to another control, keyboard activation and assistive clicks stay immediate.
  root.addEventListener('click', event => {
    if (event.detail || event.pointerType) {
      const { clientX: x, clientY: y, timeStamp: time } = event;
      const repeated = lastTap && time - lastTap.time < 420 &&
        Math.hypot(x - lastTap.x, y - lastTap.y) < 32;
      lastTap = repeated || event.target.closest('[data-do]') ? {x, y, time} : null;
      if (repeated) { event.preventDefault(); return; }
    } else lastTap = null;
    const toggle = event.target.closest('.lines-toggle');
    if (toggle) {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = (open ? '收起 ' : '查看 ') + lines.length + ' 项明细';
      return;
    }
    const action = event.target.closest('[data-do]')?.dataset.do;
    const lastAmount = view === 'trial' ? draft : applied;
    const lastQuote = applied;
    switch (action) {
      case 'start':
      case 'edit':
        if (view === 'list') draft = valid(StreetVisit.get().quotePreview)?StreetVisit.get().quotePreview:applied===base?goal:applied;
        view = 'edit';
        break;
      case 'try':
        if (view !== 'edit') return;
        draft = checkInput();
        if (!valid(draft)) return;
        view = 'trial';
        break;
      case 'floor':
        if (view !== 'trial' || draft >= floor) return;
        draft = floor;
        break;
      case 'apply':
        if (view !== 'trial' || !quote(draft).allowed) return;
        if (draft !== applied) previousTotals.push(applied);
        applied = draft;
        view = 'list';
        break;
      case 'client':
        if (view !== 'list' || (applied === base && !previousTotals.length)) return;
        view = 'client';
        break;
      case 'cancel':
      case 'back': view = 'list'; break;
      case 'reset':
        previousTotals.length = 0;
        applied = base;
        draft = goal;
        view = 'list';
        break;
      case 'undo':
        if (view !== 'list' || !previousTotals.length) return;
        applied = previousTotals.pop();
        draft = applied === base ? goal : applied;
        view = 'list';
        break;
      default: return;
    }
    if(view==='trial') StreetVisit.save({quotePreview:draft});
    if(action==='cancel')StreetVisit.save({quotePreview:null,pendingTrial:null});
    if(view==='trial'||action==='cancel')dispatchEvent(new Event('draft-change'));
    if(['apply','undo','reset'].includes(action)) storeQuote.commit(applied,previousTotals);
    render(action, lastAmount, lastQuote);
  });
  // A case can remain mounted beneath another reader in the same tab.
  function syncPricing(){
    const saved=storeQuote.pricing();
    previousTotals=saved.history;
    if(applied===saved.confirmed)return;
    applied=saved.confirmed;
    view='list';
    render();
  }
  window.addEventListener('quote-confirmed',()=>{
    if(applied===storeQuote.pricing().confirmed&&view!=='list'){view='list';render()}
    syncPricing()
  });
  window.addEventListener('pageshow',syncPricing);
  window.addEventListener('storage',syncPricing);
  window.addEventListener('visitupdate',syncPricing);
  // Editing the ruler supersedes a stale trial, never the actual bill.
  window.addEventListener('ruler-change',({detail})=>{
    if(view!=='trial'&&view!=='edit')return;
    draft=detail;
    view=valid(draft)&&draft!==applied?'trial':'list';
    render();
  });
  window.addEventListener('quote-preview',({detail})=>{
    if(!valid(detail))return;
    const t=StreetVisit.get().transfer;
    const elapsed=t&&Date.now()-t.time;
    if(t&&elapsed>=0&&elapsed<420){
      lastTap={x:t.x,y:t.y-(frameElement?.getBoundingClientRect().top||0),time:performance.now()-elapsed};
    }
    StreetVisit.save({transfer:null});
    const prior=view==='trial'?draft:applied;
    draft=detail;
    view='trial';
    render('try',prior,applied);
  });
  render();
})();

// One step drives the screenshot, the price and the visible field comparison.
(() => {
  const root = document.querySelector('.quote');
  const get = selector => root.querySelector(selector);
  const devices = [...root.querySelectorAll('[data-device]')];
  const steps = [...root.querySelectorAll('[data-shot]')];
  const states = [
    { title: '内部核算 · 防漏配提醒', change: '4 项 · 内部核算', total: '¥10,879' },
    { title: '内部核算 · 第 5 项已加入', change: '4 → 5 项　+ ¥2,070', total: '¥12,949' },
    { title: '客户演示 · 授权标识为模拟情境', change: '5 项 · 补齐后报价', total: '¥12,949' }
  ];
  const shot = get('#quote-shot');
  const dialog = get('dialog');
  const pan = get('.quote-pan');
  const large = get('.quote-pan img');
  const size = get('#quote-size');
  let device = matchMedia('(max-width: 700px)').matches ? 1 : 0;
  let step = 0;

  function render() {
    const before = shot.getAttribute("src");
    const photo = get(".quote-photo");
    const height = photo.offsetHeight;
    const { title, change, total } = states[step];
    devices.forEach((button, i) => button.setAttribute('aria-pressed', i === device));
    steps.forEach((button, i) => button.setAttribute('aria-pressed', i === step));
    root.classList.toggle('quote-phone', device === 1);
    root.classList.toggle('quote-client', step === 2);
    get('#check-note').textContent = device === 1
      ? '销售在现场逐项核对，先看清单上方的漏配提醒，再决定是否补齐。'
      : '销售先看漏配提醒和补齐后的总价，再决定是否添加，避免漏报或超出预算。';
    get('#quote-caption').textContent = '0' + (step + 1) + ' / 03　' + title;
    get('#quote-change').textContent = change;
    get('#quote-total').textContent = total;
    get('#quote-image-title').textContent = devices[device].textContent + ' · ' + title;
    shot.alt = '放大' + devices[device].textContent + title + '截图';
    shot.width=device?585:1980;shot.height=device?1266:1230;
    shot.src = 'assets/zhimu/' + devices[device].dataset.device + '-' + steps[step].dataset.shot + '.png';
    if (before && before !== shot.getAttribute('src')) {
      caseMotion.swap(shot);
      caseMotion.stop(photo);
      caseMotion.reveal(get('#quote-change'), 4);
      const next = photo.offsetHeight;
      if (height !== next) caseMotion.run(photo, [{height:height+'px'},{height:next+'px'}], 310);
    }
  }

  function bindGroup(buttons, select) {
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => { select(index); render(); });
      button.addEventListener('keydown', event => {
        const next = { ArrowLeft: (index + buttons.length - 1) % buttons.length,
          ArrowRight: (index + 1) % buttons.length, Home: 0, End: buttons.length - 1 }[event.key];
        if (next === undefined || event.altKey || event.metaKey || event.ctrlKey) return;
        event.preventDefault();
        buttons[next].focus({preventScroll: true});
        buttons[next].click();
      });
    });
  }
  bindGroup(devices, i => { device = i; });
  bindGroup(steps, i => { step = i; });
  if('IntersectionObserver' in window){
    const prepare=new IntersectionObserver(entries=>{
      if(entries.some(x=>x.isIntersecting)){
        prepare.disconnect();if(!shot.hasAttribute('src'))render()
      }
    },{rootMargin:'640px'});
    prepare.observe(root)
  }else render();

  function actualSize(active) {
    pan.classList.toggle('actual', active);
    size.textContent = active ? '适应窗口' : '原始尺寸';
    pan.scrollTo(0, 0);
    if (active) pan.focus({preventScroll: true});
  }
  function openImage() {
    if(!shot.hasAttribute('src'))render();
    large.src = shot.src;
    large.alt = get('#quote-image-title').textContent;
    actualSize(false);
    dialog.showModal();
  }
  get('.quote-photo').onclick = get('#quote-open').onclick = openImage;
  size.onclick = large.onclick = () => actualSize(!pan.classList.contains('actual'));
  get('#quote-close').onclick = () => dialog.close();
  pan.onclick = event => { if (event.target === pan) dialog.close(); };
})();

// Keep chapter jumps out of the street's joint history. Standalone links stay native.
document.querySelector('main').addEventListener('click', event => {
  if (!document.body.classList.contains('is-embedded') || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link || !link.hash || link.target || link.hasAttribute('download')) return;
  event.preventDefault();
  location.replace(link.href);
});

// Case notes. Each exhibit uses the same controls for pointer and keyboard input.
(() => {
  const shop = document.querySelector('.shop-study');
  const archive = document.querySelector('.archive');
  const frames = [
    ['param', '点位与保存天数'],
    ['model', '只换这一行的型号'],
    ['confirm', '是否覆盖手动选型']
  ];

  function switches(selector, update) {
    const buttons = [...document.querySelectorAll(selector)];
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        buttons.forEach((item, i) => item.setAttribute('aria-pressed', i === index));
        update(index);
      });
      button.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const count = buttons.length;
        let next;
        switch (event.key) {
          case 'ArrowLeft': next = (index + count - 1) % count; break;
          case 'ArrowRight': next = (index + 1) % count; break;
          case 'Home': next = 0; break;
          case 'End': next = count - 1; break;
          default: return;
        }
        event.preventDefault();
        buttons[next].focus();
        buttons[next].click();
      });
    });
  }

  function selectDetail(index) {
    shop.dataset.scene = index;
    caseMotion.reveal(shop.querySelector("#shop-notes"));
    shop.querySelectorAll('[data-detail]').forEach(button => {
      button.setAttribute('aria-pressed', Number(button.dataset.detail) === index);
    });
    shop.querySelectorAll('#shop-notes > div').forEach((note, i) => { note.hidden = i !== index; });
    // Reveal only the obscured part, including in the street's case frame.
    if (matchMedia('(max-width: 600px)').matches) {
      const bottom = shop.querySelector('#shop-notes').getBoundingClientRect().bottom;
      const overflow = bottom + 14 - window.innerHeight;
      if (overflow > 0) window.scrollBy({
        top: Math.ceil(overflow),
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    }
  }
  switches('.shop-words button', selectDetail);
  switches('.shop-plan button', selectDetail);

  switches('.archive-nav button', index => {
    const [file, detail] = frames[index];
    archive.dataset.frame = index;
    caseMotion.reveal(archive.querySelector(".archive-detail"));
    archive.querySelectorAll('img').forEach(img => { img.src = 'assets/zhimu/sq-' + file + '.png'; });
    archive.querySelector('.archive-device img').alt = 'SightQuote · ' + detail;
    archive.querySelector('.archive-index em').textContent = 'Detail 0' + (index + 1);
    archive.querySelector('.archive-index span').textContent = detail;
    archive.querySelectorAll('#archive-copy p').forEach((p, i) => { p.hidden = i !== index; });
  });

  switches('.work-nav button', index => {
    document.querySelectorAll('.work-spread').forEach((panel, i) => { panel.hidden = i !== index; if (!panel.hidden) caseMotion.reveal(panel.querySelector("figure")); });
  });

  // Compare the same line and footer in four unmodified course-demo screenshots.
  const radar = document.querySelector('.radar');
  const photos = [...radar.querySelectorAll('.radar-photo')];
  const descriptions = photos.map(photo => photo.querySelector('img').alt);
  const captions = photos.map(photo => photo.nextElementSibling.textContent);
  switches('.radar-switch button', index => {
    const side = index ? 'client' : 'sales';
    if (radar.dataset.side === side) return;
    radar.dataset.side = side;
    photos.forEach((photo, i) => {
      const source = (i ? 'desk-' : 'phone-') + (index ? 'client' : 'added');
      photo.querySelectorAll('img').forEach(img => { img.src = 'assets/zhimu/' + source + '.png'; caseMotion.swap(img); });
      photo.querySelector('img').alt = index ?
        (i ? '桌面' : '手机') + '客户演示，经济款雷达介绍、数量、报价和整单合计' : descriptions[i];
      photo.nextElementSibling.textContent = index ? '雷达商品介绍与报价合计 · 局部' : captions[i];
      photo.closest('figure').querySelectorAll('.radar-copy > div').forEach((text, n) => {
        text.hidden = n !== index;
        if (!text.hidden) caseMotion.reveal(text.querySelector("h3"), 4);
      });
    });
    radar.querySelector('.radar-caption span').textContent = index ?
      '两端都收起成本、系数和毛利。这里展示的是界面差异，后台权限仍需单独验证。' :
      '园区道闸 · 两端同一份报价。切换到「客户演示」，对照哪些字段被收起。';
  });

  const viewer = document.querySelector('.study-viewer');
  const pan = viewer.querySelector('.study-pan');
  const full = pan.querySelector('img');
  const size = viewer.querySelector('[data-size]');
  function setScale(original) {
    pan.classList.toggle('original', original);
    size.textContent = original ? '适应窗口' : '原始尺寸';
    pan.scrollTo(0, 0);
    if (original) pan.focus({preventScroll: true});
  }
  document.querySelectorAll('.study [data-enlarge]').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      full.src = image.src;
      full.alt = image.alt;
      viewer.querySelector('span').textContent = image.alt;
      setScale(false);
      viewer.showModal();
    });
  });
  viewer.querySelector('[data-close]').onclick = () => viewer.close();
  size.onclick = full.onclick = () => setScale(!pan.classList.contains('original'));
  pan.onclick = event => { if (event.target === pan) viewer.close(); };
})();
