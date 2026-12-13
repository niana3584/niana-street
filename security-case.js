/* Explanatory states only: no customer data, pricing engine or external AI calls. */
(() => {
 const stages = {
  brief: { kicker: 'NEEDS / 需求简报', title: '先确认条件，<br>再开始配单。', description: '记录客户已经明确的需求，把缺失条件显式留待确认，避免一句模糊描述直接变成正式报价。', question: '这一阶段要回答：我们还不知道什么？', heading: '店铺监控需求', label: '待补齐条件', rows: [['安装点位','8 处'],['录像时长','30 天'],['供电方式','待确认'],['施工范围','待确认']], note: '待确认项保留在工作流程中，不自动当作已满足。', action: '下一步：核对方案组成' },
  review: { kicker: 'REVIEW / 方案核对', title: '把配置展开，<br>把改动讲清楚。', description: '围绕清单检查设备与配套条件；预算变化先预览，再决定是否应用。方案差异需要能够向客户解释。', question: '这一阶段要回答：这次调整影响了什么？', heading: '内部方案核对', label: '销售工作视图', rows: [['监控设备','核对数量与规格'],['录像与存储','核对通道与容量'],['供电与辅材','核对配套条件'],['预算变化','先预览，再应用']], note: '内部核算与待核实事项属于销售工作信息。', action: '下一步：检查客户版本' },
  client: { kicker: 'DELIVERY / 客户交付', title: '交付的是方案，<br>还要说清楚范围。', description: '客户版本呈现公开的设备、配置、服务范围与报价结果。内部成本和策略不进入客户文件，导出前先预览。', question: '这一阶段要回答：客户会看到哪些信息？', heading: '店铺安防方案', label: '客户版本', rows: [['方案设备','已确认的设备与数量'],['服务范围','双方确认的交付范围'],['报价状态','初步估价 / 已确认'],['内部核算','不进入客户输出']], note: '客户演示与内部底表分开生成；此处仅展示字段结构。', action: '交付：客户文件预览' }
 };
 const tabs = [...document.querySelectorAll('[data-stage]')], panel = document.querySelector('#workflow-panel');
 function select(tab, focus = false) {
  const value = stages[tab.dataset.stage];
  tabs.forEach(button => {const selected=button===tab;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;});
  panel.setAttribute('aria-labelledby',tab.id);
  document.querySelector('#stage-kicker').textContent=value.kicker;
  document.querySelector('#stage-title').innerHTML=value.title;
  document.querySelector('#stage-description').textContent=value.description;
  document.querySelector('#stage-question').textContent=value.question;
  const preview=document.querySelector('#stage-preview');
  preview.replaceChildren();
  const top=document.createElement('div');top.className='preview-topline';
  for(const text of ['ZHIMU',value.label]){const span=document.createElement('span');span.textContent=text;top.append(span);}
  const heading=document.createElement('h4');heading.className='preview-title';heading.textContent=value.heading;
  const list=document.createElement('dl');
  for(const [name,text] of value.rows){const row=document.createElement('div');row.className='preview-item';const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=name;dd.textContent=text;row.append(dt,dd);list.append(row);}
  const note=document.createElement('p');note.className='preview-tag';note.textContent=value.note;
  const action=document.createElement('p');action.className='preview-action';action.textContent=value.action;
  const footer=document.createElement('p');footer.className='preview-footer';footer.textContent='流程说明 · 示例信息 · 不构成实际报价';
  preview.append(top,heading,list,note,action,footer);
  if(focus)tab.focus();
 }
 tabs.forEach((tab,index)=>{
  tab.onclick=()=>select(tab);
  tab.onkeydown=event=>{let next;switch(event.key){case 'ArrowRight':next=(index+1)%tabs.length;break;case 'ArrowLeft':next=(index+tabs.length-1)%tabs.length;break;case 'Home':next=0;break;case 'End':next=tabs.length-1;break;default:return;}event.preventDefault();select(tabs[next],true);};
 });
 select(tabs[0]);
})();
