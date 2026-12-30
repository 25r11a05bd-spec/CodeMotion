(function(){
  const NAMES={bubble:'Bubble Sort',quick:'Quick Sort',merge:'Merge Sort'};
  const sections=[...document.querySelectorAll('[data-algo-section]')];
  const tabs=[...document.querySelectorAll('[data-filter]')];
  const crumb=document.getElementById('crumb-algo');
  const simLink=document.querySelector('[data-sim-link]');

  function apply(key,push){
    const active=Object.prototype.hasOwnProperty.call(NAMES,key)?key:'all';
    sections.forEach(sec=>{sec.hidden=active!=='all'&&sec.dataset.algoSection!==active;});
    tabs.forEach(tab=>{
      const on=tab.dataset.filter===active;
      tab.classList.toggle('on',on);
      tab.setAttribute('aria-selected',on?'true':'false');
    });
    if(crumb)crumb.textContent=active==='all'?'Learn':NAMES[active];
    if(simLink)simLink.setAttribute('href',active==='all'?'sorting.html':`sorting.html?algo=${active}&arr=5,2,4,1,3`);
    if(push){
      try{history.replaceState(null,'',active==='all'?'learn.html':`learn.html?algo=${active}`);}catch(e){}
    }
  }

  tabs.forEach(tab=>tab.addEventListener('click',e=>{
    e.preventDefault();
    apply(tab.dataset.filter,true);
    window.scrollTo({top:0,behavior:'smooth'});
  }));

  const q=new URLSearchParams(location.search);
  const hash=location.hash.replace('#','');
  apply(q.get('algo')||(NAMES[hash]?hash:'all'),false);
})();
