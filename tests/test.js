const A=require('../js/algorithms.js');let n=0,bad=0;
const cases=[[42,17,63,8,29,51,5,36],[1,2,3,4],[4,3,2,1],[7,7,7],[3,1,3,1],[2,1]];
for(let i=0;i<200;i++)cases.push(Array.from({length:2+i%11},()=>1+Math.random()*99|0));
for(const k in A)for(const c of cases){n++;const s=A[k](c).at(-1),want=[...c].sort((x,y)=>x-y);
  if(String(s.a.map(x=>x.v))!==String(want)||new Set(s.a.map(x=>x.id)).size!==c.length||s.sorted.length!==c.length){bad++;console.log(k,c);}}
console.log(`${n-bad}/${n} passed`);process.exit(bad?1:0);
