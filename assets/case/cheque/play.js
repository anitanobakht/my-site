{
const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const play=$('play'),form=$('cheque'),pad=$('pad'),who=$('who'),amount=$('amount'),card=$('card'),slot=$('slot'),next=$('next'),send=$('send');
const fa=s=>s.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const digits=s=>s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'').replace(/^0+/,'').slice(0,10);
const commas=s=>s.replace(/\B(?=(\d{3})+$)/g,',');

// the app is in Persian, so a name typed in Latin letters is written the way it sounds
const known=Object.fromEntries("golnaz:گلناز golnar:گلنار shahrzad:شهرزاد shahram:شهرام shahab:شهاب farnaz:فرناز farshid:فرشید farshad:فرشاد farzaneh:فرزانه fariba:فریبا faezeh:فائزه fereshteh:فرشته parvin:پروین parviz:پرویز pardis:پردیس mehran:مهران mehrdad:مهرداد mehrnaz:مهرناز mohsen:محسن mojtaba:مجتبی mojgan:مژگان mahshid:مهشید mahmood:محمود melika:ملیکا behrouz:بهروز behrooz:بهروز bahram:بهرام bahman:بهمن hadi:هادی hoda:هدا homa:هما hooman:هومن jamshid:جمشید katayoun:کتایون ladan:لادن laleh:لاله naser:ناصر nader:نادر nahid:ناهید raha:رها ramtin:رامتین rana:رعنا sadaf:صدف sadegh:صادق sajad:سجاد salar:سالار sogand:سوگند soroush:سروش tara:تارا taraneh:ترانه tannaz:طناز tina:تینا vida:ویدا yalda:یلدا yeganeh:یگانه zeinab:زینب ziba:زیبا zohreh:زهره atefeh:عاطفه azar:آذر delaram:دلارام donya:دنیا dorsa:درسا hengameh:هنگامه kourosh:کوروش jose:خوسه garcia:گارسیا schmidt:اشمیت oscar:اسکار priya:پریا mateo:متئو elif:الیف emilia:امیلیا miller:میلر jones:جونز johnson:جانسون brown:براون taylor:تیلور wilson:ویلسون muller:مولر anita:آنیتا nobakht:نوبخت ali:علی sara:سارا sarah:سارا reza:رضا mohammad:محمد muhammad:محمد mohamad:محمد mohammed:محمد mehdi:مهدی mahdi:مهدی hossein:حسین hosein:حسین hussein:حسین hassan:حسن hasan:حسن amir:امیر maryam:مریم zahra:زهرا fatemeh:فاطمه fatima:فاطمه narges:نرگس nazanin:نازنین niloofar:نیلوفر niloufar:نیلوفر neda:ندا negar:نگار negin:نگین mina:مینا mona:مونا leila:لیلا laila:لیلا elham:الهام elnaz:الناز parisa:پریسا pegah:پگاه shiva:شیوا shirin:شیرین samira:سمیرا sepideh:سپیده setareh:ستاره yasaman:یاسمن yasmin:یاسمین arezoo:آرزو azadeh:آزاده bahar:بهار bahareh:بهاره ghazal:غزل hanieh:هانیه kimia:کیمیا mahsa:مهسا mahnaz:مهناز marjan:مرجان mitra:میترا nasrin:نسرین nasim:نسیم roya:رویا saba:صبا sahar:سحر sanaz:ساناز saeed:سعید said:سعید saeid:سعید samaneh:سمانه somayeh:سمیه soheil:سهیل sina:سینا siavash:سیاوش shahin:شاهین shayan:شایان omid:امید navid:نوید nima:نیما milad:میلاد masoud:مسعود majid:مجید mahmoud:محمود kian:کیان kaveh:کاوه kamran:کامران javad:جواد jalal:جلال iman:ایمان hamed:حامد hamid:حمید farhad:فرهاد farzad:فرزاد farid:فرید ehsan:احسان ebrahim:ابراهیم davood:داوود danial:دانیال behzad:بهزاد behnam:بهنام babak:بابک arash:آرش arman:آرمان aria:آریا arya:آریا armin:آرمین ashkan:اشکان ahmad:احمد ahmed:احمد alireza:علیرضا abbas:عباس vahid:وحید yousef:یوسف younes:یونس mostafa:مصطفی morteza:مرتضی pouya:پویا pooya:پویا peyman:پیمان payam:پیام parsa:پارسا ramin:رامین saman:سامان mousavi:موسوی ahmadi:احمدی hosseini:حسینی mohammadi:محمدی karimi:کریمی rezaei:رضایی moradi:مرادی john:جان jon:جان james:جیمز jack:جک jane:جین janet:جنت jason:جیسون jennifer:جنیفر jessica:جسیکا joe:جو joseph:جوزف josh:جاش julia:جولیا julie:جولی kate:کیت katie:کیتی kevin:کوین laura:لورا lee:لی leo:لئو lisa:لیزا louis:لوئیس lucy:لوسی luke:لوک maria:ماریا marie:ماری mark:مارک martin:مارتین mary:مری matt:مت matthew:متیو max:مکس mia:میا michael:مایکل mike:مایک nick:نیک nina:نینا noah:نوآ olivia:اولیویا oliver:الیور paul:پل peter:پیتر philip:فیلیپ rachel:ریچل richard:ریچارد robert:رابرت rob:راب rose:رز ryan:رایان sam:سم samuel:ساموئل simon:سایمون smith:اسمیت sofia:سوفیا sophia:سوفیا sophie:سوفی stefan:استفان stephen:استیون steve:استیو steven:استیون susan:سوزان thomas:توماس tim:تیم tom:تام tony:تونی victor:ویکتور will:ویل william:ویلیام zoe:زویی adam:آدام alan:آلن alex:الکس alexander:الکساندر alice:آلیس amy:ایمی andrew:اندرو andy:اندی angela:آنجلا anna:آنا anne:ان anthony:آنتونی ben:بن benjamin:بنجامین bill:بیل bob:باب brian:برایان carl:کارل carlos:کارلوس caroline:کارولین charles:چارلز charlie:چارلی charlotte:شارلوت chloe:کلویی chris:کریس christina:کریستینا claire:کلر dan:دن daniel:دنیل dave:دیو david:دیوید diana:دایانا edward:ادوارد elena:النا elizabeth:الیزابت ella:الا emily:امیلی emma:اما eric:اریک eva:اوا frank:فرانک george:جورج grace:گریس hannah:هانا harry:هری helen:هلن henry:هنری ian:ایان isabella:ایزابلا ivan:ایوان jacob:جیکوب visitor:مهمان".split(' ').map(p=>p.split(':')));
const two={sh:'ش',ch:'چ',kh:'خ',gh:'ق',zh:'ژ',ph:'ف',th:'ت',ck:'ک',oo:'و',ou:'و',ee:'ی',ea:'ی',ei:'ی',ey:'ی',ay:'ی',ai:'ای',ie:'ی',aa:'ا',qu:'کو'},one={a:'ا',b:'ب',c:'ک',d:'د',e:'',f:'ف',g:'گ',h:'ه',i:'ی',j:'ج',k:'ک',l:'ل',m:'م',n:'ن',o:'و',p:'پ',q:'ق',r:'ر',s:'س',t:'ت',u:'و',v:'و',w:'و',x:'کس',y:'ی',z:'ز'};
const word=w=>{if(!/[a-z]/.test(w))return w;if(known[w])return known[w];w=w.replace(/[^a-z]/g,'').replace(/sch/g,'sh').replace(/iy/g,'y').replace(/([^aeou])\1/g,'$1');let o='';
  for(let i=0;i<w.length;){const t=w.slice(i,i+2),c=w[i];
    if(two[t]){o+=(i?'':/^[aeio]/.test(t)&&t!='aa'?'ا':t=='aa'||t=='oo'||t=='ou'?'ا':'')+two[t].replace(/^ا(?=ی)/,i?'ا':'');i+=2;continue}
    if(!i&&'aeiou'.includes(c))o+=c=='a'?'آ':c=='e'?'ا':'ا'+one[c];
    else if(c=='c'&&/[eiy]/.test(w[i+1]||''))o+='س';
    else if(!i&&c=='s'&&/[ptkmnl]/.test(w[1]||''))o+='اس';
    else o+=one[c];i++}
  return o};
