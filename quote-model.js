// 门店监控情境模拟。园区道闸截图使用独立的原始数据。
window.storeQuote = (() => {
  const lines = [
    // Name, specification, quantity, unit, quoted unit price, simulated unit cost.
    ['网络摄像机', '400 万像素 · 红外夜视', 8, '台', 620, 480],
    ['网络录像机', '8 路接入 · 双盘位', 1, '台', 1280, 970],
    ['监控硬盘', '8 TB · 连续写入', 2, '块', 980, 790],
    ['PoE 交换机', '8 口供电 · 千兆上联', 1, '台', 980, 760],
    ['安装辅材', '支架、网线及接头', 1, '批', 820, 600],
    ['施工与调试', '布线、安装及联调', 1, '项', 2000, 1700]
  ];
  const sum = column => lines.reduce((total, row) => total + row[2] * row[column], 0);
  const base = sum(4), cost = sum(5), minRate = 10, cut = 15;
  const floor = Math.ceil(cost * 100 / (100 - minRate));
  const goal = Math.round(base * (100 - cut) / 100);
  const money = n => (n < 0 ? '−' : '') + '¥' + Math.abs(n).toLocaleString('en-US');
  const pct = n => Number(n.toFixed(2)) + '%';
  const valid = n => Number.isSafeInteger(n) && n > 0 && n < base;
  const quote = total => ({
    total, profit: total - cost, margin: 100 * (total - cost) / total,
    discount: base - total, reduction: 100 * (base - total) / base,
    gap: total - goal, allowed: valid(total) && total >= floor
  });
  // Small schematic equipment illustrations use a shared projection and palette.
  const drawings = [
    '<path d="M13 25v8l-6 3v5l13-5v-9"/><path fill="#fff" d="M3 12 17 6l26 8-14 8z"/><path fill="#ccd6dc" d="M3 12v11l26 10V22z"/><path fill="#8297a6" d="M29 22l14-8v12l-14 7z"/><ellipse cx="36" cy="23" rx="5" ry="6" fill="#203d53"/><circle cx="37" cy="21" r="1.6" fill="white"/><path d="M8 18l8 3"/>',
    '<path fill="#dce4e8" d="M3 21 19 12l26 8-17 10z"/><path fill="#354b5c" d="M3 21v8l25 9v-8z"/><path fill="#8b9fae" d="M28 30v8l17-10v-8z"/><path stroke="#fff" d="M7 26l11 4m4 1 2 1"/><path d="M14 20l5-3m-2 4 5-3m-2 4 5-3"/>',
    '<path fill="#8da1ad" d="M8 11 30 7l10 24v5l-22 6-10-25z"/><path fill="#e5ebed" d="M8 11 30 7l10 24-22 6z"/><ellipse cx="22" cy="18" rx="9" ry="7" fill="white"/><ellipse cx="22" cy="18" rx="3" ry="2.5"/><path d="M21 29l10-3m-9 6 7-2"/>',
    '<path fill="#d9e2e7" d="M2 19 17 12l29 9-14 8z"/><path fill="#99adb9" d="M32 29v8l14-8v-8z"/><path d="M2 19v8l30 10v-8z"/><path stroke="#284355" stroke-width="4" stroke-dasharray="2.5 1" d="M4 24l25 8"/><path d="M17 16l9 3"/>',
    '<g fill="#d5dfe4"><ellipse cx="22" cy="30" rx="17" ry="9"/><ellipse cx="22" cy="25" rx="17" ry="9"/><ellipse cx="22" cy="20" rx="17" ry="9"/></g><ellipse cx="22" cy="20" rx="8" ry="4"/><path fill="none" stroke-width="2" d="M7 24q-5-11 14-12t21 17"/><path fill="#91a6b4" d="M39 26h6v8h-6z"/>',
    '<path fill="#d1dce2" d="M8 7q-6 13 7 14l18 19q6 4 8-3L21 17Q22 5 13 5l4 7-4 3z"/><path fill="#607e90" d="m6 36 13-13 5 5-13 13z"/><path stroke-width="3" d="M21 26 38 9l3-1-2 4"/>'
  ];
  // base is the initial quote. Only a discount has to pass the trial rules.
  function pricing(){
    const stored = StreetVisit.get().pricing;
    if(stored?.confirmed!==base && (!valid(stored?.confirmed) || !quote(stored.confirmed).allowed)) {
      return {confirmed:base, history:[]};
    }
    const history = Array.isArray(stored.history) ? stored.history.filter(n=>n===base || quote(n).allowed) : [];
    return {confirmed:stored.confirmed, history};
  }
  function commit(confirmed,history,explicit=false){
    if(confirmed!==base && !quote(confirmed).allowed) return;
    StreetVisit.save({
      pricing: confirmed===base && !history.length && !explicit ? null : {confirmed,history:[...history]},
      quotePreview:null, pendingTrial:null
    });
    window.dispatchEvent(new Event('quote-confirmed'));
  }
  const publicItems=lines.map(([name,spec,count,unit,price])=>({name,spec,count,unit,price}));
  const ticket=total=>({total,discount:base-total,items:publicItems});
  const customer=()=>ticket(pricing().confirmed);
  const preview=total=>quote(total).allowed ? ticket(total) : null;
  return {lines,base,cost,floor,goal,cut,minRate,money,pct,valid,quote,drawings,pricing,commit,customer,preview};
})();