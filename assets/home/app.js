{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

// light and dark
const theme=$('#theme');
const mode=()=>theme.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode');
if(mem.get('theme'))root.dataset.theme=mem.get('theme');mode();
theme.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';mem.set('theme',root.dataset.theme);mode()};

// two views: home and resume
const views={home:$('#home'),resume:$('#resume')},cvLink=$('.nav .cv');
const both=views.home&&views.resume;let cv=!views.home;
const show=()=>{const id=location.hash.slice(1);
  if(both){cv=id==='resume';views.home.hidden=cv;views.resume.hidden=!cv}
  if(cv&&(both||!id))scrollTo({top:0,behavior:'instant'});
  else if(id&&document.getElementById(id)){const t=document.getElementById(id);t.scrollIntoView();if(t.matches('a.p')){clearTimeout(show.t);show.t=setTimeout(()=>{act(t,true);setTimeout(()=>act(t,false),2600)},650)}}
  track()};

// menu: the pill marks the current section; the tint behind it crosses each tab while its section is being read
const nav=$('.nav'),tint=$('.nav .tint'),pill=$('.nav .pill'),items=$$('.nav a[href^="#"]:not(.cv)').map(a=>[a,$(a.getAttribute('href'))]);
// each value glides to its target and keeps its speed when the target moves, so nothing jumps
const glide={f:{t:.3},x:{t:.22},w:{t:.22}},still=matchMedia('(prefers-reduced-motion:reduce)');
let frame=0,then=0,bar=0,max=0,vis=[],starts=[],curve=()=>0,shown,aim=null,aimEnd=0;
const paint=()=>{
  tint.style.transform=`translate3d(${(glide.f.at-bar*1.72).toFixed(2)}px,0,0)`;
  pill.style.transform=`translate3d(${glide.x.at.toFixed(2)}px,0,0)`;pill.style.width=glide.w.at.toFixed(2)+'px'};
const step=now=>{
  const dt=then?Math.min(.05,Math.max(0,now-then)/1000):1/60;then=now;let busy=false;
  for(const k in glide){const g=glide[k],o=2/g.t,e=Math.exp(-o*dt),d=g.at-g.to,q=(g.v+o*d)*dt;g.v=(g.v-o*q)*e;g.at=g.to+(d+q)*e;
    if(Math.abs(g.at-g.to)<.05&&Math.abs(g.v)<1){g.at=g.to;g.v=0}else busy=true}
  paint();frame=busy?requestAnimationFrame(step):0};
// a curve through the points that never turns back and has no sudden change of speed
const through=(xs,ys)=>{
  const n=xs.length,h=[],d=[];for(let i=0;i<n-1;i++){h[i]=Math.max(1,xs[i+1]-xs[i]);d[i]=(ys[i+1]-ys[i])/h[i]}
  const m=xs.map((_,i)=>i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:3*(h[i-1]+h[i])/((2*h[i]+h[i-1])/d[i-1]+(h[i]+2*h[i-1])/d[i]));
  return x=>{let i=0;while(i<n-2&&x>xs[i+1])i++;const t=Math.min(1,Math.max(0,(x-xs[i])/h[i])),u=1-t;
    return u*u*(1+2*t)*ys[i]+t*u*u*h[i]*m[i]+t*t*(3-2*t)*ys[i+1]-t*t*u*h[i]*m[i+1]}};
// sizes are read only when the page changes, not while it scrolls
const measure=()=>{
  const vh=innerHeight,full=root.scrollHeight;bar=nav.offsetWidth;max=full-vh;
  vis=cv?[]:items.filter(([a,t])=>a.offsetParent&&t.offsetParent!==null);
  starts=vis.map(([,t],i)=>{const top=t.getBoundingClientRect().top+scrollY;return i?Math.min(top-vh*.4,max-Math.min(vh*.35,(full-top)*.75)):0});
  const at=vis.map(([a],i)=>i?a.offsetLeft+(i===vis.length-1?a.offsetWidth*.8:0):-bar*.14);
  curve=max>0?through([...(vis.length?starts:[0]),max],[...(vis.length?at:[-bar*.14]),bar*1.1]):()=>-bar*.14;
  track()};
const track=()=>{
  if(!bar)return measure();
  const y=scrollY;let n=0;starts.forEach((s,i)=>{if(max>0&&y>=s)n=i});
  const cur=aim||vis[n],on=cur?cur[0]:cvLink;
  if(on!==shown){shown=on;
    for(const i of items)i===cur?i[0].setAttribute('aria-current','true'):i[0].removeAttribute('aria-current');
    cur?cvLink.removeAttribute('aria-current'):cvLink.setAttribute('aria-current','page')}
  const to={f:curve(y),x:on.offsetLeft,w:on.offsetWidth},first=!nav.classList.contains('live');
  for(const k in glide){const g=glide[k];g.to=to[k];if(first||still.matches){g.at=g.to;g.v=0}}
  if(first||still.matches){paint();nav.classList.add('live')}
  else if(!frame){then=0;frame=requestAnimationFrame(step)}
};
// a click sends the pill straight to its tab, without stopping at the ones it passes
const free=()=>{clearTimeout(aimEnd);if(aim){aim=null;track()}},hold=()=>{clearTimeout(aimEnd);aimEnd=setTimeout(free,180)};
for(const i of items)i[0].addEventListener('click',()=>{if(cv||!vis.includes(i))return;aim=i;track();hold()});
addEventListener('scroll',()=>{if(aim)hold()},{passive:true});
for(const t of['wheel','touchstart'])addEventListener(t,free,{passive:true});
new ResizeObserver(measure).observe(document.body);
document.fonts?.ready.then(measure);
addEventListener('scroll',track,{passive:true});addEventListener('resize',measure);

// the role line: each one stays about five seconds, and waits while you point at it
const roles=$$('.role i');let at=0,held=false;
if(roles.length){$('h1').onpointerenter=()=>held=true;$('h1').onpointerleave=()=>held=false}
if(roles.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(held||document.hidden)return;
  const old=roles[at];at=(at+1)%roles.length;const next=roles[at];
  old.className='gone';next.className='now';
  setTimeout(()=>{old.className='wait';void old.offsetWidth;old.className=''},900)},5200);