const persian=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[\s-]+/).map(word).filter(Boolean).join(' ');

// the signature is kept as points between 0 and 1, so it can be drawn again at any size
let ink=[],busy=false;const narrow=matchMedia('(max-width:860px)'),spot=document.querySelector('.spot');
const paint=(c,color)=>{const w=c.clientWidth,h=c.clientHeight,r=devicePixelRatio||1;if(!w)return;c.width=w*r;c.height=h*r;const x=c.getContext('2d');x.scale(r,r);x.strokeStyle=x.fillStyle=color;x.lineWidth=Math.max(1.4,h/42);x.lineCap=x.lineJoin='round';
  for(const l of ink){x.beginPath();l.forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));if(l.length<2)x.lineTo(l[0][0]*w+.1,l[0][1]*h);x.stroke()}};
const redraw=()=>{paint(pad,'#1F3C8A');$('hint').hidden=!!(ink.length);$('wipe').hidden=!ink.length};
const at=e=>{const b=pad.getBoundingClientRect();return[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};
let line=null;
pad.onpointerdown=e=>{if(busy)return;e.preventDefault();pad.setPointerCapture(e.pointerId);form.style.cssText='';line=[at(e)];ink.push(line);redraw()};
pad.onpointermove=e=>{if(line){line.push(at(e));redraw()}};
pad.onpointerup=pad.onpointercancel=()=>line=null;
$('wipe').onclick=()=>{ink=[];redraw()};
amount.oninput=()=>amount.value=commas(digits(amount.value));
addEventListener('resize',redraw);

// the paper tilts a little towards the pointer
if(!calm&&matchMedia('(hover:hover)').matches){form.onpointermove=e=>{if(line||busy)return;const b=form.getBoundingClientRect();form.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*9+'deg');form.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*9+'deg')};form.onpointerleave=()=>{form.style.removeProperty('--rx');form.style.removeProperty('--ry')}}

