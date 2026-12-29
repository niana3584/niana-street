/* Every case has a working default route, including direct visits. */
(() => {
  if(window.parent!==window&&window.parent.docs)document.body.classList.add('is-embedded');
  const caseId = document.body.dataset.case;
  if (!caseId) return;
  // The third building keeps its scene ID so existing saved street views work.
  const sceneId = caseId === 'security' ? 'living' : caseId;
  if(window.parent===window && ['cafe','film','security'].includes(caseId)){
    try{sessionStorage.setItem('niana.street.postmark.v1.'+sceneId,'1')}catch{}
  }
  const params = new URLSearchParams(location.search);
  const scene = new URLSearchParams();
  for (const key of ['view', 'near', 'night']) {
    if (params.has(key)) scene.set(key, params.get(key));
  }
  const query = scene.size ? '?' + scene : '';
  const page = {cafe: 1, film: 2, living: 3, security: 3}[caseId];
  for (const link of document.querySelectorAll('[data-home]')) link.href = 'index.html' + query;
  for (const link of document.querySelectorAll('[data-directory]')) link.href = 'journal-edition.html' + query + '#' + page;
  for (const link of document.querySelectorAll('[data-case-back]')) {
    if (params.get('from') === 'street') {
      link.href = 'index.html' + query + '#' + sceneId;
      link.textContent = '← 返回街区';
    } else {
      link.href = 'journal-edition.html' + query + '#' + page;
      link.textContent = '← 返回作品目录';
    }
  }
})();
