{
const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const play=$('play'),form=$('cheque'),pad=$('pad'),who=$('who'),amount=$('amount'),card=$('card'),slot=$('slot'),next=$('next'),send=$('send');
const fa=s=>s.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const digits=s=>s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'').replace(/^0+/,'').slice(0,10);
const commas=s=>s.replace(/\B(?=(\d{3})+$)/g,',');

// the signature is kept as points between 0 and 1, so it can be drawn again at any size
let ink=[],busy=false;const narrow=matchMedia('(max-width:860px)'),spot=document.querySelector('.spot');
const paint=(c,color)=>{const w=c.clientWidth,h=c.clientHeight,r=devicePixelRatio||1;if(!w)return;c.width=w*r;c.height=h*r;const x=c.getContext('2d');x.scale(r,r);x.strokeStyle=x.fillStyle=color;x.lineWidth=Math.max(1.4,h/42);x.lineCap=x.lineJoin='round';
  for(const l of ink){x.beginPath();l.forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));if(l.length<2)x.lineTo(l[0][0]*w+.1,l[0][1]*h);x.stroke()}
  if(!ink.length&&signed){let s=h*.5;x.textAlign='center';x.textBaseline='middle';do{x.font=`600 ${s}px Hand, Vazir, cursive`;s-=1}while(x.measureText(signed).width>w*.86&&s>9);x.fillText(signed,w/2,h/2)}};
let signed='';
const redraw=()=>{paint(pad,'#1F3C8A');$('hint').hidden=!!(ink.length||signed);$('wipe').hidden=!ink.length};
const at=e=>{const b=pad.getBoundingClientRect();return[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
let line=null;
pad.onpointerdown=e=>{if(busy)return;e.preventDefault();pad.setPointerCapture(e.pointerId);form.style.cssText='';line=[at(e)];ink.push(line);redraw()};
pad.onpointermove=e=>{if(line){line.push(at(e));redraw()}};
pad.onpointerup=pad.onpointercancel=()=>line=null;
$('wipe').onclick=()=>{ink=[];redraw()};
amount.oninput=()=>amount.value=commas(digits(amount.value));
addEventListener('resize',()=>{redraw();paint($('c-sg'),'#1F3C8A')});

// the paper tilts a little towards the pointer
if(!calm&&matchMedia('(hover:hover)').matches){form.onpointermove=e=>{if(line||busy)return;const b=form.getBoundingClientRect();form.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*9+'deg');form.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*9+'deg')};form.onpointerleave=()=>{form.style.removeProperty('--rx');form.style.removeProperty('--ry')}}

const tell=(big,more)=>{$('say').textContent=big;$('more').textContent=more};
const state=(s,label)=>{card.dataset.s=s;$('stt').textContent=label;card.classList.remove('pop');void card.offsetWidth;if(s)card.classList.add('pop')};
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));

form.onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;send.disabled=true;
  const name=who.value.trim()||'A kind visitor';
  if(!ink.length){signed=name;redraw();await wait(500)}
  $('c-who').textContent=name;$('c-amt').textContent=fa(commas(digits(amount.value)||'1000000'))+' ریال';
  state('','ثبت شده');
  if(!calm){
    // on a phone the inbox is below the paper: bring both into view first
    const s=$('scr').getBoundingClientRect();if(s.top>innerHeight*.55){scrollBy({top:s.top-innerHeight*.5,behavior:'smooth'});await wait(550)}
    const a=form.getBoundingClientRect(),b=$('scr').getBoundingClientRect(),k=b.width*.95/a.width;
    const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height*.4-a.top-a.height/2;
    form.style.zIndex=9;
    await form.animate([{transform:'rotate(-1.5deg)'},{transform:`translate(${dx*.35}px,${dy*.35-70}px) rotate(7deg) scale(${(1+k)/2+.08})`,offset:.45},{transform:`translate(${dx}px,${dy}px) rotate(0) scale(${k})`,opacity:1,offset:.88},{transform:`translate(${dx}px,${dy}px) scale(${k})`,opacity:0}],{duration:1150,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'}).finished.catch(()=>{});
  }
  form.style.visibility='hidden';send.style.visibility='hidden';
  tell('It’s in my inbox. Now you decide.','The app says “Registered”. There is no paper left to carry, lose or register again.');
  $('cash').hidden=$('ret').hidden=false;$('again').hidden=true;
  // on a phone the choices sit under the inbox, so the label and the buttons are on screen together
  if(narrow.matches){const y=()=>$('scr').getBoundingClientRect().top,o=y();play.append(next);play.classList.add('sent');scrollBy({top:y()-o,behavior:'instant'});scrollBy({top:y()-28,behavior:calm?'instant':'smooth'})}
  next.hidden=false;slot.classList.add('in');paint($('c-sg'),'#1F3C8A');state('new','ثبت شده');$('say').focus({preventScroll:true});
};
const end=()=>{$('cash').hidden=$('ret').hidden=true;$('again').hidden=false;$('again').focus({preventScroll:true})};
$('cash').onclick=()=>{state('cash','نقد شده');tell('Cashed. Thank you!','The label turned green, and nobody went to the bank.');end();burst()};
$('ret').onclick=()=>{state('ret','برگشت خورده');tell('Returned. No hard feelings.','The label turned red. The cheque stays in the list, so both of us can see what happened.');end()};
$('again').onclick=()=>{slot.classList.remove('in');next.hidden=true;spot.append(next);if(play.classList.contains('sent')){play.classList.remove('sent');play.scrollIntoView({block:'start',behavior:'instant'})}ink=[];signed='';form.getAnimations().forEach(a=>a.cancel());form.style.cssText='';send.style.visibility='';send.disabled=false;busy=false;redraw();who.focus({preventScroll:true})};
const burst=()=>{if(calm)return;const p=play.getBoundingClientRect(),b=card.getBoundingClientRect(),src=[...document.querySelectorAll('.moves img')].map(i=>i.src);
  for(let i=0;i<14;i++){const m=new Image;m.src=src[i%src.length];m.alt='';m.className='bit';play.append(m);
    const x=b.left-p.left+b.width/2-17,y=b.top-p.top+b.height/2-17,a=Math.PI*(1.05+.9*i/13),d=130+(i*53%90);
    m.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:1},{transform:`translate(${x+Math.cos(a)*d}px,${y+Math.sin(a)*d}px) rotate(${i*47%80-40}deg) scale(1)`,opacity:1,offset:.45,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:`translate(${x+Math.cos(a)*d*1.25}px,${y+230}px) rotate(${i*83%200-100}deg) scale(.8)`,opacity:0}],{duration:1500+i*30,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>m.remove()}};

document.querySelectorAll('.lane').forEach(l=>l.querySelectorAll('li').forEach((li,i)=>li.style.setProperty('--n',i)));
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');see.unobserve(e.target)}}),{threshold:.6});
document.querySelectorAll('.mv,.lane').forEach(e=>see.observe(e));
redraw();
}
