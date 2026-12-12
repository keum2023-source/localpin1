/* AI·SEO·GEO 구간 연출: 단계마다 커서가 움직이고 표시가 붙음 (?still 이면 마지막 장면 고정) */
(function(){
const sec=document.getElementById('ai'); if(!sec) return;
const body=sec.querySelector('.ai-body'), steps=[...sec.querySelectorAll('.ai-steps span')], panels=[...sec.querySelectorAll('.ai-p')];
const blocks=[...sec.querySelectorAll('.ai-b')], c1=sec.querySelector('.ai-cur.c1'), c2=sec.querySelector('.ai-cur.c2');
const MARK={0:['차별점 반영'],1:['제목·설명 정리','일정 표 구조화'],2:['자주 묻는 질문 구조화','위치·운영 정보']};
const still=/still/.test(location.search)||matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function moveTo(cur,el,dx,dy){const b=body.getBoundingClientRect(),r=el.getBoundingClientRect();cur.style.transform=`translate(${r.left-b.left+r.width*dx}px,${r.top-b.top+r.height*dy}px)`;}
async function type(el,fast){const t=el.dataset.t;if(fast){el.textContent=t;return;}el.textContent='';el.classList.add('ai-t-on');for(let i=1;i<=t.length;i++){el.textContent=t.slice(0,i);await wait(28);}el.classList.remove('ai-t-on');}
function show(s){steps.forEach((x,i)=>x.classList.toggle('on',i===s));panels.forEach((p,i)=>p.classList.toggle('on',i===s));}
function reset(){blocks.forEach(b=>{b.classList.remove('lit');b.removeAttribute('data-mark')});sec.querySelectorAll('[data-t]').forEach(e=>e.textContent='');sec.querySelectorAll('.ai-ok').forEach(e=>e.classList.remove('on'));}
async function run(s,fast){
  show(s); const tg=blocks.filter(b=>+b.dataset.k===s); const p=panels[s];
  const ts=[...p.querySelectorAll('[data-t]')];
  for(let i=0;i<tg.length;i++){
    if(!fast){moveTo(c1,tg[i],.82,.55);moveTo(c2,p,.55,.35+i*.2);await wait(1000);}
    tg[i].classList.add('lit');tg[i].dataset.mark=MARK[s][i];
  }
  for(const e of ts) await type(e,fast);
  const ok=p.querySelector('.ai-ok'); if(ok) ok.classList.add('on');
  if(!fast){await wait(1600);tg.forEach(b=>b.classList.remove('lit'));}
}
if(still){reset();(async()=>{for(const s of [0,1,2])await run(s,true);blocks.forEach(b=>b.classList.add('lit'));moveTo(c1,blocks[3],.86,.6);moveTo(c2,sec.querySelector('.ai-chat .bot'),.8,.85);})();return;}
let started=false;
const go=async()=>{if(started)return;started=true;for(;;){reset();for(const s of [0,1,2])await run(s,false);await wait(2200);}};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();go();}},{threshold:.25}).observe(sec);
})();
