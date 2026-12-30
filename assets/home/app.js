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

// menu: the pill marks the current section; the fill behind it grows towards the next tab and arrives as that section begins
const nav=$('.nav'),items=$$('.nav a[href^="#"]:not(.cv)').map(a=>[a,$(a.getAttribute('href'))]);
const track=()=>{
  const y=scrollY,max=root.scrollHeight-innerHeight,pad=parseFloat(getComputedStyle(nav).paddingLeft);
  const vis=items.filter(([a,t])=>a.offsetParent&&t.offsetParent!==null);
  const starts=vis.map(([,t],i)=>i?Math.min(max-4,t.getBoundingClientRect().top+y-innerHeight*.4):0);
  const end=a=>a.offsetLeft+a.offsetWidth+pad;
  let n=cv?-1:0;if(!cv)starts.forEach((s,i)=>{if(max>0&&y>=s)n=Math.max(n,i)});
  const cur=vis[n],next=cur&&vis[n+1];let fill;
  if(cv)fill=max>0?Math.min(1,Math.max(0,y/max))*end(cvLink):0;
  else{fill=end(cur[0]);if(next){const part=(y-starts[n])/(starts[n+1]-starts[n]);fill+=(end(next[0])-fill)*Math.min(1,Math.max(0,part))}}
  nav.style.setProperty('--f',fill.toFixed(1)+'px');
  for(const i of items){i===cur?i[0].setAttribute('aria-current','true'):i[0].removeAttribute('aria-current');i[0].classList.toggle('past',!cv&&vis.indexOf(i)>-1&&vis.indexOf(i)<n)}
  cv&&!cur?cvLink.setAttribute('aria-current','page'):cvLink.removeAttribute('aria-current');
  const on=cur?cur[0]:cvLink;nav.style.setProperty('--x',on.offsetLeft+'px');nav.style.setProperty('--w',on.offsetWidth+'px');
  if(!nav.classList.contains('live')){void nav.offsetWidth;nav.classList.add('live')}
};
document.fonts?.ready.then(track);
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);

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

// contact
const mail='anitanobakht@protonmail.com';
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(mail);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('.mail a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected'}setTimeout(()=>b.textContent='Copy',1800)};
}