const tell=(big,more)=>{$('say').textContent=big;$('more').textContent=more};
const state=(s,label)=>{card.dataset.s=s;$('stt').textContent=label;card.classList.remove('pop');void card.offsetWidth;if(s)card.classList.add('pop')};
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));

form.onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;send.disabled=true;
  const name=who.value.trim();
  $('c-who').textContent=persian(name)||'مهمان سایت';$('c-amt').textContent=fa(commas(digits(amount.value)||'1000000'))+' ریال';
  state('','در انتظار تایید');
  if(!calm){
    // on a phone the inbox is below the paper: bring both into view first
    const s=$('scr').getBoundingClientRect();if(s.top>innerHeight*.55){scrollBy({top:s.top-innerHeight*.5,behavior:'smooth'});await wait(550)}
    const a=form.getBoundingClientRect(),b=$('scr').getBoundingClientRect(),k=b.width*.95/a.width;
    const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height*.4-a.top-a.height/2;
    form.style.zIndex=9;
    await form.animate([{transform:'rotate(-1.5deg)'},{transform:`translate(${dx*.35}px,${dy*.35-70}px) rotate(7deg) scale(${(1+k)/2+.08})`,offset:.45},{transform:`translate(${dx}px,${dy}px) rotate(0) scale(${k})`,opacity:1,offset:.88},{transform:`translate(${dx}px,${dy}px) scale(${k})`,opacity:0}],{duration:1150,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'}).finished.catch(()=>{});
  }
  form.style.visibility='hidden';send.style.visibility='hidden';
  tell('It’s in my inbox, waiting for an answer.','Whoever receives a cheque has to confirm it first. Take my side for a moment.');
  show('yes','no');
  // on a phone the choices sit under the inbox, so the label and the buttons are on screen together
  if(narrow.matches){const y=()=>$('scr').getBoundingClientRect().top,o=y();play.append(next);play.classList.add('sent');scrollBy({top:y()-o,behavior:'instant'});scrollBy({top:y()-28,behavior:calm?'instant':'smooth'})}
  next.hidden=false;slot.classList.add('in');state('pend','در انتظار تایید');$('say').focus({preventScroll:true});
};
const show=(...on)=>['yes','no','cash','again'].forEach(i=>$(i).hidden=!on.includes(i));
const step=(...on)=>{show(...on);$(on[0]).focus({preventScroll:true})};
$('yes').onclick=()=>{state('reg','ثبت شده');tell('Confirmed, and now registered.','There is no paper left to carry, lose or register again.');step('cash')};
$('no').onclick=()=>{state('no','رد شده');tell('Refused. No hard feelings.','The label turned red, so both of us can see what happened.');step('again')};
$('cash').onclick=()=>{state('cash','نقد شده');tell('Cashed. Thank you!','The label turned green, and nobody went to the bank.');step('again')};
$('again').onclick=()=>{slot.classList.remove('in');next.hidden=true;spot.append(next);if(play.classList.contains('sent')){play.classList.remove('sent');play.scrollIntoView({block:'start',behavior:'instant'})}ink=[];form.getAnimations().forEach(a=>a.cancel());form.style.cssText='';send.style.visibility='';send.disabled=false;busy=false;redraw();who.focus({preventScroll:true})};
document.querySelectorAll('.lane').forEach(l=>l.querySelectorAll('li').forEach((li,i)=>li.style.setProperty('--n',i)));
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');see.unobserve(e.target)}}),{threshold:.6});
document.querySelectorAll('.mv,.lane').forEach(e=>see.observe(e));
redraw();
}
