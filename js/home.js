const TOPICS=[
  {
    title:'Sorting',
    desc:'Build intuition for how arrays are ordered using step-by-step comparisons, swaps, partitions, and recursive merges.',
    items:['Bubble Sort','Quick Sort','Merge Sort'],
    featured:true,
    bars:[
      {h:34,c:'var(--sorted)'},
      {h:50,c:'var(--sorted)'},
      {h:64,c:'var(--compare)'},
      {h:44,c:'var(--swap)'},
      {h:80,c:'var(--bar)'},
      {h:96,c:'var(--bar)'},
      {h:58,c:'var(--pivot)'}
    ],
    actions:[
      {label:'Explore Sorting →',href:'sorting-topics.html',primary:true},
      {label:'Open Simulator',href:'sorting.html'}
    ]
  }
];

document.getElementById('topics-grid').innerHTML=TOPICS.map(t=>{
  const chips=t.items.map(i=>`<li class="chip">${i}</li>`).join('');
  if(t.soon){
    return `<article class="topic-card soon" aria-disabled="true">
      <div class="topic-top"><h3>${t.title}</h3><span class="badge badge-soon">Coming Soon</span></div>
      <p>${t.desc}</p>
      <ul class="topic-list">${chips}</ul>
    </article>`;
  }
  const preview=t.bars?`<div class="featured-mini" aria-hidden="true">${t.bars.map(b=>`<i style="height:${b.h}%;--c:${b.c}"></i>`).join('')}</div>`:'';
  const btns=t.actions.map(a=>`<a class="btn ${a.primary?'btn-primary':'btn-secondary'}" href="${a.href}">${a.label}</a>`).join('');
  return `<article class="topic-card${t.featured?' featured':''}">
    <div class="featured-grid">
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="topic-top"><h3>${t.title}</h3><span class="badge badge-available">Available</span></div>
        <p>${t.desc}</p>
        <ul class="topic-list">${chips}</ul>
        <div class="topic-actions">${btns}</div>
      </div>
      ${preview}
    </div>
  </article>`;
}).join('');
