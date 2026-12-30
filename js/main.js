const $=id=>document.getElementById(id);
const CODE={bubble:['start','for each pass','  compare a[j], a[j+1]','  if left > right: swap','  last one is fixed','  no swaps: stop','done'],
quick:['start','if one item: done','pivot = a[l]; i = l+1; j = h','while i <= j: scan i →, ← j','  swap a[i], a[j]','swap a[l], a[j] (pivot)','done'],
merge:['mergeSort(a, l, h)','  if l == h: return','  m = floor((l + h) / 2)','  L = a[l..m], R = a[m+1..h]','  compare L[i], R[j]','    out.push(smaller)','  out.push(remaining)','  a[l..h] = out','return a // sorted']};
let algo='bubble',arr=[42,17,63,8,29,51,5,36],last=-1;
const limit=()=>algo==='merge'?10:12;
function parse(t){const p=t.trim().split(/[\s,]+/).map(Number);
  return p.length>=2&&p.length<=limit()&&p.every(v=>Number.isInteger(v)&&v>=1&&v<=99)?p:null;}
function load(){
  $('vals').textContent=arr.join(', ');$('input').value=arr.join(', ');
  document.querySelectorAll('[data-algo]').forEach(t=>t.classList.toggle('on',t.dataset.algo===algo));
  $('code').innerHTML=CODE[algo].map(l=>`<div>${l}</div>`).join('');
  document.body.classList.toggle('merge',algo==='merge');Render.build($('stage'),arr);
  const steps=ALG[algo](arr);
  $('log').innerHTML=steps.map((s,k)=>`<li data-k="${k}">${s.msg}</li>`).join('');
  $('seek').max=steps.length-1;last=-1;Player.i=0;Player.load(steps);
  try{history.replaceState(null,'',`?algo=${algo}&arr=${arr}`);}catch(e){}
}
Player.onChange=animate=>{
  const s=Player.steps[Player.i];if(!s)return;
  $('play').textContent=Player.timer?'❚❚':Player.i===Player.steps.length-1?'↻':'▶';
  if(last===Player.i)return;last=Player.i;
  Render.draw(s,animate,Math.min(450,Player.speed*.7),algo==='merge');
  $('msg').textContent=s.msg;$('next').textContent=Player.steps[Player.i+1]?'Next: '+Player.steps[Player.i+1].msg:'All done.';
  $('count').textContent=`Step ${Player.i+1} / ${Player.steps.length} ${s.pass}`;$('seek').value=Player.i;
  $('stats').textContent=`Comparisons: ${s.c}   ${algo==='merge'?'Writes':'Swaps'}: ${s.w}`;
  $('splits').innerHTML=s.groups.map(([l,h,d])=>`<i style="grid-column:${l+1}/${h+2};grid-row:${d+1}">${l===h?l:l+'–'+h}</i>`).join('');
  $('splits').style.gridTemplateColumns=`repeat(${arr.length},1fr)`;
  [...$('code').children].forEach((d,k)=>d.classList.toggle('on',k===s.line));
  [...$('log').children].forEach((d,k)=>d.classList.toggle('on',k===Player.i));
  const li=$('log').children[Player.i];$('log').scrollTop=li.offsetTop-$('log').offsetTop-60;
  const end=Player.i===Player.steps.length-1,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  [...Render.els.values()].sort((x,y)=>x.pos.x-y.pos.x).forEach((e,k)=>{
    const b=e.firstElementChild.nextElementSibling;b._pop?.cancel();
    if(end&&!calm)b._pop=b.animate([{scale:1},{scale:1.12,offset:.5},{scale:1}],{duration:250,delay:k*35,fill:'backwards'});
  });
  if(animate&&Object.values(s.hi).includes('swap')&&navigator.userActivation?.hasBeenActive)navigator.vibrate?.(15);
};
document.querySelectorAll('[data-algo]').forEach(t=>t.onclick=()=>{algo=t.dataset.algo;
  if(arr.length>limit()){arr=arr.slice(0,10);$('err').textContent='Merge sort uses the first 10 numbers.';}else $('err').textContent='';load();});
$('edit').onclick=()=>$('panel').hidden=!$('panel').hidden;
$('set').onclick=()=>{const p=parse($('input').value);
  if(!p){$('err').textContent=`Enter 2 to ${limit()} whole numbers from 1 to 99.`;return;}
  arr=p;$('err').textContent='';$('panel').hidden=true;load();};
$('random').onclick=()=>{arr=Array.from({length:8},()=>1+Math.floor(Math.random()*99));$('err').textContent='';load();};
$('play').onclick=()=>Player.toggle();$('fwd').onclick=()=>Player.next();$('back').onclick=()=>Player.prev();
$('reset').onclick=()=>Player.reset();$('seek').oninput=e=>{Player.pause();Player.jump(+e.target.value);};
$('log').onclick=e=>{if(e.target.dataset.k){Player.pause();Player.jump(+e.target.dataset.k);}};
$('speed').onchange=e=>{const run=Player.timer;Player.pause();Player.speed=+e.target.value;if(run)Player.toggle();};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
  if(e.code==='Space'){if(/BUTTON|SUMMARY/.test(e.target.tagName))return;e.preventDefault();Player.toggle();}
  if(e.key==='ArrowRight')Player.next();if(e.key==='ArrowLeft')Player.prev();if(e.key.toLowerCase()==='r')Player.reset();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Player.timer)Player.pause();});
addEventListener('resize',()=>Render.draw(Player.steps[Player.i],false,0,algo==='merge'));
const q=new URLSearchParams(location.search);
if(ALG.hasOwnProperty(q.get('algo')))algo=q.get('algo');
arr=parse(q.get('arr')||'')||arr;load();
