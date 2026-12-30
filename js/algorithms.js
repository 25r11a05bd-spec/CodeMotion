(function(g){
function rec(input){
  const a=input.map((v,id)=>({id,v})), steps=[], done=new Set(), s={c:0,w:0,pass:''};
  function add(msg,line,o={}){
    steps.push({a:a.slice(),msg,line,hi:{},ptr:{},range:null,groups:[],row:{},slot:{},side:{},c:s.c,w:s.w,pass:s.pass,sorted:[...done],...o});
  }
  const hi=(role,...i)=>Object.fromEntries(i.map(k=>[a[k].id,role]));
  const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];s.w++};
  return {a,steps,done,s,add,hi,swap};
}
function bubble(input){
  const {a,steps,done,s,add,hi,swap}=rec(input), n=a.length;
  add('Ready. Press Play or Next.',0);
  for(let p=0;p<n-1;p++){
    let moved=false; s.pass=`Pass ${p+1} of ${n-1}`;
    for(let j=0;j<n-1-p;j++){
      s.c++; const x=a[j].v,y=a[j+1].v;
      add(`Compare ${x} and ${y}.`,2,{hi:hi('compare',j,j+1)});
      if(x>y){swap(j,j+1);moved=true;add(`${x} is bigger than ${y}, so they swap.`,3,{hi:hi('swap',j,j+1)});}
    }
    done.add(a[n-1-p].id); add(`${a[n-1-p].v} is now in its final place.`,4);
    if(!moved){add('No swaps in this pass, so the array is already sorted.',5);break;}
  }
  a.forEach(x=>done.add(x.id)); s.pass=''; add('Sorted!',6); return steps;
}
function quick(input){
  const {a,steps,done,add,hi,swap,s}=rec(input);
  add('Ready. Press Play or Next.',0);
  (function sort(l,h){
    if(l>h)return;
    if(l===h){done.add(a[l].id);add(`${a[l].v} is alone, so it is in place.`,1,{range:[l,h]});return;}
    const p=a[l]; let i=l+1, j=h;
    const o=(extra={})=>{const ptr={};if(i<=h&&a[i])ptr[a[i].id]='i';if(j>l&&j<=h&&a[j])ptr[a[j].id]=ptr[a[j].id]?'i j':'j';ptr[p.id]='PIVOT';
      return {range:[l,h],ptr,hi:{...extra,[p.id]:'pivot'}};};
    add(`Pivot is ${p.v} (first element). Set i = ${i}, j = ${j}.`,2,o());
    while(i<=j){
      while(i<=j){
        s.c++;
        if(a[i].v<=p.v){add(`${a[i].v} ≤ pivot ${p.v}, move i right.`,3,o(hi('compare',i)));i++;}
        else{add(`${a[i].v} > pivot ${p.v}, stop i here.`,3,o(hi('compare',i)));break;}
      }
      while(i<=j){
        s.c++;
        if(a[j].v>p.v){add(`${a[j].v} > pivot ${p.v}, move j left.`,3,o(hi('compare',j)));j--;}
        else{add(`${a[j].v} ≤ pivot ${p.v}, stop j here.`,3,o(hi('compare',j)));break;}
      }
      if(i<j){
        const m=`Swap ${a[i].v} (at i) with ${a[j].v} (at j).`;
        swap(i,j);add(m,4,o(hi('swap',i,j)));i++;j--;
      }
    }
    add('Pointers crossed (i > j).',3,o());
    if(j!==l){const disp=a[j];swap(l,j);done.add(p.id);add(`Pivot ${p.v} swaps with ${disp.v} into its final place.`,5,{range:[l,h],ptr:{[p.id]:'PIVOT'},hi:{[p.id]:'swap',[disp.id]:'swap'}});}
    else{done.add(p.id);add(`Pivot ${p.v} is already in its final place.`,5,{range:[l,h],ptr:{[p.id]:'PIVOT'}});}
    sort(l,j-1); sort(j+1,h);
  })(0,a.length-1);
  add('Sorted!',6); return steps;
}
function merge(input){
  const {a,steps,done,s,add}=rec(input), groups=[];
  const snap=o=>({groups:groups.slice(),...o});
  add('Ready. Press Play or Next.',0);
  (function sort(l,h,d){
    if(l>h)return;
    groups.push([l,h,d]);
    if(l===h){add(`${a[l].v} is a single item, already sorted.`,1,snap({range:[l,h]}));return;}
    const m=(l+h)>>1;
    add(`Split [${l}–${h}] into [${l}–${m}] and [${m+1}–${h}].`,2,snap({range:[l,h]}));
    sort(l,m,d+1); sort(m+1,h,d+1);
    const L=a.slice(l,m+1),R=a.slice(m+1,h+1),out=[];
    const view=(msg,line,hi={})=>{
      const row={},slot={},side={};
      L.forEach(x=>side[x.id]='left'); R.forEach(x=>side[x.id]='right');
      out.forEach((x,k)=>{row[x.id]=1;slot[x.id]=l+k;});
      [...L,...R].forEach(x=>{if(!out.includes(x))slot[x.id]=a.indexOf(x);});
      add(msg,line,snap({range:[l,h],row,slot,side,hi}));
    };
    view(`Merge the left run (${L.map(x=>x.v).join(', ')}) and right run (${R.map(x=>x.v).join(', ')}).`,3);
    let i=0,j=0;
    while(i<L.length&&j<R.length){
      s.c++; const x=L[i],y=R[j];
      view(`Compare the front values ${x.v} and ${y.v}.`,4,{[x.id]:'compare',[y.id]:'compare'});
      const t=x.v<=y.v?(i++,x):(j++,y); out.push(t); s.w++;
      view(`${t.v} is ${x.v===y.v?'equal, so take the left one':'smaller'}. It goes to the output row.`,5);
    }
    for(const t of [...L.slice(i),...R.slice(j)]){out.push(t);s.w++;view(`Copy the remaining ${t.v} to the output row.`,6);}
    a.splice(l,out.length,...out);
    if(l===0&&h===a.length-1)out.forEach(x=>done.add(x.id));
    add(`Merged run [${l}–${h}] returns to the main row.`,7,snap({range:[l,h]}));
  })(0,a.length-1,0);
  if(a.length===1)done.add(a[0].id);
  add('Sorted!',8); return steps;
}
const ALG={bubble,quick,merge};
if(typeof module!=='undefined')module.exports=ALG; else g.ALG=ALG;
})(this);