// portrait: a tap (or a key press) switches it, scrolling brings the character back
const me=$('.me');let meY=0;
if(me){
  me.onclick=e=>{if(e.detail&&matchMedia('(hover:hover)').matches)return;me.classList.toggle('on');meY=scrollY};
  addEventListener('scroll',()=>{if(me.classList.contains('on')&&Math.abs(scrollY-meY)>12)me.classList.remove('on')},{passive:true});
}

// a picture that fails on a weak connection is tried twice more; until it arrives its place stays empty
const again=(i,n=0)=>{if(n>1)return;i.style.visibility='hidden';const u=i.src.split('?')[0];setTimeout(()=>{i.onload=()=>{i.style.visibility='';i.onload=i.onerror=null};i.onerror=()=>again(i,n+1);i.src=u+'?again='+(n+1)},1200*(n+1))};
for(const i of $$('img'))if(i.complete&&i.src&&!i.naturalWidth&&i.loading!=='lazy')again(i);else i.addEventListener('error',()=>{if(!i.onerror)again(i)},{once:true});

// covers: move on hover or focus; on touch screens, when the cover is mid-screen
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const act=(p,on)=>p.classList.toggle('on',on);
const cards=$$('a.p,.p.move');
if(matchMedia('(hover:hover)').matches){
  for(const p of cards){p.onpointerenter=()=>act(p,true);p.onpointerleave=()=>act(p,false);p.onfocus=()=>act(p,true);p.onblur=()=>act(p,false)}
}else{
  const mid=new IntersectionObserver(es=>es.forEach(e=>act(e.target,e.isIntersecting)),{rootMargin:'-42% 0px -42% 0px'});
  cards.forEach(p=>mid.observe(p));
}
addEventListener('hashchange',show);show();

// phones: the floating resume button shows between the top buttons and the contact section
const float=$('.float');
if(float){const seen=new Set([$('.acts')]);const io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?seen.add(e.target):seen.delete(e.target);float.classList.toggle('on',!seen.size)},{rootMargin:'-80px 0px 0px'});io.observe($('.acts'));io.observe($('#contact'))}

// contact
const mail='anitanobakht@protonmail.com';
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(mail);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('.mail a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',1800)};
}
