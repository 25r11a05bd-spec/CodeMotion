const TOPICS=[
  {
    title:'Sorting',
    desc:'Bubble, Quick, Merge',
    featured:true,
    actions:[
      {label:'Simulate',href:'sorting.html',primary:true},
      {label:'Read',href:'learn.html'}
    ]
  },
  {title:'Searching',desc:'Binary and linear search',soon:true},
  {title:'Stacks and queues',desc:'LIFO and FIFO basics',soon:true},
  {title:'Trees',desc:'Traversals and BSTs',soon:true}
];
document.getElementById('topics').innerHTML=TOPICS.map(t=>{
  if(t.soon)return `<article class="card topic soon" aria-disabled="true"><span class="badge">Coming soon</span><h3>${t.title}</h3><p>${t.desc}</p></article>`;
  const btns=t.actions.map(a=>`<a class="btn${a.primary?' primary':''}" href="${a.href}">${a.label}</a>`).join('');
  return `<article class="card topic${t.featured?' featured':''}"><h3>${t.title}</h3><p>${t.desc}</p><div class="row">${btns}</div></article>`;
}).join('');
