{const s=document.querySelector('.pr-stage'),t=s.querySelector('.pr-track'),n=t.children.length,go=[...s.querySelectorAll('.pr-go')],c=s.querySelector('.pr-count'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const step=()=>t.children[1].offsetLeft-t.children[0].offsetLeft;
const at=()=>t.scrollLeft>=t.scrollWidth-t.clientWidth-2?n-1:Math.round(t.scrollLeft/step());
const show=()=>{const i=at();c.textContent=`${i+1} of ${n}`;go[0].disabled=i<=0;go[1].disabled=i>=n-1};
const move=d=>t.scrollTo({left:(at()+d)*step(),behavior:calm?'instant':'smooth'});
go.forEach(b=>b.onclick=()=>move(+b.dataset.d));
t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();move(d)}};
t.addEventListener('scroll',show,{passive:true});addEventListener('resize',show);show()}
