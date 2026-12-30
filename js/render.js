const Render={els:new Map(),
  build(stage,input){
    stage.innerHTML='<div id="band"></div>';this.stage=stage;this.els.clear();this.max=Math.max(...input);
    input.forEach((v,id)=>{const e=document.createElement('div');e.className='bar';
      e.innerHTML=`<span class="tag"></span><div class="b"><b>${v}</b></div>`;e.v=v;e.pos=null;stage.appendChild(e);this.els.set(id,e);});
  },
  draw(st,animate,dur,merge){
    const n=st.a.length,W=this.stage.clientWidth,H=this.stage.clientHeight,cell=Math.min(62,W/n),off=(W-cell*n)/2,rowH=merge?H/2:H;
    const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    st.a.forEach((it,k)=>{
      const e=this.els.get(it.id),x=off+cell*(st.slot[it.id]??k),y=(st.row[it.id]||0)*rowH;
      const h=Math.max(22,(rowH-(merge?22:44))*e.v/this.max),top=y+rowH-h-(merge?4:20),old=e.pos,to=`translate(${x}px,${top}px)`;
      e.getAnimations().forEach(q=>q.cancel());
      e.style.width=cell-5+'px';e.style.transform=to;e.firstElementChild.nextElementSibling.style.height=h+'px';
      const role=st.hi[it.id]||(st.sorted.includes(it.id)?'sorted':st.side[it.id]||''),b=e.firstElementChild.nextElementSibling,wasSorted=e.classList.contains('sorted');
      e.className='bar '+role+(st.range&&(k<st.range[0]||k>st.range[1])&&!st.sorted.includes(it.id)?' dim':'');
      if(animate&&!calm&&role==='sorted'&&!wasSorted){b._pop?.cancel();b._pop=b.animate([{scale:1},{scale:1.12,offset:.5},{scale:1}],{duration:250});}
      e.firstElementChild.textContent=st.ptr[it.id]||({swap:'⇄',sorted:'✓'})[role]||'';
      if(animate&&!calm&&old&&(old.x!==x||old.top!==top)){
        const lift=role==='swap'?16:0;
        e.animate([{transform:`translate(${old.x}px,${old.top}px)`},{transform:`translate(${old.x}px,${old.top-lift}px)`,offset:.2},
          {transform:`translate(${x}px,${top-lift}px)`,offset:.8},{transform:to}],{duration:dur,easing:'ease-in-out'});
      }
      e.pos={x,top};
    });
    const b=this.stage.querySelector('#band');
    b.style.cssText=st.range?`left:${off+cell*st.range[0]}px;width:${cell*(st.range[1]-st.range[0]+1)-5}px`:'display:none';
  }};
