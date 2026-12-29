(() => {
 const rows=[...document.querySelectorAll('#entries a')];
 const blanks=rows.map(a=>a.lastElementChild.textContent);
 function fill(){
   const state=StreetVisit.get(),film=state.screen;
   const values=[StreetVisit.items[state.cup]?.name,
     film&&StreetVisit.programme[film.id]&&('《'+StreetVisit.programme[film.id].title+'》 '+film.time+' '+film.short),
     StreetVisit.quoteRecord(state)?.text,state.nightcast?.page===3?'午夜旅店合影':null];
   let count=0;
   rows.forEach((row,i)=>{
     let stamped=false;
     stamped=StreetProjects.earned(StreetProjects.projects[i].id);
     if(stamped)count++;
     row.classList.toggle('stamped',stamped);
     row.firstElementChild.setAttribute('aria-label',stamped?'已盖章':'未盖章');
     row.lastElementChild.textContent=values[i]||blanks[i];
   });
   document.querySelector('#markCount').textContent='邮戳 '+count+' / '+StreetProjects.projects.length;
 }
 fill();
 for(const event of ['storage','pageshow','visitupdate'])addEventListener(event,fill);
})();
