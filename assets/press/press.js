{const s=document.querySelector('.pr-stage'),t=s.querySelector('.pr-track'),n=t.children.length,go=[...s.querySelectorAll('.pr-go')],c=s.querySelector('.pr-count'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const at=()=>Math.round(t.scrollLeft/t.clientWidth);
const show=()=>{const i=at();c.textContent=`${i+1} of ${n}`;go[0].disabled=i<=0;go[1].disabled=i>=n-1};
const move=d=>t.scrollTo({left:(at()+d)*t.clientWidth,behavior:calm?'instant':'smooth'});
go.forEach(b=>b.onclick=()=>move(+b.dataset.d));
t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();move(d)}};
t.addEventListener('scroll',show,{passive:true});addEventListener('resize',show);show()}
