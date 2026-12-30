(function(){
  const META={
    bubble:{name:'Bubble Sort',chips:['Best: O(n)','Avg: O(n²)','Worst: O(n²)','Space: O(1)','Stable']},
    quick:{name:'Quick Sort',chips:['Best: O(n log n)','Avg: O(n log n)','Worst: O(n²)','Space: O(log n)','Unstable']},
    merge:{name:'Merge Sort',chips:['Best: O(n log n)','Avg: O(n log n)','Worst: O(n log n)','Space: O(n)','Stable']}
  };
  const crumb=document.getElementById('sim-crumb');
  const meta=document.getElementById('sim-meta');
  const learnNav=document.getElementById('learn-nav');

  function sync(){
    const on=document.querySelector('[data-algo].on')?.dataset.algo||'bubble';
    const info=META[on]||META.bubble;
    if(crumb)crumb.textContent=info.name;
    if(meta)meta.innerHTML=info.chips.map(c=>`<span class="chip">${c}</span>`).join('');
    if(learnNav)learnNav.setAttribute('href',`learn.html?algo=${on}`);
  }

  document.querySelectorAll('[data-algo]').forEach(btn=>btn.addEventListener('click',sync));
  sync();
})();
